import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:qtcloud_hr_studio/screens/lifecycle_checklist_screen.dart';

void main() {
  testWidgets('确认依赖必要字段，切换场景保留草稿，复制对应清单', (tester) async {
    await tester.binding.setSurfaceSize(const Size(900, 1800));
    addTearDown(() => tester.binding.setSurfaceSize(null));

    String? copied;
    final messenger =
        TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger;
    messenger.setMockMethodCallHandler(SystemChannels.platform, (call) async {
      if (call.method == 'Clipboard.setData') {
        copied = (call.arguments as Map)['text'] as String;
      }
      return null;
    });
    addTearDown(
      () => messenger.setMockMethodCallHandler(SystemChannels.platform, null),
    );

    await tester.pumpWidget(
      const MaterialApp(home: LifecycleChecklistScreen()),
    );
    final status = find
        .byWidgetPredicate((widget) => widget is DropdownButton)
        .first;
    Future<void> confirm() async {
      await tester.tap(status);
      await tester.pumpAndSettle();
      await tester.tap(find.text('已确认').last);
      await tester.pumpAndSettle();
    }

    await confirm();
    expect(find.text('已确认 0 / 3 项'), findsOneWidget);

    final fields = find.byType(TextFormField);
    await tester.enterText(fields.at(0), '核对首周工作范围');
    await tester.enterText(fields.at(1), '业务负责人');
    await tester.enterText(fields.at(3), '试用成员');
    await confirm();
    expect(find.text('已确认 1 / 3 项'), findsOneWidget);

    await tester.tap(find.text('离职交接'));
    await tester.pumpAndSettle();
    expect(find.text('已确认 0 / 3 项'), findsOneWidget);
    await tester.tap(find.text('入职'));
    await tester.pumpAndSettle();
    expect(find.text('已确认 1 / 3 项'), findsOneWidget);

    final copy = find.text('复制当前清单');
    await tester.ensureVisible(copy);
    await tester.tap(copy);
    await tester.pumpAndSettle();
    expect(copied, contains('确认岗位职责 · 已确认'));
    expect(copied, contains('接手或验收确认人：试用成员'));
  });
}

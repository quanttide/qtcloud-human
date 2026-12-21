import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

enum _Flow {
  onboarding('入职', ['确认岗位职责', '核对资料与权限', '确认首项工作']),
  offboarding('离职交接', ['移交岗位职责', '移交在办项目', '移交资料与权限']);

  const _Flow(this.label, this.titles);
  final String label;
  final List<String> titles;
}

enum _Status {
  pending('待执行'),
  blocked('待解决'),
  done('已确认');

  const _Status(this.label);
  final String label;
}

class _ChecklistItem {
  _ChecklistItem(this.title);

  final String title;
  String details = '';
  String owner = '';
  String reference = '';
  String confirmedBy = '';
  _Status status = _Status.pending;

  bool get canConfirm =>
      details.trim().isNotEmpty &&
      owner.trim().isNotEmpty &&
      confirmedBy.trim().isNotEmpty;

  String get summary => [
    '### $title · ${status.label}',
    '事项或阻塞原因：$details',
    '负责人：$owner',
    '资料链接：$reference',
    '接手或验收确认人：$confirmedBy',
  ].join('\n');
}

class LifecycleChecklistScreen extends StatefulWidget {
  const LifecycleChecklistScreen({super.key});

  @override
  State<LifecycleChecklistScreen> createState() =>
      _LifecycleChecklistScreenState();
}

class _LifecycleChecklistScreenState extends State<LifecycleChecklistScreen> {
  final _drafts = {
    for (final flow in _Flow.values)
      flow: flow.titles.map(_ChecklistItem.new).toList(),
  };
  _Flow _flow = _Flow.onboarding;

  Future<void> _copySummary() async {
    final summary = [
      '# ${_flow.label}检查清单',
      ..._drafts[_flow]!.map((item) => item.summary),
    ].join('\n\n');

    String message;
    try {
      await Clipboard.setData(ClipboardData(text: summary));
      message = '已复制，可粘贴到有权限的交接文档。';
    } on PlatformException {
      message = '复制失败，请检查剪贴板权限后重试。';
    }
    if (!mounted) return;
    ScaffoldMessenger.of(
      context,
    ).showSnackBar(SnackBar(content: Text(message)));
  }

  @override
  Widget build(BuildContext context) {
    final items = _drafts[_flow]!;
    final confirmed = items.where((item) => item.status == _Status.done).length;

    return Scaffold(
      appBar: AppBar(title: const Text('入离职检查清单')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          SegmentedButton<_Flow>(
            segments: [
              for (final flow in _Flow.values)
                ButtonSegment(value: flow, label: Text(flow.label)),
            ],
            selected: {_flow},
            onSelectionChanged: (value) => setState(() => _flow = value.single),
          ),
          const SizedBox(height: 12),
          Text('已确认 $confirmed / ${items.length} 项'),
          const Text('试用草稿。离开本页前请复制到有权限的交接文档。'),
          for (final item in items)
            _ChecklistItemCard(
              key: ObjectKey(item),
              item: item,
              onStatusChanged: () => setState(() {}),
            ),
          const SizedBox(height: 12),
          FilledButton.icon(
            onPressed: _copySummary,
            icon: const Icon(Icons.copy),
            label: const Text('复制当前清单'),
          ),
        ],
      ),
    );
  }
}

class _ChecklistItemCard extends StatefulWidget {
  const _ChecklistItemCard({
    super.key,
    required this.item,
    required this.onStatusChanged,
  });

  final _ChecklistItem item;
  final VoidCallback onStatusChanged;

  @override
  State<_ChecklistItemCard> createState() => _ChecklistItemCardState();
}

class _ChecklistItemCardState extends State<_ChecklistItemCard> {
  void _editRequiredField(String value, ValueChanged<String> update) {
    update(value);
    final item = widget.item;
    if (item.status == _Status.done) {
      item.status = _Status.pending;
      widget.onStatusChanged();
    }
  }

  void _changeStatus(_Status? status) {
    final item = widget.item;
    if (status == null) return;
    if (status == _Status.done && !item.canConfirm) {
      ScaffoldMessenger.of(
        context,
      ).showSnackBar(const SnackBar(content: Text('请先填写事项、负责人和接手或验收确认人。')));
      return;
    }
    item.status = status;
    widget.onStatusChanged();
  }

  @override
  Widget build(BuildContext context) {
    final item = widget.item;
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(item.title, style: Theme.of(context).textTheme.titleMedium),
            TextFormField(
              initialValue: item.details,
              decoration: const InputDecoration(labelText: '事项或阻塞原因'),
              maxLines: 2,
              onChanged: (value) =>
                  _editRequiredField(value, (text) => item.details = text),
            ),
            TextFormField(
              initialValue: item.owner,
              decoration: const InputDecoration(labelText: '负责人'),
              onChanged: (value) =>
                  _editRequiredField(value, (text) => item.owner = text),
            ),
            TextFormField(
              initialValue: item.reference,
              decoration: const InputDecoration(labelText: '资料链接（可选）'),
              keyboardType: TextInputType.url,
              onChanged: (value) =>
                  _editRequiredField(value, (text) => item.reference = text),
            ),
            TextFormField(
              initialValue: item.confirmedBy,
              decoration: const InputDecoration(labelText: '接手或验收确认人'),
              onChanged: (value) =>
                  _editRequiredField(value, (text) => item.confirmedBy = text),
            ),
            DropdownButton<_Status>(
              isExpanded: true,
              value: item.status,
              items: [
                for (final status in _Status.values)
                  DropdownMenuItem(value: status, child: Text(status.label)),
              ],
              onChanged: _changeStatus,
            ),
          ],
        ),
      ),
    );
  }
}

import 'package:material_ui/material_ui.dart';

class PoliceOfficerDetailsScreen extends StatefulWidget {
  final Map<String, dynamic> officer;

  const PoliceOfficerDetailsScreen({
    super.key,
    required this.officer,
  });

  @override
  State<PoliceOfficerDetailsScreen> createState() =>
      _PoliceOfficerDetailsScreenState();
}

class _PoliceOfficerDetailsScreenState
    extends State<PoliceOfficerDetailsScreen> {
  final List<String> statuses = ['Available', 'Busy', 'Off Duty'];

  Color get statusColor {
    switch (widget.officer['status']) {
      case 'Available':
        return Colors.green;
      case 'Busy':
        return Colors.orange;
      default:
        return Colors.grey;
    }
  }

  void updateStatus(String? value) {
    if (value == null) return;

    setState(() {
      widget.officer['status'] = value;
    });

    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text('Demo availability updated to $value.')),
    );
  }

  Widget infoRow(
    IconData icon,
    String title,
    String value,
  ) {
    final colors = Theme.of(context).colorScheme;

    return Padding(
      padding: const EdgeInsets.only(bottom: 20),
      child: Row(
        children: [
          Icon(icon, color: colors.primary),
          const SizedBox(width: 14),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: TextStyle(
                    fontSize: 12,
                    color: colors.onSurfaceVariant,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  value,
                  style: const TextStyle(fontWeight: FontWeight.w600),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;

    return Scaffold(
      backgroundColor: theme.scaffoldBackgroundColor,
      appBar: AppBar(title: const Text('Officer Details')),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          children: [
            CircleAvatar(
              radius: 43,
              backgroundColor: colors.primaryContainer,
              child: Icon(
                Icons.local_police,
                size: 43,
                color: colors.onPrimaryContainer,
              ),
            ),
            const SizedBox(height: 12),
            Text(
              widget.officer['name'],
              style: theme.textTheme.headlineSmall?.copyWith(
                fontWeight: FontWeight.bold,
              ),
              textAlign: TextAlign.center,
            ),
            const SizedBox(height: 5),
            Text(
              widget.officer['designation'],
              style: TextStyle(color: colors.onSurfaceVariant),
            ),
            const SizedBox(height: 20),
            Card(
              child: Padding(
                padding: const EdgeInsets.all(18),
                child: Column(
                  children: [
                    infoRow(Icons.badge_outlined, 'Badge Number', widget.officer['badge']),
                    infoRow(Icons.business_outlined, 'Police Station', widget.officer['station']),
                    infoRow(Icons.work_history_outlined, 'Experience', widget.officer['experience']),
                    infoRow(Icons.phone_outlined, 'Contact', widget.officer['phone']),
                    Row(
                      children: [
                        const Icon(Icons.circle, size: 12),
                        const SizedBox(width: 12),
                        const Expanded(child: Text('Current Availability')),
                        Text(
                          widget.officer['status'],
                          style: TextStyle(
                            color: statusColor,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 22),
            Align(
              alignment: Alignment.centerLeft,
              child: Text(
                'Update Availability',
                style: theme.textTheme.titleMedium?.copyWith(
                  fontWeight: FontWeight.bold,
                ),
              ),
            ),
            const SizedBox(height: 10),
            DropdownButtonFormField<String>(
              initialValue: widget.officer['status'],
              decoration: InputDecoration(
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(14),
                ),
              ),
              items: statuses.map((status) {
                return DropdownMenuItem(
                  value: status,
                  child: Text(status),
                );
              }).toList(),
              onChanged: updateStatus,
            ),
            const SizedBox(height: 18),
            Container(
              width: double.infinity,
              padding: const EdgeInsets.all(13),
              decoration: BoxDecoration(
                color: colors.surfaceContainerHighest,
                borderRadius: BorderRadius.circular(12),
              ),
              child: Text(
                'Demo mode: availability changes are temporary and are not shared with other devices.',
                style: TextStyle(
                  color: colors.onSurfaceVariant,
                  fontSize: 12,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

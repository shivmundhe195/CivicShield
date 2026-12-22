import 'package:material_ui/material_ui.dart';

import 'incident_assignment_panel.dart';

class PoliceIncidentDetailsScreen extends StatefulWidget {
  final Map<String, dynamic> incident;

  const PoliceIncidentDetailsScreen({super.key, required this.incident});

  @override
  State<PoliceIncidentDetailsScreen> createState() =>
      _PoliceIncidentDetailsScreenState();
}

class _PoliceIncidentDetailsScreenState
    extends State<PoliceIncidentDetailsScreen> {
  late String currentStatus;

  final List<String> statuses = ['Pending', 'In Progress', 'Resolved'];

  @override
  void initState() {
    super.initState();
    currentStatus = widget.incident['status'].toString();
  }

  Color get priorityColor {
    switch (widget.incident['priority'].toString()) {
      case 'Critical':
        return Colors.red;
      case 'Medium':
        return Colors.orange;
      default:
        return Colors.green;
    }
  }

  void updateStatus(String? value) {
    if (value == null || value == currentStatus) return;

    setState(() {
      currentStatus = value;
      widget.incident['status'] = value;
    });

    ScaffoldMessenger.of(
      context,
    ).showSnackBar(SnackBar(content: Text('Demo status updated to $value.')));
  }

  Widget detailRow(
    BuildContext context,
    IconData icon,
    String label,
    String value,
  ) {
    final colors = Theme.of(context).colorScheme;

    return Padding(
      padding: const EdgeInsets.only(bottom: 18),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(icon, color: colors.primary, size: 21),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  label,
                  style: TextStyle(
                    color: colors.onSurfaceVariant,
                    fontSize: 12,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  value,
                  style: TextStyle(
                    color: colors.onSurface,
                    fontWeight: FontWeight.w600,
                  ),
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
      appBar: AppBar(
        title: const Text('Incident Details'),
        backgroundColor: colors.surface,
        foregroundColor: colors.onSurface,
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              width: double.infinity,
              padding: const EdgeInsets.all(18),
              decoration: BoxDecoration(
                color: colors.primaryContainer,
                borderRadius: BorderRadius.circular(18),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    widget.incident['id'].toString(),
                    style: TextStyle(
                      color: colors.onPrimaryContainer,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  const SizedBox(height: 10),
                  Text(
                    widget.incident['title'].toString(),
                    style: theme.textTheme.headlineSmall?.copyWith(
                      color: colors.onPrimaryContainer,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 22),
            Card(
              child: Padding(
                padding: const EdgeInsets.all(18),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Incident Information',
                      style: theme.textTheme.titleMedium?.copyWith(
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                    const SizedBox(height: 22),
                    detailRow(
                      context,
                      Icons.category_outlined,
                      'Category',
                      widget.incident['category'].toString(),
                    ),
                    detailRow(
                      context,
                      Icons.location_on_outlined,
                      'Location',
                      widget.incident['location'].toString(),
                    ),
                    detailRow(
                      context,
                      Icons.priority_high_rounded,
                      'Priority',
                      widget.incident['priority'].toString(),
                    ),
                    detailRow(
                      context,
                      Icons.access_time,
                      'Reported',
                      widget.incident['time'].toString(),
                    ),
                    detailRow(
                      context,
                      Icons.info_outline,
                      'Current Status',
                      currentStatus,
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 18),
            Card(
              child: Padding(
                padding: const EdgeInsets.all(18),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Incident Description',
                      style: theme.textTheme.titleMedium?.copyWith(
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                    const SizedBox(height: 12),
                    Text(
                      widget.incident['description'].toString(),
                      style: TextStyle(
                        color: colors.onSurfaceVariant,
                        height: 1.5,
                      ),
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 22),
            IncidentAssignmentPanel(incident: widget.incident),
            const SizedBox(height: 22),
            Text(
              'Update Incident Status',
              style: theme.textTheme.titleMedium?.copyWith(
                fontWeight: FontWeight.bold,
              ),
            ),
            const SizedBox(height: 12),
            DropdownButtonFormField<String>(
              initialValue: currentStatus,
              decoration: InputDecoration(
                filled: true,
                fillColor: colors.surface,
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(14),
                ),
              ),
              items: statuses.map((status) {
                return DropdownMenuItem(value: status, child: Text(status));
              }).toList(),
              onChanged: updateStatus,
            ),
            const SizedBox(height: 20),
            Container(
              width: double.infinity,
              padding: const EdgeInsets.all(13),
              decoration: BoxDecoration(
                color: colors.surfaceContainerHighest,
                borderRadius: BorderRadius.circular(12),
              ),
              child: Text(
                'Demo mode: status changes are temporary and are not sent to a police server.',
                style: TextStyle(color: colors.onSurfaceVariant, fontSize: 12),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

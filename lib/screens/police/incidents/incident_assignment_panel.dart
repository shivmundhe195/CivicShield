import 'package:material_ui/material_ui.dart';

class IncidentAssignmentPanel extends StatefulWidget {
  final Map<String, dynamic> incident;

  const IncidentAssignmentPanel({
    super.key,
    required this.incident,
  });

  @override
  State<IncidentAssignmentPanel> createState() =>
      _IncidentAssignmentPanelState();
}

class _IncidentAssignmentPanelState
    extends State<IncidentAssignmentPanel> {
  static final Map<String, String> assignments = {};
  static final Set<String> notifiedIncidents = {};

  final List<Map<String, String>> officers = [
    {
      'name': 'Amit Sharma',
      'badge': 'MH-1001',
      'station': 'City Police Station',
    },
    {
      'name': 'Sneha Deshmukh',
      'badge': 'MH-1003',
      'station': 'City Police Station',
    },
    {
      'name': 'Priya More',
      'badge': 'MH-1005',
      'station': 'Central Police Station',
    },
  ];

  String get incidentId => widget.incident['id'].toString();

  String? get assignedBadge => assignments[incidentId];

  bool get hasNotified => notifiedIncidents.contains(incidentId);

  Map<String, String>? get assignedOfficer {
    if (assignedBadge == null) return null;

    for (final officer in officers) {
      if (officer['badge'] == assignedBadge) return officer;
    }

    return null;
  }

  void notifyAll() {
    setState(() {
      notifiedIncidents.add(incidentId);
    });

    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
        content: Text('All eligible nearby officers have been notified.'),
      ),
    );
  }

  void acceptIncident(Map<String, String> officer) {
    if (assignedBadge != null) return;

    setState(() {
      assignments[incidentId] = officer['badge']!;
    });

    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text('${officer['name']} accepted this incident.'),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;
    final assigned = assignedOfficer;

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(18),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Officer Assignment',
              style: theme.textTheme.titleMedium?.copyWith(
                fontWeight: FontWeight.bold,
              ),
            ),
            const SizedBox(height: 8),
            Text(
              'Notify all eligible nearby officers. The first officer to accept gets the assignment.',
              style: TextStyle(
                color: colors.onSurfaceVariant,
                height: 1.4,
              ),
            ),
            const SizedBox(height: 16),
            if (assigned != null) ...[
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(14),
                decoration: BoxDecoration(
                  color: colors.primaryContainer,
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Officer Assigned',
                      style: TextStyle(
                        color: colors.onPrimaryContainer,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                    const SizedBox(height: 6),
                    Text(
                      '${assigned['name']} • ${assigned['badge']}',
                      style: TextStyle(
                        color: colors.onPrimaryContainer,
                      ),
                    ),
                    Text(
                      assigned['station']!,
                      style: TextStyle(
                        color: colors.onPrimaryContainer,
                      ),
                    ),
                  ],
                ),
              ),
            ] else ...[
              SizedBox(
                width: double.infinity,
                child: FilledButton.icon(
                  onPressed: hasNotified ? null : notifyAll,
                  icon: const Icon(Icons.notifications_active_outlined),
                  label: Text(
                    hasNotified
                        ? 'Officers Notified'
                        : 'Notify All Nearby Officers',
                  ),
                ),
              ),
              const SizedBox(height: 14),
              if (hasNotified)
                ...officers.map((officer) {
                  return Container(
                    margin: const EdgeInsets.only(bottom: 10),
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      border: Border.all(color: colors.outlineVariant),
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          officer['name']!,
                          style: const TextStyle(
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          '${officer['badge']} • ${officer['station']}',
                          style: TextStyle(
                            color: colors.onSurfaceVariant,
                            fontSize: 12,
                          ),
                        ),
                        const SizedBox(height: 10),
                        SizedBox(
                          width: double.infinity,
                          child: OutlinedButton(
                            onPressed: assignedBadge == null
                                ? () => acceptIncident(officer)
                                : null,
                            child: const Text('Accept Incident'),
                          ),
                        ),
                      ],
                    ),
                  );
                }),
            ],
            const SizedBox(height: 8),
            Text(
              'Demo only: notifications and assignment are local to this app session. Real nearby matching, delivery to multiple devices, and atomic first-accept assignment require backend integration.',
              style: TextStyle(
                color: colors.onSurfaceVariant,
                fontSize: 11,
                height: 1.4,
              ),
            ),
          ],
        ),
      ),
    );
  }
}

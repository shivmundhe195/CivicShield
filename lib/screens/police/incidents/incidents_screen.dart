import 'package:material_ui/material_ui.dart';

import 'incident_details_screen.dart';

class PoliceIncidentsScreen extends StatefulWidget {
  const PoliceIncidentsScreen({super.key});

  @override
  State<PoliceIncidentsScreen> createState() =>
      _PoliceIncidentsScreenState();
}

class _PoliceIncidentsScreenState extends State<PoliceIncidentsScreen> {
  final searchController = TextEditingController();

  String selectedStatus = 'All';
  String selectedPriority = 'All';

  final List<Map<String, dynamic>> incidents = [
    {
      'id': 'CS-2026-001',
      'title': 'Road Accident',
      'description': 'Vehicle collision reported near the main city road.',
      'location': 'Main City Road',
      'priority': 'Critical',
      'status': 'Pending',
      'time': '10:30 AM',
      'category': 'Accident',
    },
    {
      'id': 'CS-2026-002',
      'title': 'Street Light Issue',
      'description': 'Street lights reported not working in the market area.',
      'location': 'Central Market',
      'priority': 'Medium',
      'status': 'In Progress',
      'time': '09:15 AM',
      'category': 'Public Infrastructure',
    },
    {
      'id': 'CS-2026-003',
      'title': 'Lost Wallet',
      'description': 'Wallet reported missing near the railway station.',
      'location': 'Railway Station',
      'priority': 'Low',
      'status': 'Resolved',
      'time': 'Yesterday',
      'category': 'Lost and Found',
    },
    {
      'id': 'CS-2026-004',
      'title': 'Suspicious Activity',
      'description': 'Unusual activity reported by a local resident.',
      'location': 'Market Street',
      'priority': 'Critical',
      'status': 'Pending',
      'time': '11:45 AM',
      'category': 'Public Safety',
    },
    {
      'id': 'CS-2026-005',
      'title': 'Noise Complaint',
      'description': 'Noise disturbance reported in a residential area.',
      'location': 'Green Park',
      'priority': 'Medium',
      'status': 'In Progress',
      'time': 'Yesterday',
      'category': 'Public Disturbance',
    },
  ];

  final List<String> statuses = [
    'All',
    'Pending',
    'In Progress',
    'Resolved',
  ];

  final List<String> priorities = [
    'All',
    'Critical',
    'Medium',
    'Low',
  ];

  @override
  void dispose() {
    searchController.dispose();
    super.dispose();
  }

  Color priorityColor(String priority) {
    switch (priority) {
      case 'Critical':
        return Colors.red;
      case 'Medium':
        return Colors.orange;
      default:
        return Colors.green;
    }
  }

  List<Map<String, dynamic>> get filteredIncidents {
    final query = searchController.text.trim().toLowerCase();

    return incidents.where((incident) {
      final matchesSearch =
          incident['id'].toString().toLowerCase().contains(query) ||
          incident['title'].toString().toLowerCase().contains(query) ||
          incident['location'].toString().toLowerCase().contains(query);

      final matchesStatus =
          selectedStatus == 'All' || incident['status'] == selectedStatus;

      final matchesPriority =
          selectedPriority == 'All' ||
          incident['priority'] == selectedPriority;

      return matchesSearch && matchesStatus && matchesPriority;
    }).toList();
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;
    final filtered = filteredIncidents;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 20, 20, 8),
          child: Text(
            'Incident Management',
            style: theme.textTheme.headlineSmall?.copyWith(
              fontWeight: FontWeight.bold,
            ),
          ),
        ),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 20),
          child: Text(
            'Search, review and manage reported incidents.',
            style: TextStyle(color: colors.onSurfaceVariant),
          ),
        ),
        Padding(
          padding: const EdgeInsets.all(20),
          child: TextField(
            controller: searchController,
            onChanged: (_) => setState(() {}),
            decoration: InputDecoration(
              hintText: 'Search ID, title or location',
              prefixIcon: const Icon(Icons.search),
              suffixIcon: searchController.text.isNotEmpty
                  ? IconButton(
                      onPressed: () {
                        searchController.clear();
                        setState(() {});
                      },
                      icon: const Icon(Icons.close),
                    )
                  : null,
              filled: true,
              fillColor: colors.surface,
              border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(14),
                borderSide: BorderSide(color: colors.outlineVariant),
              ),
              enabledBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(14),
                borderSide: BorderSide(color: colors.outlineVariant),
              ),
            ),
          ),
        ),
        SizedBox(
          height: 42,
          child: ListView(
            scrollDirection: Axis.horizontal,
            padding: const EdgeInsets.symmetric(horizontal: 16),
            children: statuses.map((status) {
              return Padding(
                padding: const EdgeInsets.symmetric(horizontal: 4),
                child: ChoiceChip(
                  label: Text(status),
                  selected: selectedStatus == status,
                  onSelected: (_) {
                    setState(() => selectedStatus = status);
                  },
                ),
              );
            }).toList(),
          ),
        ),
        const SizedBox(height: 12),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 20),
          child: Row(
            children: [
              Text(
                'Priority:',
                style: TextStyle(
                  fontWeight: FontWeight.w600,
                  color: colors.onSurface,
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: DropdownButton<String>(
                  value: selectedPriority,
                  isExpanded: true,
                  underline: const SizedBox.shrink(),
                  items: priorities.map((priority) {
                    return DropdownMenuItem(
                      value: priority,
                      child: Text(priority),
                    );
                  }).toList(),
                  onChanged: (value) {
                    if (value != null) {
                      setState(() => selectedPriority = value);
                    }
                  },
                ),
              ),
            ],
          ),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 12, 20, 10),
          child: Text(
            '${filtered.length} incidents found',
            style: theme.textTheme.titleSmall?.copyWith(
              color: colors.onSurfaceVariant,
              fontWeight: FontWeight.w600,
            ),
          ),
        ),
        Expanded(
          child: filtered.isEmpty
              ? Center(
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Icon(
                        Icons.search_off_rounded,
                        size: 55,
                        color: colors.onSurfaceVariant,
                      ),
                      const SizedBox(height: 12),
                      Text(
                        'No incidents found',
                        style: theme.textTheme.titleMedium,
                      ),
                      const SizedBox(height: 5),
                      Text(
                        'Try changing your search or filters.',
                        style: TextStyle(color: colors.onSurfaceVariant),
                      ),
                    ],
                  ),
                )
              : ListView.builder(
                  padding: const EdgeInsets.fromLTRB(20, 0, 20, 20),
                  itemCount: filtered.length + 1,
                  itemBuilder: (context, index) {
                    if (index == filtered.length) {
                      return Padding(
                        padding: const EdgeInsets.fromLTRB(0, 4, 0, 16),
                        child: Text(
                          'Demonstration records only. Changes are stored locally in this session.',
                          style: TextStyle(
                            fontSize: 11,
                            color: colors.onSurfaceVariant,
                          ),
                          textAlign: TextAlign.center,
                        ),
                      );
                    }

                    final incident = filtered[index];
                    final color = priorityColor(
                      incident['priority'].toString(),
                    );

                    return Card(
                      margin: const EdgeInsets.only(bottom: 12),
                      child: InkWell(
                        borderRadius: BorderRadius.circular(16),
                        onTap: () async {
                          await Navigator.push(
                            context,
                            MaterialPageRoute(
                              builder: (context) =>
                                  PoliceIncidentDetailsScreen(
                                incident: incident,
                              ),
                            ),
                          );

                          if (mounted) {
                            setState(() {});
                          }
                        },
                        child: Padding(
                          padding: const EdgeInsets.all(15),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Row(
                                children: [
                                  Expanded(
                                    child: Text(
                                      incident['title'].toString(),
                                      style: theme.textTheme.titleMedium
                                          ?.copyWith(
                                        fontWeight: FontWeight.bold,
                                      ),
                                    ),
                                  ),
                                  Container(
                                    padding: const EdgeInsets.symmetric(
                                      horizontal: 10,
                                      vertical: 5,
                                    ),
                                    decoration: BoxDecoration(
                                      color: color.withValues(alpha: 0.12),
                                      borderRadius: BorderRadius.circular(20),
                                    ),
                                    child: Text(
                                      incident['priority'].toString(),
                                      style: TextStyle(
                                        color: color,
                                        fontSize: 11,
                                        fontWeight: FontWeight.bold,
                                      ),
                                    ),
                                  ),
                                ],
                              ),
                              const SizedBox(height: 8),
                              Text(
                                incident['id'].toString(),
                                style: TextStyle(
                                  color: colors.primary,
                                  fontSize: 12,
                                  fontWeight: FontWeight.w600,
                                ),
                              ),
                              const SizedBox(height: 8),
                              Row(
                                children: [
                                  Icon(
                                    Icons.location_on_outlined,
                                    size: 16,
                                    color: colors.onSurfaceVariant,
                                  ),
                                  const SizedBox(width: 5),
                                  Expanded(
                                    child: Text(
                                      incident['location'].toString(),
                                      style: TextStyle(
                                        color: colors.onSurfaceVariant,
                                      ),
                                    ),
                                  ),
                                ],
                              ),
                              const SizedBox(height: 12),
                              Row(
                                mainAxisAlignment:
                                    MainAxisAlignment.spaceBetween,
                                children: [
                                  Text(
                                    incident['status'].toString(),
                                    style: TextStyle(
                                      color: colors.onSurface,
                                      fontWeight: FontWeight.w600,
                                      fontSize: 12,
                                    ),
                                  ),
                                  Row(
                                    children: [
                                      Text(
                                        incident['time'].toString(),
                                        style: TextStyle(
                                          color: colors.onSurfaceVariant,
                                          fontSize: 11,
                                        ),
                                      ),
                                      const SizedBox(width: 5),
                                      Icon(
                                        Icons.chevron_right,
                                        color: colors.onSurfaceVariant,
                                      ),
                                    ],
                                  ),
                                ],
                              ),
                            ],
                          ),
                        ),
                      ),
                    );
                  },
                ),
        ),

      ],
    );
  }
}


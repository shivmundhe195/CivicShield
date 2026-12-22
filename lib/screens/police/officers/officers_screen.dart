import 'package:material_ui/material_ui.dart';
import 'officer_details_screen.dart';

class PoliceOfficersScreen extends StatefulWidget {
  const PoliceOfficersScreen({super.key});

  @override
  State<PoliceOfficersScreen> createState() => _PoliceOfficersScreenState();
}

class _PoliceOfficersScreenState extends State<PoliceOfficersScreen> {
  final TextEditingController searchController = TextEditingController();

  String selectedFilter = 'All';

  final List<Map<String, dynamic>> officers = [
    {
      'name': 'Amit Sharma',
      'badge': 'MH-1001',
      'designation': 'Inspector',
      'station': 'City Police Station',
      'phone': 'Demo contact',
      'status': 'Available',
      'experience': '8 Years',
    },
    {
      'name': 'Rahul Patil',
      'badge': 'MH-1002',
      'designation': 'Sub Inspector',
      'station': 'Central Police Station',
      'phone': 'Demo contact',
      'status': 'Busy',
      'experience': '5 Years',
    },
    {
      'name': 'Sneha Deshmukh',
      'badge': 'MH-1003',
      'designation': 'Assistant Sub Inspector',
      'station': 'City Police Station',
      'phone': 'Demo contact',
      'status': 'Available',
      'experience': '6 Years',
    },
    {
      'name': 'Vikram Jadhav',
      'badge': 'MH-1004',
      'designation': 'Police Constable',
      'station': 'East Police Station',
      'phone': 'Demo contact',
      'status': 'Off Duty',
      'experience': '3 Years',
    },
    {
      'name': 'Priya More',
      'badge': 'MH-1005',
      'designation': 'Police Constable',
      'station': 'Central Police Station',
      'phone': 'Demo contact',
      'status': 'Available',
      'experience': '4 Years',
    },
  ];

  @override
  void dispose() {
    searchController.dispose();
    super.dispose();
  }

  Color statusColor(String status) {
    switch (status) {
      case 'Available':
        return Colors.green;
      case 'Busy':
        return Colors.orange;
      default:
        return Colors.grey;
    }
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;

    final filtered = officers.where((officer) {
      final query = searchController.text.toLowerCase();
      final matchesSearch =
          officer['name'].toString().toLowerCase().contains(query) ||
          officer['badge'].toString().toLowerCase().contains(query) ||
          officer['station'].toString().toLowerCase().contains(query);

      final matchesStatus = selectedFilter == 'All' ||
          officer['status'] == selectedFilter;

      return matchesSearch && matchesStatus;
    }).toList();

    final available = officers.where((e) => e['status'] == 'Available').length;
    final busy = officers.where((e) => e['status'] == 'Busy').length;
    final offDuty = officers.where((e) => e['status'] == 'Off Duty').length;

    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 18, 16, 8),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'Officer Management',
                style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                  fontWeight: FontWeight.bold,
                ),
              ),
              const SizedBox(height: 5),
              Text(
                'View officers and manage their availability.',
                style: TextStyle(color: colors.onSurfaceVariant),
              ),
              const SizedBox(height: 16),
              Row(
                children: [
                  Expanded(child: _summary('Available', available, Colors.green)),
                  const SizedBox(width: 8),
                  Expanded(child: _summary('Busy', busy, Colors.orange)),
                  const SizedBox(width: 8),
                  Expanded(child: _summary('Off Duty', offDuty, Colors.grey)),
                ],
              ),
              const SizedBox(height: 16),
              TextField(
                controller: searchController,
                onChanged: (_) => setState(() {}),
                decoration: InputDecoration(
                  hintText: 'Search name, badge or station',
                  prefixIcon: const Icon(Icons.search),
                  filled: true,
                  fillColor: colors.surfaceContainerHighest,
                  border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(14),
                    borderSide: BorderSide.none,
                  ),
                ),
              ),
              const SizedBox(height: 12),
              SingleChildScrollView(
                scrollDirection: Axis.horizontal,
                child: Row(
                  children: ['All', 'Available', 'Busy', 'Off Duty'].map((filter) {
                    return Padding(
                      padding: const EdgeInsets.only(right: 8),
                      child: ChoiceChip(
                        label: Text(filter),
                        selected: selectedFilter == filter,
                        onSelected: (_) {
                          setState(() => selectedFilter = filter);
                        },
                      ),
                    );
                  }).toList(),
                ),
              ),
            ],
          ),
        ),
        Expanded(
          child: filtered.isEmpty
              ? Center(
                  child: Text(
                    'No officers found.',
                    style: TextStyle(color: colors.onSurfaceVariant),
                  ),
                )
              : ListView.builder(
                  padding: const EdgeInsets.fromLTRB(16, 4, 16, 16),
                  itemCount: filtered.length,
                  itemBuilder: (context, index) {
                    final officer = filtered[index];
                    final color = statusColor(officer['status']);

                    return Card(
                      margin: const EdgeInsets.only(bottom: 12),
                      child: ListTile(
                        contentPadding: const EdgeInsets.all(12),
                        leading: CircleAvatar(
                          radius: 25,
                          backgroundColor: colors.primaryContainer,
                          child: Icon(
                            Icons.local_police,
                            color: colors.onPrimaryContainer,
                          ),
                        ),
                        title: Text(
                          officer['name'],
                          style: const TextStyle(fontWeight: FontWeight.bold),
                        ),
                        subtitle: Padding(
                          padding: const EdgeInsets.only(top: 6),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text('${officer['designation']} • ${officer['badge']}'),
                              const SizedBox(height: 4),
                              Text(officer['station']),
                              const SizedBox(height: 7),
                              Container(
                                padding: const EdgeInsets.symmetric(
                                  horizontal: 10,
                                  vertical: 4,
                                ),
                                decoration: BoxDecoration(
                                  color: color.withValues(alpha: 0.12),
                                  borderRadius: BorderRadius.circular(20),
                                ),
                                child: Text(
                                  officer['status'],
                                  style: TextStyle(
                                    color: color,
                                    fontWeight: FontWeight.w600,
                                    fontSize: 11,
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ),
                        trailing: const Icon(Icons.chevron_right),
                        onTap: () async {
                          await Navigator.push(
                            context,
                            MaterialPageRoute(
                              builder: (_) => PoliceOfficerDetailsScreen(
                                officer: officer,
                              ),
                            ),
                          );
                          if (mounted) setState(() {});
                        },
                      ),
                    );
                  },
                ),
        ),
        Padding(
          padding: const EdgeInsets.all(10),
          child: Text(
            'Demonstration officer data. Live officer records require backend integration.',
            textAlign: TextAlign.center,
            style: TextStyle(
              color: colors.onSurfaceVariant,
              fontSize: 11,
            ),
          ),
        ),
      ],
    );
  }

  Widget _summary(String title, int count, Color color) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 5),
        child: Column(
          children: [
            Text(
              '$count',
              style: TextStyle(
                fontSize: 22,
                fontWeight: FontWeight.bold,
                color: color,
              ),
            ),
            const SizedBox(height: 3),
            Text(
              title,
              style: const TextStyle(fontSize: 11),
              textAlign: TextAlign.center,
            ),
          ],
        ),
      ),
    );
  }
}

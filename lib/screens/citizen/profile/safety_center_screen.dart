import 'package:material_ui/material_ui.dart';

class SafetyCenterScreen extends StatelessWidget {
  const SafetyCenterScreen({super.key});

  void showSafetyInfo(
    BuildContext context,
    String title,
    String description,
  ) {
    final colors = Theme.of(context).colorScheme;

    showDialog(
      context: context,
      builder: (dialogContext) => AlertDialog(
        backgroundColor: colors.surface,
        title: Text(
          title,
          style: TextStyle(
            color: colors.onSurface,
            fontWeight: FontWeight.bold,
          ),
        ),
        content: SingleChildScrollView(
          child: Text(
            description,
            style: TextStyle(
              color: colors.onSurfaceVariant,
              height: 1.6,
              fontSize: 13,
            ),
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(dialogContext),
            child: const Text('Close'),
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
        title: const Text(
          'Safety Center',
          style: TextStyle(fontWeight: FontWeight.w600),
        ),
        backgroundColor: colors.surface,
        foregroundColor: colors.onSurface,
        elevation: 0,
      ),
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.all(20),
          children: [
            Container(
              padding: const EdgeInsets.all(22),
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  colors: [
                    colors.primary,
                    colors.primary.withValues(alpha: 0.75),
                  ],
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                ),
                borderRadius: BorderRadius.circular(20),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Icon(
                    Icons.shield_rounded,
                    color: Colors.white,
                    size: 45,
                  ),
                  const SizedBox(height: 15),
                  const Text(
                    'Your Safety Comes First',
                    style: TextStyle(
                      color: Colors.white,
                      fontSize: 21,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  const SizedBox(height: 9),
                  Text(
                    'Explore safety resources, emergency guidance, helpline information and useful tips to help protect yourself and your community.',
                    style: TextStyle(
                      color: Colors.white.withValues(alpha: 0.95),
                      fontSize: 13,
                      height: 1.6,
                    ),
                  ),
                ],
              ),
            ),

            const SizedBox(height: 26),

            Text(
              'Safety Resources',
              style: TextStyle(
                color: colors.onSurface,
                fontSize: 20,
                fontWeight: FontWeight.bold,
              ),
            ),

            const SizedBox(height: 6),

            Text(
              'Explore the resources available in CivicShield.',
              style: TextStyle(
                color: colors.onSurfaceVariant,
                fontSize: 13,
              ),
            ),

            const SizedBox(height: 16),

            _SafetyCard(
              icon: Icons.woman_rounded,
              title: 'Women Safety',
              subtitle:
                  'Learn about personal safety, emergency preparedness, trusted contacts and available support resources.',
              onTap: () => showSafetyInfo(
                context,
                'Women Safety',
                'Your safety and well-being are important. Here are some useful precautions:\n\n'
                    '• Keep trusted family members or friends informed about your travel plans.\n\n'
                    '• Save important emergency contact numbers on your phone.\n\n'
                    '• Avoid sharing your live location publicly.\n\n'
                    '• Be cautious when interacting with unknown people online or offline.\n\n'
                    '• If you feel unsafe, move towards a public and secure place and seek help from trusted people or appropriate authorities.\n\n'
                    'CivicShield is designed to provide reporting and safety resources. Its current SOS feature does not send real emergency alerts.',
              ),
            ),

            _SafetyCard(
              icon: Icons.sos_rounded,
              title: 'SOS & Emergency Guidance',
              subtitle:
                  'Understand emergency preparedness and the limitations of the current SOS demonstration feature.',
              onTap: () => showSafetyInfo(
                context,
                'SOS & Emergency Guidance',
                'In an actual emergency, try to remain calm and move to a safer location if possible.\n\n'
                    '• Contact the appropriate emergency service directly.\n\n'
                    '• Share your location with a trusted person when safe to do so.\n\n'
                    '• Provide clear information about your situation and location.\n\n'
                    '• Keep your phone accessible and charged whenever possible.\n\n'
                    'IMPORTANT: CivicShield is currently an academic project demonstration. Its SOS button does not call emergency services, send real alerts or dispatch police personnel. Do not rely on this demo feature during an actual emergency.',
              ),
            ),

            _SafetyCard(
              icon: Icons.call_outlined,
              title: 'Emergency Helplines',
              subtitle:
                  'View important emergency service numbers available in India.',
              onTap: () => showSafetyInfo(
                context,
                'Emergency Helplines - India',
                'Important emergency contact numbers:\n\n'
                    '112 - Integrated Emergency Response Support\n\n'
                    '100 - Police\n\n'
                    '101 - Fire Services\n\n'
                    '102 - Ambulance Services\n\n'
                    '108 - Emergency Medical Services in supported areas\n\n'
                    '1091 - Women Helpline in supported areas\n\n'
                    '1098 - Child Helpline\n\n'
                    'These numbers and service availability may vary by location and jurisdiction. For immediate emergencies, 112 is the integrated emergency number in India.',
              ),
            ),

            _SafetyCard(
              icon: Icons.health_and_safety_outlined,
              title: 'Personal Safety Tips',
              subtitle:
                  'Discover practical safety habits for daily activities, public places and travel.',
              onTap: () => showSafetyInfo(
                context,
                'Personal Safety Tips',
                'Follow these general precautions to improve your personal safety:\n\n'
                    '• Stay aware of your surroundings, especially in unfamiliar places.\n\n'
                    '• Keep emergency contacts easily accessible.\n\n'
                    '• Avoid displaying valuable belongings unnecessarily in crowded areas.\n\n'
                    '• Inform a trusted person about long journeys.\n\n'
                    '• Use well-lit and populated routes whenever possible.\n\n'
                    '• Report suspicious or dangerous situations to the appropriate authorities.\n\n'
                    'Remember that personal safety depends on the situation. Never put yourself at risk to collect evidence.',
              ),
            ),

            _SafetyCard(
              icon: Icons.security_outlined,
              title: 'Cyber Safety',
              subtitle:
                  'Learn how to protect your personal information and avoid common online threats.',
              onTap: () => showSafetyInfo(
                context,
                'Cyber Safety Tips',
                'Protect yourself while using the internet and digital services:\n\n'
                    '• Never share your password, OTP or banking PIN with anyone.\n\n'
                    '• Avoid clicking suspicious links received through messages or email.\n\n'
                    '• Use strong and unique passwords for important accounts.\n\n'
                    '• Enable two-factor authentication wherever available.\n\n'
                    '• Do not share sensitive personal information with unknown people.\n\n'
                    '• Report online fraud or cybercrime through appropriate official channels.\n\n'
                    'Stay alert when receiving unexpected payment requests or urgent messages.',
              ),
            ),

            _SafetyCard(
              icon: Icons.person_search_outlined,
              title: 'Missing Person Assistance',
              subtitle:
                  'Understand the basic information and evidence that may help when reporting a missing person.',
              onTap: () => showSafetyInfo(
                context,
                'Missing Person Assistance',
                'If someone is missing, contact the police promptly. You do not need to wait for a fixed period before reporting a missing person.\n\n'
                    'Useful information may include:\n\n'
                    '• Full name and recent photograph.\n\n'
                    '• Age and physical description.\n\n'
                    '• Last known location and time seen.\n\n'
                    '• Clothing and other identifying details.\n\n'
                    '• Relevant medical or safety information.\n\n'
                    'Share accurate information with authorized authorities. Avoid posting sensitive personal details publicly without considering the person’s privacy and safety.',
              ),
            ),

            const SizedBox(height: 25),

            Container(
              padding: const EdgeInsets.all(18),
              decoration: BoxDecoration(
                color: colors.primary.withValues(alpha: 0.08),
                borderRadius: BorderRadius.circular(16),
                border: Border.all(
                  color: colors.primary.withValues(alpha: 0.15),
                ),
              ),
              child: Column(
                children: [
                  Icon(
                    Icons.info_outline,
                    color: colors.primary,
                    size: 30,
                  ),
                  const SizedBox(height: 10),
                  Text(
                    'Important Safety Notice',
                    style: TextStyle(
                      color: colors.onSurface,
                      fontWeight: FontWeight.bold,
                      fontSize: 15,
                    ),
                  ),
                  const SizedBox(height: 8),
                  Text(
                    'CivicShield is an academic project demonstration. The safety resources are informational and do not replace professional emergency services or official police assistance. In an actual emergency, contact the appropriate emergency services directly.',
                    textAlign: TextAlign.center,
                    style: TextStyle(
                      color: colors.onSurfaceVariant,
                      fontSize: 12,
                      height: 1.6,
                    ),
                  ),
                ],
              ),
            ),

            const SizedBox(height: 20),

            Center(
              child: Text(
                'CivicShield • Safety Center',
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

class _SafetyCard extends StatelessWidget {
  final IconData icon;
  final String title;
  final String subtitle;
  final VoidCallback onTap;

  const _SafetyCard({
    required this.icon,
    required this.title,
    required this.subtitle,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;

    return Card(
      color: colors.surface,
      elevation: 0,
      margin: const EdgeInsets.only(bottom: 12),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: BorderSide(
          color: colors.outlineVariant,
        ),
      ),
      child: ListTile(
        contentPadding: const EdgeInsets.symmetric(
          horizontal: 16,
          vertical: 12,
        ),
        leading: CircleAvatar(
          radius: 23,
          backgroundColor: colors.primary.withValues(alpha: 0.12),
          child: Icon(
            icon,
            color: colors.primary,
            size: 23,
          ),
        ),
        title: Text(
          title,
          style: TextStyle(
            color: colors.onSurface,
            fontSize: 14,
            fontWeight: FontWeight.w600,
          ),
        ),
        subtitle: Padding(
          padding: const EdgeInsets.only(top: 6),
          child: Text(
            subtitle,
            style: TextStyle(
              color: colors.onSurfaceVariant,
              fontSize: 12,
              height: 1.5,
            ),
          ),
        ),
        trailing: Icon(
          Icons.arrow_forward_ios,
          size: 15,
          color: colors.onSurfaceVariant,
        ),
        onTap: onTap,
      ),
    );
  }
}
import 'package:material_ui/material_ui.dart';

class HelpSupportScreen extends StatelessWidget {
  const HelpSupportScreen({super.key});

  final List<Map<String, String>> faqs = const [
    {
      'question': 'How can I report an incident?',
      'answer': 'Reporting an incident on CivicShield is simple. Open the Home screen and tap on Report an Incident. Select the appropriate incident category, enter a clear title and detailed description, provide the incident date and location, and attach photos or videos if available. Review all the information carefully before submitting your report. After submission, you will be able to track its progress using your report reference number.',
    },
    {
      'question': 'How can I track my submitted report?',
      'answer': 'You can track your reports through the My Reports section available in the bottom navigation bar. This section displays your submitted reports along with their current status, such as Submitted, Under Review, Assigned, In Progress, Resolved, or Rejected. Tap on any report to view its details and status timeline. Live status updates will become available after backend integration.',
    },
    {
      'question': 'Can I report an incident anonymously?',
      'answer': 'Yes, CivicShield provides an anonymous reporting option. While creating an incident report, you can enable the anonymous reporting switch. This option is designed for citizens who may not feel comfortable sharing their identity. However, anonymous reporting may limit the ability of authorized personnel to contact you for additional information. The final privacy and identity-handling process will depend on backend implementation.',
    },
    {
      'question': 'How many emergency contacts can I add?',
      'answer': 'You can add a maximum of five trusted emergency contacts to your CivicShield profile. For each contact, you can enter their full name, mobile number, and relationship with you. You can also edit or delete existing contacts whenever required. Choose people you trust and keep their contact information updated. Currently, contacts are stored temporarily in the app and will be connected to the database later.',
    },
    {
      'question': 'Does the SOS button automatically contact the police?',
      'answer': 'The current CivicShield version is an academic project demonstration. Pressing the SOS button does not send a real emergency alert, make a phone call, or dispatch police personnel. Real emergency communication requires authorized integration with appropriate emergency services. If you are facing an actual emergency, contact the appropriate local emergency services directly instead of relying on this demo feature.',
    },
    {
      'question': 'Can I upload photos and videos with my report?',
      'answer': 'Yes, you can attach supporting photos and videos while submitting an incident report. Visual evidence can help explain the incident and provide additional context to authorized reviewers. Upload only relevant files that you are legally allowed to share. Avoid uploading unrelated personal information or sensitive material. The current app supports selecting evidence, while permanent and secure file storage will require backend integration.',
    },
    {
      'question': 'Can I edit or withdraw a submitted report?',
      'answer': 'If you need to correct information or no longer want to continue with a submitted report, you may need to request a withdrawal or correction. Such requests may require review by authorized personnel depending on the report status. CivicShield is planned to support report withdrawal requests, but the actual approval process and permissions will be implemented through the backend.',
    },
    {
      'question': 'Why is my report still Under Review?',
      'answer': 'The Under Review status means that your submitted report is awaiting examination by the authorized team. The team may need to verify the information, review uploaded evidence, or collect additional details before proceeding. Please keep your report reference number safe so that you can identify your report when seeking assistance. Status updates will be displayed as the report progresses through the system.',
    },
    {
      'question': 'What does Assigned status mean?',
      'answer': 'Assigned means that the report has been allocated to an authorized police officer or responsible team for further handling. The assigned personnel can review the incident details and take appropriate action according to their responsibilities. Assignment and officer information will be displayed when the relevant backend functionality is implemented.',
    },
    {
      'question': 'Is my personal information safe?',
      'answer': 'CivicShield is designed with privacy and information security in mind. Personal details, contact information, incident locations, and uploaded evidence should only be accessible to authorized users for legitimate purposes. Never share your account password or OTP with anyone. Secure authentication, access control, encrypted communication, and protected data storage will be implemented and tested during backend development.',
    },
    {
      'question': 'Can I use CivicShield in different languages?',
      'answer': 'CivicShield is planned to support English, Hindi, and Marathi to make the platform accessible to citizens from different language backgrounds. The goal is to allow users to understand the reporting process, navigate the application, and communicate incident information comfortably. Complete language selection and translation functionality will be implemented as part of the language module.',
    },
    {
      'question': 'What should I do if the application is not working?',
      'answer': 'If you experience an application problem, first check your internet connection and try reopening the application. Make sure that you are using the latest available version. If the problem continues, use the Report a Technical Issue option in this Help & Support section. Include a clear description of the problem so that the technical team can understand and investigate it. Technical issue submission will be connected to the backend later.',
    },
  ];

  void showInfo(BuildContext context, String title, String message) {
    showDialog(
      context: context,
      builder: (dialogContext) => AlertDialog(
        backgroundColor: Theme.of(context).colorScheme.surface,
        title: Text(
          title,
          style: TextStyle(
            color: Theme.of(context).colorScheme.onSurface,
            fontWeight: FontWeight.bold,
          ),
        ),
        content: Text(
          message,
          style: TextStyle(
            color: Theme.of(context).colorScheme.onSurfaceVariant,
            height: 1.5,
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
          'Help & Support',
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
              width: double.infinity,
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
                    Icons.support_agent,
                    color: Colors.white,
                    size: 45,
                  ),
                  const SizedBox(height: 16),
                  const Text(
                    'How can we help you?',
                    style: TextStyle(
                      color: Colors.white,
                      fontSize: 22,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  const SizedBox(height: 9),
                  Text(
                    'Welcome to the CivicShield Help Center. Find answers to common questions, understand application features, and learn how to get assistance whenever you need it.',
                    style: TextStyle(
                      color: Colors.white.withValues(alpha: 0.95),
                      fontSize: 13,
                      height: 1.6,
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 28),
            Text(
              'Support Options',
              style: TextStyle(
                color: colors.onSurface,
                fontSize: 20,
                fontWeight: FontWeight.bold,
              ),
            ),
            const SizedBox(height: 6),
            Text(
              'Choose the option that best matches the help you need.',
              style: TextStyle(color: colors.onSurfaceVariant, fontSize: 13),
            ),
            const SizedBox(height: 16),
            _SupportCard(
              icon: Icons.email_outlined,
              title: 'Contact Support',
              subtitle: 'Need help with your account, incident report, or application features? Get guidance for your questions and difficulties.',
              onTap: () => showInfo(
                context,
                'Contact Support',
                'Our support system is planned to help users with account-related questions, incident reporting difficulties, application navigation, and general queries. You will be able to contact the support team through an official support channel after backend integration.',
              ),
            ),
            _SupportCard(
              icon: Icons.bug_report_outlined,
              title: 'Report a Technical Issue',
              subtitle: 'Experiencing errors, loading problems, or difficulty uploading evidence? Report the technical problem.',
              onTap: () => showInfo(
                context,
                'Report a Technical Issue',
                'If CivicShield is not working as expected, you can describe the issue so that the technical team can investigate it. Include details such as what you were trying to do, what happened, and when the problem occurred. Technical issue submission will be connected to the backend later.',
              ),
            ),
            _SupportCard(
              icon: Icons.info_outline,
              title: 'About CivicShield',
              subtitle: 'Learn about the platform, its purpose, citizen services, and how incident reporting works.',
              onTap: () => showInfo(
                context,
                'About CivicShield',
                'CivicShield is a Citizen Incident Reporting and Response Tracking System. It is designed to provide citizens with a platform to report incidents, submit supporting evidence, track report progress, and receive updates. The platform aims to improve communication, transparency, and community safety.',
              ),
            ),
            _SupportCard(
              icon: Icons.privacy_tip_outlined,
              title: 'Privacy & Safety',
              subtitle: 'Understand how personal information, contact details, location data, and uploaded evidence should be protected.',
              onTap: () => showInfo(
                context,
                'Privacy & Safety',
                'Your personal information and safety matter. CivicShield is designed to restrict sensitive information to authorized users and legitimate purposes. Always use a strong password, never share your OTP, and upload only relevant evidence. Actual privacy policies and security controls must be implemented and verified before real-world deployment.',
              ),
            ),
            const SizedBox(height: 28),
            Text(
              'Frequently Asked Questions',
              style: TextStyle(
                color: colors.onSurface,
                fontSize: 20,
                fontWeight: FontWeight.bold,
              ),
            ),
            const SizedBox(height: 6),
            Text(
              'Find simple explanations for common questions about using CivicShield.',
              style: TextStyle(color: colors.onSurfaceVariant, fontSize: 13),
            ),
            const SizedBox(height: 16),
            ...faqs.map(
              (faq) => Card(
                color: colors.surface,
                elevation: 0,
                margin: const EdgeInsets.only(bottom: 11),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(15),
                  side: BorderSide(color: colors.outlineVariant),
                ),
                child: ExpansionTile(
                  iconColor: colors.primary,
                  collapsedIconColor: colors.onSurfaceVariant,
                  tilePadding: const EdgeInsets.symmetric(
                    horizontal: 16,
                    vertical: 5,
                  ),
                  childrenPadding: const EdgeInsets.fromLTRB(16, 0, 16, 18),
                  title: Text(
                    faq['question']!,
                    style: TextStyle(
                      color: colors.onSurface,
                      fontSize: 14,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                  children: [
                    Align(
                      alignment: Alignment.centerLeft,
                      child: Text(
                        faq['answer']!,
                        style: TextStyle(
                          color: colors.onSurfaceVariant,
                          fontSize: 13,
                          height: 1.7,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 20),
            Container(
              padding: const EdgeInsets.all(18),
              decoration: BoxDecoration(
                color: colors.primary.withValues(alpha: 0.08),
                borderRadius: BorderRadius.circular(16),
              ),
              child: Column(
                children: [
                  Icon(Icons.favorite_outline, color: colors.primary, size: 28),
                  const SizedBox(height: 10),
                  Text(
                    'Your Safety Matters',
                    style: TextStyle(
                      color: colors.onSurface,
                      fontWeight: FontWeight.bold,
                      fontSize: 16,
                    ),
                  ),
                  const SizedBox(height: 6),
                  Text(
                    'CivicShield aims to make incident reporting easier and help build safer communities. Thank you for being a responsible citizen.',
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
                'CivicShield • Help Center',
                style: TextStyle(color: colors.onSurfaceVariant, fontSize: 12),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _SupportCard extends StatelessWidget {
  final IconData icon;
  final String title;
  final String subtitle;
  final VoidCallback onTap;

  const _SupportCard({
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
        side: BorderSide(color: colors.outlineVariant),
      ),
      child: ListTile(
        contentPadding: const EdgeInsets.symmetric(
          horizontal: 16,
          vertical: 12,
        ),
        leading: CircleAvatar(
          radius: 23,
          backgroundColor: colors.primary.withValues(alpha: 0.12),
          child: Icon(icon, color: colors.primary, size: 23),
        ),
        title: Text(
          title,
          style: TextStyle(
            color: colors.onSurface,
            fontWeight: FontWeight.w600,
            fontSize: 14,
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

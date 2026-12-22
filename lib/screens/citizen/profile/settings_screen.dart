import 'package:material_ui/material_ui.dart';

class SettingsScreen extends StatefulWidget {
  const SettingsScreen({super.key});

  @override
  State<SettingsScreen> createState() => _SettingsScreenState();
}

class _SettingsScreenState extends State<SettingsScreen> {
  String selectedLanguage = 'English';

  bool pushNotifications = true;
  bool emailNotifications = true;
  bool smsNotifications = false;
  bool locationInformation = true;

  void showInformation(String title, String message) {
    showDialog(
      context: context,
      builder: (dialogContext) => AlertDialog(
        backgroundColor: Theme.of(context).colorScheme.surface,
        title: Text(title),
        content: Text(message),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(dialogContext),
            child: const Text('Close'),
          ),
        ],
      ),
    );
  }

  void showLanguageDialog() {
    final languages = ['English', 'Hindi', 'Marathi'];

    showDialog(
      context: context,
      builder: (dialogContext) => AlertDialog(
        backgroundColor: Theme.of(context).colorScheme.surface,
        title: const Text('Select Language'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: languages.map((language) {
            return RadioListTile<String>(
              value: language,
              groupValue: selectedLanguage,
              title: Text(language),
              onChanged: (value) {
                if (value != null) {
                  setState(() {
                    selectedLanguage = value;
                  });
                  Navigator.pop(dialogContext);

                  ScaffoldMessenger.of(context).showSnackBar(
                    SnackBar(
                      content: Text(
                        '$value selected. Complete language translation will be available later.',
                      ),
                    ),
                  );
                }
              },
            );
          }).toList(),
        ),
      ),
    );
  }

  Widget buildSectionTitle(String title) {
    return Padding(
      padding: const EdgeInsets.only(top: 24, bottom: 12),
      child: Text(
        title,
        style: TextStyle(
          color: Theme.of(context).colorScheme.primary,
          fontSize: 15,
          fontWeight: FontWeight.bold,
        ),
      ),
    );
  }

  Widget buildSettingsCard(List<Widget> children) {
    final colors = Theme.of(context).colorScheme;

    return Material(
      color: colors.surface,
      borderRadius: BorderRadius.circular(16),
      clipBehavior: Clip.antiAlias,
      child: Container(
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: colors.outlineVariant),
        ),
        child: Column(children: children),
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
          'Settings',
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
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                color: colors.primary.withValues(alpha: 0.10),
                borderRadius: BorderRadius.circular(18),
              ),
              child: Row(
                children: [
                  Icon(
                    Icons.settings_outlined,
                    color: colors.primary,
                    size: 38,
                  ),
                  const SizedBox(width: 14),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Personalize Your Experience',
                          style: TextStyle(
                            color: colors.onSurface,
                            fontWeight: FontWeight.bold,
                            fontSize: 16,
                          ),
                        ),
                        const SizedBox(height: 6),
                        Text(
                          'Manage your language, notifications, privacy preferences and application information.',
                          style: TextStyle(
                            color: colors.onSurfaceVariant,
                            fontSize: 12,
                            height: 1.5,
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),

            buildSectionTitle('GENERAL SETTINGS'),

            buildSettingsCard([
              ListTile(
                leading: Icon(Icons.language, color: colors.primary),
                title: const Text('Language'),
                subtitle: Text(
                  'Choose your preferred application language: $selectedLanguage',
                ),
                trailing: const Icon(Icons.chevron_right),
                onTap: showLanguageDialog,
              ),
            ]),

            buildSectionTitle('NOTIFICATION PREFERENCES'),

            buildSettingsCard([
              SwitchListTile(
                secondary: Icon(
                  Icons.notifications_active_outlined,
                  color: colors.primary,
                ),
                title: const Text('Push Notifications'),
                subtitle: const Text(
                  'Receive alerts about report status and important updates.',
                ),
                value: pushNotifications,
                activeThumbColor: colors.primary,
                onChanged: (value) {
                  setState(() {
                    pushNotifications = value;
                  });
                },
              ),
              Divider(height: 1, color: colors.outlineVariant),
              SwitchListTile(
                secondary: Icon(Icons.email_outlined, color: colors.primary),
                title: const Text('Email Notifications'),
                subtitle: const Text(
                  'Receive report updates and important information through email.',
                ),
                value: emailNotifications,
                activeThumbColor: colors.primary,
                onChanged: (value) {
                  setState(() {
                    emailNotifications = value;
                  });
                },
              ),
              Divider(height: 1, color: colors.outlineVariant),
              SwitchListTile(
                secondary: Icon(Icons.sms_outlined, color: colors.primary),
                title: const Text('SMS Notifications'),
                subtitle: const Text(
                  'Receive important notifications through text messages.',
                ),
                value: smsNotifications,
                activeThumbColor: colors.primary,
                onChanged: (value) {
                  setState(() {
                    smsNotifications = value;
                  });
                },
              ),
            ]),

            buildSectionTitle('PRIVACY & LOCATION'),

            buildSettingsCard([
              ListTile(
                leading: Icon(
                  Icons.privacy_tip_outlined,
                  color: colors.primary,
                ),
                title: const Text('Privacy Settings'),
                subtitle: const Text(
                  'Understand how your personal information should be protected.',
                ),
                trailing: const Icon(Icons.chevron_right),
                onTap: () {
                  showInformation(
                    'Privacy Settings',
                    'CivicShield is designed to protect personal information and sensitive incident details. Access controls, secure authentication and data protection measures will be implemented during backend development.',
                  );
                },
              ),
              Divider(height: 1, color: colors.outlineVariant),
              SwitchListTile(
                secondary: Icon(
                  Icons.location_on_outlined,
                  color: colors.primary,
                ),
                title: const Text('Location Information'),
                subtitle: const Text(
                  'Preference for using location information in incident reporting.',
                ),
                value: locationInformation,
                activeThumbColor: colors.primary,
                onChanged: (value) {
                  setState(() {
                    locationInformation = value;
                  });

                  showInformation(
                    'Location Preference',
                    'This is currently a demonstration setting. Changing it does not grant or revoke your device location permission. Manage actual location access through your phone settings.',
                  );
                },
              ),
            ]),

            buildSectionTitle('APPLICATION INFORMATION'),

            buildSettingsCard([
              ListTile(
                leading: Icon(Icons.info_outline, color: colors.primary),
                title: const Text('App Version'),
                subtitle: const Text('CivicShield Version 1.0.0'),
                trailing: const Icon(Icons.chevron_right),
                onTap: () {
                  showInformation(
                    'Application Version',
                    'CivicShield\nVersion: 1.0.0\n\nThis is the academic project demonstration version.',
                  );
                },
              ),
              Divider(height: 1, color: colors.outlineVariant),
              ListTile(
                leading: Icon(
                  Icons.description_outlined,
                  color: colors.primary,
                ),
                title: const Text('Terms & Conditions'),
                subtitle: const Text('Read the terms for using CivicShield.'),
                trailing: const Icon(Icons.chevron_right),
                onTap: () {
                  showInformation(
                    'Terms & Conditions',
                    'CivicShield is an academic project demonstration. Information submitted through the current demo is not transmitted to real police authorities. Actual terms and conditions will be provided before production deployment.',
                  );
                },
              ),
            ]),

            const SizedBox(height: 25),

            Center(
              child: Text(
                'CivicShield • Version 1.0.0',
                style: TextStyle(color: colors.onSurfaceVariant, fontSize: 12),
              ),
            ),

            const SizedBox(height: 15),
          ],
        ),
      ),
    );
  }
}

import 'package:material_ui/material_ui.dart';
import 'core/theme/app_theme.dart';
import 'core/theme/theme_controller.dart';
import 'screens/splash/splash_screen.dart';
import 'screens/auth/login/login_screen.dart';
import 'screens/citizen/dashboard/citizen_dashboard_screen.dart';
import 'screens/police/dashboard/police_dashboard_screen.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await themeController.loadTheme();
  runApp(const CivicShieldApp());
}

class CivicShieldApp extends StatelessWidget {
  const CivicShieldApp({super.key});

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: themeController,
      builder: (context, child) {
        return MaterialApp(
          title: 'CivicShield',
          debugShowCheckedModeBanner: false,
          theme: AppTheme.lightTheme,
          darkTheme: AppTheme.darkTheme,
          themeMode: themeController.themeMode,
          initialRoute: '/',
          routes: {
            '/': (context) => const SplashScreen(),
            '/login': (context) => const LoginScreen(),
            '/citizen-dashboard': (context) =>
                const CitizenDashboardScreen(),
            '/police-dashboard': (context) =>
                const PoliceDashboardScreen(),
          },
        );
      },
    );
  }
}

import 'package:flutter_test/flutter_test.dart';
import 'package:civicshield/main.dart';

void main() {
  testWidgets('CivicShield app launches successfully', (WidgetTester tester) async {
    await tester.pumpWidget(const CivicShieldApp());

    expect(find.text('CivicShield'), findsWidgets);

    await tester.pump(const Duration(seconds: 3));
    await tester.pumpAndSettle();
  });
}
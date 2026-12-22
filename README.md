# 🛡️ CivicShield
### Citizen Incident Reporting and Response Tracking System

CivicShield is a smart citizen safety and incident reporting platform designed to improve communication between citizens and law enforcement agencies through digital reporting, incident tracking, and intelligent assistance.

The platform aims to make incident reporting more accessible, transparent, and efficient.

## 🎯 Project Objectives

- Simplify incident reporting for citizens.
- Improve communication between citizens and police.
- Enable transparent incident status tracking.
- Support emergency and community safety features.
- Use AI to assist with incident classification and analysis.
- Improve incident response coordination.

## 👥 User Modules

### 1. Citizen Module
- Citizen registration and login.
- Incident reporting.
- Anonymous reporting option.
- Evidence upload through images and videos.
- Incident status tracking.
- Emergency contacts management.
- Notifications.
- Safety center and emergency guidance.
- SOS interface.

### 2. Police Module
- Secure police authentication.
- Incident dashboard.
- Incident assignment and management.
- Evidence review.
- Incident status updates.
- Response-time monitoring.
- Case history and internal notes.

### 3. Admin Module
- Police account verification.
- User and station management.
- Incident monitoring.
- Performance analytics.
- Complaint management.
- Audit logs and role management.

## 🤖 AI-Assisted Features

- Incident classification suggestions.
- Priority recommendations.
- Duplicate incident detection.
- Voice-to-text assistance.
- Incident summarization.
- Language translation.
- Suspicious pattern identification.

AI will provide assistance and recommendations. Final decisions remain with authorized human personnel.

## 🗺️ Additional Features

- GPS-based incident location.
- Nearby police station information.
- Live incident map.
- Community safety announcements.
- Women Safety Mode.
- Missing Person module.
- Lost and Found module.
- Emergency notifications.

## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Citizen & Police Mobile App | Flutter |
| Admin Dashboard | React |
| Backend | Java, Spring Boot |
| Database | MySQL 8 |
| Authentication | Spring Security, JWT |
| Password Security | BCrypt |
| Version Control | Git and GitHub |

## 📱 Mobile Application

The Flutter application is being developed with:

- Modern Royal Purple and Lavender design.
- Light and Dark themes.
- Responsive user interface.
- Role-based navigation.
- Citizen and Police modules.

## 📂 Project Structure

```text
civicshield/
├── android/
├── ios/
├── lib/
│   ├── core/
│   │   ├── constants/
│   │   ├── theme/
│   │   └── utils/
│   ├── models/
│   ├── routes/
│   ├── screens/
│   │   ├── auth/
│   │   ├── splash/
│   │   ├── citizen/
│   │   └── police/
│   ├── services/
│   └── widgets/
├── test/
├── web/
├── windows/
├── pubspec.yaml
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Flutter SDK
- Dart SDK
- Android Studio or Visual Studio Code
- Git

### Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

Navigate to the project:

```bash
cd civicshield
```

Install dependencies:

```bash
flutter pub get
```

Check connected devices:

```bash
flutter devices
```

Run the application:

```bash
flutter run
```

## 🔐 Security and Privacy

CivicShield is designed with security and privacy considerations:

- Secure authentication architecture.
- Password hashing using BCrypt.
- Role-based access control.
- Restricted access to sensitive incident information.
- Privacy-conscious location handling.
- Human oversight for AI-assisted recommendations.

## 📌 Development Status

**Current Phase:** Flutter Mobile Application Development

Completed UI modules include:

- Splash and onboarding.
- Authentication screens.
- Citizen registration.
- Police registration.
- Forgot password flow.
- Citizen dashboard.
- Incident reporting interface.
- My Reports and report details.
- Notifications.
- Citizen profile and settings.
- Emergency contacts.
- Safety Center.

Backend integration, live authentication, persistent database operations, and real emergency-service integration are pending.

Features currently operating as UI demonstrations should not be considered connected to real police dispatch or emergency services.

## ⚠️ Disclaimer

CivicShield is an academic software development project. It is not an official government or police application. Demonstration features do not send real emergency alerts or dispatch police personnel.

## 👨‍💻 Project

**Project Name:** CivicShield  
**Project Type:** Citizen Safety and Incident Reporting System  
**Platform:** Android / Flutter Mobile Application

---

*Building a safer and more connected community through technology.*
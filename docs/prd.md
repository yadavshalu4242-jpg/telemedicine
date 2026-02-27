# GraminSeva Telemedicine App Requirements Document

## 1. Application Overview

### 1.1 Application Name
GraminSeva

### 1.2 Application Description
A web-based telemedicine application prototype designed for rural healthcare access in low-connectivity areas like Maharashtra villages. The app targets illiterate farmers and ASHA workers using basic smartphones/browsers, providing voice-enabled medical consultation, offline symptom checking, AR-based self-diagnosis, and multi-language support for Hindi, Marathi, and English. The application supports role-based access for doctors, patients, and administrators.

### 1.3 Target Users
- Illiterate farmers in rural Maharashtra villages (Patients)
- ASHA workers (community health workers)
- Doctors providing telemedicine services
- System administrators managing the platform
- Users with basic smartphones/browsers in low-connectivity areas

## 2. Core Features

### 2.1 Role-Based Registration and Login
- User role selection: Doctor, Patient, Admin
- Role-specific registration forms:
  - Patient: Phone number, basic profile information
  - Doctor: Phone number, medical license number, specialization, credentials
  - Admin: Phone number, admin credentials, authorization code
- OTP-based authentication for all roles
- Firebase Authentication integration
- Role-based profile creation
- Login page with phone number input and role selection
- Password reset functionality
- Role-based dashboard redirection after login

### 2.2 Voice Consult
- Real-time Hindi/Marathi voice calls
- Web Speech API for live transcription
- Mock WebRTC call functionality
- Chatbot fallback when call unavailable

### 2.3 Offline Symptoms Checker
- Service Worker + IndexedDB for offline functionality
- ML-based symptom analysis for fever, malaria, dengue
- Local data sync when connection restored
- Voice and form input options

### 2.4 QR-Based e-Prescription
- QR code generation using qrcode.js
- QR code scanner functionality
- Google Maps API integration for nearest pharmacy location
- WhatsApp Web sharing capability

### 2.5 AR Self-Diagnosis
- WebXR/JSAR.co.uk for camera-based guidance
- Wound and ulcer visual assessment
- AR overlay instructions (point at wound)
- Severity heatmap visualization

### 2.6 Low Bandwidth Mode
- PWA with offline-first architecture
- Image optimization (80% compression toggle)
- Lazy loading implementation
- Animation removal in low-bandwidth mode

### 2.7 Multi-Language Support
- i18next integration for Hindi, Marathi, English
- Voice-based language detection
- Speech recognition for local dialects

### 2.8 Doc Chatbot
- WebSocket connection
- OpenAI/Groq API integration
- Local dialect triage support
- Voice and text input/output
- Fixed sidebar interface with example: डॉक्टर जी, पेट दर्द हो रहा

### 2.9 Role-Based Access Control
- Patient dashboard: Access to consultations, symptom checker, AR diagnosis, prescriptions
- Doctor dashboard: View patient consultations, manage prescriptions, consultation history
- Admin dashboard: User management, system monitoring, analytics, role assignment

## 3. Application Flow

### 3.1 User Journey
1. Splash screen
2. Role selection page (Doctor/Patient/Admin)
3. Registration/Login page (role-specific)
4. Voice language selection (Hindi/Marathi/English)
5. Role-based dashboard:
   - Patient: Voice symptom search bar, outbreak alerts, consultation history
   - Doctor: Patient queue, consultation requests, prescription management
   - Admin: System overview, user management, analytics
6. Feature access:
   - Voice Consult: Mic activation → live transcription → call/chatbot
   - Offline Checker: Symptom input → ML prediction → IndexedDB storage
   - AR Diagnosis: Camera permission → WebXR overlay → severity assessment
   - Post-consult: QR prescription generation → scan/share
7. Low-bandwidth mode toggle available throughout
8. Chatbot accessible via fixed sidebar

## 4. Pages and Screens

### 4.1 Page Structure (13 key pages)

#### 4.1.1 /role-selection
- Role selection interface (Doctor/Patient/Admin)
- Visual icons for each role
- Role description

#### 4.1.2 /register
- Role-specific registration forms
- Phone number input
- OTP verification
- Role-based additional fields:
  - Patient: Basic profile information, language preference
  - Doctor: Medical license number, specialization, credentials upload
  - Admin: Authorization code, admin credentials

#### 4.1.3 /login
- Role selection dropdown
- Phone number input
- OTP verification
- Password reset option
- Remember me functionality

#### 4.1.4 / (Onboarding)
- Features carousel
- Permissions request (camera, microphone, location)

#### 4.1.5 /dashboard/patient
- Voice search bar
- Recent consultations list
- Weather and outbreak alerts
- Quick access to symptom checker and AR diagnosis

#### 4.1.6 /dashboard/doctor
- Patient consultation queue
- Active consultation requests
- Prescription management
- Consultation history

#### 4.1.7 /dashboard/admin
- User management interface
- System analytics and monitoring
- Role assignment tools
- Platform statistics

#### 4.1.8 /voice-consult
- Microphone recording interface
- Live transcript display
- Call button
- Chatbot fallback option

#### 4.1.9 /symptom-checker
- Offline symptom input form
- Voice input option
- ML analysis results with pie chart visualization

#### 4.1.10 /ar-diagnosis
- WebXR camera view
- AR overlay guidance
- Severity heatmap display

#### 4.1.11 /prescription
- QR code generator
- QR code scanner
- Pharmacy location map (Google Maps API)
- WhatsApp sharing option

#### 4.1.12 /chatbot
- Chat UI with voice bubbles
- Voice and text input
- Local dialect support

#### 4.1.13 /profile
- Language toggle (Hindi/Marathi/English)
- Bandwidth mode settings
- Mock ABDM integration
- User information display
- Role-specific profile fields

## 5. Technical Architecture

### 5.1 Code Structure
```
graminseva/
├── app/                 # Next.js 14 app router
│   ├── layout.tsx
│   ├── page.tsx         # Landing/Role selection
│   ├── register/page.tsx
│   ├── login/page.tsx
│   ├── dashboard/
│   │   ├── patient/page.tsx
│   │   ├── doctor/page.tsx
│   │   └── admin/page.tsx
│   ├── voice-consult/page.tsx
│   ├── symptom-checker/page.tsx
│   ├── ar-diagnosis/page.tsx
│   ├── chatbot/page.tsx
│   └── globals.css      # Tailwind + custom
├── components/          # Reusable UI
│   ├── AuthForm.tsx
│   ├── RoleSelector.tsx
│   ├── VoiceRecorder.tsx
│   ├── SymptomChecker.tsx
│   ├── ARViewer.tsx
│   ├── QRGenerator.tsx
│   └── ChatbotUI.tsx
├── lib/                 # Utils
│   ├── auth.js          # Firebase Auth + Role management
│   ├── tensorflow.js    # Offline ML models
│   ├── speech.js        # Web Speech API
│   ├── rbac.js          # Role-based access control
│   └── i18n.js          # Multi-lang
├── public/              # Assets
│   ├── manifest.json    # PWA
│   ├── sw.js            # Service Worker
│   └── icons/           # App icons
├── tailwind.config.js
├── next.config.js
├── firebase.json
└── README.md            # Hackathon setup
```

### 5.2 Technology Stack
- Frontend Framework: React with Next.js 14 App Router
- Styling: TailwindCSS (rural green theme, Material-UI inspired)
- Backend Services: Firebase (authentication, Firestore, offline support, role management)
- Machine Learning: TensorFlow.js for browser-based ML
- Voice Processing: Web Speech API
- QR Code: QRCode.js
- AR Functionality: WebXR, JSAR.co.uk
- Internationalization: i18next
- Real-time Communication: WebSocket
- AI Integration: OpenAI/Groq API
- PWA: Service Worker, manifest.json
- Access Control: Custom RBAC implementation

### 5.3 Key Dependencies
```json
{
  \"dependencies\": [
    \"next\", \"react\", \"react-dom\",
    \"tailwindcss\", \"autoprefixer\",
    \"firebase\", \"qrcode\",
    \"@tensorflow/tfjs\", 
    \"i18next\", \"react-i18next\",
    \"webxr-engine\", \"three\"
  ]
}
```

## 6. Design Requirements

### 6.1 Visual Design
- Rural green theme
- Material-UI inspired components
- Dark mode support
- Mobile-first responsive design
- Role-specific color coding for dashboards

### 6.2 Accessibility
- Voice-first interface for illiterate users
- Large touch targets for basic smartphones
- High contrast for outdoor visibility
- Offline-first architecture for low connectivity

## 7. Development Timeline
- MVP-ready target: 2 days
- Hackathon demo prototype

## 8. Special Considerations

### 8.1 Low Connectivity Optimization
- Service Worker for offline functionality
- IndexedDB for local data storage
- Image compression (80% in low-bandwidth mode)
- Lazy loading implementation
- Offline-first PWA architecture

### 8.2 Localization
- Primary languages: Hindi, Marathi, English
- Voice-based language detection
- Local dialect support in chatbot

### 8.3 Privacy and Security
- Camera and microphone permissions handling
- Local data storage with IndexedDB
- Firebase authentication with OTP verification
- Role-based access control (RBAC)
- Secure role verification and authorization
- ABDM (Ayushman Bharat Digital Mission) mock integration
- Secure user data handling
- Doctor credential verification
- Admin authorization code validation

## 9. Feature Implementation Requirements

All features listed in Section 2 (Core Features) must be fully functional:
- Role-Based Registration and Login system with OTP verification for Doctor, Patient, and Admin
- Voice Consult with real-time transcription and call functionality
- Offline Symptoms Checker with ML-based analysis
- QR-Based e-Prescription with generation and scanning
- AR Self-Diagnosis with camera-based guidance
- Low Bandwidth Mode with optimization features
- Multi-Language Support across all interfaces
- Doc Chatbot with voice and text capabilities
- Role-Based Access Control with separate dashboards for each user type
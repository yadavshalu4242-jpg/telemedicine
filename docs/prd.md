# GraminSeva Telemedicine App Requirements Document

## 1. Application Overview

### 1.1 Application Name
GraminSeva

### 1.2 Application Description
A web-based telemedicine application prototype designed for rural healthcare access in low-connectivity areas like Maharashtra villages. The app targets illiterate farmers and ASHA workers using basic smartphones/browsers, providing voice-enabled medical consultation, offline symptom checking, AR-based self-diagnosis, and multi-language support for Hindi, Marathi, and English.

### 1.3 Target Users
- Illiterate farmers in rural Maharashtra villages
- ASHA workers (community health workers)
- Users with basic smartphones/browsers in low-connectivity areas

## 2. Core Features

### 2.1 Voice Consult
- Real-time Hindi/Marathi voice calls
- Web Speech API for live transcription
- Mock WebRTC call functionality
- Chatbot fallback when call unavailable

### 2.2 Offline Symptoms Checker
- Service Worker + IndexedDB for offline functionality
- ML-based symptom analysis for fever, malaria, dengue
- Local data sync when connection restored
- Voice and form input options

### 2.3 QR-Based e-Prescription
- QR code generation using qrcode.js
- QR code scanner functionality
- Google Maps API integration for nearest pharmacy location
- WhatsApp Web sharing capability

### 2.4 AR Self-Diagnosis
- WebXR/JSAR.co.uk for camera-based guidance
- Wound and ulcer visual assessment
- AR overlay instructions (point at wound)
- Severity heatmap visualization

### 2.5 Low Bandwidth Mode
- PWA with offline-first architecture
- Image optimization (80% compression toggle)
- Lazy loading implementation
- Animation removal in low-bandwidth mode

### 2.6 Multi-Language Support
- i18next integration for Hindi, Marathi, English
- Voice-based language detection
- Speech recognition for local dialects

### 2.7 Doc Chatbot
- WebSocket connection
- OpenAI/Groq API integration
- Local dialect triage support
- Voice and text input/output
- Fixed sidebar interface with example: डॉक्टर जी, पेट दर्द हो रहा

## 3. Application Flow

### 3.1 User Journey
1. Splash screen
2. Voice language selection (Hindi/Marathi/English)
3. Dashboard with voice symptom search bar and outbreak alerts
4. Feature access:
   - Voice Consult: Mic activation → live transcription → call/chatbot
   - Offline Checker: Symptom input → ML prediction → IndexedDB storage
   - AR Diagnosis: Camera permission → WebXR overlay → severity assessment
   - Post-consult: QR prescription generation → scan/share
5. Low-bandwidth mode toggle available throughout
6. Chatbot accessible via fixed sidebar

## 4. Pages and Screens

### 4.1 Page Structure (8 key pages)

#### 4.1.1 / (Onboarding)
- Features carousel
- Permissions request (camera, microphone, location)

#### 4.1.2 /dashboard
- Voice search bar
- Recent consultations list
- Weather and outbreak alerts

#### 4.1.3 /voice-consult
- Microphone recording interface
- Live transcript display
- Call button
- Chatbot fallback option

#### 4.1.4 /symptom-checker
- Offline symptom input form
- Voice input option
- ML analysis results with pie chart visualization

#### 4.1.5 /ar-diagnosis
- WebXR camera view
- AR overlay guidance
- Severity heatmap display

#### 4.1.6 /prescription
- QR code generator
- QR code scanner
- Pharmacy location map (Google Maps API)
- WhatsApp sharing option

#### 4.1.7 /chatbot
- Chat UI with voice bubbles
- Voice and text input
- Local dialect support

#### 4.1.8 /profile
- Language toggle (Hindi/Marathi/English)
- Bandwidth mode settings
- Mock ABDM integration

## 5. Technical Architecture

### 5.1 Code Structure
```
graminseva/
├── app/                 # Next.js 14 app router
│   ├── layout.tsx
│   ├── page.tsx         # Dashboard
│   ├── voice-consult/page.tsx
│   ├── symptom-checker/page.tsx
│   ├── ar-diagnosis/page.tsx
│   ├── chatbot/page.tsx
│   └── globals.css      # Tailwind + custom
├── components/          # Reusable UI
│   ├── VoiceRecorder.tsx
│   ├── SymptomChecker.tsx
│   ├── ARViewer.tsx
│   ├── QRGenerator.tsx
│   └── ChatbotUI.tsx
├── lib/                 # Utils
│   ├── tensorflow.js    # Offline ML models
│   ├── speech.js        # Web Speech API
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
- Backend Services: Firebase (authentication, Firestore, offline support)
- Machine Learning: TensorFlow.js for browser-based ML
- Voice Processing: Web Speech API
- QR Code: QRCode.js
- AR Functionality: WebXR, JSAR.co.uk
- Internationalization: i18next
- Real-time Communication: WebSocket
- AI Integration: OpenAI/Groq API
- PWA: Service Worker, manifest.json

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
- Firebase authentication
- ABDM (Ayushman Bharat Digital Mission) mock integration
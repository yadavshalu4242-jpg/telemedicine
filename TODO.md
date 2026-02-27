# GraminSeva Implementation Plan

## Plan
- [x] Step 1: Design System & Setup
  - [x] Configure tailwind.config.js with rural green theme
  - [x] Update index.css with custom HSL variables
  - [x] Setup i18n for English, Hindi, Marathi
- [x] Step 2: Core Components & Layout
  - [x] Create Navigation component (Bottom Nav for mobile, Sidebar for desktop)
  - [x] Implement Low Bandwidth Context
  - [x] Create Voice Input component
- [x] Step 3: Page Implementation
  - [x] Onboarding Page (/)
  - [x] Login Page (/login) with role selection
  - [x] Register Page (/register) with role-based fields
  - [x] Patient Dashboard (/dashboard)
  - [x] Doctor Dashboard (/dashboard)
  - [x] Admin Dashboard (/dashboard)
  - [x] Voice Consult Page (/voice-consult)
  - [x] Symptom Checker Page (/symptom-checker)
  - [x] AR Diagnosis Page (/ar-diagnosis)
  - [x] Prescription Page (/prescription)
  - [x] Chatbot Page (/chatbot)
  - [x] Profile Page (/profile)
- [x] Step 4: Role-Based Authentication & Security
  - [x] Auth Context with role management (patient, doctor, admin)
  - [x] Role-based registration with conditional fields
  - [x] Role-based login with visual role selection
  - [x] Protected Routes
  - [x] Role-based dashboard routing
  - [x] User state management with role-specific data
  - [x] Fixed authentication flow: Register → Login → Dashboard
- [x] Step 5: Special Features & Polish
  - [x] Mock ML Symptom Analysis (TensorFlow.js setup)
  - [x] QR Generation & Scanning
  - [x] Mock AR Overlay with Three.js/WebXR
  - [x] Final UI/UX refinement for illiterate users (large icons, voice cues)
  - [x] Run npm run lint and fix issues

## Authentication Flow
1. **Registration**: User registers with role selection → Redirects to Login page
2. **Login**: User logs in with credentials → Redirects to role-specific Dashboard
3. **Dashboard**: Automatic routing based on user role (Patient/Doctor/Admin)

## Notes
- "Rural green" theme focus.
- Voice-first UI elements.
- Simulated offline-first behavior using LocalStorage/IndexedDB.
- AR/WebXR will be simulated with a camera feed overlay for prototype purposes.
- Role-based authentication implemented with localStorage for mock backend.
- Three user roles: Patient (access to all healthcare features), Doctor (consultation management), Admin (system management).
- All routes protected except onboarding, login, and register.
- Dashboard automatically routes to role-specific view.
- Registration does NOT auto-login - users must login after registration.

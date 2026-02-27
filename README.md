# GraminSeva Telemedicine App

A comprehensive telemedicine PWA designed for rural healthcare access in low-connectivity areas like Maharashtra villages.

## Features

### 🔐 Role-Based Authentication
- **Three User Roles**: Patient, Doctor, and Admin
- **Registration Flow**: 
  - Select role with visual cards
  - Role-specific form fields
  - After registration → Redirects to Login page
- **Login Flow**:
  - Visual role selection
  - After login → Redirects to role-specific Dashboard

### 👥 User Roles

#### 1. Patient
- Access to all healthcare services
- Voice consultation with doctors
- Offline symptom checker
- AR-based self-diagnosis
- Digital prescriptions with QR codes
- Multi-language chatbot support

#### 2. Doctor
- View today's consultations
- Manage patient appointments
- Access patient records
- Issue digital prescriptions
- Analytics and reports

#### 3. Admin
- System overview and statistics
- User management (patients, doctors, admins)
- System alerts and monitoring
- Database and security management

### 🏥 Core Features

#### Voice Consult
- Real-time Hindi/Marathi voice calls
- Web Speech API for live transcription
- Mock WebRTC call functionality
- Chatbot fallback when call unavailable

#### Offline Symptoms Checker
- Service Worker + IndexedDB for offline functionality
- ML-based symptom analysis
- Local data sync when connection restored
- Voice and form input options

#### QR-Based e-Prescription
- QR code generation
- QR code scanner functionality
- Nearest pharmacy location (Google Maps)
- WhatsApp sharing capability

#### AR Self-Diagnosis
- Camera-based guidance
- Wound and ulcer visual assessment
- AR overlay instructions
- Severity heatmap visualization

#### Low Bandwidth Mode
- PWA with offline-first architecture
- Image optimization (80% compression toggle)
- Lazy loading implementation
- Animation removal in low-bandwidth mode

#### Multi-Language Support
- i18next integration for Hindi, Marathi, English
- Voice-based language detection
- Speech recognition for local dialects

#### Doc Chatbot
- Real-time chat interface
- Voice and text input/output
- Local dialect triage support
- Fixed sidebar access

## Technology Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + shadcn/ui
- **Routing**: React Router v7
- **State Management**: React Context API
- **Internationalization**: i18next
- **Voice**: Web Speech API
- **QR Codes**: react-qr-code, html5-qrcode
- **Charts**: Recharts
- **Animations**: Framer Motion
- **PWA**: Service Worker + Manifest

## Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

```bash
# Install dependencies
pnpm install

# Run linting (builds and checks code)
npm run lint
```

### Authentication Flow

1. **New User Registration**:
   - Visit `/register`
   - Select role (Patient/Doctor/Admin)
   - Fill role-specific fields
   - Submit → Redirects to `/login`

2. **Login**:
   - Visit `/login`
   - Select your role
   - Enter phone and password
   - Submit → Redirects to `/dashboard` (role-specific)

3. **Dashboard Access**:
   - Patients: Healthcare services dashboard
   - Doctors: Consultation management dashboard
   - Admins: System administration dashboard

### Test Accounts

After registration, you can create test accounts with these roles:

**Patient**:
- Phone: 9876543210
- Password: patient123
- Village: Malegaon

**Doctor**:
- Phone: 9876543211
- Password: doctor123
- Specialization: General Medicine

**Admin**:
- Phone: 9876543212
- Password: admin123

## Project Structure

```
src/
├── components/
│   ├── common/          # Shared components
│   │   ├── ProtectedRoute.tsx
│   │   └── RoleBasedRoute.tsx
│   ├── layouts/         # Layout components
│   │   └── Layout.tsx
│   └── ui/              # shadcn/ui components
├── contexts/
│   ├── AuthContext.tsx  # Authentication & user management
│   └── BandwidthContext.tsx
├── pages/
│   ├── Onboarding.tsx   # Landing page
│   ├── Login.tsx        # Login with role selection
│   ├── Register.tsx     # Registration with role selection
│   ├── Dashboard.tsx    # Patient dashboard
│   ├── DoctorDashboard.tsx
│   ├── AdminDashboard.tsx
│   ├── VoiceConsult.tsx
│   ├── SymptomChecker.tsx
│   ├── ARDiagnosis.tsx
│   ├── Prescription.tsx
│   ├── Chatbot.tsx
│   └── Profile.tsx
├── lib/
│   ├── i18n.ts          # Internationalization
│   └── utils.ts
├── types/
│   └── types.ts
├── App.tsx
├── routes.tsx
└── main.tsx
```

## Key Features Implementation

### Role-Based Access Control
- `AuthContext` manages user state and roles
- `ProtectedRoute` guards authenticated routes
- `RoleBasedRoute` renders role-specific dashboards

### Offline-First Architecture
- Service Worker caches assets
- IndexedDB for local data storage
- Automatic sync when online

### Accessibility
- Voice-first interface for illiterate users
- Large touch targets
- High contrast for outdoor visibility
- Multi-language support

### Mobile-First Design
- Responsive layouts
- Bottom navigation for mobile
- Sidebar navigation for desktop
- Touch-optimized interactions

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers with camera and microphone support

## PWA Features

- Installable on mobile devices
- Offline functionality
- Push notifications (future)
- Background sync (future)

## Security

- Client-side authentication (mock)
- Role-based access control
- Protected routes
- Secure data storage in localStorage

## Future Enhancements

- Real backend integration
- WebRTC video calls
- Push notifications
- Real-time chat with doctors
- Payment integration
- ABDM integration
- Advanced ML models for diagnosis

## License

© 2026 GraminSeva - Healthcare for every village

## Support

For issues and questions, please contact the development team.

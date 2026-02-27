import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "welcome": "Welcome to GraminSeva",
      "slogan": "Healthcare for every village",
      "dashboard": "Dashboard",
      "voice_consult": "Voice Consult",
      "symptom_checker": "Symptom Checker",
      "ar_diagnosis": "AR Diagnosis",
      "prescription": "Prescription",
      "chatbot": "Doc Chatbot",
      "profile": "Profile",
      "emergency": "Emergency",
      "weather_alert": "Heatwave Alert: Stay hydrated!",
      "outbreak_alert": "Malaria reported in nearby village. Use nets.",
      "start_call": "Start Voice Call",
      "listening": "Listening...",
      "offline_mode": "Working Offline",
      "low_bandwidth": "Low Bandwidth Mode",
      "language": "Language",
      "hindi": "Hindi",
      "marathi": "Marathi",
      "english": "English"
    }
  },
  hi: {
    translation: {
      "welcome": "ग्रामीण सेवा में आपका स्वागत है",
      "slogan": "हर गाँव के लिए स्वास्थ्य सेवा",
      "dashboard": "डैशबोर्ड",
      "voice_consult": "वॉयस कंसल्ट",
      "symptom_checker": "लक्षण जांच",
      "ar_diagnosis": "एआर निदान",
      "prescription": "पर्चे",
      "chatbot": "डॉक्टर चैटबॉट",
      "profile": "प्रोफ़ाइल",
      "emergency": "आपातकालीन",
      "weather_alert": "लू की चेतावनी: हाइड्रेटेड रहें!",
      "outbreak_alert": "पास के गाँव में मलेरिया की सूचना। जाली का प्रयोग करें।",
      "start_call": "वॉयस कॉल शुरू करें",
      "listening": "सुन रहा हूँ...",
      "offline_mode": "ऑफलाइन काम कर रहा है",
      "low_bandwidth": "कम बैंडविड्थ मोड",
      "language": "भाषा",
      "hindi": "हिंदी",
      "marathi": "मराठी",
      "english": "अंग्रेजी"
    }
  },
  mr: {
    translation: {
      "welcome": "ग्रामीण सेवेत आपले स्वागत आहे",
      "slogan": "प्रत्येक गावासाठी आरोग्य सेवा",
      "dashboard": "डॅशबोर्ड",
      "voice_consult": "व्हॉइस कन्सल्ट",
      "symptom_checker": "लक्षण तपासणी",
      "ar_diagnosis": "एआर निदान",
      "prescription": "औषधोपचार",
      "chatbot": "डॉक्टर चॅटबॉट",
      "profile": "प्रोफाइल",
      "emergency": "आणीबाणी",
      "weather_alert": "उष्णतेच्या लाटेचा इशारा: भरपूर पाणी प्या!",
      "outbreak_alert": "शेजारच्या गावात मलेरियाची लागण. मच्छरदानी वापरा.",
      "start_call": "व्हॉइस कॉल सुरू करा",
      "listening": "ऐकत आहे...",
      "offline_mode": "ऑफलाइन काम करत आहे",
      "low_bandwidth": "लो बँडविड्थ मोड",
      "language": "भाषा",
      "hindi": "हिंदी",
      "marathi": "मराठी",
      "english": "इंग्रजी"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;

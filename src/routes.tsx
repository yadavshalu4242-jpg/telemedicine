import { RouteConfig } from "./types/types";
import { lazy } from "react";
import { Layout } from "@/components/layouts/Layout";
import { Navigate } from "react-router-dom";
import { ProtectedRoute } from "@/components/common/ProtectedRoute";
import { RoleBasedRoute } from "@/components/common/RoleBasedRoute";

const Dashboard = lazy(() => import("@/pages/Dashboard"));
const DoctorDashboard = lazy(() => import("@/pages/DoctorDashboard"));
const AdminDashboard = lazy(() => import("@/pages/AdminDashboard"));
const Onboarding = lazy(() => import("@/pages/Onboarding"));
const Login = lazy(() => import("@/pages/Login"));
const Register = lazy(() => import("@/pages/Register"));
const VoiceConsult = lazy(() => import("@/pages/VoiceConsult"));
const SymptomChecker = lazy(() => import("@/pages/SymptomChecker"));
const ARDiagnosis = lazy(() => import("@/pages/ARDiagnosis"));
const Prescription = lazy(() => import("@/pages/Prescription"));
const Chatbot = lazy(() => import("@/pages/Chatbot"));
const Profile = lazy(() => import("@/pages/Profile"));

export const routes: RouteConfig[] = [
  {
    path: "/",
    element: <Onboarding />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <RoleBasedRoute />
      </ProtectedRoute>
    ),
  },
  {
    path: "/voice-consult",
    element: (
      <ProtectedRoute>
        <Layout>
          <VoiceConsult />
        </Layout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/symptom-checker",
    element: (
      <ProtectedRoute>
        <Layout>
          <SymptomChecker />
        </Layout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/ar-diagnosis",
    element: (
      <ProtectedRoute>
        <Layout>
          <ARDiagnosis />
        </Layout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/prescription",
    element: (
      <ProtectedRoute>
        <Layout>
          <Prescription />
        </Layout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/chatbot",
    element: (
      <ProtectedRoute>
        <Layout>
          <Chatbot />
        </Layout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/profile",
    element: (
      <ProtectedRoute>
        <Layout>
          <Profile />
        </Layout>
      </ProtectedRoute>
    ),
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  }
];

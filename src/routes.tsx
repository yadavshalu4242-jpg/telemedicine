import { RouteConfig } from "./types/types";
import { lazy } from "react";
import { Layout } from "@/components/layouts/Layout";
import { Navigate } from "react-router-dom";

const Dashboard = lazy(() => import("@/pages/Dashboard"));
const Onboarding = lazy(() => import("@/pages/Onboarding"));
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
    path: "/dashboard",
    element: (
      <Layout>
        <Dashboard />
      </Layout>
    ),
  },
  {
    path: "/voice-consult",
    element: (
      <Layout>
        <VoiceConsult />
      </Layout>
    ),
  },
  {
    path: "/symptom-checker",
    element: (
      <Layout>
        <SymptomChecker />
      </Layout>
    ),
  },
  {
    path: "/ar-diagnosis",
    element: (
      <Layout>
        <ARDiagnosis />
      </Layout>
    ),
  },
  {
    path: "/prescription",
    element: (
      <Layout>
        <Prescription />
      </Layout>
    ),
  },
  {
    path: "/chatbot",
    element: (
      <Layout>
        <Chatbot />
      </Layout>
    ),
  },
  {
    path: "/profile",
    element: (
      <Layout>
        <Profile />
      </Layout>
    ),
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  }
];

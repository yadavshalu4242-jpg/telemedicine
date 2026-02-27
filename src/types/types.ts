import { ReactNode } from "react";

export interface RouteConfig {
  path: string;
  element: ReactNode;
  children?: RouteConfig[];
}

export interface Consultation {
  id: string;
  date: string;
  doctor: string;
  status: 'Completed' | 'Upcoming';
  type: string;
}

export interface Prescription {
  id: string;
  medicine: string;
  dosage: string;
  frequency: string;
  qrData: string;
}

// src/contexts/PatientContext.tsx
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Patient, ApiResponse } from '@/types';
import { getPatients } from '@/lib/api';

interface PatientContextType {
  patients: Patient[];
  loading: boolean;
  error: string | null;
  refreshPatients: () => void;
}

const PatientContext = createContext<PatientContextType | undefined>(undefined);

export const PatientProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPatients = async () => {
    setLoading(true);
    setError(null);
    const result: ApiResponse<Patient[]> = await getPatients();
    if (result.success && result.data) {
      setPatients(result.data);
    } else {
      setError(result.error || 'Failed to fetch patients.');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const refreshPatients = () => {
    fetchPatients();
  };

  return (
    <PatientContext.Provider value={{ patients, loading, error, refreshPatients }}>
      {children}
    </PatientContext.Provider>
  );
};

export const usePatients = () => {
  const context = useContext(PatientContext);
  if (context === undefined) {
    throw new Error('usePatients must be used within a PatientProvider');
  }
  return context;
};
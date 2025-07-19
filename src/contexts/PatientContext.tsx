// src/contexts/PatientContext.tsx
"use client"; // <-- ¡Añade esta línea aquí, en la primera línea del archivo!

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Patient, ApiResponse } from '@/types';
// Asumo que tienes un archivo src/lib/api.ts con una función getPatients
// Si no lo tienes, este código necesitará un mock o una implementación real de getPatients.
// Por ahora, para que compile, puedes comentar la línea de importación y la llamada a getPatients,
// o crear un archivo src/lib/api.ts básico con un mock.
import { getPatients } from '@/lib/api';

interface PatientContextType {
  patients: Patient[];
  loading: boolean;
  error: string | null;
  refreshPatients: () => void;
}

// Crea el contexto con un valor inicial indefinido
const PatientContext = createContext<PatientContextType | undefined>(undefined);

// Proveedor del contexto que maneja el estado de los pacientes
export const PatientProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Función para obtener los pacientes (simulada o real)
  const fetchPatients = async () => {
    setLoading(true);
    setError(null);
    try {
      // Aquí se llamaría a tu API real. Por ahora, usamos un mock.
      // Si getPatients no existe, esta línea causará un error.
      const result: ApiResponse<Patient[]> = await getPatients(); // Asume que getPatients devuelve ApiResponse
      if (result.success && result.data) {
        setPatients(result.data);
      } else {
        setError(result.error || 'Failed to fetch patients.');
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  // Carga los pacientes cuando el componente se monta
  useEffect(() => {
    fetchPatients();
  }, []); // El array vacío significa que se ejecuta solo una vez al montar

  // Función para refrescar la lista de pacientes
  const refreshPatients = () => {
    fetchPatients();
  };

  return (
    <PatientContext.Provider value={{ patients, loading, error, refreshPatients }}>
      {children}
    </PatientContext.Provider>
  );
};

// Hook personalizado para consumir el contexto de pacientes
export const usePatients = () => {
  const context = useContext(PatientContext);
  if (context === undefined) {
    throw new Error('usePatients must be used within a PatientProvider');
  }
  return context;
};

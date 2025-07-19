// src/app/pacientes/page.tsx
'use client';

import React from 'react';
import { usePatients } from '@/contexts/PatientContext';
import PatientCard from '@/components/PatientCard';

export default function PatientsPage() {
  const { patients, loading, error, refreshPatients } = usePatients();

  if (loading) return <p className="text-center text-gray-600 mt-10">Cargando pacientes...</p>;
  if (error) return <p className="text-center text-red-500 mt-10">Error: {error}</p>;

  return (
    <section className="container mx-auto p-6" aria-labelledby="patients-list-heading">
      <h1 id="patients-list-heading" className="text-3xl font-bold text-gray-800 mb-6">
        Expedientes de Pacientes
      </h1>
      <p className="text-gray-700 mb-8">
        Aquí puedes acceder rápidamente a los historiales clínicos de todos los pacientes, eliminando la dependencia de expedientes físicos.
      </p>

      <button
        onClick={refreshPatients}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-6"
      >
        Actualizar Lista
      </button>

      {patients.length === 0 ? (
        <p className="text-center text-gray-600">No hay pacientes registrados.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {patients.map(patient => (
            <PatientCard key={patient.id} patient={patient} />
          ))}
        </div>
      )}
    </section>
  );
}
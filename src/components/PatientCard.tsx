// src/components/PatientCard.tsx
import React from 'react';
import Link from 'next/link';
import { Patient } from '@/types';

interface PatientCardProps {
  patient: Patient;
}

const PatientCard: React.FC<PatientCardProps> = ({ patient }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{patient.firstName} {patient.lastName}</h3>
      <p className="text-gray-600 text-sm">Teléfono: {patient.phoneNumber}</p>
      <p className="text-gray-600 text-sm">Email: {patient.email}</p>
      <p className="text-gray-600 text-sm mt-1">Última Visita: {patient.lastVisitDate}</p>
      <Link href={`/pacientes/${patient.id}`} className="mt-4 inline-block bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded text-sm">
        Ver Expediente
      </Link>
    </div>
  );
};

export default PatientCard;
// src/app/pacientes/[id]/page.tsx
import { Patient } from '@/types';
import { notFound } from 'next/navigation';
import Link from 'next/link';

interface PatientDetailPageProps {
  params: { id: string };
}

async function getPatientDetails(id: string): Promise<Patient | null> {
  await new Promise(resolve => setTimeout(resolve, 500));
  const mockPatients: Patient[] = [
    {
      id: 'p1',
      firstName: 'Juan',
      lastName: 'Pérez',
      dateOfBirth: '1985-03-15',
      gender: 'male',
      phoneNumber: '5512345678',
      email: 'juan.perez@example.com',
      address: 'Calle Falsa 123, Monterrey',
      medicalHistory: 'Hipertensión controlada, sin alergias conocidas.',
      allergies: [],
      currentMedications: ['Losartán'],
      lastVisitDate: '2025-06-01',
    },
    {
      id: 'p2',
      firstName: 'Ana',
      lastName: 'Gómez',
      dateOfBirth: '1992-11-22',
      gender: 'female',
      phoneNumber: '8187654321',
      email: 'ana.gomez@example.com',
      address: 'Avenida Siempre Viva 742, Apodaca',
      medicalHistory: 'Sin historial médico relevante. Ha tenido caries en el pasado.',
      allergies: ['Penicilina'],
      currentMedications: [],
      lastVisitDate: '2025-05-10',
    },
  ];

  return mockPatients.find(p => p.id === id) || null;
}

export default async function PatientDetailPage({ params }: PatientDetailPageProps) {
  const patient = await getPatientDetails(params.id);

  if (!patient) {
    notFound();
  }

  return (
    <section className="container mx-auto p-6 bg-white rounded-lg shadow-lg my-8" aria-labelledby="patient-details-heading">
      <h1 id="patient-details-heading" className="text-3xl font-bold text-blue-700 mb-6">
        Expediente de Paciente: {patient.firstName} {patient.lastName}
      </h1>
      <p className="text-gray-700 mb-6">
        Acceso rápido a toda la información del paciente, reemplazando la necesidad de buscar carpetas físicas.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Información Personal</h2>
          <p><strong>Fecha de Nacimiento:</strong> {patient.dateOfBirth}</p>
          <p><strong>Género:</strong> {patient.gender === 'male' ? 'Masculino' : patient.gender === 'female' ? 'Femenino' : 'Otro'}</p>
          <p><strong>Teléfono:</strong> {patient.phoneNumber}</p>
          <p><strong>Email:</strong> {patient.email}</p>
          <p><strong>Dirección:</strong> {patient.address}</p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Historial Médico</h2>
          <p><strong>Historial General:</strong> {patient.medicalHistory}</p>
          <p><strong>Alergias:</strong> {patient.allergies.length > 0 ? patient.allergies.join(', ') : 'Ninguna'}</p>
          <p><strong>Medicamentos Actuales:</strong> {patient.currentMedications.length > 0 ? patient.currentMedications.join(', ') : 'Ninguno'}</p>
          <p><strong>Última Visita:</strong> {patient.lastVisitDate}</p>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-3">Historial de Tratamientos (simulado)</h2>
        <ul className="list-disc list-inside text-gray-700">
          <li>Limpieza dental - 2025-06-01</li>
          <li>Empaste molar (izquierda superior) - 2024-10-15</li>
          <li>Revisión anual - 2024-05-20</li>
        </ul>
      </div>

      <div className="mt-8 text-right">
        <Link href="/pacientes" className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded">
          Volver a Pacientes
        </Link>
      </div>
    </section>
  );
}
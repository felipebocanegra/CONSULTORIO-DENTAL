// src/lib/api.ts
import { Patient, Appointment, ApiResponse } from '@/types';

const BASE_URL = 'http://localhost:3000/api'; // O la URL de tu API real

export async function getPatients(): Promise<ApiResponse<Patient[]>> {
  try {
    // Simulación de una llamada a API
    await new Promise(resolve => setTimeout(resolve, 500));
    const mockPatients: Patient[] = [
        { id: 'p1', firstName: 'Juan', lastName: 'Pérez', dateOfBirth: '1985-03-15', gender: 'male', phoneNumber: '5512345678', email: 'juan.perez@example.com', address: 'Calle Falsa 123', medicalHistory: 'Hipertensión', allergies: [], currentMedications: [], lastVisitDate: '2025-06-01' },
        { id: 'p2', firstName: 'Ana', lastName: 'Gómez', dateOfBirth: '1990-07-20', gender: 'female', phoneNumber: '5587654321', email: 'ana.gomez@example.com', address: 'Av. Siempre Viva 742', medicalHistory: 'Sin historial', allergies: ['Penicilina'], currentMedications: [], lastVisitDate: '2025-05-10' },
    ];
    return { success: true, data: mockPatients };
  } catch (error: any) {
    console.error('Error fetching patients:', error);
    return { success: false, error: error.message || 'Error desconocido' };
  }
}

export async function createAppointment(appointment: Omit<Appointment, 'id' | 'status'>): Promise<ApiResponse<Appointment>> {
  try {
    // Simulación de una llamada a API
    await new Promise(resolve => setTimeout(resolve, 500));
    const newAppointment = { ...appointment, id: `a${Date.now()}`, status: 'scheduled' } as Appointment;
    return { success: true, data: newAppointment };
  } catch (error: any) {
    console.error('Error creating appointment:', error);
    return { success: false, error: error.message || 'Error desconocido' };
  }
}
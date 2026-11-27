
import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection,
  addDoc,
  serverTimestamp
} from '@angular/fire/firestore';

export interface Appointment {
  patientName: string;
  mobileNumber: string;
  age: number;
  gender: string;
  town: string;
  reason: string;
  consentToContact: boolean;
  appointmentDate: string;
  appointmentTime: string;
}

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {

  private firestore = inject(Firestore);

  addAppointment(data: Appointment) {

    const appointmentCollection =
      collection(this.firestore, 'appointments');

    return addDoc(appointmentCollection, {
      ...data,
      status: 'Pending',
      createdAt: serverTimestamp()
    });
  }
}

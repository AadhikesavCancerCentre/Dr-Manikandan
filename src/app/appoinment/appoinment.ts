
import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { AppointmentService, Appointment } from '../services/appointment.spec';
interface BookingDate {
  value: string;
  day: string;
  month: string;
  tamilDay: string;
}

@Component({
  selector: 'app-appoinment',
  imports: [FormsModule],
  templateUrl: './appoinment.html',
  styleUrl: './appoinment.css'
})
export class Appoinment {

  private appointmentService = inject(AppointmentService);

  dates: BookingDate[] = this.generateDates();

  timeSlots: string[] = [
    '9:00 AM', '9:30 AM',
    '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM',
    '1:00 PM', '1:30 PM'
  ];

  selectedDate = '';
  selectedTime = '';

  booking = {
    patientName: '',
    mobileNumber: '',
    age: null as number | null,
    gender: '',
    town: '',
    reason: '',
    consentToContact: false
  };

  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  // Generate the upcoming Thursday to Sunday dates
  private generateDates(): BookingDate[] {
    const dates: BookingDate[] = [];
    const tamilDays: Record<number, string> = {
      0: 'ஞாயிறு',
      4: 'வியாழன்',
      5: 'வெள்ளி',
      6: 'சனி'
    };

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < 21; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);

      const weekday = date.getDay();

      if ([0, 4, 5, 6].includes(weekday)) {
        dates.push({
          value: this.formatDate(date),
          day: String(date.getDate()),
          month: date.toLocaleString('en-IN', { month: 'short' }),
          tamilDay: tamilDays[weekday]
        });
      }
    }

    return dates;
  }

  private formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  selectDate(date: string): void {
    this.selectedDate = date;
    this.selectedTime = '';
    this.successMessage = '';
    this.errorMessage = '';
  }

  selectTime(time: string): void {
    this.selectedTime = time;
    this.successMessage = '';
    this.errorMessage = '';
  }

  async submitAppointment(form: NgForm): Promise<void> {

    this.successMessage = '';
    this.errorMessage = '';

    if (
      form.invalid ||
      !this.selectedDate ||
      !this.selectedTime ||
      this.booking.age === null ||
      !this.booking.consentToContact
    ) {
      form.control.markAllAsTouched();
      this.errorMessage = 'Please fill all required details and select a date and time.';
      return;
    }

    const appointment: Appointment = {
      patientName: this.booking.patientName.trim(),
      mobileNumber: this.booking.mobileNumber,
      age: Number(this.booking.age),
      gender: this.booking.gender,
      town: this.booking.town.trim(),
      reason: this.booking.reason.trim(),
      consentToContact: this.booking.consentToContact,
      appointmentDate: this.selectedDate,
      appointmentTime: this.selectedTime
    };

    this.isSubmitting = true;

    try {
      await this.appointmentService.addAppointment(appointment);

      this.successMessage =
        'Appointment request submitted successfully! The clinic will contact you.';

      this.booking = {
        patientName: '',
        mobileNumber: '',
        age: null,
        gender: '',
        town: '',
        reason: '',
        consentToContact: false
      };

      this.selectedDate = '';
      this.selectedTime = '';
      form.resetForm(this.booking);

    } catch (error) {
      console.error(error);

      this.errorMessage =
        'Unable to submit your appointment. Please try again later.';
    } finally {
      this.isSubmitting = false;
    }
  }
}

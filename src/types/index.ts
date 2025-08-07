export interface AppointmentData {
  fullName: string;
  birthDate: string;
  phone: string;
  appointmentDate: string;
  appointmentTime: string;
  doctorSpecialty: string;
  additionalInfo?: string;
}

export interface Doctor {
  name: string;
  specialty: string;
  experience: string;
  category: string;
  description: string;
}

export interface Service {
  name: string;
  description: string;
  price: string;
  duration: string;
}

export interface ContactInfo {
  address: string;
  phones: string[];
  emails: string[];
  workingHours: string;
  paymentMethods: string[];
} 
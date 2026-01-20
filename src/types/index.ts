// Type definitions for Capital Resident App

export type UserType = 'visitor' | 'customer';
export type CustomerType = 'individual' | 'business';

export interface User {
  id: string;
  type: UserType;
  customerType?: CustomerType;
  name: string;
  email: string;
  phone: string;
  hasBiometric?: boolean;
  tier?: 'Silver' | 'Gold' | 'Platinum' | 'Diamond';
  points?: number;
  // Individual customer fields
  cccd?: string;
  // Corporate customer fields
  businessRegistration?: string;
  issueDate?: string;
}

export interface Apartment {
  id: string;
  projectName: string;
  unitCode: string;
  totalValue: number;
  status: 'Paying' | 'Signed' | 'Terminated';
  builtArea: number;
  usableArea: number;
  handoverArea: number;
  spaNumber: string;
  spaDate: string;
  expectedHandoverDate: string;
  netSellingPrice: number;
  landValueDeduction: number;
  totalVAT: number;
  maintenanceFee: number;
  paymentProgress: number;
}

export interface PaymentScheduleItem {
  id: string;
  installmentName: string;
  dueDate: string;
  amount: number;
  status: 'paid' | 'unpaid' | 'overdue';
}

export interface PaymentStatement {
  id: string;
  date: string;
  amount: number;
  reference: string;
  type: 'payment' | 'outstanding';
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  category: 'Contract' | 'Payment' | 'Transfer' | 'Emergency' | 'General' | 'Survey' | 'RBF';
  date: string;
  isRead: boolean;
  link?: string;
  eventId?: string; // For survey notifications linked to events
  rbfId?: string; // For RBF notifications
}

export interface Project {
  id: string;
  name: string;
  location: string;
  city: string; // Tỉnh/Thành phố
  district: string; // Quận/Huyện
  thumbnail: string;
  status: 'Launching Soon' | 'Now Selling' | 'Sold Out';
  priceRange?: string;
  description: string;
}

export interface Voucher {
  id: string;
  title: string;
  partner: string;
  pointsCost: number;
  thumbnail: string;
  description: string;
  expiryDate?: string;
}

export interface MyReward {
  id: string;
  voucher: Voucher;
  code: string;
  redeemedDate: string;
  status: 'available' | 'used' | 'expired';
}

export interface Survey {
  id: string;
  title: string;
  eventName: string;
  date: string;
  status: 'new' | 'completed';
  isNew?: boolean;
}

export interface PointsTransaction {
  id: string;
  source: string;
  date: string;
  points: number;
  type: 'earn' | 'redeem';
}

// New types for added features

export interface Contract {
  id: string;
  apartmentId: string;
  projectName: string;
  unitCode: string;
  contractType: 'SPA' | 'EA' | 'LA'; // Contract type
  contractNumber: string; // Generic contract number (replaces spaNumber)
  spaNumber: string; // Keep for backwards compatibility
  spaDate: string;
  status: 'Active' | 'Transferred' | 'Terminated';
  totalContractValue: number;
  expectedHandoverDate: string;
  actualHandoverDate?: string;
  signedDocumentUrl?: string; // Kyta link
  transferReason?: string; // For transferred contracts
  terminationReason?: string; // For terminated contracts
}

export interface HandoverStatus {
  apartmentId: string;
  status: 'Not Ready' | 'Ready for Handover' | 'Booked' | 'Completed';
  expectedDate: string;
  actualDate?: string;
  bookedDate?: string;
  bookedTime?: string;
  bookingId?: string;
  constructionProgress: number; // 0-100
}

export interface Event {
  id: string;
  name: string;
  description: string;
  date: string;
  time: string;
  location: string;
  thumbnail: string;
  category: 'Community' | 'Workshop' | 'Celebration' | 'Sports' | 'Charity';
  capacity: number;
  registered: number;
  status: 'Upcoming' | 'Ongoing' | 'Completed' | 'Cancelled';
  checkInWindow?: { start: string; end: string }; // ISO time
  participationStatus?: 'Not Registered' | 'Registered' | 'Checked In' | 'Completed';
  checkInTime?: string;
  qrCode?: string;
}

export interface EventSurvey {
  id: string;
  eventId: string;
  eventName: string;
  status: 'Available' | 'Completed';
  questions: SurveyQuestion[];
  submittedAt?: string;
}

export interface SurveyQuestion {
  id: string;
  type: 'rating' | 'multiple-choice' | 'text';
  question: string;
  required: boolean;
  options?: string[]; // For multiple choice
  maxRating?: number; // For rating (e.g., 5 stars)
}

export interface SurveyResponse {
  questionId: string;
  answer: string | number;
}

export interface RefundableBookingForm {
  id: string;
  documentName: string;
  bookingNumber: string;
  status: 'Chưa ký' | 'Đã ký';
  lastUpdated: string;
  accessCode: string;
  step: string; // e.g., "Ký kết tài liệu"
  securityNote: string;
  signedDate?: string;
}
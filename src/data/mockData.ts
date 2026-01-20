// Mock data for Capital Resident App
import type { 
  Apartment, 
  PaymentScheduleItem, 
  PaymentStatement, 
  Notification, 
  Project, 
  Voucher,
  PointsTransaction,
  Survey,
  Contract,
  HandoverStatus,
  Event,
  EventSurvey,
  RefundableBookingForm
} from '../types';

export const mockApartments: Apartment[] = [
  {
    id: '1',
    projectName: 'The Metropole Residences',
    unitCode: 'TMR-12-08',
    totalValue: 8500000000,
    status: 'Paying',
    builtArea: 95.5,
    usableArea: 88.2,
    handoverArea: 95.5,
    spaNumber: 'SPA-2024-001234',
    spaDate: '2024-03-15',
    expectedHandoverDate: '2025-12-30',
    netSellingPrice: 7800000000,
    landValueDeduction: 450000000,
    totalVAT: 780000000,
    maintenanceFee: 470000000,
    paymentProgress: 65
  },
  {
    id: '2',
    projectName: 'Capital Garden Villa',
    unitCode: 'CGV-05-12',
    totalValue: 12300000000,
    status: 'Signed',
    builtArea: 142.8,
    usableArea: 128.5,
    handoverArea: 142.8,
    spaNumber: 'SPA-2023-005678',
    spaDate: '2023-08-20',
    expectedHandoverDate: '2025-06-30',
    netSellingPrice: 11200000000,
    landValueDeduction: 680000000,
    totalVAT: 1120000000,
    maintenanceFee: 660000000,
    paymentProgress: 100
  }
];

export const mockPaymentSchedule: PaymentScheduleItem[] = [
  {
    id: '1',
    installmentName: 'Deposit',
    dueDate: '2024-03-15',
    amount: 850000000,
    status: 'paid'
  },
  {
    id: '2',
    installmentName: '1st Installment',
    dueDate: '2024-06-15',
    amount: 1700000000,
    status: 'paid'
  },
  {
    id: '3',
    installmentName: '2nd Installment',
    dueDate: '2024-09-15',
    amount: 1700000000,
    status: 'paid'
  },
  {
    id: '4',
    installmentName: '3rd Installment',
    dueDate: '2024-12-15',
    amount: 1700000000,
    status: 'overdue'
  },
  {
    id: '5',
    installmentName: '4th Installment',
    dueDate: '2025-11-15',
    amount: 1275000000,
    status: 'overdue'
  },
  {
    id: '6',
    installmentName: 'Final Payment',
    dueDate: '2025-12-15',
    amount: 1275000000,
    status: 'unpaid'
  }
];

export const mockPaymentStatements: PaymentStatement[] = [
  {
    id: '1',
    date: '2024-03-15',
    amount: 850000000,
    reference: 'PAY-2024-001',
    type: 'payment'
  },
  {
    id: '2',
    date: '2024-06-14',
    amount: 1700000000,
    reference: 'PAY-2024-002',
    type: 'payment'
  },
  {
    id: '3',
    date: '2024-09-13',
    amount: 1700000000,
    reference: 'PAY-2024-003',
    type: 'payment'
  },
  {
    id: '4',
    date: '2024-12-12',
    amount: 1700000000,
    reference: 'PAY-2024-004',
    type: 'payment'
  }
];

export const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'Yêu cầu ký Refundable Booking Form',
    body: 'Booking F0000001 – Vui lòng ký để hoàn tất quy trình đặt chỗ cho The Metropole Residences TMR-12-08.',
    category: 'RBF',
    date: '2026-01-18T14:00:00Z',
    isRead: false,
    rbfId: '1'
  },
  {
    id: '2',
    title: 'Payment Due Reminder',
    body: 'Your 4th installment of 1,275,000,000 VND is due on March 15, 2025. Please ensure timely payment to avoid penalties.',
    category: 'Payment',
    date: '2025-02-28T09:00:00Z',
    isRead: false,
    link: '/apartments/1/payments'
  },
  {
    id: '3',
    title: 'Complete Event Survey',
    body: 'Thank you for attending "Charity Drive: Books for Kids"! Please share your experience by completing a quick survey.',
    category: 'Survey',
    date: '2026-01-12T18:30:00Z',
    isRead: false,
    eventId: '4' // Links to Charity Drive event which user has checked in
  },
  {
    id: '4',
    title: 'SPA Signing Completed',
    body: 'Your Sale & Purchase Agreement for The Metropole Residences (TMR-12-08) has been successfully signed and processed.',
    category: 'Contract',
    date: '2024-03-15T14:30:00Z',
    isRead: true
  },
  {
    id: '5',
    title: 'Emergency Notice: Office Closure',
    body: 'Due to severe weather conditions, our offices will be closed on January 14-15, 2026. Emergency contact: hotline@capitaland.com',
    category: 'Emergency',
    date: '2026-01-13T08:00:00Z',
    isRead: false
  },
  {
    id: '6',
    title: 'Construction Progress Update',
    body: 'The Metropole Residences has reached 75% completion. Visit our app to see the latest photos and updates.',
    category: 'General',
    date: '2026-01-10T10:00:00Z',
    isRead: true
  },
  {
    id: '7',
    title: 'Handover Schedule Available',
    body: 'Your apartment at Capital Garden Villa is ready for handover. Please book your appointment through the app.',
    category: 'General',
    date: '2025-05-15T09:00:00Z',
    isRead: true
  }
];

export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'The Metropole Residences',
    location: 'District 1, Ho Chi Minh City',
    city: 'Ho Chi Minh City',
    district: 'District 1',
    thumbnail: 'https://images.unsplash.com/photo-1685210763862-c84f3e700630?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBza3lzY3JhcGVyfGVufDF8fHx8MTc2ODI3OTkzMXww&ixlib=rb-4.1.0&q=80&w=1080',
    status: 'Now Selling',
    priceRange: '7.5B - 15B VND',
    description: 'Luxury high-rise living in the heart of the city. Experience premium amenities and stunning city views.'
  },
  {
    id: '2',
    name: 'Capital Garden Villa',
    location: 'District 2, Ho Chi Minh City',
    city: 'Ho Chi Minh City',
    district: 'District 2',
    thumbnail: 'https://images.unsplash.com/photo-1622015663084-307d19eabbbf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2aWxsYSUyMGdhcmRlbnxlbnwxfHx8fDE3NjgyNzk5MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    status: 'Now Selling',
    priceRange: '12B - 25B VND',
    description: 'Exclusive villa community with private gardens and world-class facilities.'
  },
  {
    id: '3',
    name: 'Ascott Tower',
    location: 'Binh Thanh District, HCMC',
    city: 'Ho Chi Minh City',
    district: 'Binh Thanh District',
    thumbnail: 'https://images.unsplash.com/photo-1636636567108-32a692e2d576?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2aWNlZCUyMGFwYXJ0bWVudHN8ZW58MXx8fHwxNzY4Mjc5OTMyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    status: 'Launching Soon',
    priceRange: '6B - 12B VND',
    description: 'Premium serviced apartments with hotel-style amenities and services.'
  },
  {
    id: '4',
    name: 'The Residences at Saigon Pearl',
    location: 'Binh Thanh District, HCMC',
    city: 'Ho Chi Minh City',
    district: 'Binh Thanh District',
    thumbnail: 'https://images.unsplash.com/photo-1561799461-445437ea576b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcmZyb250JTIwYXBhcnRtZW50c3xlbnwxfHx8fDE3NjgyNzk5MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    status: 'Sold Out',
    priceRange: '8B - 18B VND',
    description: 'Waterfront luxury living with panoramic river views.'
  },
  {
    id: '5',
    name: 'Marina Bay Residences',
    location: 'Nha Trang City, Khanh Hoa',
    city: 'Khanh Hoa',
    district: 'Nha Trang City',
    thumbnail: 'https://images.unsplash.com/photo-1729808641871-8d8b5ade6bbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWFjaGZyb250JTIwcmVzb3J0fGVufDF8fHx8MTc2ODMzOTEzNHww&ixlib=rb-4.1.0&q=80&w=1080',
    status: 'Now Selling',
    priceRange: '5B - 10B VND',
    description: 'Beachfront luxury living with direct ocean access. Perfect for resort lifestyle and investment.'
  },
  {
    id: '6',
    name: 'Summit Heights',
    location: 'Da Lat City, Lam Dong',
    city: 'Lam Dong',
    district: 'Da Lat City',
    thumbnail: 'https://images.unsplash.com/photo-1760544590761-5cbbb35c5e95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWxsc2lkZSUyMHZpbGxhJTIwcmVzb3J0fGVufDF8fHx8MTc2ODMzOTEzNnww&ixlib=rb-4.1.0&q=80&w=1080',
    status: 'Now Selling',
    priceRange: '4B - 9B VND',
    description: 'Mountain retreat villas surrounded by pine forests. Your perfect weekend escape.'
  },
  {
    id: '7',
    name: 'Hanoi Central Plaza',
    location: 'Cau Giay District, Hanoi',
    city: 'Hanoi',
    district: 'Cau Giay District',
    thumbnail: 'https://images.unsplash.com/photo-1633334241769-c3c05b7281c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb25kb21pbml1bSUyMHRvd2VyfGVufDF8fHx8MTc2ODMzOTEzNXww&ixlib=rb-4.1.0&q=80&w=1080',
    status: 'Launching Soon',
    priceRange: '6.5B - 14B VND',
    description: 'Modern mixed-use development in Hanoi\'s business district. Live, work, and play in one place.'
  },
  {
    id: '8',
    name: 'Riverside Gardens',
    location: 'Hoan Kiem District, Hanoi',
    city: 'Hanoi',
    district: 'Hoan Kiem District',
    thumbnail: 'https://images.unsplash.com/photo-1595669501424-a2bd734b36d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXZlcnNpZGUlMjBsdXh1cnklMjBhcGFydG1lbnRzfGVufDF8fHx8MTc2ODMzOTEzNXww&ixlib=rb-4.1.0&q=80&w=1080',
    status: 'Now Selling',
    priceRange: '9B - 20B VND',
    description: 'Ultra-luxury apartments along the Red River. Timeless elegance meets modern comfort.'
  },
  {
    id: '9',
    name: 'The Pinnacle Vung Tau',
    location: 'Vung Tau City, Ba Ria - Vung Tau',
    city: 'Ba Ria - Vung Tau',
    district: 'Vung Tau City',
    thumbnail: 'https://images.unsplash.com/photo-1758750394367-a5f2ff9ba44d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMG1peGVkJTIwZGV2ZWxvcG1lbnR8ZW58MXx8fHwxNzY4MzM5MTM2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    status: 'Now Selling',
    priceRange: '3.5B - 7B VND',
    description: 'Coastal living at its finest. Enjoy sunrise and sunset views from your balcony.'
  }
];

export const mockVouchers: Voucher[] = [
  {
    id: '1',
    title: '500,000 VND Dining Voucher',
    partner: 'The Grill Restaurant',
    pointsCost: 50,
    thumbnail: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwcmVzdGF1cmFudHxlbnwxfHx8fDE3NjgyNDEzMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Enjoy a complimentary dining experience at our premium restaurant partner.',
    expiryDate: '2026-12-31'
  },
  {
    id: '2',
    title: 'Spa Treatment Package',
    partner: 'Serenity Wellness Spa',
    pointsCost: 80,
    thumbnail: 'https://images.unsplash.com/photo-1532926381893-7542290edf1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzcGF8ZW58MXx8fHwxNzY4MjIxODQ3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: '90-minute premium spa treatment including massage and facial.',
    expiryDate: '2026-12-31'
  },
  {
    id: '3',
    title: 'Golf Day Pass',
    partner: 'Saigon Golf Club',
    pointsCost: 120,
    thumbnail: 'https://images.unsplash.com/photo-1538648759472-7251f7cb2c2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xmJTIwY291cnNlfGVufDF8fHx8MTc2ODI3OTkzM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'One day unlimited golf access including cart rental.',
    expiryDate: '2026-06-30'
  },
  {
    id: '4',
    title: '1,000,000 VND Shopping Voucher',
    partner: 'Takashimaya',
    pointsCost: 100,
    thumbnail: 'https://images.unsplash.com/photo-1580793241553-e9f1cce181af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaG9wcGluZyUyMG1hbGx8ZW58MXx8fHwxNzY4MjY2NDY3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Premium shopping voucher valid at all Takashimaya stores.',
    expiryDate: '2026-12-31'
  },
  {
    id: '5',
    title: 'Weekend Staycation',
    partner: 'Ascott Hotels',
    pointsCost: 200,
    thumbnail: 'https://images.unsplash.com/photo-1561501900-3701fa6a0864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbHxlbnwxfHx8fDE3NjgyMzEzNDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: '2-night weekend stay at any Ascott property in Vietnam.',
    expiryDate: '2026-09-30'
  }
];

export const mockPointsTransactions: PointsTransaction[] = [
  {
    id: '1',
    source: 'Apartment Handover - Capital Garden Villa',
    date: '2025-06-30',
    points: 123,
    type: 'earn'
  },
  {
    id: '2',
    source: 'Birthday Bonus',
    date: '2025-08-15',
    points: 10,
    type: 'earn'
  },
  {
    id: '3',
    source: 'Redeemed: Spa Treatment Package',
    date: '2025-09-20',
    points: -80,
    type: 'redeem'
  },
  {
    id: '4',
    source: 'Survey Participation',
    date: '2025-10-05',
    points: 5,
    type: 'earn'
  }
];

export const mockSurveys: Survey[] = [
  {
    id: '1',
    title: 'Handover Experience Feedback',
    eventName: 'Capital Garden Villa Handover',
    date: '2025-07-15',
    status: 'completed'
  },
  {
    id: '2',
    title: 'Customer Satisfaction Survey',
    eventName: 'Q4 2025 Customer Experience',
    date: '2026-01-10',
    status: 'new',
    isNew: true
  },
  {
    id: '3',
    title: 'Amenities Usage Survey',
    eventName: 'Facilities Feedback',
    date: '2025-11-20',
    status: 'completed'
  }
];

// New mock data for added features

export const mockContracts: Contract[] = [
  {
    id: '1',
    apartmentId: '1',
    projectName: 'The Metropole Residences',
    unitCode: 'TMR-12-08',
    contractType: 'SPA',
    contractNumber: 'SPA-2024-001234',
    spaNumber: 'SPA-2024-001234',
    spaDate: '2024-03-15',
    status: 'Active',
    totalContractValue: 8500000000,
    expectedHandoverDate: '2025-12-30',
    signedDocumentUrl: 'https://kyta.capitaland.com/document/SPA-2024-001234'
  },
  {
    id: '2',
    apartmentId: '2',
    projectName: 'Capital Garden Villa',
    unitCode: 'CGV-05-12',
    contractType: 'EA',
    contractNumber: 'EA-2023-005678',
    spaNumber: 'SPA-2023-005678',
    spaDate: '2023-08-20',
    status: 'Active',
    totalContractValue: 12300000000,
    expectedHandoverDate: '2025-06-30',
    actualHandoverDate: '2025-06-25',
    signedDocumentUrl: 'https://kyta.capitaland.com/document/EA-2023-005678'
  },
  {
    id: '3',
    apartmentId: '3',
    projectName: 'Riviera Point',
    unitCode: 'RVP-08-15',
    contractType: 'LA',
    contractNumber: 'LA-2024-002345',
    spaNumber: 'LA-2024-002345',
    spaDate: '2024-01-10',
    status: 'Active',
    totalContractValue: 6800000000,
    expectedHandoverDate: '2025-09-15',
    signedDocumentUrl: 'https://kyta.capitaland.com/document/LA-2024-002345'
  },
  {
    id: '4',
    apartmentId: '4',
    projectName: 'The Vista Verde',
    unitCode: 'TVV-03-22',
    contractType: 'SPA',
    contractNumber: 'SPA-2024-003456',
    spaNumber: 'SPA-2024-003456',
    spaDate: '2024-05-22',
    status: 'Active',
    totalContractValue: 9200000000,
    expectedHandoverDate: '2026-03-30',
    signedDocumentUrl: 'https://kyta.capitaland.com/document/SPA-2024-003456'
  }
];

export const mockHandoverStatus: HandoverStatus[] = [
  {
    apartmentId: '1',
    status: 'Not Ready',
    expectedDate: '2025-12-30',
    constructionProgress: 75
  },
  {
    apartmentId: '2',
    status: 'Ready for Handover',
    expectedDate: '2025-06-30',
    constructionProgress: 100
  }
];

export const mockEvents: Event[] = [
  {
    id: '1',
    name: 'Community Yoga Session',
    description: 'Join us for a relaxing morning yoga session at the rooftop garden. Suitable for all levels. Yoga mats will be provided.',
    date: '2026-01-25',
    time: '07:00 AM',
    location: 'Rooftop Garden, Tower A',
    thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwY2xhc3N8ZW58MXx8fHwxNzM2NzI4MDAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Sports',
    capacity: 30,
    registered: 18,
    status: 'Upcoming',
    checkInWindow: { start: '2026-01-25T06:30:00Z', end: '2026-01-25T07:15:00Z' },
    participationStatus: 'Registered',
    qrCode: 'EVT-YOGA-2026-01-25'
  },
  {
    id: '2',
    name: 'Lunar New Year Celebration',
    description: 'Celebrate Tet with traditional performances, lucky draw, and festive dinner. Bring your family and friends!',
    date: '2026-01-29',
    time: '06:00 PM',
    location: 'Grand Ballroom, Clubhouse',
    thumbnail: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdW5hciUyMG5ldyUyMHllYXJ8ZW58MXx8fHwxNzM2NzI4MDAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Celebration',
    capacity: 200,
    registered: 156,
    status: 'Upcoming',
    checkInWindow: { start: '2026-01-29T17:30:00Z', end: '2026-01-29T18:30:00Z' },
    participationStatus: 'Registered',
    qrCode: 'EVT-TET-2026-01-29'
  },
  {
    id: '3',
    name: 'Financial Planning Workshop',
    description: 'Learn investment strategies and financial planning from certified advisors. Complimentary consultation included.',
    date: '2026-02-08',
    time: '02:00 PM',
    location: 'Conference Room B, Clubhouse',
    thumbnail: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBwbGFubmluZ3xlbnwxfHx8fDE3MzY3MjgwMDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Workshop',
    capacity: 50,
    registered: 32,
    status: 'Upcoming',
    checkInWindow: { start: '2026-02-08T13:30:00Z', end: '2026-02-08T14:15:00Z' },
    participationStatus: 'Not Registered'
  },
  {
    id: '4',
    name: 'Charity Drive: Books for Kids',
    description: 'Donate gently used books for underprivileged children. Collection points at the lobby.',
    date: '2026-01-10',
    time: '09:00 AM',
    location: 'Main Lobby',
    thumbnail: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMGJvb2tzfGVufDF8fHx8MTczNjcyODAwMHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Charity',
    capacity: 0, // No limit
    registered: 45,
    status: 'Completed',
    participationStatus: 'Checked In',
    checkInTime: '2026-01-10T09:15:00Z',
    qrCode: 'EVT-CHARITY-2026-01-10'
  },
  {
    id: '5',
    name: 'Kids Cooking Class',
    description: 'Fun cooking session for children aged 8-12. Learn to make healthy snacks and simple dishes.',
    date: '2026-01-05',
    time: '10:00 AM',
    location: 'Community Kitchen',
    thumbnail: 'https://images.unsplash.com/photo-1556910110-a5a63dfd393c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIwY29va2luZ3xlbnwxfHx8fDE3MzY3MjgwMDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Workshop',
    capacity: 20,
    registered: 20,
    status: 'Completed',
    participationStatus: 'Completed',
    checkInTime: '2026-01-05T09:50:00Z',
    qrCode: 'EVT-COOKING-2026-01-05'
  }
];

export const mockEventSurveys: EventSurvey[] = [
  {
    id: '1',
    eventId: '4',
    eventName: 'Charity Drive: Books for Kids',
    status: 'Available',
    questions: [
      {
        id: 'q1',
        type: 'rating',
        question: 'How would you rate your overall experience?',
        required: true,
        maxRating: 5
      },
      {
        id: 'q2',
        type: 'multiple-choice',
        question: 'What did you like most about the event?',
        required: true,
        options: [
          'Organization and coordination',
          'Venue and facilities',
          'Impact on community',
          'Staff friendliness',
          'Other'
        ]
      },
      {
        id: 'q3',
        type: 'text',
        question: 'Any suggestions for future charity events?',
        required: false
      }
    ]
  },
  {
    id: '2',
    eventId: '5',
    eventName: 'Kids Cooking Class',
    status: 'Completed',
    questions: [
      {
        id: 'q1',
        type: 'rating',
        question: 'How would you rate your overall experience?',
        required: true,
        maxRating: 5
      },
      {
        id: 'q2',
        type: 'text',
        question: 'What did your child enjoy most?',
        required: false
      }
    ],
    submittedAt: '2026-01-05T14:30:00Z'
  }
];

export const mockRefundableBookingForms: RefundableBookingForm[] = [
  {
    id: '1',
    documentName: 'RBF/REMCO – Nguyen Van Anh – F0000001',
    bookingNumber: 'F0000001',
    status: 'Chưa ký',
    lastUpdated: '2026-01-15T10:30:00Z',
    accessCode: 'Z7Hh39',
    step: 'Ký kết tài liệu',
    securityNote: 'Vui lòng không chia sẻ email và mã xác thực này với bất kỳ ai. CapitaLand sẽ không bao giờ yêu cầu mã xác thực của bạn.'
  },
  {
    id: '2',
    documentName: 'RBF/REMCO – Nguyen Van Anh – F0000002',
    bookingNumber: 'F0000002',
    status: 'Chưa ký',
    lastUpdated: '2026-01-18T14:20:00Z',
    accessCode: 'K9Mx47',
    step: 'Ký kết tài liệu',
    securityNote: 'Vui lòng không chia sẻ email và mã xác thực này với bất kỳ ai. CapitaLand sẽ không bao giờ yêu cầu mã xác thực của bạn.'
  },
  {
    id: '3',
    documentName: 'RBF/REMCO – Nguyen Van Anh – F0000003',
    bookingNumber: 'F0000003',
    status: 'Đã ký',
    lastUpdated: '2026-01-10T09:45:00Z',
    accessCode: 'P3Qw12',
    step: 'Hoàn thành',
    securityNote: 'Vui lòng không chia sẻ email và mã xác thực này với bất kỳ ai. CapitaLand sẽ không bao giờ yêu cầu mã xác thực của bạn.',
    signedDate: '2026-01-10T11:30:00Z'
  }
];
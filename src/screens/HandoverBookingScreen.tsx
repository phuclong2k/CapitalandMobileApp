import React, { useState } from 'react';
import { Calendar, Clock, Check, Home, Building2, Award, Bell, User } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { BottomNav } from '../components/ui/BottomNav';
import { useApp } from '../context/AppContext';
import { mockApartments, mockNotifications } from '../data/mockData';

export function HandoverBookingScreen() {
  const { setCurrentScreen, goBack } = useApp();
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const unreadCount = mockNotifications.filter(n => !n.isRead).length;

  const apartmentId = localStorage.getItem('selectedApartmentId') || '2';
  const apartment = mockApartments.find(a => a.id === apartmentId);

  const availableTimes = [
    '09:00 AM', '10:00 AM', '11:00 AM',
    '02:00 PM', '03:00 PM', '04:00 PM'
  ];

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'home') setCurrentScreen('customer-home');
    else if (tab === 'apartments') setCurrentScreen('my-apartments');
    else if (tab === 'loyalty') setCurrentScreen('loyalty-dashboard');
    else if (tab === 'notifications') setCurrentScreen('notifications');
    else if (tab === 'account') setCurrentScreen('account');
  };

  const handleSubmit = () => {
    if (!selectedDate || !selectedTime) {
      alert('Please select both date and time');
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setShowSuccess(true);
      // Auto redirect after 2 seconds
      setTimeout(() => {
        setCurrentScreen('handover-status');
      }, 2000);
    }, 1500);
  };

  // Success Screen
  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex items-center justify-center p-6">
        <Card padding="lg" className="max-w-md w-full">
          <div className="text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed!</h2>
            <p className="text-gray-600 mb-4">
              Your handover appointment has been scheduled
            </p>
            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <p className="text-sm text-gray-600 mb-1">Apartment</p>
              <p className="font-semibold text-gray-900 mb-3">{apartment?.unitCode}</p>
              
              <p className="text-sm text-gray-600 mb-1">Date & Time</p>
              <p className="font-semibold text-gray-900">
                {new Date(selectedDate).toLocaleDateString('vi-VN')} at {selectedTime}
              </p>
            </div>
            <p className="text-sm text-gray-500">
              A confirmation has been sent to your email
            </p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      <TopBar 
        title="Book Handover" 
        showBack 
        onBack={() => goBack()}
      />

      <div className="px-6 py-6 space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Schedule Handover Appointment
          </h1>
          <p className="text-gray-600">
            Choose your preferred date and time for unit handover
          </p>
        </div>

        {/* Apartment Info */}
        {apartment && (
          <Card padding="md" className="bg-[#00289B]/5 border-[#00289B]/10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#00289B]/10 to-[#00289B]/5 rounded-xl flex items-center justify-center">
                <Building2 className="w-6 h-6 text-[#00289B]" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">{apartment.projectName}</p>
                <p className="text-sm text-gray-600">Unit: {apartment.unitCode}</p>
              </div>
            </div>
          </Card>
        )}

        {/* Select Date */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            Select Date
          </label>
          <Input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="w-full"
          />
        </div>

        {/* Select Time */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            Select Time Slot
          </label>
          <div className="grid grid-cols-3 gap-3">
            {availableTimes.map((time) => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`p-3 rounded-2xl border-2 text-center transition-all duration-200 ${
                  selectedTime === time
                    ? 'border-[#00289B] bg-[#00289B]/5 text-[#00289B] font-semibold'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                }`}
              >
                <Clock className="w-4 h-4 mx-auto mb-1" />
                <span className="text-sm">{time}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Important Notes */}
        <Card padding="md" className="bg-blue-50 border-blue-200">
          <h3 className="font-semibold text-gray-900 mb-2">Important Notes</h3>
          <ul className="space-y-1 text-sm text-gray-700">
            <li>• Handover appointments typically take 2-3 hours</li>
            <li>• Please arrive 15 minutes early</li>
            <li>• Bring all required documents (ID, SPA, payment receipts)</li>
            <li>• You can reschedule or cancel up to 24 hours before</li>
          </ul>
        </Card>

        {/* Submit Button */}
        <Button
          fullWidth
          onClick={handleSubmit}
          loading={loading}
          disabled={!selectedDate || !selectedTime}
          icon={<Calendar className="w-5 h-5" />}
        >
          Confirm Booking
        </Button>
      </div>

      <BottomNav
        activeId={activeTab}
        onNavigate={handleNavigate}
        items={[
          { id: 'home', icon: <Home className="w-6 h-6" />, label: 'Home' },
          { id: 'apartments', icon: <Building2 className="w-6 h-6" />, label: 'Apartments' },
          { id: 'loyalty', icon: <Award className="w-6 h-6" />, label: 'Loyalty' },
          { id: 'notifications', icon: <Bell className="w-6 h-6" />, label: 'Notifications', badge: unreadCount },
          { id: 'account', icon: <User className="w-6 h-6" />, label: 'Account' }
        ]}
      />
    </div>
  );
}
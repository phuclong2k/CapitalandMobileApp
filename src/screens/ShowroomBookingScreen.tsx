import React, { useState } from 'react';
import { ArrowLeft, Calendar, Clock, Users, Phone, Building2, MapPin, Check, Home, Award, Bell, User } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { BottomNav } from '../components/ui/BottomNav';
import { useApp } from '../context/AppContext';
import { mockProjects, mockNotifications } from '../data/mockData';

export function ShowroomBookingScreen() {
  const { setCurrentScreen, goBack } = useApp();
  const [selectedProject, setSelectedProject] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [numberOfVisitors, setNumberOfVisitors] = useState('1');
  const [contactPhone, setContactPhone] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const unreadCount = mockNotifications.filter(n => !n.isRead).length;

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'home') setCurrentScreen('customer-home');
    else if (tab === 'apartments') setCurrentScreen('my-apartments');
    else if (tab === 'loyalty') setCurrentScreen('loyalty-dashboard');
    else if (tab === 'notifications') setCurrentScreen('notifications');
    else if (tab === 'account') setCurrentScreen('account');
  };

  const availableTimes = [
    '09:00 AM', '10:00 AM', '11:00 AM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  const handleSubmit = () => {
    if (selectedProject && selectedDate && selectedTime && contactPhone) {
      setShowConfirmation(true);
      setTimeout(() => {
        setCurrentScreen('customer-home');
      }, 2000);
    }
  };

  if (showConfirmation) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <Card padding="lg">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed!</h2>
            <p className="text-gray-600 mb-1">Your showroom visit has been scheduled</p>
            <p className="text-sm text-gray-500">We'll send you a confirmation SMS shortly</p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <TopBar
        title="Book Showroom Visit"
        onBack={goBack}
      />

      <div className="p-6 space-y-6 pb-24">
        {/* Header */}
        <div className="text-center mb-2">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Schedule Your Tour</h1>
          <p className="text-gray-600">Visit our showroom and explore premium living spaces</p>
        </div>

        {/* Select Project */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            Select Project
          </label>
          <div className="grid gap-3">
            {mockProjects.slice(0, 3).map((project) => (
              <Card
                key={project.id}
                padding="none"
                onClick={() => setSelectedProject(project.name)}
                className="transition-all duration-200"
              >
                <div className={`p-4 border-2 rounded-2xl transition-all ${
                  selectedProject === project.name 
                    ? 'border-[#00289B] bg-[#00289B]/5' 
                    : 'border-transparent hover:border-gray-200'
                }`}>
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#00289B]/10 to-[#00289B]/5 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-6 h-6 text-[#00289B]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{project.name}</h3>
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span>{project.location}</span>
                      </div>
                    </div>
                    {selectedProject === project.name && (
                      <div className="w-6 h-6 bg-[#00289B] rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Select Date */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            Preferred Date
          </label>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-[#00289B] focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Select Time */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            Preferred Time
          </label>
          <div className="grid grid-cols-3 gap-2">
            {availableTimes.map((time) => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`py-2.5 px-3 rounded-xl text-sm font-medium transition-all ${
                  selectedTime === time
                    ? 'bg-[#00289B] text-white'
                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-[#00289B]/30'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        {/* Number of Visitors */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            Number of Visitors
          </label>
          <div className="relative">
            <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="number"
              min="1"
              max="10"
              value={numberOfVisitors}
              onChange={(e) => setNumberOfVisitors(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-[#00289B] focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Contact Phone */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            Contact Phone
          </label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="tel"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              placeholder="Enter your phone number"
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-[#00289B] focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Info Banner */}
        <Card padding="md">
          <div className="flex gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1 text-sm">Showroom Location</h3>
              <p className="text-xs text-gray-600">
                123 Premium Boulevard, District 1, Ho Chi Minh City
              </p>
            </div>
          </div>
        </Card>

        {/* Submit Button */}
        <Button
          fullWidth
          onClick={handleSubmit}
          disabled={!selectedProject || !selectedDate || !selectedTime || !contactPhone}
        >
          Confirm Booking
        </Button>

        {/* Bottom padding to account for fixed BottomNav */}
        <div className="h-20" />
      </div>

      {/* Bottom Navigation */}
      <BottomNav
        activeId={activeTab}
        onNavigate={handleNavigate}
        items={[
          { id: 'home', label: 'Home', icon: <Home className="w-5 h-5" /> },
          { id: 'apartments', label: 'Apartments', icon: <Building2 className="w-5 h-5" /> },
          { id: 'loyalty', label: 'Loyalty', icon: <Award className="w-5 h-5" /> },
          { id: 'notifications', label: 'Inbox', icon: <Bell className="w-5 h-5" />, badge: unreadCount },
          { id: 'account', label: 'Account', icon: <User className="w-5 h-5" /> },
        ]}
      />
    </div>
  );
}
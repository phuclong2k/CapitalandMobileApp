import React, { useState } from 'react';
import { Calendar, MapPin, Users, QrCode, FileText, CheckCircle, Clock, Home, Building2, Award, Bell, User, ExternalLink, X } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { BottomNav } from '../components/ui/BottomNav';
import { useApp } from '../context/AppContext';
import { mockEvents, mockEventSurveys, mockNotifications } from '../data/mockData';

export function EventDetailScreen() {
  const { setCurrentScreen, goBack } = useApp();
  const [activeTab, setActiveTab] = useState('home');
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isEventRegistered, setIsEventRegistered] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: 'Nguyễn Văn A',
    cccd: '079099001234',
    phone: '+84 90 123 4567',
    email: 'nguyen.vana@email.com',
    attendees: '',
    notes: '',
    dealerCode: ''
  });

  const unreadCount = mockNotifications.filter(n => !n.isRead).length;

  const eventId = localStorage.getItem('selectedEventId') || '1';
  const fromSurveyNotification = localStorage.getItem('fromSurveyNotification') === 'true';
  const event = mockEvents.find(e => e.id === eventId);
  const survey = mockEventSurveys.find(s => s.eventId === eventId);

  // Clear the flag after reading
  if (fromSurveyNotification) {
    localStorage.removeItem('fromSurveyNotification');
  }

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'home') setCurrentScreen('customer-home');
    else if (tab === 'apartments') setCurrentScreen('my-apartments');
    else if (tab === 'loyalty') setCurrentScreen('loyalty-dashboard');
    else if (tab === 'notifications') setCurrentScreen('notifications');
    else if (tab === 'account') setCurrentScreen('account');
  };

  if (!event) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
        <TopBar 
          title="Event Details" 
          showBack 
          onBack={goBack}
        />
        <div className="p-6">
          <Card padding="lg">
            <p className="text-center text-gray-600">Event not found</p>
          </Card>
        </div>
      </div>
    );
  }

  const isUpcoming = event.status === 'Upcoming' || event.status === 'Ongoing';
  const isRegistered = isEventRegistered || event.participationStatus === 'Registered' || event.participationStatus === 'Checked In' || event.participationStatus === 'Completed';
  const isCheckedIn = event.participationStatus === 'Checked In' || event.participationStatus === 'Completed';
  const isCompleted = event.participationStatus === 'Completed' || event.status === 'Completed';

  // Check if check-in is available (within check-in window)
  const now = new Date();
  const isCheckInAvailable = event.checkInWindow && 
    new Date(event.checkInWindow.start) <= now && 
    new Date(event.checkInWindow.end) >= now &&
    isRegistered &&
    !isCheckedIn;

  const categoryColors = {
    Community: 'bg-blue-100 text-blue-700',
    Workshop: 'bg-purple-100 text-purple-700',
    Celebration: 'bg-red-100 text-red-700',
    Sports: 'bg-green-100 text-green-700',
    Charity: 'bg-amber-100 text-amber-700'
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      <TopBar 
        title="Event Details" 
        showBack 
        onBack={goBack}
      />

      <div className="px-6 py-6 space-y-6">
        {/* Survey Highlight Banner - Show when coming from survey notification */}
        {fromSurveyNotification && survey && survey.status === 'Available' && isCheckedIn && (
          <Card padding="lg" className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  📋 Your Feedback is Important!
                </h3>
                <p className="text-sm text-gray-700 mb-2">
                  Thank you for attending this event. Please take a moment to complete a short survey about your experience.
                </p>
                <div className="flex items-center gap-2 text-sm text-green-700">
                  <Clock className="w-4 h-4" />
                  <span className="font-medium">Takes only 2-3 minutes</span>
                </div>
              </div>
            </div>
            <Button
              fullWidth
              icon={<FileText className="w-5 h-5" />}
              onClick={() => {
                localStorage.setItem('selectedSurveyId', survey.id);
                setCurrentScreen('survey-form');
              }}
            >
              Complete Survey Now
            </Button>
          </Card>
        )}

        {/* Event Image */}
        <div className="relative h-48 rounded-2xl overflow-hidden bg-gray-100">
          <img
            src={event.thumbnail}
            alt={event.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          
          {/* Status Badge */}
          <div className="absolute top-3 right-3">
            <Badge
              variant={
                event.status === 'Upcoming' ? 'info' :
                event.status === 'Ongoing' ? 'warning' :
                event.status === 'Completed' ? 'success' :
                'default'
              }
            >
              {event.status}
            </Badge>
          </div>
        </div>

        {/* Event Header */}
        <div>
          <div className="flex items-start justify-between gap-3 mb-3">
            <h1 className="text-2xl font-bold text-gray-900 flex-1">
              {event.name}
            </h1>
            <span className={`text-xs font-medium px-3 py-1.5 rounded-full ${categoryColors[event.category]}`}>
              {event.category}
            </span>
          </div>

          {/* Participation Status */}
          {(event.participationStatus || isEventRegistered) && (
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle className={`w-5 h-5 ${isCheckedIn ? 'text-green-600' : 'text-[#00289B]'}`} />
              <span className="font-medium text-gray-900">
                Status: <span className={isCheckedIn ? 'text-green-600' : 'text-[#00289B]'}>
                  {isEventRegistered && !event.participationStatus ? 'Registered' : event.participationStatus}
                </span>
              </span>
              {event.checkInTime && (
                <span className="text-sm text-gray-500">
                  • Checked in at {new Date(event.checkInTime).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                </span>
              )}
            </div>
          )}

          <p className="text-gray-600 leading-relaxed">
            {event.description}
          </p>
        </div>

        {/* Event Details Card */}
        <Card padding="lg">
          <h3 className="font-semibold text-gray-900 mb-4">Event Information</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-gray-600 mb-1">Date & Time</p>
                <p className="font-medium text-gray-900">
                  {new Date(event.date).toLocaleDateString('vi-VN', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
                <p className="text-sm text-gray-700">{event.time}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-gray-600 mb-1">Location</p>
                <p className="font-medium text-gray-900">{event.location}</p>
              </div>
            </div>

            {event.capacity > 0 && (
              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600 mb-1">Capacity</p>
                  <p className="font-medium text-gray-900">
                    {event.registered} / {event.capacity} registered
                  </p>
                  {event.capacity - event.registered > 0 && (
                    <p className="text-sm text-green-600">
                      {event.capacity - event.registered} spots remaining
                    </p>
                  )}
                  {event.capacity - event.registered === 0 && (
                    <p className="text-sm text-amber-600">Fully booked</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Check-in Notice */}
        {isCheckInAvailable && (
          <Card padding="md" className="bg-green-50 border-green-200">
            <div className="flex gap-3">
              <Clock className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-green-900 mb-1">Check-in Now Available!</p>
                <p className="text-sm text-green-800">
                  Check-in window is open. Scan the QR code to confirm your attendance.
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Not Checked In Yet */}
        {isRegistered && !isCheckedIn && !isCheckInAvailable && isUpcoming && (
          <Card padding="md" className="bg-blue-50 border-blue-200">
            <div className="flex gap-3">
              <Clock className="w-5 h-5 text-[#00289B] flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-gray-900 mb-1">Check-in Not Available Yet</p>
                <p className="text-sm text-gray-700">
                  Check-in will be available 30 minutes before the event starts.
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          {/* Check-in Button */}
          {isCheckInAvailable && (
            <Button
              fullWidth
              onClick={() => setCurrentScreen('qr-scan')}
              icon={<QrCode className="w-5 h-5" />}
            >
              Scan QR to Check In
            </Button>
          )}

          {/* Register Button */}
          {!isRegistered && isUpcoming && event.capacity > event.registered && (
            <Button
              fullWidth
              onClick={() => setShowRegistrationForm(true)}
            >
              Register for Event
            </Button>
          )}

          {/* Survey Button */}
          {isCheckedIn && survey && (
            <Button
              fullWidth
              variant={survey.status === 'Completed' ? 'secondary' : 'default'}
              icon={<FileText className="w-5 h-5" />}
              onClick={() => {
                localStorage.setItem('selectedSurveyId', survey.id);
                if (survey.status === 'Completed') {
                  alert('You have already completed this survey. Thank you for your feedback!');
                } else {
                  setCurrentScreen('survey-form');
                }
              }}
            >
              {survey.status === 'Completed' ? 'Survey Completed ✓' : 'Complete Event Survey'}
            </Button>
          )}

          {/* View Survey (if completed) */}
          {isCompleted && !isCheckedIn && (
            <Card padding="md" className="bg-gray-50">
              <p className="text-sm text-gray-600 text-center">
                You must check in to access the event survey
              </p>
            </Card>
          )}
        </div>

        {/* Event Info */}
        {isUpcoming && (
          <Card padding="md" className="bg-gray-50">
            <p className="text-sm text-gray-600 text-center">
              Add this event to your calendar or contact us for more information
            </p>
          </Card>
        )}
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

      {/* Registration Form Modal */}
      {showRegistrationForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-3xl">
              <h3 className="text-xl font-bold text-gray-900">Event Registration</h3>
              <button
                onClick={() => setShowRegistrationForm(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="px-6 py-6">
              <form className="space-y-4" onSubmit={(e) => {
                e.preventDefault();
                setShowRegistrationForm(false);
                setShowSuccessModal(true);
                setIsEventRegistered(true);
              }}>
                {/* Name - Prefilled */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#90533A] focus:border-transparent bg-gray-50"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                {/* CCCD - Prefilled, Masked */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    CCCD <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#90533A] focus:border-transparent bg-gray-50"
                    value={formData.cccd.replace(/(\d{3})(\d{3})(\d+)/, '$1-$2-****')}
                    disabled
                  />
                </div>

                {/* Phone - Prefilled */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#90533A] focus:border-transparent bg-gray-50"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                {/* Email - Prefilled */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#90533A] focus:border-transparent bg-gray-50"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                {/* Number of Attendees - Optional */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Number of Attendees
                  </label>
                  <input
                    type="number"
                    min="1"
                    placeholder="e.g., 2"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#90533A] focus:border-transparent"
                    value={formData.attendees}
                    onChange={(e) => setFormData({ ...formData, attendees: e.target.value })}
                  />
                </div>

                {/* Dealer Referral Code - NEW FIELD */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Mã giới thiệu của đại lý
                  </label>
                  <input
                    type="text"
                    placeholder="Enter dealer referral code (if any)"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#90533A] focus:border-transparent"
                    value={formData.dealerCode}
                    onChange={(e) => setFormData({ ...formData, dealerCode: e.target.value })}
                  />
                  <p className="mt-1 text-xs text-gray-500">Optional - Enter if you were referred by a dealer</p>
                </div>

                {/* Notes/Special Requests - Optional */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Notes / Special Requests
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Any special requirements or dietary restrictions..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#90533A] focus:border-transparent resize-none"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="secondary"
                    fullWidth
                    onClick={() => setShowRegistrationForm(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    fullWidth
                  >
                    Submit Registration
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full">
            <div className="p-8 text-center">
              {/* Success Icon */}
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Registration Successful!
              </h3>
              
              <p className="text-gray-600 mb-6">
                You have successfully registered for <span className="font-semibold">{event.name}</span>. 
                We look forward to seeing you there!
              </p>

              <div className="space-y-3">
                <Button
                  fullWidth
                  variant="primary"
                  onClick={() => {
                    setShowSuccessModal(false);
                    goBack();
                  }}
                >
                  Done
                </Button>
                <button
                  className="w-full text-sm text-gray-600 hover:text-gray-900 transition-colors"
                  onClick={() => setShowSuccessModal(false)}
                >
                  View Event Details
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
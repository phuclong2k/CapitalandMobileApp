import React, { useState } from 'react';
import { Calendar, CheckCircle, Clock, FileText, IdCard, Key, Camera, MapPin, Phone, Home, Building2, Award, Bell, User } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { BottomNav } from '../components/ui/BottomNav';
import { useApp } from '../context/AppContext';
import { mockHandoverStatus, mockApartments, mockNotifications } from '../data/mockData';

export function HandoverStatusScreen() {
  const { setCurrentScreen } = useApp();
  const [activeTab, setActiveTab] = useState('home');

  const unreadCount = mockNotifications.filter(n => !n.isRead).length;

  // Get handover status for selected apartment
  const apartmentId = localStorage.getItem('selectedApartmentId') || '2';
  const handoverStatus = mockHandoverStatus.find(h => h.apartmentId === apartmentId);
  const apartment = mockApartments.find(a => a.id === apartmentId);

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'home') setCurrentScreen('customer-home');
    else if (tab === 'apartments') setCurrentScreen('my-apartments');
    else if (tab === 'loyalty') setCurrentScreen('loyalty-dashboard');
    else if (tab === 'notifications') setCurrentScreen('notifications');
    else if (tab === 'account') setCurrentScreen('account');
  };

  if (!handoverStatus || !apartment) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
        <TopBar 
          title="Handover Status" 
          showBack 
          onBack={() => setCurrentScreen('apartment-detail')}
        />
        <div className="p-6">
          <Card padding="lg">
            <p className="text-center text-gray-600">Handover information not available.</p>
          </Card>
        </div>
      </div>
    );
  }

  const isReady = handoverStatus.status === 'Ready for Handover';
  const isBooked = handoverStatus.status === 'Booked';
  const isCompleted = handoverStatus.status === 'Completed';

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      <TopBar 
        title="Handover Status" 
        showBack 
        onBack={() => setCurrentScreen('apartment-detail')}
      />

      <div className="px-6 py-6 space-y-6">
        {/* Status Header */}
        <Card padding="lg" className="bg-gradient-to-br from-[#00289B]/5 to-white border border-[#00289B]/10">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                isCompleted ? 'bg-green-100' :
                isBooked || isReady ? 'bg-blue-100' :
                'bg-gray-100'
              }`}>
                {isCompleted ? (
                  <CheckCircle className="w-8 h-8 text-green-600" />
                ) : isBooked || isReady ? (
                  <Key className="w-8 h-8 text-[#00289B]" />
                ) : (
                  <Clock className="w-8 h-8 text-gray-500" />
                )}
              </div>
            </div>
            
            <Badge
              variant={
                isCompleted ? 'success' :
                isBooked || isReady ? 'info' :
                'default'
              }
              className="mb-3"
            >
              {handoverStatus.status}
            </Badge>

            <h2 className="text-xl font-bold text-gray-900 mb-2">
              {apartment.projectName}
            </h2>
            <p className="text-gray-600">
              Unit: <span className="font-semibold">{apartment.unitCode}</span>
            </p>
          </div>
        </Card>

        {/* Construction Progress */}
        <Card padding="lg">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Construction Progress</h3>
            <span className="text-lg font-bold text-[#00289B]">
              {handoverStatus.constructionProgress}%
            </span>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#00289B] rounded-full transition-all duration-500"
              style={{ width: `${handoverStatus.constructionProgress}%` }}
            />
          </div>
        </Card>

        {/* Date Information */}
        <Card padding="lg">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-600 mb-1">Expected Handover Date</p>
                <p className="font-semibold text-gray-900">
                  {new Date(handoverStatus.expectedDate).toLocaleDateString('vi-VN', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
            </div>

            {isBooked && handoverStatus.bookedDate && (
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1">Your Appointment</p>
                  <p className="font-semibold text-gray-900">
                    {new Date(handoverStatus.bookedDate).toLocaleDateString('vi-VN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                    {handoverStatus.bookedTime && ` at ${handoverStatus.bookedTime}`}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Booking ID: {handoverStatus.bookingId}
                  </p>
                </div>
              </div>
            )}

            {isCompleted && handoverStatus.actualDate && (
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1">Handover Completed</p>
                  <p className="font-semibold text-gray-900">
                    {new Date(handoverStatus.actualDate).toLocaleDateString('vi-VN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Not Ready Message */}
        {!isReady && !isBooked && !isCompleted && (
          <Card padding="md" className="bg-amber-50 border-amber-200">
            <div className="flex gap-3">
              <Clock className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-amber-900 mb-1">Handover Not Available Yet</p>
                <p className="text-sm text-amber-800">
                  Your unit is still under construction ({handoverStatus.constructionProgress}% complete). 
                  We'll notify you when it's ready for handover.
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Handover Checklist */}
        {(isReady || isBooked) && !isCompleted && (
          <Card padding="lg">
            <h3 className="font-semibold text-gray-900 mb-4">Handover Checklist</h3>
            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-[#00289B]/10 flex items-center justify-center flex-shrink-0">
                  <IdCard className="w-4 h-4 text-[#00289B]" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Original ID/Passport</p>
                  <p className="text-sm text-gray-600">Bring your identification document</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-[#00289B]/10 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-4 h-4 text-[#00289B]" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Original SPA Contract</p>
                  <p className="text-sm text-gray-600">Signed Sale & Purchase Agreement</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-[#00289B]/10 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-4 h-4 text-[#00289B]" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Payment Receipts</p>
                  <p className="text-sm text-gray-600">All payment confirmation documents</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-[#00289B]/10 flex items-center justify-center flex-shrink-0">
                  <Camera className="w-4 h-4 text-[#00289B]" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Camera/Phone</p>
                  <p className="text-sm text-gray-600">For unit inspection photos</p>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Location & Contact */}
        {(isReady || isBooked) && !isCompleted && (
          <Card padding="lg">
            <h3 className="font-semibold text-gray-900 mb-4">Handover Location</h3>
            <div className="space-y-3">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <div>
                  <p className="font-medium text-gray-900">{apartment.projectName}</p>
                  <p className="text-sm text-gray-600">Main Lobby, Ground Floor</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Phone className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <div>
                  <p className="font-medium text-gray-900">Hotline: 1900 1234</p>
                  <p className="text-sm text-gray-600">Available 8:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Action Buttons */}
        {isReady && !isBooked && !isCompleted && (
          <Button
            fullWidth
            onClick={() => setCurrentScreen('handover-booking')}
            icon={<Calendar className="w-5 h-5" />}
          >
            Book Handover Appointment
          </Button>
        )}

        {isBooked && (
          <div className="space-y-3">
            <Button
              fullWidth
              variant="secondary"
              onClick={() => setCurrentScreen('handover-booking')}
            >
              Reschedule Appointment
            </Button>
            <Button
              fullWidth
              variant="ghost"
              onClick={() => {
                if (confirm('Are you sure you want to cancel this appointment?')) {
                  alert('Appointment cancelled. You can rebook anytime.');
                  setCurrentScreen('apartment-detail');
                }
              }}
            >
              Cancel Appointment
            </Button>
          </div>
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
    </div>
  );
}

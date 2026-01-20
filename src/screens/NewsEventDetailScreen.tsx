import React from 'react';
import { ArrowLeft, Calendar, MapPin, Clock, Share2, Home, Building2, Award, Bell, User } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { BottomNav } from '../components/ui/BottomNav';
import { useApp } from '../context/AppContext';
import { mockNotifications } from '../data/mockData';

export function NewsEventDetailScreen() {
  const { setCurrentScreen, goBack } = useApp();
  const [activeTab, setActiveTab] = React.useState('home');

  const unreadCount = mockNotifications.filter(n => !n.isRead).length;

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'home') setCurrentScreen('customer-home');
    else if (tab === 'apartments') setCurrentScreen('my-apartments');
    else if (tab === 'loyalty') setCurrentScreen('loyalty-dashboard');
    else if (tab === 'notifications') setCurrentScreen('notifications');
    else if (tab === 'account') setCurrentScreen('account');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar
        title="News Detail"
        onBack={goBack}
        rightAction={
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Share2 className="w-5 h-5 text-gray-700" />
          </button>
        }
      />

      <div className="pb-6">
        {/* Hero Image */}
        <div className="w-full h-64 bg-gray-200 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop"
            alt="News"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="info" size="sm">News</Badge>
              <span className="text-sm text-gray-500">January 12, 2026</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-3">
              CapitaLand Opens New Premium Showroom
            </h1>
            <p className="text-gray-600 leading-relaxed">
              Experience luxury living at our state-of-the-art showroom featuring the latest interior designs and smart home technology.
            </p>
          </div>

          {/* Details Card */}
          <Card padding="md">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Date & Time</p>
                  <p className="text-sm text-gray-600">January 12, 2026 • 9:00 AM - 6:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Location</p>
                  <p className="text-sm text-gray-600">123 Premium Boulevard, District 1, HCMC</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Content */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-gray-900">About This News</h2>
            <p className="text-gray-600 leading-relaxed">
              CapitaLand is thrilled to announce the grand opening of our newest premium showroom, designed to showcase the pinnacle of modern luxury living. This state-of-the-art facility spans over 3,000 square meters and features fully furnished model units from our flagship projects.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Visitors will have the opportunity to experience firsthand our innovative smart home systems, premium finishes, and thoughtful design elements that have become synonymous with CapitaLand quality. Our experienced consultants will be on hand to answer questions and provide detailed information about our current projects.
            </p>
            <h3 className="text-base font-semibold text-gray-900 pt-2">Highlights:</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>Fully furnished model units from 5 different projects</li>
              <li>Interactive smart home technology demonstrations</li>
              <li>VR tours of upcoming developments</li>
              <li>One-on-one consultations with property experts</li>
              <li>Exclusive launch offers for showroom visitors</li>
            </ul>
          </div>

          {/* CTA */}
          <div className="pt-2">
            <Button
              fullWidth
              onClick={() => setCurrentScreen('showroom-booking')}
            >
              Book Showroom Visit
            </Button>
          </div>

          {/* Bottom padding to account for fixed BottomNav */}
          <div className="h-20" />
        </div>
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
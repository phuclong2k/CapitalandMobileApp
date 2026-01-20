import React, { useState } from 'react';
import { ArrowLeft, ChevronRight, PartyPopper, Home, Building2, Award, Bell, User, Newspaper, UserCircle } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { BottomNav } from '../components/ui/BottomNav';
import { useApp } from '../context/AppContext';
import { mockNotifications } from '../data/mockData';

interface NewsEvent {
  id: string;
  type: 'news' | 'event';
  title: string;
  description: string;
  date: string;
  imageUrl?: string;
}

const mockNewsEvents: NewsEvent[] = [
  {
    id: '1',
    type: 'news',
    title: 'CapitaLand Opens New Premium Showroom',
    description: 'Experience luxury living at our state-of-the-art showroom featuring the latest interior designs',
    date: 'Jan 12, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop'
  },
  {
    id: '2',
    type: 'event',
    title: 'VIP Customer Appreciation Day',
    description: 'Join us for an exclusive event with special offers and refreshments',
    date: 'Jan 18, 2026'
  },
  {
    id: '3',
    type: 'news',
    title: 'New Smart Home Features Launched',
    description: 'Discover the latest smart home technology integrated into all new units',
    date: 'Jan 8, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop'
  },
  {
    id: '4',
    type: 'news',
    title: 'Award-Winning Architecture Design',
    description: 'CapitaLand receives prestigious architecture award for innovative design',
    date: 'Jan 5, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop'
  },
  {
    id: '5',
    type: 'event',
    title: 'Grand Opening Ceremony',
    description: 'Celebrate the grand opening of The Metropole Residences with exclusive launch offers',
    date: 'Jan 25, 2026'
  },
  {
    id: '6',
    type: 'news',
    title: 'Sustainable Living Initiatives',
    description: 'Learn about our commitment to eco-friendly and sustainable development',
    date: 'Dec 28, 2025',
    imageUrl: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=400&h=300&fit=crop'
  }
];

export function NewsEventsListScreen() {
  const { setCurrentScreen, user } = useApp();
  const [filter, setFilter] = useState<'all' | 'news' | 'event'>('all');
  const [activeTab, setActiveTab] = useState('news');

  const unreadCount = mockNotifications.filter(n => !n.isRead).length;
  const isVisitor = user?.type === 'visitor';

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    
    if (isVisitor) {
      // Visitor navigation
      if (tab === 'home') setCurrentScreen('visitor-home');
      else if (tab === 'projects') setCurrentScreen('projects-list');
      else if (tab === 'news') setCurrentScreen('news-events-list');
      else if (tab === 'account') setCurrentScreen('auth-v2-login');
    } else {
      // Customer navigation
      if (tab === 'home') setCurrentScreen('customer-home');
      else if (tab === 'apartments') setCurrentScreen('my-apartments');
      else if (tab === 'loyalty') setCurrentScreen('loyalty-dashboard');
      else if (tab === 'notifications') setCurrentScreen('notifications');
      else if (tab === 'account') setCurrentScreen('account');
    }
  };

  const filteredItems = filter === 'all' 
    ? mockNewsEvents 
    : mockNewsEvents.filter(item => item.type === filter);

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar
        title="News & Events"
        onBack={() => setCurrentScreen(isVisitor ? 'visitor-home' : 'customer-home')}
      />

      <div className="p-6">
        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-xl font-medium transition-all ${
              filter === 'all'
                ? 'bg-[#00289B] text-white'
                : 'bg-white text-gray-700 border-2 border-gray-200'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('news')}
            className={`px-4 py-2 rounded-xl font-medium transition-all ${
              filter === 'news'
                ? 'bg-[#00289B] text-white'
                : 'bg-white text-gray-700 border-2 border-gray-200'
            }`}
          >
            News
          </button>
          <button
            onClick={() => setFilter('event')}
            className={`px-4 py-2 rounded-xl font-medium transition-all ${
              filter === 'event'
                ? 'bg-[#00289B] text-white'
                : 'bg-white text-gray-700 border-2 border-gray-200'
            }`}
          >
            Events
          </button>
        </div>

        {/* News & Events List */}
        <div className="space-y-3">
          {filteredItems.map((item) => (
            <Card
              key={item.id}
              padding="none"
              onClick={() => setCurrentScreen('news-event-detail')}
            >
              <div className="p-4 flex gap-3">
                {/* Thumbnail */}
                <div className="w-16 h-16 rounded-lg flex-shrink-0 overflow-hidden">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                      <PartyPopper className="w-8 h-8 text-purple-600" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge 
                      variant={item.type === 'news' ? 'info' : 'warning'} 
                      size="sm"
                    >
                      {item.type === 'news' ? 'News' : 'Event'}
                    </Badge>
                    <span className="text-xs text-gray-500">{item.date}</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-600 line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
              </div>
            </Card>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No items to display</p>
          </div>
        )}

        {/* Bottom padding to account for fixed BottomNav */}
        <div className="h-20" />
      </div>

      {/* Bottom Navigation */}
      <BottomNav
        activeId={activeTab}
        onNavigate={handleNavigate}
        items={
          isVisitor
            ? [
                { id: 'home', label: 'Home', icon: <Home className="w-5 h-5" /> },
                { id: 'projects', label: 'Projects', icon: <Building2 className="w-5 h-5" /> },
                { id: 'news', label: 'News', icon: <Newspaper className="w-5 h-5" /> },
                { id: 'account', label: 'Account', icon: <UserCircle className="w-5 h-5" /> },
              ]
            : [
                { id: 'home', label: 'Home', icon: <Home className="w-5 h-5" /> },
                { id: 'apartments', label: 'Apartments', icon: <Building2 className="w-5 h-5" /> },
                { id: 'loyalty', label: 'Loyalty', icon: <Award className="w-5 h-5" /> },
                { id: 'notifications', label: 'Inbox', icon: <Bell className="w-5 h-5" />, badge: unreadCount },
                { id: 'account', label: 'Account', icon: <User className="w-5 h-5" /> },
              ]
        }
      />
    </div>
  );
}
import React, { useState } from 'react';
import { Calendar, MapPin, Users, ChevronRight, Home, Building2, Award, Bell, User } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Tabs } from '../components/ui/Tabs';
import { BottomNav } from '../components/ui/BottomNav';
import { EmptyState } from '../components/ui/EmptyState';
import { useApp } from '../context/AppContext';
import { mockEvents, mockNotifications } from '../data/mockData';
import type { Event } from '../types';

export function EventsListScreen() {
  const { setCurrentScreen } = useApp();
  const [activeTab, setActiveTab] = useState('upcoming');
  const [navTab, setNavTab] = useState('home');

  const unreadCount = mockNotifications.filter(n => !n.isRead).length;

  const upcomingEvents = mockEvents.filter(e => e.status === 'Upcoming' || e.status === 'Ongoing');
  const pastEvents = mockEvents.filter(e => e.status === 'Completed' || e.status === 'Cancelled');

  const handleNavigate = (tab: string) => {
    setNavTab(tab);
    if (tab === 'home') setCurrentScreen('customer-home');
    else if (tab === 'apartments') setCurrentScreen('my-apartments');
    else if (tab === 'loyalty') setCurrentScreen('loyalty-dashboard');
    else if (tab === 'notifications') setCurrentScreen('notifications');
    else if (tab === 'account') setCurrentScreen('account');
  };

  const handleEventClick = (event: Event) => {
    localStorage.setItem('selectedEventId', event.id);
    setCurrentScreen('event-detail');
  };

  const renderEventCard = (event: Event) => {
    const categoryColors = {
      Community: 'bg-blue-100 text-blue-700',
      Workshop: 'bg-purple-100 text-purple-700',
      Celebration: 'bg-red-100 text-red-700',
      Sports: 'bg-green-100 text-green-700',
      Charity: 'bg-amber-100 text-amber-700'
    };

    return (
      <Card
        key={event.id}
        padding="none"
        onClick={() => handleEventClick(event)}
        className="hover:shadow-lg transition-shadow duration-200 cursor-pointer"
      >
        <div className="flex gap-4 p-4">
          {/* Event Image */}
          <div className="w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden bg-gray-100">
            <img
              src={event.thumbnail}
              alt={event.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Event Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-semibold text-gray-900 leading-tight line-clamp-2">
                {event.name}
              </h3>
            </div>

            <div className="space-y-1 mb-2">
              <div className="flex items-center gap-1.5 text-sm text-gray-600">
                <Calendar className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">
                  {new Date(event.date).toLocaleDateString('vi-VN')} • {event.time}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-gray-600">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">{event.location}</span>
              </div>
              {event.capacity > 0 && (
                <div className="flex items-center gap-1.5 text-sm text-gray-600">
                  <Users className="w-4 h-4 flex-shrink-0" />
                  <span>{event.registered}/{event.capacity} registered</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${categoryColors[event.category]}`}>
                {event.category}
              </span>
              {event.participationStatus && (
                <Badge
                  variant={
                    event.participationStatus === 'Checked In' ? 'success' :
                    event.participationStatus === 'Registered' ? 'info' :
                    event.participationStatus === 'Completed' ? 'default' :
                    'default'
                  }
                  className="text-xs"
                >
                  {event.participationStatus}
                </Badge>
              )}
            </div>
          </div>

          <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" />
        </div>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      <TopBar 
        title="Community Events" 
        showBack 
        onBack={() => setCurrentScreen('customer-home')}
      />

      <div className="px-6 py-6">
        {/* Tabs */}
        <div className="mb-6">
          <Tabs
            tabs={[
              { id: 'upcoming', label: 'Upcoming' },
              { id: 'past', label: 'Past' }
            ]}
            activeTab={activeTab}
            onChange={setActiveTab}
          />
        </div>

        {/* Upcoming Events */}
        {activeTab === 'upcoming' && (
          <div className="space-y-4">
            {upcomingEvents.length > 0 ? (
              upcomingEvents.map(renderEventCard)
            ) : (
              <EmptyState
                icon={<Calendar className="w-16 h-16" />}
                title="No Upcoming Events"
                description="Check back later for new community events"
              />
            )}
          </div>
        )}

        {/* Past Events */}
        {activeTab === 'past' && (
          <div className="space-y-4">
            {pastEvents.length > 0 ? (
              pastEvents.map(renderEventCard)
            ) : (
              <EmptyState
                icon={<Calendar className="w-16 h-16" />}
                title="No Past Events"
                description="Your event history will appear here"
              />
            )}
          </div>
        )}
      </div>

      <BottomNav
        activeId={navTab}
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

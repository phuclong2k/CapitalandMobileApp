import React, { useState } from 'react';
import { Bell, Filter, CheckCheck } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { EmptyState } from '../components/ui/EmptyState';
import { useApp } from '../context/AppContext';
import { mockNotifications } from '../data/mockData';
import { getRelativeTime } from '../utils/format';

export function NotificationsScreen() {
  const { setCurrentScreen, goBack } = useApp();
  const [filter, setFilter] = useState<string>('all');

  const filteredNotifications = filter === 'all' 
    ? mockNotifications 
    : mockNotifications.filter(n => n.category === filter);

  const handleNotificationClick = (notification: typeof mockNotifications[0]) => {
    // If it's an RBF notification, navigate to RBF Center with pending filter
    if (notification.category === 'RBF' && notification.rbfId) {
      // Store the rbfId and set filter to pending
      localStorage.setItem('selectedRBFId', notification.rbfId);
      localStorage.setItem('rbfCenterFilter', 'Chưa ký');
      setCurrentScreen('rbf-center');
    }
    // If it's a survey notification, navigate to event detail with survey
    else if (notification.category === 'Survey' && notification.eventId) {
      // Store the eventId in localStorage for EventDetailScreen to use
      localStorage.setItem('selectedEventId', notification.eventId);
      localStorage.setItem('fromSurveyNotification', 'true');
      setCurrentScreen('event-detail');
    } else {
      setCurrentScreen('notification-detail');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar 
        title="Notifications" 
        showBack 
        onBack={goBack}
        rightAction={
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <CheckCheck className="w-5 h-5 text-gray-700" />
          </button>
        }
      />

      {/* Filter Tabs */}
      <div className="bg-white border-b border-gray-200 px-6 py-3">
        <div className="flex gap-2 overflow-x-auto">
          {['all', 'RBF', 'Survey', 'Contract', 'Payment', 'Emergency', 'General'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                filter === f 
                  ? 'bg-[#00289B] text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {f === 'all' ? 'All' : f}
            </button>
          ))}
        </div>
      </div>
      
      <div className="px-6 py-6 space-y-3">
        {filteredNotifications.length === 0 ? (
          <EmptyState
            icon={<Bell className="w-16 h-16" />}
            title="No notifications"
            description="You're all caught up! Check back later for updates."
          />
        ) : (
          filteredNotifications.map((notification) => (
            <Card 
              key={notification.id}
              padding="none"
              onClick={() => handleNotificationClick(notification)}
              className={!notification.isRead ? 'border-l-4 border-l-[#00289B]' : ''}
            >
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <Badge 
                    variant={
                      notification.category === 'Emergency' ? 'danger' :
                      notification.category === 'Payment' ? 'warning' :
                      notification.category === 'Contract' ? 'info' :
                      notification.category === 'Survey' ? 'success' :
                      notification.category === 'RBF' ? 'warning' :
                      'default'
                    }
                    size="sm"
                  >
                    {notification.category}
                  </Badge>
                  <span className="text-xs text-gray-500">{getRelativeTime(notification.date)}</span>
                </div>
                <h3 className={`font-semibold mb-1 ${!notification.isRead ? 'text-gray-900' : 'text-gray-700'}`}>
                  {notification.title}
                </h3>
                <p className="text-sm text-gray-600 line-clamp-2">
                  {notification.body}
                </p>
                {!notification.isRead && (
                  <div className="mt-2 inline-flex items-center gap-1 text-xs text-blue-600 font-medium">
                    <div className="w-2 h-2 bg-blue-600 rounded-full" />
                    New
                  </div>
                )}
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
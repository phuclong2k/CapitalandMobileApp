import React from 'react';
import { Calendar, Tag, ExternalLink } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useApp } from '../context/AppContext';
import { mockNotifications } from '../data/mockData';
import { formatDateTime } from '../utils/format';

export function NotificationDetailScreen() {
  const { setCurrentScreen } = useApp();
  const notification = mockNotifications[0];

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar 
        title="Notification" 
        showBack 
        onBack={() => setCurrentScreen('notifications')}
      />

      <div className="px-6 py-6">
        <Card padding="md">
          <div className="flex items-center gap-3 mb-4">
            <Badge 
              variant={
                notification.category === 'Emergency' ? 'danger' :
                notification.category === 'Payment' ? 'warning' :
                notification.category === 'Contract' ? 'info' :
                'default'
              }
            >
              {notification.category}
            </Badge>
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <Calendar className="w-4 h-4" />
              {formatDateTime(notification.date)}
            </div>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            {notification.title}
          </h1>

          <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed">
            <p>{notification.body}</p>
            
            {notification.category === 'Payment' && (
              <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-sm text-amber-800">
                  <strong>Important:</strong> Please ensure payment is made before the due date 
                  to avoid late fees and maintain your payment schedule.
                </p>
              </div>
            )}

            {notification.category === 'Emergency' && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-800">
                  <strong>Emergency Contact:</strong> For urgent assistance, 
                  please contact our 24/7 hotline at +84 28 1234 5678
                </p>
              </div>
            )}
          </div>

          {notification.link && (
            <div className="mt-6">
              <Button
                fullWidth
                variant="primary"
                icon={<ExternalLink className="w-5 h-5" />}
                onClick={() => {
                  if (notification.link?.includes('payment')) {
                    setCurrentScreen('payment-schedule');
                  }
                }}
              >
                View Details
              </Button>
            </div>
          )}
        </Card>

        {/* Related Actions */}
        <div className="mt-6">
          <h3 className="font-semibold text-gray-900 mb-3">Related Actions</h3>
          <div className="space-y-2">
            <Card padding="none">
              <button
                onClick={() => setCurrentScreen('my-apartments')}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
              >
                <span className="text-gray-900">View My Apartments</span>
                <ExternalLink className="w-4 h-4 text-gray-400" />
              </button>
            </Card>
            <Card padding="none">
              <button
                onClick={() => setCurrentScreen('account')}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
              >
                <span className="text-gray-900">Contact Support</span>
                <ExternalLink className="w-4 h-4 text-gray-400" />
              </button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

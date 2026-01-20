import React, { useState } from 'react';
import { FileText, Download, Search, Building2, Home, Award, Bell, User } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { BottomNav } from '../components/ui/BottomNav';
import { useApp } from '../context/AppContext';
import { mockNotifications } from '../data/mockData';

interface Brochure {
  id: string;
  title: string;
  projectName: string;
  fileSize: string;
  thumbnail?: string;
  category: string;
}

const mockBrochures: Brochure[] = [
  {
    id: '1',
    title: 'The Metropole Residences - Full Brochure',
    projectName: 'The Metropole Residences',
    fileSize: '8.5 MB',
    thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop',
    category: 'Project Brochure'
  },
  {
    id: '2',
    title: 'Capital Garden Villa - Master Plan',
    projectName: 'Capital Garden Villa',
    fileSize: '5.2 MB',
    thumbnail: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop',
    category: 'Master Plan'
  },
  {
    id: '3',
    title: 'Smart Home Features Guide',
    projectName: 'The Metropole Residences',
    fileSize: '3.1 MB',
    category: 'Feature Guide'
  },
  {
    id: '4',
    title: 'Payment Plan Options',
    projectName: 'All Projects',
    fileSize: '1.8 MB',
    category: 'Payment Info'
  }
];

export function BrochuresScreen() {
  const { setCurrentScreen } = useApp();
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

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar
        title="Brochures & Documents"
        onBack={() => setCurrentScreen('customer-home')}
        rightAction={
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Search className="w-5 h-5 text-gray-700" />
          </button>
        }
      />

      <div className="p-6 space-y-4">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Download Resources</h1>
          <p className="text-gray-600">Access project brochures and documentation</p>
        </div>

        {/* Brochures List */}
        {mockBrochures.map((brochure) => (
          <Card key={brochure.id} padding="none">
            <div className="p-4">
              <div className="flex gap-4">
                {brochure.thumbnail ? (
                  <div className="w-20 h-20 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden">
                    <img 
                      src={brochure.thumbnail} 
                      alt={brochure.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-20 h-20 bg-[#00289B]/10 rounded-lg flex-shrink-0 flex items-center justify-center">
                    <FileText className="w-10 h-10 text-[#00289B]" />
                  </div>
                )}
                
                <div className="flex-1 min-w-0">
                  <Badge variant="info" size="sm" className="mb-2">
                    {brochure.category}
                  </Badge>
                  <h3 className="font-semibold text-gray-900 mb-1 text-sm">
                    {brochure.title}
                  </h3>
                  <p className="text-xs text-gray-600 mb-2">{brochure.projectName}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{brochure.fileSize}</span>
                    <button className="flex items-center gap-1.5 text-[#00289B] text-sm font-medium">
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}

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

import React, { useState, useMemo } from 'react';
import { Building2, MapPin, ChevronRight, Home, Award, Bell, User, Search, X } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { BottomNav } from '../components/ui/BottomNav';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { mockProjects, mockNotifications } from '../data/mockData';

export function ProjectsListScreen() {
  const { setCurrentScreen, user, goBack } = useApp();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = React.useState('home');
  const [searchQuery, setSearchQuery] = useState('');

  const unreadCount = mockNotifications.filter(n => !n.isRead).length;

  // Filter projects based on search only
  const filteredProjects = useMemo(() => {
    if (searchQuery === '') return mockProjects;
    
    return mockProjects.filter(project => {
      const query = searchQuery.toLowerCase();
      return (
        project.name.toLowerCase().includes(query) ||
        project.location.toLowerCase().includes(query) ||
        project.city.toLowerCase().includes(query) ||
        project.district.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query)
      );
    });
  }, [searchQuery]);

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'home') {
      setCurrentScreen(user ? 'customer-home' : 'visitor-home');
    }
    else if (tab === 'apartments') setCurrentScreen('my-apartments');
    else if (tab === 'loyalty') setCurrentScreen('loyalty-dashboard');
    else if (tab === 'notifications') setCurrentScreen('notifications');
    else if (tab === 'account') setCurrentScreen('account');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-24">
      <TopBar 
        title={t('projects.title')}
        showBack 
        onBack={goBack}
      />
      
      {/* Search Bar */}
      <div className="px-6 pt-6 pb-4 bg-white border-b border-gray-100">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder={t('projects.searchPlaceholder')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-10 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00289B] focus:border-transparent transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>
          )}
        </div>

        {/* Results Count */}
        <div className="mt-3">
          <p className="text-sm text-gray-600">
            {filteredProjects.length} {filteredProjects.length === 1 ? t('projects.project') : t('projects.projectsFound')}
          </p>
        </div>
      </div>
      
      {/* Projects List */}
      <div className="px-6 py-6 space-y-4">
        {filteredProjects.length === 0 ? (
          <Card padding="lg" className="text-center">
            <div className="py-8">
              <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="font-bold text-lg text-gray-900 mb-2">{t('projects.noProjects')}</h3>
              <p className="text-sm text-gray-600 mb-4">
                {t('projects.adjustSearch')}
              </p>
              <button
                onClick={() => setSearchQuery('')}
                className="px-6 py-2 bg-[#00289B] text-white rounded-lg font-medium hover:bg-[#001f7a] transition-colors"
              >
                {t('projects.clearSearch')}
              </button>
            </div>
          </Card>
        ) : (
          filteredProjects.map((project) => (
            <Card 
              key={project.id}
              padding="none"
              onClick={() => {
                localStorage.setItem('selectedProjectId', project.id);
                setCurrentScreen('project-detail');
              }}
              className="overflow-hidden hover:shadow-lg transition-shadow duration-200"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.thumbnail} 
                  alt={project.name}
                  className="w-full h-full object-cover"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                
                {/* Status Badge */}
                <div className="absolute top-3 right-3">
                  <Badge 
                    variant={
                      project.status === 'Now Selling' ? 'success' :
                      project.status === 'Launching Soon' ? 'warning' :
                      'default'
                    }
                  >
                    {project.status}
                  </Badge>
                </div>
              </div>
              
              <div className="p-5">
                <h3 className="font-bold text-lg text-gray-900 mb-2">{project.name}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                  <MapPin className="w-4 h-4 flex-shrink-0" />
                  <span className="line-clamp-1">{project.location}</span>
                </div>
                {project.priceRange && (
                  <p className="text-sm font-semibold text-[#00289B] mb-3">
                    {project.priceRange}
                  </p>
                )}
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex items-center justify-between text-[#00289B] font-medium text-sm">
                  <span>{t('common.viewDetails')}</span>
                  <ChevronRight className="w-5 h-5" />
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Bottom Navigation */}
      <BottomNav
        activeId={activeTab}
        onNavigate={handleNavigate}
        items={[
          { id: 'home', label: t('nav.home'), icon: <Home className="w-5 h-5" /> },
          { id: 'apartments', label: t('nav.apartments'), icon: <Building2 className="w-5 h-5" /> },
          { id: 'loyalty', label: t('nav.loyalty'), icon: <Award className="w-5 h-5" /> },
          { id: 'notifications', label: t('nav.inbox'), icon: <Bell className="w-5 h-5" />, badge: unreadCount },
          { id: 'account', label: t('nav.account'), icon: <User className="w-5 h-5" /> },
        ]}
      />
    </div>
  );
}
import React from 'react';
import { Building2, Calendar, Camera, CheckCircle, Clock, ChevronRight, Download } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useApp } from '../context/AppContext';

interface ProgressUpdate {
  id: string;
  date: string;
  title: string;
  description: string;
  images: string[];
}

export function ConstructionUpdatesScreen() {
  const { setCurrentScreen, goBack } = useApp();

  // Mock data - in real app, fetch from API based on apartment
  const overallProgress = 75; // Change to 100 to test handover feature
  const isCompleted = overallProgress === 100;
  const projectName = 'The Metropole Residences';
  const unitCode = 'TMR-12-08';
  const expectedHandover = '2025-12-30';

  const progressUpdates: ProgressUpdate[] = [
    {
      id: '1',
      date: '2026-01-10',
      title: 'Interior Finishing - Floor 12',
      description: 'Flooring installation completed for units on floor 12. Kitchen cabinet installation in progress.',
      images: [
        'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&h=300&fit=crop',
      ]
    },
    {
      id: '2',
      date: '2025-12-28',
      title: 'Bathroom Fixtures Installation',
      description: 'Premium bathroom fixtures and fittings being installed. Waterproofing tests passed.',
      images: [
        'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400&h=300&fit=crop',
      ]
    },
    {
      id: '3',
      date: '2025-12-15',
      title: 'Window Installation Complete',
      description: 'All windows installed with double-glazed energy-efficient glass. Excellent sound insulation.',
      images: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1459767129954-1b1c1f9b9ace?w=400&h=300&fit=crop',
      ]
    },
    {
      id: '4',
      date: '2025-11-30',
      title: 'Electrical System Testing',
      description: 'Smart home electrical system installed and tested. All circuits functioning perfectly.',
      images: [
        'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400&h=300&fit=crop',
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-6">
      <TopBar 
        title="Construction Updates" 
        showBack 
        onBack={goBack}
      />

      {/* Header Card */}
      <div className="px-6 pt-6 pb-4">
        <Card padding="lg" className="bg-gradient-to-br from-[#00289B] to-[#004BB5] text-white">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h2 className="text-xl font-bold mb-1">{projectName}</h2>
              <p className="text-white/80 text-sm">Unit: {unitCode}</p>
            </div>
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Building2 className="w-8 h-8 text-white" />
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-white/90">Overall Progress</span>
              <span className="text-2xl font-bold">{overallProgress}%</span>
            </div>
            <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white rounded-full transition-all duration-500"
                style={{ width: `${overallProgress}%` }}
              />
            </div>
          </div>

          {/* Expected Handover */}
          <div className="flex items-center gap-2 text-sm text-white/90">
            <Calendar className="w-4 h-4" />
            <span>Expected Handover: {new Date(expectedHandover).toLocaleDateString('vi-VN')}</span>
          </div>
        </Card>
      </div>

      {/* Handover CTA (only show when 100% complete) */}
      {isCompleted && (
        <div className="px-6 mb-4">
          <Card padding="lg" className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  🎉 Your Unit is Ready!
                </h3>
                <p className="text-sm text-gray-700 mb-3">
                  Construction completed! Schedule your handover appointment now.
                </p>
              </div>
            </div>
            <Button
              fullWidth
              variant="primary"
              icon={<Calendar className="w-5 h-5" />}
              onClick={() => setCurrentScreen('handover-booking')}
            >
              Schedule Handover Appointment
            </Button>
          </Card>
        </div>
      )}

      {/* Status Alert (when not complete) */}
      {!isCompleted && (
        <div className="px-6 mb-4">
          <Card padding="md" className="bg-blue-50 border border-blue-200">
            <div className="flex gap-3">
              <Clock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-blue-900">
                  <span className="font-semibold">On Schedule:</span> Your unit is progressing well. 
                  We'll notify you when handover appointment is available.
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Tabs - Only Progress Photos */}
      <div className="px-6 mb-4">
        <div className="bg-gray-100 rounded-xl p-1">
          <div className="py-2.5 px-4 rounded-lg font-medium text-sm bg-white text-[#00289B] shadow-sm text-center">
            Progress Photos
          </div>
        </div>
      </div>

      {/* Progress Photos Content */}
      <div className="px-6 space-y-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-gray-900">Recent Updates</h3>
          <button className="flex items-center gap-1 text-sm font-medium text-[#00289B]">
            <Download className="w-4 h-4" />
            Download All
          </button>
        </div>

        <div className="space-y-4">
          {progressUpdates.map((update) => (
            <Card key={update.id} padding="none">
              <div className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 mb-1">{update.title}</h4>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(update.date).toLocaleDateString('vi-VN')}
                    </p>
                  </div>
                  <Camera className="w-5 h-5 text-gray-400" />
                </div>
                
                <p className="text-sm text-gray-700 mb-3">{update.description}</p>

                {/* Photo Grid */}
                <div className={`grid gap-2 ${update.images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
                  {update.images.map((img, idx) => (
                    <div 
                      key={idx} 
                      className="relative h-40 rounded-xl overflow-hidden group cursor-pointer"
                    >
                      <img 
                        src={img} 
                        alt={`Progress ${idx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center">
                            <ChevronRight className="w-5 h-5 text-gray-900" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* View All Photos */}
        <Card padding="md" className="border-2 border-dashed border-gray-300">
          <button className="w-full flex items-center justify-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
            <Camera className="w-5 h-5" />
            <span className="font-medium">View All Progress Photos</span>
          </button>
        </Card>
      </div>

      {/* Bottom spacing */}
      <div className="h-6" />
    </div>
  );
}
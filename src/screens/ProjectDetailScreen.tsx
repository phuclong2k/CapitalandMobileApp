import React from 'react';
import { MapPin, Home, Image, ChevronRight, Download, MessageSquare } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { useApp } from '../context/AppContext';
import { mockProjects } from '../data/mockData';

export function ProjectDetailScreen() {
  const { setCurrentScreen, goBack } = useApp();
  const project = mockProjects[0];

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar 
        title="Project Details" 
        showBack 
        onBack={goBack}
      />

      {/* Hero Image */}
      <div className="relative h-64">
        <img 
          src={project.thumbnail}
          alt={project.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4">
          <Badge variant={project.status === 'Now Selling' ? 'success' : 'warning'}>
            {project.status}
          </Badge>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Project Info */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{project.name}</h1>
          <div className="flex items-center gap-2 text-gray-600 mb-3">
            <MapPin className="w-4 h-4" />
            <span>{project.location}</span>
          </div>
          {project.priceRange && (
            <p className="text-lg font-semibold text-[#2D3648]">{project.priceRange}</p>
          )}
        </div>

        {/* Description */}
        <Card padding="md" className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-3">About</h3>
          <p className="text-gray-700 leading-relaxed">
            {project.description}
          </p>
          <p className="text-gray-700 leading-relaxed mt-3">
            Experience unparalleled luxury with world-class amenities including infinity pool, 
            state-of-the-art fitness center, private gardens, and 24/7 concierge service. 
            Strategically located in the heart of the city with easy access to shopping, 
            dining, and entertainment.
          </p>
        </Card>

        {/* Amenities */}
        <Card padding="md" className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-3">Key Features</h3>
          <div className="grid grid-cols-2 gap-3">
            {['Swimming Pool', 'Gym & Spa', 'Gardens', 'Security 24/7', 'Parking', 'Club House'].map(feature => (
              <div key={feature} className="flex items-center gap-2 text-sm text-gray-700">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                {feature}
              </div>
            ))}
          </div>
        </Card>

        {/* Unit Types */}
        <Card padding="md" className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-3">Unit Types</h3>
          <div className="space-y-3">
            {[
              { type: '2 Bedroom', area: '75-85 m²', available: 'Available' },
              { type: '3 Bedroom', area: '95-110 m²', available: 'Available' },
              { type: 'Penthouse', area: '140-160 m²', available: 'Limited' }
            ].map(unit => (
              <div key={unit.type} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <div>
                  <div className="font-medium text-gray-900">{unit.type}</div>
                  <div className="text-sm text-gray-600">{unit.area}</div>
                </div>
                <Badge variant={unit.available === 'Available' ? 'success' : 'warning'} size="sm">
                  {unit.available}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* Gallery */}
        <Card padding="md" className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Photo Gallery</h3>
            <button className="text-sm text-[#2D3648] font-medium flex items-center gap-1">
              View All
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[project.thumbnail, project.thumbnail, project.thumbnail].map((img, i) => (
              <div key={i} className="relative h-24 rounded-lg overflow-hidden">
                <img src={img} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </Card>

        {/* Other Projects */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-3">Other Projects</h3>
          <div className="space-y-3">
            {mockProjects.slice(1, 3).map(p => (
              <Card key={p.id} padding="none" onClick={() => {}}>
                <div className="flex gap-3 p-3">
                  <img src={p.thumbnail} alt={p.name} className="w-20 h-20 object-cover rounded-lg" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">{p.name}</h4>
                    <p className="text-sm text-gray-600">{p.location}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Button 
            variant="secondary"
            icon={<Download className="w-5 h-5" />}
            onClick={() => setCurrentScreen('brochure-download')}
          >
            Brochure
          </Button>
          <Button 
            icon={<MessageSquare className="w-5 h-5" />}
            onClick={() => setCurrentScreen('request-consultation')}
          >
            Inquire
          </Button>
        </div>
      </div>
    </div>
  );
}
import React, { useState } from 'react';
import { Download, Check } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useApp } from '../context/AppContext';
import { mockProjects } from '../data/mockData';

export function BrochureDownloadScreen() {
  const { setCurrentScreen, goBack } = useApp();
  const [selected, setSelected] = useState<string[]>([]);
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar 
        title="Download Brochures" 
        showBack 
        onBack={goBack}
      />

      <div className="px-6 py-6">
        <p className="text-gray-600 mb-6">
          Select projects to download brochures
        </p>

        <div className="space-y-3 mb-6">
          {mockProjects.map((project) => (
            <Card 
              key={project.id}
              padding="none"
              onClick={() => {
                setSelected(prev => 
                  prev.includes(project.id) 
                    ? prev.filter(id => id !== project.id)
                    : [...prev, project.id]
                );
              }}
            >
              <div className="flex items-center gap-4 p-4">
                <div className="flex-shrink-0">
                  {selected.includes(project.id) ? (
                    <div className="w-6 h-6 bg-[#2D3648] rounded-md flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 border-2 border-gray-300 rounded-md" />
                  )}
                </div>
                <img 
                  src={project.thumbnail}
                  alt={project.name}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{project.name}</h3>
                  <p className="text-sm text-gray-600">{project.location}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {selected.length > 0 && (
          <div className="space-y-4">
            <Input
              label="Email (optional)"
              type="email"
              placeholder="We'll send you a copy"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Button
              fullWidth
              icon={<Download className="w-5 h-5" />}
            >
              Download {selected.length} Brochure{selected.length > 1 ? 's' : ''}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
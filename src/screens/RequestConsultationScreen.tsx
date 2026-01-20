import React, { useState } from 'react';
import { MessageSquare, User, Phone, Mail, Calendar } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { useApp } from '../context/AppContext';
import { mockProjects } from '../data/mockData';

export function RequestConsultationScreen() {
  const { setCurrentScreen, goBack } = useApp();
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    project: '',
    time: ''
  });

  const hotlineNumber = '+84-28-3910-8888';

  const handleSubmit = () => {
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      goBack(); // Go back to previous screen instead of hardcoded visitor-home
    }, 2000);
  };

  const handleCallHotline = () => {
    window.location.href = `tel:${hotlineNumber}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar 
        title="Request Consultation" 
        showBack 
        onBack={goBack}
      />

      <div className="px-6 py-6">
        <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <MessageSquare className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-800">
              <p className="font-medium mb-1">Let's connect!</p>
              <p>Share your details and we'll reach out to schedule a personalized consultation.</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <Input
            label="Full Name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            icon={<User className="w-5 h-5" />}
            required
          />

          <Input
            label="Phone Number"
            type="tel"
            placeholder="+84 912 345 678"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            icon={<Phone className="w-5 h-5" />}
            required
          />

          <Input
            label="Email"
            type="email"
            placeholder="your@email.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            icon={<Mail className="w-5 h-5" />}
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Interested Project
            </label>
            <select
              value={formData.project}
              onChange={(e) => setFormData({ ...formData, project: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2D3648] focus:border-transparent"
            >
              <option value="">Select a project</option>
              {mockProjects.map(project => (
                <option key={project.id} value={project.id}>{project.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Preferred Contact Time
            </label>
            <select
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2D3648] focus:border-transparent"
            >
              <option value="">Select preferred time</option>
              <option value="morning">Morning (9AM - 12PM)</option>
              <option value="afternoon">Afternoon (1PM - 5PM)</option>
              <option value="evening">Evening (5PM - 8PM)</option>
            </select>
          </div>

          <Button
            fullWidth
            onClick={handleSubmit}
            disabled={!formData.name || !formData.phone || !formData.email}
          >
            Submit Request
          </Button>

          {/* Divider with "OR" */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-gray-50 text-gray-500 font-medium">OR</span>
            </div>
          </div>

          {/* Call Hotline Button - Secondary */}
          <Button
            fullWidth
            variant="secondary"
            onClick={handleCallHotline}
            icon={<Phone className="w-5 h-5" />}
          >
            Call Hotline: {hotlineNumber}
          </Button>
        </div>
      </div>

      <Modal isOpen={showSuccess} onClose={() => setShowSuccess(false)}>
        <div className="text-center py-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Request Received!</h3>
          <p className="text-gray-600">
            Thank you! Our team will contact you shortly.
          </p>
        </div>
      </Modal>
    </div>
  );
}
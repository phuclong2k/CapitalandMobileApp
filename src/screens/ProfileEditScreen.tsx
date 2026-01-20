import React, { useState } from 'react';
import { User, Phone, Mail, Home as HomeIcon, CreditCard, Save, Camera } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useApp } from '../context/AppContext';

export function ProfileEditScreen() {
  const { user, setCurrentScreen } = useApp();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    cccd: '079094008245',
    phone: user?.phone || '',
    email: user?.email || '',
    address: '70 Rainey Street, Apartment 14B, Austin TX 78701'
  });

  const handleSave = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      alert('Profile updated successfully!');
      setCurrentScreen('account');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <TopBar 
        title="Edit Profile" 
        showBack 
        onBack={() => setCurrentScreen('account')}
      />

      <div className="px-6 py-6">
        {/* Avatar Section */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative">
            <div className="w-28 h-28 bg-gradient-to-br from-[#00289B] to-[#004BB5] rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-lg">
              {user?.name.charAt(0)}
            </div>
            <button 
              className="absolute bottom-0 right-0 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md border-2 border-gray-100 hover:bg-gray-50 transition-colors"
            >
              <Camera className="w-5 h-5 text-[#00289B]" />
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-3">Tap to change photo</p>
        </div>

        {/* Edit Form */}
        <Card padding="lg" className="shadow-sm mb-6">
          <div className="space-y-5">
            {/* Name */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <User className="w-4 h-4 text-gray-500" />
                Full Name
              </label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter your full name"
              />
            </div>

            {/* CCCD */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <CreditCard className="w-4 h-4 text-gray-500" />
                CCCD (National ID)
              </label>
              <Input
                value={formData.cccd}
                onChange={(e) => setFormData({ ...formData, cccd: e.target.value })}
                placeholder="Enter your CCCD number"
                maxLength={12}
              />
            </div>

            {/* Phone */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <Phone className="w-4 h-4 text-gray-500" />
                Phone Number
              </label>
              <Input
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="Enter your phone number"
                type="tel"
              />
            </div>

            {/* Email */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <Mail className="w-4 h-4 text-gray-500" />
                Email Address
              </label>
              <Input
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Enter your email"
                type="email"
              />
            </div>

            {/* Address */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <HomeIcon className="w-4 h-4 text-gray-500" />
                Home Address
              </label>
              <textarea
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Enter your home address"
                rows={3}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-[#00289B] focus:outline-none transition-colors resize-none"
              />
            </div>
          </div>
        </Card>

        {/* Save Button */}
        <Button
          fullWidth
          onClick={handleSave}
          loading={loading}
          icon={<Save className="w-5 h-5" />}
        >
          Save Changes
        </Button>

        {/* Info Note */}
        <Card padding="md" className="bg-blue-50 border-blue-200 mt-4">
          <p className="text-sm text-gray-700">
            <strong className="text-[#00289B]">Note:</strong> Changes to your phone number may require verification.
          </p>
        </Card>
      </div>
    </div>
  );
}

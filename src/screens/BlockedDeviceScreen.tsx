import React from 'react';
import { ShieldAlert, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function BlockedDeviceScreen() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        <div className="mb-6 inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full">
          <ShieldAlert className="w-10 h-10 text-red-600" />
        </div>
        
        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          Device Not Secure
        </h1>
        
        <p className="text-gray-600 mb-8">
          For your safety and security, access to Capital Resident is restricted on this device. 
          Please ensure your device meets our security requirements.
        </p>
        
        <div className="space-y-3">
          <Button
            fullWidth
            variant="primary"
            icon={<ExternalLink className="w-5 h-5" />}
          >
            Learn More
          </Button>
          
          <Button
            fullWidth
            variant="ghost"
            onClick={() => window.close()}
          >
            Exit App
          </Button>
        </div>
        
        <div className="mt-8 p-4 bg-amber-50 rounded-lg">
          <p className="text-sm text-amber-800">
            <strong>Common issues:</strong> Jailbroken/rooted devices, outdated OS versions, 
            or security policy violations.
          </p>
        </div>
      </div>
    </div>
  );
}

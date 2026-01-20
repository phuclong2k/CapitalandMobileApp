import React, { useState, useEffect } from 'react';
import { QrCode, Camera, AlertCircle, CheckCircle, X } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useApp } from '../context/AppContext';
import { mockEvents } from '../data/mockData';

export function QRScanScreen() {
  const { setCurrentScreen } = useApp();
  const [scanState, setScanState] = useState<'requesting' | 'scanning' | 'success' | 'error' | 'denied'>('requesting');
  const [errorMessage, setErrorMessage] = useState('');

  const eventId = localStorage.getItem('selectedEventId') || '1';
  const event = mockEvents.find(e => e.id === eventId);

  useEffect(() => {
    // Simulate camera permission request
    const timer = setTimeout(() => {
      // In a real app, we would request camera permission here
      // For demo purposes, we'll assume it's granted
      setScanState('scanning');
      
      // Simulate successful scan after 2 seconds
      const scanTimer = setTimeout(() => {
        setScanState('success');
      }, 2000);

      return () => clearTimeout(scanTimer);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleSuccess = () => {
    // In real app, would update participation status
    localStorage.setItem(`event-${eventId}-checkedIn`, 'true');
    setCurrentScreen('event-detail');
  };

  const handleRetry = () => {
    setScanState('scanning');
    setTimeout(() => {
      setScanState('success');
    }, 2000);
  };

  // Permission Denied State
  if (scanState === 'denied') {
    return (
      <div className="min-h-screen bg-gray-900 flex flex-col">
        <div className="p-4">
          <button
            onClick={() => setCurrentScreen('event-detail')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center p-6">
          <Card padding="lg" className="max-w-md w-full">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera className="w-8 h-8 text-red-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Camera Access Denied
              </h2>
              <p className="text-gray-600 mb-6">
                Please enable camera access in your device settings to scan QR codes.
              </p>
              <div className="space-y-3">
                <Button
                  fullWidth
                  onClick={() => setScanState('requesting')}
                >
                  Try Again
                </Button>
                <Button
                  fullWidth
                  variant="ghost"
                  onClick={() => setCurrentScreen('event-detail')}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  // Success State
  if (scanState === 'success') {
    return (
      <div className="min-h-screen bg-gray-900 flex flex-col">
        <div className="p-4">
          <button
            onClick={handleSuccess}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center p-6">
          <Card padding="lg" className="max-w-md w-full">
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Check-in Successful!
              </h2>
              <p className="text-gray-600 mb-2">
                You've been checked in to:
              </p>
              <p className="font-semibold text-lg text-gray-900 mb-6">
                {event?.name}
              </p>
              <Button
                fullWidth
                onClick={handleSuccess}
              >
                Back to Event Details
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  // Error State
  if (scanState === 'error') {
    return (
      <div className="min-h-screen bg-gray-900 flex flex-col">
        <div className="p-4">
          <button
            onClick={() => setCurrentScreen('event-detail')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center p-6">
          <Card padding="lg" className="max-w-md w-full">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Invalid QR Code
              </h2>
              <p className="text-gray-600 mb-6">
                {errorMessage || 'The QR code is not valid for this event. Please try again.'}
              </p>
              <div className="space-y-3">
                <Button
                  fullWidth
                  onClick={handleRetry}
                >
                  Scan Again
                </Button>
                <Button
                  fullWidth
                  variant="ghost"
                  onClick={() => setCurrentScreen('event-detail')}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  // Scanning State (Camera View)
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <button
          onClick={() => setCurrentScreen('event-detail')}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
        <h2 className="text-white font-semibold">Scan QR Code</h2>
        <div className="w-10" /> {/* Spacer */}
      </div>

      {/* Camera View Area */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="relative w-full max-w-sm aspect-square">
          {/* Mock Camera Feed */}
          <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl overflow-hidden">
            {/* Simulated camera view with grid overlay */}
            <div className="absolute inset-0 opacity-30">
              <div className="absolute inset-0" style={{
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                backgroundSize: '20px 20px'
              }} />
            </div>
          </div>

          {/* Scan Frame */}
          <div className="absolute inset-0 flex items-center justify-center p-12">
            <div className="relative w-full aspect-square">
              {/* Corner Brackets */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white rounded-tl-2xl"></div>
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white rounded-tr-2xl"></div>
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white rounded-bl-2xl"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white rounded-br-2xl"></div>

              {/* Scanning Line Animation */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent animate-scan-line" />
              </div>

              {/* Center Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <QrCode className="w-16 h-16 text-white/30" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="p-6 text-center">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 max-w-md mx-auto">
          <p className="text-white text-sm mb-2">
            {scanState === 'requesting' 
              ? 'Requesting camera access...'
              : 'Position the QR code within the frame'
            }
          </p>
          {scanState === 'scanning' && (
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <p className="text-white/70 text-xs">Scanning...</p>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes scan-line {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(400%);
          }
        }
        .animate-scan-line {
          animation: scan-line 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

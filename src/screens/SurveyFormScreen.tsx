import React, { useState } from 'react';
import { Star, Check, Home, Building2, Award, Bell, User } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { BottomNav } from '../components/ui/BottomNav';
import { useApp } from '../context/AppContext';
import { mockEventSurveys, mockNotifications } from '../data/mockData';
import type { SurveyResponse } from '../types';

export function SurveyFormScreen() {
  const { setCurrentScreen, goBack } = useApp();
  const [responses, setResponses] = useState<Record<string, string | number>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const unreadCount = mockNotifications.filter(n => !n.isRead).length;

  const surveyId = localStorage.getItem('selectedSurveyId') || '1';
  const survey = mockEventSurveys.find(s => s.id === surveyId);

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'home') setCurrentScreen('customer-home');
    else if (tab === 'apartments') setCurrentScreen('my-apartments');
    else if (tab === 'loyalty') setCurrentScreen('loyalty-dashboard');
    else if (tab === 'notifications') setCurrentScreen('notifications');
    else if (tab === 'account') setCurrentScreen('account');
  };

  const handleRatingChange = (questionId: string, rating: number) => {
    setResponses(prev => ({ ...prev, [questionId]: rating }));
    setErrors(prev => ({ ...prev, [questionId]: '' }));
  };

  const handleMultipleChoiceChange = (questionId: string, option: string) => {
    setResponses(prev => ({ ...prev, [questionId]: option }));
    setErrors(prev => ({ ...prev, [questionId]: '' }));
  };

  const handleTextChange = (questionId: string, text: string) => {
    setResponses(prev => ({ ...prev, [questionId]: text }));
    setErrors(prev => ({ ...prev, [questionId]: '' }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    survey?.questions.forEach(q => {
      if (q.required && !responses[q.id]) {
        newErrors[q.id] = 'This field is required';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      alert('Please complete all required fields');
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setShowSuccess(true);
    }, 1500);
  };

  if (!survey) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
        <TopBar 
          title="Survey" 
          showBack 
          onBack={() => setCurrentScreen('event-detail')}
        />
        <div className="p-6">
          <Card padding="lg">
            <p className="text-center text-gray-600">Survey not found</p>
          </Card>
        </div>
      </div>
    );
  }

  // Success Screen
  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex items-center justify-center p-6">
        <Card padding="lg" className="max-w-md w-full">
          <div className="text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h2>
            <p className="text-gray-600 mb-2">
              Your feedback has been submitted successfully
            </p>
            <p className="text-sm text-gray-500 mb-6">
              Your input helps us improve future events
            </p>
            <div className="space-y-3">
              <Button
                fullWidth
                onClick={() => setCurrentScreen('event-detail')}
              >
                Back to Event
              </Button>
              <Button
                fullWidth
                variant="ghost"
                onClick={() => setCurrentScreen('events-list')}
              >
                View All Events
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      <TopBar 
        title="Event Survey" 
        showBack 
        onBack={() => setCurrentScreen('event-detail')}
      />

      <div className="px-6 py-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {survey.eventName}
          </h1>
          <p className="text-gray-600">
            Help us improve by sharing your feedback
          </p>
        </div>

        {/* Questions */}
        <div className="space-y-6">
          {survey.questions.map((question, index) => (
            <Card key={question.id} padding="lg">
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900 mb-1">
                  {index + 1}. {question.question}
                  {question.required && <span className="text-red-500 ml-1">*</span>}
                </h3>
              </div>

              {/* Rating Question */}
              {question.type === 'rating' && (
                <div>
                  <div className="flex gap-2 mb-2">
                    {Array.from({ length: question.maxRating || 5 }, (_, i) => i + 1).map((rating) => (
                      <button
                        key={rating}
                        onClick={() => handleRatingChange(question.id, rating)}
                        className="transition-transform hover:scale-110"
                      >
                        <Star
                          className={`w-8 h-8 ${
                            responses[question.id] >= rating
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  {responses[question.id] && (
                    <p className="text-sm text-gray-600">
                      Rating: {responses[question.id]} / {question.maxRating || 5}
                    </p>
                  )}
                  {errors[question.id] && (
                    <p className="text-sm text-red-600 mt-1">{errors[question.id]}</p>
                  )}
                </div>
              )}

              {/* Multiple Choice Question */}
              {question.type === 'multiple-choice' && question.options && (
                <div className="space-y-2">
                  {question.options.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleMultipleChoiceChange(question.id, option)}
                      className={`w-full p-4 rounded-2xl border-2 text-left transition-all ${
                        responses[question.id] === option
                          ? 'border-[#00289B] bg-[#00289B]/5 text-[#00289B]'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{option}</span>
                        {responses[question.id] === option && (
                          <div className="w-5 h-5 bg-[#00289B] rounded-full flex items-center justify-center">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                  {errors[question.id] && (
                    <p className="text-sm text-red-600 mt-1">{errors[question.id]}</p>
                  )}
                </div>
              )}

              {/* Text Question */}
              {question.type === 'text' && (
                <div>
                  <textarea
                    value={responses[question.id] as string || ''}
                    onChange={(e) => handleTextChange(question.id, e.target.value)}
                    placeholder="Type your answer here..."
                    rows={4}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-[#00289B] focus:outline-none transition-colors resize-none"
                  />
                  {errors[question.id] && (
                    <p className="text-sm text-red-600 mt-1">{errors[question.id]}</p>
                  )}
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Submit Button */}
        <Button
          fullWidth
          onClick={handleSubmit}
          loading={loading}
        >
          Submit Survey
        </Button>

        {/* Note */}
        <Card padding="md" className="bg-gray-50">
          <p className="text-sm text-gray-600 text-center">
            <span className="text-red-500">*</span> Required fields
          </p>
        </Card>
      </div>

      <BottomNav
        activeId={activeTab}
        onNavigate={handleNavigate}
        items={[
          { id: 'home', icon: <Home className="w-6 h-6" />, label: 'Home' },
          { id: 'apartments', icon: <Building2 className="w-6 h-6" />, label: 'Apartments' },
          { id: 'loyalty', icon: <Award className="w-6 h-6" />, label: 'Loyalty' },
          { id: 'notifications', icon: <Bell className="w-6 h-6" />, label: 'Notifications', badge: unreadCount },
          { id: 'account', icon: <User className="w-6 h-6" />, label: 'Account' }
        ]}
      />
    </div>
  );
}
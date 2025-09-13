import React, { useState } from 'react';
import Button from './ui/Button';
import InputGroup from './ui/InputGroup';
import { Sparkles, ArrowRight } from 'lucide-react';

const OnboardingFlow = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    selectedNiches: [],
    customNiche: '',
    subscriptionTier: 'basic'
  });

  const predefinedNiches = [
    'Technology', 'Health & Wellness', 'Finance', 'Travel', 'Food & Cooking',
    'Fashion', 'Education', 'Marketing', 'Real Estate', 'Fitness',
    'Photography', 'Gaming', 'Music', 'Art & Design', 'Business'
  ];

  const handleNicheToggle = (niche) => {
    setFormData(prev => ({
      ...prev,
      selectedNiches: prev.selectedNiches.includes(niche)
        ? prev.selectedNiches.filter(n => n !== niche)
        : [...prev.selectedNiches, niche]
    }));
  };

  const handleComplete = () => {
    const userData = {
      userId: Date.now().toString(),
      email: formData.email,
      subscriptionTier: formData.subscriptionTier,
      nichePreferences: [
        ...formData.selectedNiches,
        ...(formData.customNiche ? [formData.customNiche] : [])
      ]
    };
    onComplete(userData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center p-4">
      <div className="bg-surface rounded-xl shadow-card max-w-2xl w-full p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Sparkles className="h-10 w-10 text-primary" />
            <h1 className="text-3xl font-bold text-text">NicheNavigatorAI</h1>
          </div>
          <p className="text-muted text-lg">Unlock hyper-relevant content for your niche</p>
        </div>

        {/* Step 1: Email */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-text mb-2">Welcome! Let's get started</h2>
              <p className="text-muted">Enter your email to begin your content creation journey.</p>
            </div>
            
            <InputGroup
              label="Email Address"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              placeholder="your@email.com"
            />

            <Button
              variant="primary"
              className="w-full"
              onClick={() => setStep(2)}
              disabled={!formData.email}
            >
              Continue <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        )}

        {/* Step 2: Niche Selection */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-text mb-2">Select your niches</h2>
              <p className="text-muted">Choose the industries you create content for. You can select multiple.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {predefinedNiches.map((niche) => (
                <button
                  key={niche}
                  onClick={() => handleNicheToggle(niche)}
                  className={`p-3 text-sm rounded-md border transition-all ${
                    formData.selectedNiches.includes(niche)
                      ? 'bg-primary text-white border-primary'
                      : 'bg-surface text-text border-gray-200 hover:border-primary'
                  }`}
                >
                  {niche}
                </button>
              ))}
            </div>

            <InputGroup
              label="Custom Niche (Optional)"
              value={formData.customNiche}
              onChange={(e) => setFormData(prev => ({ ...prev, customNiche: e.target.value }))}
              placeholder="Enter your specific niche..."
            />

            <div className="flex space-x-4">
              <Button
                variant="outline"
                onClick={() => setStep(1)}
                className="flex-1"
              >
                Back
              </Button>
              <Button
                variant="primary"
                onClick={() => setStep(3)}
                disabled={formData.selectedNiches.length === 0 && !formData.customNiche}
                className="flex-1"
              >
                Continue <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Subscription */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-text mb-2">Choose your plan</h2>
              <p className="text-muted">Start creating amazing content with our AI-powered tools.</p>
            </div>

            <div className="grid gap-4">
              <div
                className={`p-6 rounded-lg border-2 cursor-pointer transition-all ${
                  formData.subscriptionTier === 'basic'
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 hover:border-primary'
                }`}
                onClick={() => setFormData(prev => ({ ...prev, subscriptionTier: 'basic' }))}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-text">Basic Plan</h3>
                  <span className="text-2xl font-bold text-primary">$19/mo</span>
                </div>
                <ul className="text-sm text-muted space-y-1">
                  <li>• Content idea generation</li>
                  <li>• Performance predictions</li>
                  <li>• Basic trend analysis</li>
                  <li>• 100 AI generations/month</li>
                </ul>
              </div>

              <div
                className={`p-6 rounded-lg border-2 cursor-pointer transition-all ${
                  formData.subscriptionTier === 'premium'
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 hover:border-primary'
                }`}
                onClick={() => setFormData(prev => ({ ...prev, subscriptionTier: 'premium' }))}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-text">Premium Plan</h3>
                  <span className="text-2xl font-bold text-primary">$49/mo</span>
                </div>
                <ul className="text-sm text-muted space-y-1">
                  <li>• Everything in Basic</li>
                  <li>• Advanced sentiment analysis</li>
                  <li>• Real-time trend forecasting</li>
                  <li>• Unlimited AI generations</li>
                  <li>• Priority support</li>
                </ul>
              </div>
            </div>

            <div className="flex space-x-4">
              <Button
                variant="outline"
                onClick={() => setStep(2)}
                className="flex-1"
              >
                Back
              </Button>
              <Button
                variant="primary"
                onClick={handleComplete}
                className="flex-1"
              >
                Start Creating
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OnboardingFlow;
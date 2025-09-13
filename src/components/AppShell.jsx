import React from 'react';
import { Sparkles, BarChart3, Calendar, MessageSquare, Settings } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

const AppShell = ({ children, currentView, onViewChange }) => {
  const navItems = [
    { id: 'ideas', label: 'Generate Ideas', icon: Sparkles },
    { id: 'performance', label: 'Optimize Content', icon: BarChart3 },
    { id: 'trends', label: 'Trend Calendar', icon: Calendar },
    { id: 'sentiment', label: 'Sentiment Analysis', icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-gray-200 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 max-w-7xl mx-auto">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-8 w-8 text-primary" />
              <h1 className="text-xl font-bold text-text">NicheNavigatorAI</h1>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <ConnectButton />
            <Settings className="h-5 w-5 text-muted cursor-pointer hover:text-text transition-colors" />
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-surface border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                    isActive
                      ? 'border-primary text-primary'
                      : 'border-transparent text-muted hover:text-text hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:block">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
};

export default AppShell;
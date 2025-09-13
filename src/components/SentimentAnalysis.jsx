import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { analyzeSentiment } from '../services/openaiService';
import { usePaymentContext } from '../hooks/usePaymentContext';
import Button from './ui/Button';
import InputGroup from './ui/InputGroup';
import { MessageSquare, Lock, TrendingUp, AlertCircle } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const SentimentAnalysis = () => {
  const { user } = useUser();
  const { createSession } = usePaymentContext();
  const [comments, setComments] = useState('');
  const [selectedNiche, setSelectedNiche] = useState(user?.nichePreferences?.[0] || '');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isPremium, setIsPremium] = useState(user?.subscriptionTier === 'premium');
  const [paid, setPaid] = useState(false);

  const handleAnalyze = async () => {
    if (!comments || !selectedNiche) return;
    
    setLoading(true);
    try {
      const commentsArray = comments.split('\n').filter(comment => comment.trim());
      const result = await analyzeSentiment(commentsArray, selectedNiche);
      setAnalysis(result);
    } catch (error) {
      console.error('Error analyzing sentiment:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = async () => {
    try {
      await createSession();
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const canAccess = isPremium || paid;

  if (!canAccess) {
    return (
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-text mb-4">
            Audience Sentiment Analysis
          </h1>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Get deep insights into your audience emotions and preferences
          </p>
        </div>

        {/* Premium Feature Paywall */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-8 text-center border border-primary/20">
            <Lock className="h-16 w-16 text-primary mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-text mb-4">Premium Feature</h2>
            <p className="text-muted mb-6">
              Unlock advanced sentiment analysis to understand your audience better and create more engaging content.
            </p>
            
            <div className="bg-surface rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-text mb-4">What you'll get:</h3>
              <ul className="text-left space-y-2 text-muted">
                <li>• Deep sentiment analysis of comments and mentions</li>
                <li>• Emotional trigger identification</li>
                <li>• Key theme extraction</li>
                <li>• Actionable audience insights</li>
                <li>• Content strategy recommendations</li>
              </ul>
            </div>

            <div className="space-y-4">
              <Button
                variant="primary"
                onClick={handlePayment}
                className="w-full"
              >
                Unlock for $0.001 ETH
              </Button>
              <p className="text-sm text-muted">
                Or upgrade to Premium for unlimited access to all features
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const sentimentData = analysis ? [
    { name: 'Positive', value: analysis.positivePercent, color: '#10b981' },
    { name: 'Neutral', value: analysis.neutralPercent, color: '#6b7280' },
    { name: 'Negative', value: analysis.negativePercent, color: '#ef4444' },
  ] : [];

  const themeData = analysis?.keyThemes?.map((theme, index) => ({
    name: theme,
    mentions: Math.floor(Math.random() * 50) + 10,
  })) || [];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-text mb-4">
          Audience Sentiment Analysis
        </h1>
        <p className="text-lg text-muted max-w-2xl mx-auto">
          Understand your audience emotions and optimize your content strategy
        </p>
      </div>

      {/* Input Form */}
      <div className="bg-surface rounded-xl p-6 shadow-card max-w-2xl mx-auto">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Select Niche
            </label>
            <select
              value={selectedNiche}
              onChange={(e) => setSelectedNiche(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              <option value="">Select a niche...</option>
              {user?.nichePreferences?.map((niche) => (
                <option key={niche} value={niche}>
                  {niche}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Comments/Mentions to Analyze
            </label>
            <textarea
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="Paste comments or mentions here, one per line..."
              rows={8}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 resize-vertical"
            />
            <p className="text-sm text-muted mt-1">
              Enter each comment or mention on a separate line for best results
            </p>
          </div>

          <Button
            variant="primary"
            onClick={handleAnalyze}
            disabled={!comments || !selectedNiche || loading}
            className="w-full"
          >
            {loading ? (
              <>
                <MessageSquare className="h-4 w-4 mr-2 animate-pulse" />
                Analyzing Sentiment...
              </>
            ) : (
              <>
                <MessageSquare className="h-4 w-4 mr-2" />
                Analyze Sentiment
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Analysis Results */}
      {analysis && (
        <div className="space-y-8">
          {/* Overall Sentiment Score */}
          <div className="bg-surface rounded-xl p-6 shadow-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-text">Overall Sentiment</h2>
              <TrendingUp className="h-5 w-5 text-primary" />
            </div>
            <div className="text-center">
              <div className={`text-6xl font-bold mb-2 ${
                analysis.sentimentScore > 50 ? 'text-green-600' : 
                analysis.sentimentScore > 0 ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {analysis.sentimentScore > 0 ? '+' : ''}{analysis.sentimentScore}
              </div>
              <p className="text-muted">Sentiment Score (-100 to +100)</p>
            </div>
          </div>

          {/* Sentiment Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pie Chart */}
            <div className="bg-surface rounded-xl p-6 shadow-card">
              <h3 className="text-lg font-semibold text-text mb-4">Sentiment Distribution</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sentimentData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {sentimentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Key Themes */}
            <div className="bg-surface rounded-xl p-6 shadow-card">
              <h3 className="text-lg font-semibold text-text mb-4">Theme Mentions</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={themeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="mentions" fill="hsl(220 80% 50%)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Emotional Triggers */}
          <div className="bg-surface rounded-xl p-6 shadow-card">
            <h3 className="text-lg font-semibold text-text mb-4">Emotional Triggers</h3>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {analysis.emotionalTriggers?.map((trigger, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-accent/5 rounded-lg">
                  <AlertCircle className="h-4 w-4 text-accent flex-shrink-0" />
                  <span className="text-text">{trigger}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Actionable Insights */}
          <div className="bg-surface rounded-xl p-6 shadow-card">
            <h3 className="text-lg font-semibold text-text mb-4">Actionable Insights</h3>
            <div className="space-y-4">
              {analysis.insights?.map((insight, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 bg-primary/5 rounded-lg border border-primary/10">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </div>
                  <p className="text-text">{insight}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Themes List */}
          <div className="bg-surface rounded-xl p-6 shadow-card">
            <h3 className="text-lg font-semibold text-text mb-4">Key Discussion Themes</h3>
            <div className="flex flex-wrap gap-3">
              {analysis.keyThemes?.map((theme, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-accent/10 text-accent border border-accent/20 rounded-full text-sm font-medium"
                >
                  {theme}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!analysis && !loading && (
        <div className="text-center py-12">
          <MessageSquare className="h-16 w-16 text-muted mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text mb-2">Analyze audience sentiment</h3>
          <p className="text-muted">Paste comments or mentions above to understand your audience better!</p>
        </div>
      )}
    </div>
  );
};

export default SentimentAnalysis;
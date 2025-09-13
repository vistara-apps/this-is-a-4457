import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { predictPerformance } from '../services/openaiService';
import Button from './ui/Button';
import InputGroup from './ui/InputGroup';
import ContentCard from './ui/ContentCard';
import { BarChart3, TrendingUp, Clock } from 'lucide-react';

const PerformancePrediction = () => {
  const { user } = useUser();
  const [content, setContent] = useState('');
  const [selectedNiche, setSelectedNiche] = useState(user?.nichePreferences?.[0] || '');
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    if (!content || !selectedNiche) return;
    
    setLoading(true);
    try {
      const result = await predictPerformance(content, selectedNiche);
      setPrediction(result);
    } catch (error) {
      console.error('Error predicting performance:', error);
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-text mb-4">
          Performance Prediction
        </h1>
        <p className="text-lg text-muted max-w-2xl mx-auto">
          Optimize your content for maximum engagement with AI-powered performance predictions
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
              Content to Analyze
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste your content here (headline, caption, post text, etc.)..."
              rows={6}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 resize-vertical"
            />
          </div>

          <Button
            variant="primary"
            onClick={handlePredict}
            disabled={!content || !selectedNiche || loading}
            className="w-full"
          >
            {loading ? (
              <>
                <BarChart3 className="h-4 w-4 mr-2 animate-pulse" />
                Analyzing Performance...
              </>
            ) : (
              <>
                <BarChart3 className="h-4 w-4 mr-2" />
                Predict Performance
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Prediction Results */}
      {prediction && (
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-text">Performance Analysis</h2>
          
          {/* Engagement Score */}
          <div className="bg-surface rounded-xl p-6 shadow-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-text">Engagement Score</h3>
              <TrendingUp className="h-5 w-5 text-primary" />
            </div>
            <div className="flex items-end space-x-4">
              <span className={`text-4xl font-bold ${getScoreColor(prediction.engagementScore)}`}>
                {prediction.engagementScore}
              </span>
              <span className="text-muted mb-2">/100</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
              <div
                className={`h-2 rounded-full ${
                  prediction.engagementScore >= 80 ? 'bg-green-500' :
                  prediction.engagementScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${prediction.engagementScore}%` }}
              />
            </div>
          </div>

          {/* Estimated Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-surface rounded-lg p-4 shadow-card text-center">
              <div className="text-2xl font-bold text-primary">{prediction.estimatedLikes}</div>
              <div className="text-sm text-muted">Estimated Likes</div>
            </div>
            <div className="bg-surface rounded-lg p-4 shadow-card text-center">
              <div className="text-2xl font-bold text-accent">{prediction.estimatedShares}</div>
              <div className="text-sm text-muted">Estimated Shares</div>
            </div>
            <div className="bg-surface rounded-lg p-4 shadow-card text-center">
              <div className="text-2xl font-bold text-primary">{prediction.estimatedComments}</div>
              <div className="text-sm text-muted">Estimated Comments</div>
            </div>
          </div>

          {/* Optimization Suggestions */}
          <div className="bg-surface rounded-xl p-6 shadow-card">
            <h3 className="text-lg font-semibold text-text mb-4">Optimization Suggestions</h3>
            <div className="space-y-3">
              {prediction.optimizations?.map((suggestion, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </div>
                  <p className="text-text">{suggestion}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Insights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface rounded-lg p-4 shadow-card">
              <div className="flex items-center space-x-2 mb-2">
                <Clock className="h-4 w-4 text-primary" />
                <span className="font-medium text-text">Best Posting Time</span>
              </div>
              <p className="text-muted">{prediction.bestPostingTime}</p>
            </div>
            <div className="bg-surface rounded-lg p-4 shadow-card">
              <div className="flex items-center space-x-2 mb-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                <span className="font-medium text-text">Sentiment Prediction</span>
              </div>
              <p className="text-muted">{prediction.sentimentPrediction}</p>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!prediction && !loading && (
        <div className="text-center py-12">
          <BarChart3 className="h-16 w-16 text-muted mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text mb-2">Ready to optimize your content?</h3>
          <p className="text-muted">Paste your content above to get performance predictions and optimization tips!</p>
        </div>
      )}
    </div>
  );
};

export default PerformancePrediction;
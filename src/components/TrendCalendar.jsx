import React, { useState, useEffect } from 'react';
import { useUser } from '../contexts/UserContext';
import { analyzeTrends } from '../services/openaiService';
import Button from './ui/Button';
import Tag from './ui/Tag';
import { Calendar, TrendingUp, Hash, Target } from 'lucide-react';

const TrendCalendar = () => {
  const { user } = useUser();
  const [selectedNiche, setSelectedNiche] = useState(user?.nichePreferences?.[0] || '');
  const [trends, setTrends] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyzeTrends = async () => {
    if (!selectedNiche) return;
    
    setLoading(true);
    try {
      const result = await analyzeTrends(selectedNiche);
      setTrends(result);
    } catch (error) {
      console.error('Error analyzing trends:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedNiche) {
      handleAnalyzeTrends();
    }
  }, [selectedNiche]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-text mb-4">
          Trend-Informed Content Calendar
        </h1>
        <p className="text-lg text-muted max-w-2xl mx-auto">
          Stay ahead of the curve with real-time trend analysis and content opportunities
        </p>
      </div>

      {/* Niche Selection */}
      <div className="bg-surface rounded-xl p-6 shadow-card max-w-xl mx-auto">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Select Niche for Trend Analysis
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

          <Button
            variant="primary"
            onClick={handleAnalyzeTrends}
            disabled={!selectedNiche || loading}
            className="w-full"
          >
            {loading ? (
              <>
                <TrendingUp className="h-4 w-4 mr-2 animate-pulse" />
                Analyzing Trends...
              </>
            ) : (
              <>
                <TrendingUp className="h-4 w-4 mr-2" />
                Analyze Current Trends
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Trend Analysis Results */}
      {trends && (
        <div className="space-y-8">
          {/* Trending Topics */}
          <div className="bg-surface rounded-xl p-6 shadow-card">
            <div className="flex items-center space-x-2 mb-6">
              <TrendingUp className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold text-text">Trending Topics This Week</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {trends.trendingTopics?.map((topic, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                  <h3 className="font-medium text-text mb-2">{topic}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted">Trending #{index + 1}</span>
                    <Target className="h-4 w-4 text-accent" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Emerging Hashtags */}
          <div className="bg-surface rounded-xl p-6 shadow-card">
            <div className="flex items-center space-x-2 mb-6">
              <Hash className="h-5 w-5 text-accent" />
              <h2 className="text-xl font-semibold text-text">Emerging Hashtags</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {trends.emergingHashtags?.map((hashtag, index) => (
                <Tag key={index} variant="trend">
                  {hashtag}
                </Tag>
              ))}
            </div>
          </div>

          {/* Content Formats */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-surface rounded-xl p-6 shadow-card">
              <h3 className="text-lg font-semibold text-text mb-4">Performing Content Formats</h3>
              <div className="space-y-3">
                {trends.performingFormats?.map((format, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-text">{format}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-surface rounded-xl p-6 shadow-card">
              <h3 className="text-lg font-semibold text-text mb-4">Seasonal Opportunities</h3>
              <div className="space-y-3">
                {trends.seasonalOpportunities?.map((opportunity, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Calendar className="w-4 h-4 text-accent flex-shrink-0" />
                    <span className="text-text">{opportunity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Competitor Insights */}
          <div className="bg-surface rounded-xl p-6 shadow-card">
            <h3 className="text-lg font-semibold text-text mb-4">Competitor Content Insights</h3>
            <div className="grid gap-4 md:grid-cols-2">
              {trends.competitorInsights?.map((insight, index) => (
                <div key={index} className="p-4 bg-primary/5 rounded-lg border border-primary/10">
                  <p className="text-text">{insight}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Content Calendar Suggestions */}
          <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-text mb-4">This Week's Content Suggestions</h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-surface p-4 rounded-lg">
                <div className="text-sm text-muted mb-1">Monday</div>
                <div className="font-medium text-text">Educational Post</div>
                <div className="text-sm text-muted mt-1">Best performing day for how-to content</div>
              </div>
              <div className="bg-surface p-4 rounded-lg">
                <div className="text-sm text-muted mb-1">Wednesday</div>
                <div className="font-medium text-text">Trend Discussion</div>
                <div className="text-sm text-muted mt-1">Mid-week engagement boost</div>
              </div>
              <div className="bg-surface p-4 rounded-lg">
                <div className="text-sm text-muted mb-1">Friday</div>
                <div className="font-medium text-text">Behind-the-Scenes</div>
                <div className="text-sm text-muted mt-1">Weekend prep content</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!trends && !loading && (
        <div className="text-center py-12">
          <Calendar className="h-16 w-16 text-muted mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text mb-2">Discover trending opportunities</h3>
          <p className="text-muted">Select your niche to see current trends and content opportunities!</p>
        </div>
      )}
    </div>
  );
};

export default TrendCalendar;
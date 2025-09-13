import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { generateContentIdeas } from '../services/openaiService';
import Button from './ui/Button';
import InputGroup from './ui/InputGroup';
import ContentCard from './ui/ContentCard';
import { Sparkles, RefreshCw } from 'lucide-react';

const ContentIdeaGenerator = () => {
  const { user } = useUser();
  const [keywords, setKeywords] = useState('');
  const [selectedNiche, setSelectedNiche] = useState(user?.nichePreferences?.[0] || '');
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [savedIdeas, setSavedIdeas] = useState([]);

  const handleGenerate = async () => {
    if (!selectedNiche) return;
    
    setLoading(true);
    try {
      const generatedIdeas = await generateContentIdeas(selectedNiche, keywords, 5);
      setIdeas(generatedIdeas);
    } catch (error) {
      console.error('Error generating ideas:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveIdea = (idea) => {
    setSavedIdeas(prev => [...prev, { ...idea, id: Date.now() }]);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-text mb-4">
          Generate Content Ideas
        </h1>
        <p className="text-lg text-muted max-w-2xl mx-auto">
          Get AI-powered, niche-specific content ideas that resonate with your audience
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

          <InputGroup
            label="Keywords (Optional)"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            placeholder="Enter specific keywords, topics, or themes..."
          />

          <Button
            variant="primary"
            onClick={handleGenerate}
            disabled={!selectedNiche || loading}
            className="w-full"
          >
            {loading ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Generating Ideas...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 mr-2" />
                Generate Ideas
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Generated Ideas */}
      {ideas.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-text">Generated Ideas</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {ideas.map((idea, index) => (
              <ContentCard
                key={index}
                variant="idea"
                title={idea.title}
                content={idea.description}
                tags={idea.tags}
                onSave={() => handleSaveIdea(idea)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Saved Ideas */}
      {savedIdeas.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-text">Saved Ideas</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {savedIdeas.map((idea) => (
              <ContentCard
                key={idea.id}
                variant="idea"
                title={idea.title}
                content={idea.description}
                tags={idea.tags}
              />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {ideas.length === 0 && !loading && (
        <div className="text-center py-12">
          <Sparkles className="h-16 w-16 text-muted mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text mb-2">Ready to generate ideas?</h3>
          <p className="text-muted">Select your niche and click generate to get started!</p>
        </div>
      )}
    </div>
  );
};

export default ContentIdeaGenerator;
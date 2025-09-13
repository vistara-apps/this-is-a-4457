import React from 'react';
import Button from './Button';
import Tag from './Tag';
import { Copy, Heart, Share, Eye } from 'lucide-react';

const ContentCard = ({ 
  variant = 'idea', 
  title, 
  content, 
  tags = [], 
  metrics = {},
  onCopy,
  onSave,
  className = '' 
}) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    if (onCopy) onCopy();
  };

  return (
    <div className={`bg-surface rounded-lg border border-gray-200 p-6 shadow-card hover:shadow-lg transition-shadow ${className}`}>
      {title && (
        <h3 className="text-lg font-semibold text-text mb-3">{title}</h3>
      )}
      
      <div className="space-y-4">
        <p className="text-text leading-relaxed">{content}</p>
        
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <Tag key={index} variant="niche">
                {tag}
              </Tag>
            ))}
          </div>
        )}

        {variant === 'prediction' && Object.keys(metrics).length > 0 && (
          <div className="flex items-center space-x-4 text-sm text-muted border-t pt-4">
            {metrics.engagement && (
              <div className="flex items-center space-x-1">
                <Eye className="h-4 w-4" />
                <span>{metrics.engagement}% engagement</span>
              </div>
            )}
            {metrics.shares && (
              <div className="flex items-center space-x-1">
                <Share className="h-4 w-4" />
                <span>{metrics.shares} shares</span>
              </div>
            )}
            {metrics.likes && (
              <div className="flex items-center space-x-1">
                <Heart className="h-4 w-4" />
                <span>{metrics.likes} likes</span>
              </div>
            )}
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t">
          <Button variant="outline" size="sm" onClick={handleCopy}>
            <Copy className="h-4 w-4 mr-2" />
            Copy
          </Button>
          {onSave && (
            <Button variant="secondary" size="sm" onClick={onSave}>
              Save Idea
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContentCard;
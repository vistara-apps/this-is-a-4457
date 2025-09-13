import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const generateContentIdeas = async (niche, keywords = '', count = 5) => {
  try {
    const prompt = `Generate ${count} unique, specific content ideas for the ${niche} niche. ${keywords ? `Focus on these keywords: ${keywords}.` : ''} 
    
    For each idea, provide:
    1. A compelling title/headline
    2. A brief description (2-3 sentences)
    3. Content format suggestion (blog post, social media post, video, etc.)
    4. Key hashtags or tags
    
    Make the ideas highly specific to the niche and avoid generic content. Focus on current trends and pain points in this industry.
    
    Format the response as a JSON array of objects with properties: title, description, format, tags.`;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a content marketing expert who generates highly specific, niche-relevant content ideas that drive engagement."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.8,
      max_tokens: 2000,
    });

    const response = completion.choices[0].message.content;
    
    // Try to parse JSON, fallback to structured text parsing
    try {
      return JSON.parse(response);
    } catch {
      // Fallback: parse structured text response
      return parseStructuredResponse(response, count);
    }
  } catch (error) {
    console.error('Error generating content ideas:', error);
    return getDemoContentIdeas(niche, count);
  }
};

export const predictPerformance = async (content, niche) => {
  try {
    const prompt = `Analyze this content for the ${niche} niche and predict its performance:

"${content}"

Provide:
1. Predicted engagement score (0-100)
2. Estimated likes, shares, comments
3. 3 specific optimization suggestions
4. Best posting time/day recommendation
5. Audience sentiment prediction

Format as JSON with properties: engagementScore, estimatedLikes, estimatedShares, estimatedComments, optimizations (array), bestPostingTime, sentimentPrediction.`;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a social media analytics expert who predicts content performance with high accuracy."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 1000,
    });

    const response = completion.choices[0].message.content;
    
    try {
      return JSON.parse(response);
    } catch {
      return getDemoPerformancePrediction();
    }
  } catch (error) {
    console.error('Error predicting performance:', error);
    return getDemoPerformancePrediction();
  }
};

export const analyzeTrends = async (niche) => {
  try {
    const prompt = `Analyze current trends in the ${niche} industry. Provide:

1. Top 5 trending topics this week
2. Emerging hashtags and keywords
3. Content formats that are performing well
4. Seasonal opportunities coming up
5. Competitor content analysis insights

Format as JSON with properties: trendingTopics (array), emergingHashtags (array), performingFormats (array), seasonalOpportunities (array), competitorInsights (array).`;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a trend analysis expert who identifies content opportunities and market insights."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.4,
      max_tokens: 1500,
    });

    const response = completion.choices[0].message.content;
    
    try {
      return JSON.parse(response);
    } catch {
      return getDemoTrendAnalysis(niche);
    }
  } catch (error) {
    console.error('Error analyzing trends:', error);
    return getDemoTrendAnalysis(niche);
  }
};

export const analyzeSentiment = async (comments, niche) => {
  try {
    const prompt = `Analyze the sentiment of these comments/mentions for the ${niche} niche:

${comments.join('\n')}

Provide:
1. Overall sentiment score (-100 to +100)
2. Positive/negative/neutral percentages
3. Key themes and topics mentioned
4. Emotional triggers identified
5. Actionable insights for content strategy

Format as JSON with properties: sentimentScore, positivePercent, negativePercent, neutralPercent, keyThemes (array), emotionalTriggers (array), insights (array).`;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a sentiment analysis expert who provides deep insights into audience emotions and preferences."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.2,
      max_tokens: 1200,
    });

    const response = completion.choices[0].message.content;
    
    try {
      return JSON.parse(response);
    } catch {
      return getDemoSentimentAnalysis();
    }
  } catch (error) {
    console.error('Error analyzing sentiment:', error);
    return getDemoSentimentAnalysis();
  }
};

// Fallback functions for demo data
const parseStructuredResponse = (response, count) => {
  const ideas = [];
  const lines = response.split('\n').filter(line => line.trim());
  
  for (let i = 0; i < Math.min(count, 5); i++) {
    ideas.push({
      title: `Content Idea ${i + 1}`,
      description: lines[i] || 'Generated content idea based on your niche and requirements.',
      format: 'Social Media Post',
      tags: ['trending', 'engaging']
    });
  }
  
  return ideas;
};

const getDemoContentIdeas = (niche, count) => {
  const baseIdeas = [
    {
      title: `5 Game-Changing ${niche} Trends for 2024`,
      description: 'Explore the latest innovations and trends that are reshaping the industry this year.',
      format: 'Blog Post',
      tags: ['trends', '2024', 'innovation']
    },
    {
      title: `Behind the Scenes: ${niche} Expert Workflow`,
      description: 'Take your audience through your daily routine and professional insights.',
      format: 'Video Content',
      tags: ['behind-the-scenes', 'workflow', 'expert']
    },
    {
      title: `Common ${niche} Mistakes (And How to Fix Them)`,
      description: 'Help your audience avoid costly mistakes with practical solutions.',
      format: 'Educational Post',
      tags: ['mistakes', 'tips', 'education']
    },
    {
      title: `${niche} Tools I Can\'t Live Without`,
      description: 'Share your essential tools and resources with detailed reviews.',
      format: 'Review Post',
      tags: ['tools', 'resources', 'recommendations']
    },
    {
      title: `Quick ${niche} Tips for Beginners`,
      description: 'Bite-sized advice perfect for newcomers to the field.',
      format: 'Carousel Post',
      tags: ['beginners', 'tips', 'quick']
    }
  ];
  
  return baseIdeas.slice(0, count);
};

const getDemoPerformancePrediction = () => ({
  engagementScore: Math.floor(Math.random() * 40) + 60,
  estimatedLikes: Math.floor(Math.random() * 500) + 100,
  estimatedShares: Math.floor(Math.random() * 50) + 10,
  estimatedComments: Math.floor(Math.random() * 100) + 20,
  optimizations: [
    'Add more specific hashtags related to your niche',
    'Include a clear call-to-action at the end',
    'Consider adding visual elements or emojis'
  ],
  bestPostingTime: 'Tuesday 2-3 PM',
  sentimentPrediction: 'Positive'
});

const getDemoTrendAnalysis = (niche) => ({
  trendingTopics: [
    `AI Integration in ${niche}`,
    `Sustainable ${niche} Practices`,
    `Remote ${niche} Solutions`,
    `${niche} Automation Tools`,
    `Future of ${niche} Industry`
  ],
  emergingHashtags: [`#${niche}Innovation`, `#${niche}Trends`, `#${niche}Tech`],
  performingFormats: ['Short-form videos', 'Carousel posts', 'Live streams'],
  seasonalOpportunities: ['Holiday campaigns', 'New Year resolutions', 'Spring planning'],
  competitorInsights: ['Focus on educational content', 'High engagement with polls', 'User-generated content performing well']
});

const getDemoSentimentAnalysis = () => ({
  sentimentScore: 75,
  positivePercent: 60,
  negativePercent: 15,
  neutralPercent: 25,
  keyThemes: ['Quality', 'Innovation', 'Customer Service', 'Value'],
  emotionalTriggers: ['Excitement', 'Trust', 'Curiosity'],
  insights: [
    'Audience responds well to educational content',
    'Behind-the-scenes content generates high engagement',
    'Community-focused posts create strong connections'
  ]
});
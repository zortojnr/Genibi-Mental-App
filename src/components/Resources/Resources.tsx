import React, { useState } from 'react';
import './Resources.css';

interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
  type: 'article' | 'video' | 'audio' | 'exercise';
  duration?: string;
  url?: string;
  content?: string;
}

interface ResourcesProps {
  onBack: () => void;
}

const Resources: React.FC<ResourcesProps> = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);

  const resources: Resource[] = [
    {
      id: '1',
      title: 'Understanding Anxiety in Students',
      description: 'Learn about common anxiety symptoms and coping strategies specifically for students.',
      category: 'anxiety',
      type: 'article',
      duration: '5 min read',
      content: `# Understanding Anxiety in Students

Anxiety is one of the most common mental health challenges faced by students today. It's important to understand that feeling anxious is a normal human response to stress, but when it becomes overwhelming, it can interfere with your daily life and academic performance.

## Common Signs of Student Anxiety:
- Excessive worry about grades or performance
- Difficulty concentrating during lectures or while studying
- Physical symptoms like rapid heartbeat, sweating, or nausea
- Avoidance of social situations or academic activities
- Sleep disturbances or changes in appetite

## Effective Coping Strategies:
1. **Deep Breathing Exercises**: Practice the 4-7-8 technique
2. **Time Management**: Break large tasks into smaller, manageable steps
3. **Regular Exercise**: Physical activity helps reduce anxiety symptoms
4. **Mindfulness and Meditation**: Stay present and reduce worry about the future
5. **Social Support**: Connect with friends, family, or counselors

## When to Seek Help:
If anxiety is significantly impacting your academic performance, relationships, or daily functioning, it's important to reach out for professional support. Remember, seeking help is a sign of strength, not weakness.`
    },
    {
      id: '2',
      title: 'Stress Management Techniques',
      description: 'Practical strategies to manage academic and personal stress effectively.',
      category: 'stress',
      type: 'video',
      duration: '10 min',
      content: `# Stress Management Techniques for Students

Stress is an inevitable part of student life, but learning how to manage it effectively can make a significant difference in your overall well-being and academic success.

## Quick Stress Relief Techniques:
- **Progressive Muscle Relaxation**: Tense and release muscle groups
- **Visualization**: Imagine yourself in a peaceful, calming place
- **Quick Breathing Exercise**: Inhale for 4, hold for 4, exhale for 6
- **Grounding Technique**: Name 5 things you can see, 4 you can touch, 3 you can hear

## Long-term Stress Management:
1. **Establish Routines**: Create consistent daily and weekly schedules
2. **Set Realistic Goals**: Break large projects into achievable milestones
3. **Practice Self-Care**: Regular sleep, nutrition, and exercise
4. **Build Support Networks**: Maintain relationships with friends and family
5. **Learn to Say No**: Don't overcommit yourself

## Academic Stress Specifically:
- Use effective study techniques like spaced repetition
- Create a dedicated study space
- Take regular breaks during study sessions
- Seek help from professors or tutors when needed
- Remember that perfection isn't the goal - progress is`
    },
    {
      id: '3',
      title: 'Building Healthy Sleep Habits',
      description: 'Essential tips for improving sleep quality and establishing good sleep hygiene.',
      category: 'wellness',
      type: 'article',
      duration: '7 min read',
      content: `# Building Healthy Sleep Habits

Quality sleep is fundamental to mental health, academic performance, and overall well-being. Many students struggle with sleep issues due to irregular schedules, stress, and lifestyle factors.

## The Importance of Sleep:
- Memory consolidation and learning
- Emotional regulation and mood stability
- Physical health and immune function
- Cognitive performance and concentration

## Sleep Hygiene Tips:
1. **Consistent Schedule**: Go to bed and wake up at the same time daily
2. **Create a Sleep Environment**: Cool, dark, and quiet room
3. **Limit Screen Time**: Avoid devices 1 hour before bedtime
4. **Relaxing Bedtime Routine**: Reading, gentle stretching, or meditation
5. **Watch Your Diet**: Avoid caffeine late in the day, don't eat heavy meals before bed

## Common Sleep Disruptors for Students:
- Irregular class schedules
- Social activities and parties
- Stress and anxiety about academics
- Excessive caffeine consumption
- Poor time management leading to late-night cramming

## Creating Your Sleep Sanctuary:
- Invest in comfortable bedding
- Use blackout curtains or eye masks
- Consider white noise or earplugs
- Keep your bedroom for sleep only (not studying)
- Maintain a comfortable temperature (65-68°F)`
    },
    {
      id: '4',
      title: 'Mindfulness Meditation for Beginners',
      description: 'Learn basic mindfulness techniques to reduce stress and improve focus.',
      category: 'mindfulness',
      type: 'exercise',
      duration: '15 min',
      content: `# Mindfulness Meditation for Beginners

Mindfulness is the practice of being fully present and engaged in the current moment. It's a powerful tool for reducing stress, improving focus, and enhancing overall well-being.

## What is Mindfulness?
Mindfulness involves paying attention to your thoughts, feelings, and sensations without judgment. It's about observing your experience as it unfolds, rather than getting caught up in worries about the future or regrets about the past.

## Basic Mindfulness Exercise (5 minutes):
1. **Find a Comfortable Position**: Sit in a chair or on the floor with your back straight
2. **Close Your Eyes**: Or soften your gaze downward
3. **Focus on Your Breath**: Notice the sensation of breathing in and out
4. **When Your Mind Wanders**: Gently bring your attention back to your breath
5. **End Gradually**: Slowly open your eyes and take a moment before moving

## Benefits for Students:
- Improved concentration and focus
- Reduced anxiety and stress
- Better emotional regulation
- Enhanced self-awareness
- Improved sleep quality

## Incorporating Mindfulness into Daily Life:
- Mindful walking between classes
- Eating meals without distractions
- Taking mindful breaks during study sessions
- Practicing gratitude before bed
- Using mindfulness apps for guided sessions

## Common Challenges:
- "I can't stop thinking" - This is normal! The goal isn't to stop thoughts
- "I don't have time" - Even 2-3 minutes can be beneficial
- "I'm not doing it right" - There's no perfect way, just practice with kindness`
    },
    {
      id: '5',
      title: 'Dealing with Academic Pressure',
      description: 'Strategies for managing academic expectations and performance anxiety.',
      category: 'academic',
      type: 'article',
      duration: '8 min read',
      content: `# Dealing with Academic Pressure

Academic pressure is a significant source of stress for many students. Learning to manage these pressures effectively is crucial for both academic success and mental well-being.

## Sources of Academic Pressure:
- High expectations from family or self
- Competition with peers
- Fear of failure or disappointing others
- Financial investment in education
- Uncertainty about future career prospects

## Healthy Perspectives on Academic Performance:
1. **Growth Mindset**: Focus on learning and improvement rather than just grades
2. **Effort Over Outcome**: Recognize that hard work is valuable regardless of results
3. **Mistakes as Learning**: View setbacks as opportunities to grow
4. **Personal Progress**: Compare yourself to your past self, not others
5. **Balanced Identity**: You are more than your academic performance

## Practical Strategies:
- Set realistic and specific goals
- Break large assignments into smaller tasks
- Use effective study techniques (active recall, spaced repetition)
- Seek help early when struggling with material
- Maintain perspective on what truly matters

## Managing Perfectionism:
- Recognize that "good enough" is often sufficient
- Set time limits for assignments to avoid over-polishing
- Practice self-compassion when things don't go as planned
- Focus on progress rather than perfection
- Remember that mistakes are part of the learning process

## Building Resilience:
- Develop problem-solving skills
- Cultivate a support network
- Practice stress management techniques
- Maintain interests outside of academics
- Learn from setbacks and adapt strategies`
    },
    {
      id: '6',
      title: 'Social Anxiety and Making Friends',
      description: 'Tips for overcoming social anxiety and building meaningful connections in college.',
      category: 'social',
      type: 'article',
      duration: '6 min read',
      content: `# Social Anxiety and Making Friends

Social anxiety can make the college experience particularly challenging, but with the right strategies, you can build meaningful connections and overcome social fears.

## Understanding Social Anxiety:
Social anxiety involves intense fear or discomfort in social situations, often accompanied by worry about being judged or embarrassed. It's more common than you might think, especially among college students.

## Common Social Anxiety Triggers:
- Meeting new people
- Speaking in class or groups
- Eating in public spaces
- Attending parties or social events
- Dating or romantic interactions

## Gradual Exposure Strategies:
1. **Start Small**: Begin with low-pressure social interactions
2. **Practice Self-Compassion**: Be kind to yourself during challenging moments
3. **Use Breathing Techniques**: Calm your nervous system before social situations
4. **Prepare Conversation Topics**: Have a few go-to questions or topics ready
5. **Set Realistic Goals**: Aim for small improvements rather than dramatic changes

## Making Friends in College:
- Join clubs or organizations aligned with your interests
- Attend study groups for your classes
- Participate in campus activities and events
- Be open to different types of friendships
- Show genuine interest in others

## Quality Over Quantity:
Remember that having a few close, meaningful friendships is more valuable than having many superficial connections. Focus on building authentic relationships based on shared interests and values.

## When to Seek Professional Help:
If social anxiety is significantly impacting your ability to participate in academic or social activities, consider reaching out to campus counseling services or a mental health professional.`
    }
  ];

  const categories = [
    { id: 'all', name: 'All Resources', icon: '📚' },
    { id: 'anxiety', name: 'Anxiety', icon: '😰' },
    { id: 'stress', name: 'Stress Management', icon: '💆‍♀️' },
    { id: 'wellness', name: 'Wellness', icon: '🌱' },
    { id: 'mindfulness', name: 'Mindfulness', icon: '🧘‍♀️' },
    { id: 'academic', name: 'Academic', icon: '📖' },
    { id: 'social', name: 'Social', icon: '👥' }
  ];

  const filteredResources = selectedCategory === 'all' 
    ? resources 
    : resources.filter(resource => resource.category === selectedCategory);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'article': return '📄';
      case 'video': return '🎥';
      case 'audio': return '🎧';
      case 'exercise': return '🏃‍♀️';
      default: return '📄';
    }
  };

  if (selectedResource) {
    return (
      <div className="resource-detail">
        <div className="resource-header">
          <button onClick={() => setSelectedResource(null)} className="back-button">
            ← Back to Resources
          </button>
          <div className="resource-meta">
            <span className="resource-type">
              {getTypeIcon(selectedResource.type)} {selectedResource.type}
            </span>
            <span className="resource-duration">{selectedResource.duration}</span>
          </div>
        </div>
        <div className="resource-content">
          <h1>{selectedResource.title}</h1>
          <div className="content-body">
            {selectedResource.content?.split('\n').map((line, index) => {
              if (line.startsWith('# ')) {
                return <h1 key={index}>{line.substring(2)}</h1>;
              } else if (line.startsWith('## ')) {
                return <h2 key={index}>{line.substring(3)}</h2>;
              } else if (line.startsWith('- ')) {
                return <li key={index}>{line.substring(2)}</li>;
              } else if (line.match(/^\d+\./)) {
                return <li key={index}>{line}</li>;
              } else if (line.trim() === '') {
                return <br key={index} />;
              } else {
                return <p key={index}>{line}</p>;
              }
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="resources-container">
      <div className="resources-header">
        <button onClick={onBack} className="back-button">
          ← Back
        </button>
        <h2>📚 Mental Health Resources</h2>
        <p>Explore our comprehensive library of mental wellness resources</p>
      </div>

      <div className="category-filters">
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`category-button ${selectedCategory === category.id ? 'active' : ''}`}
          >
            <span className="category-icon">{category.icon}</span>
            {category.name}
          </button>
        ))}
      </div>

      <div className="resources-grid">
        {filteredResources.map(resource => (
          <div 
            key={resource.id} 
            className="resource-card"
            onClick={() => setSelectedResource(resource)}
          >
            <div className="resource-card-header">
              <span className="resource-type-badge">
                {getTypeIcon(resource.type)} {resource.type}
              </span>
              <span className="resource-duration">{resource.duration}</span>
            </div>
            <h3>{resource.title}</h3>
            <p>{resource.description}</p>
            <div className="resource-card-footer">
              <span className="read-more">Read More →</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Resources;

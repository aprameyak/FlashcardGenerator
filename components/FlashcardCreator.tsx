import { useState } from 'react';

interface FlashcardCreatorProps {
  onSubmit: (topic: string, numCards: number) => void;
  isLoading: boolean;
  error?: string;
  onDismissError?: () => void;
}

const SAMPLE_TOPICS = [
  'React Basics',
  'World History',
  'JavaScript Closures',
  'Machine Learning Intro',
];

const FlashcardCreator = ({ onSubmit, isLoading, error, onDismissError }: FlashcardCreatorProps) => {
  const [topic, setTopic] = useState('');
  const [numCards, setNumCards] = useState(5);

  const styles = {
    container: {
      maxWidth: '600px',
      margin: '0 auto',
      padding: '20px',
    },
    form: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '20px',
    },
    inputGroup: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '8px',
    },
    label: {
      fontSize: '0.875rem',
      fontWeight: '500',
      color: '#4a5568',
    },
    input: {
      padding: '12px',
      borderRadius: '8px',
      border: '1px solid #e2e8f0',
      fontSize: '1rem',
      transition: 'border-color 0.2s ease',
      outline: 'none',
      '&:focus': {
        borderColor: '#4f46e5',
      },
    },
    select: {
      padding: '12px',
      borderRadius: '8px',
      border: '1px solid #e2e8f0',
      fontSize: '1rem',
      backgroundColor: 'white',
      cursor: 'pointer',
    },
    button: {
      padding: '12px 24px',
      backgroundColor: '#4f46e5',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      '&:hover': {
        backgroundColor: '#4338ca',
      },
      '&:disabled': {
        backgroundColor: '#a5b4fc',
        cursor: 'not-allowed',
      },
    },
    sampleRow: {
      display: 'flex',
      flexWrap: 'wrap' as const,
      alignItems: 'center',
      gap: '8px',
    },
    sampleLabel: {
      fontSize: '0.8rem',
      color: '#6b7280',
    },
    samplePill: {
      padding: '6px 12px',
      borderRadius: '999px',
      border: '1px solid #c7d2fe',
      backgroundColor: '#eef2ff',
      color: '#4338ca',
      fontSize: '0.8rem',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      '&:hover': {
        backgroundColor: '#e0e7ff',
      },
      '&:disabled': {
        opacity: 0.5,
        cursor: 'not-allowed',
      },
    },
    errorBanner: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '12px',
      backgroundColor: '#fee2e2',
      borderLeft: '4px solid #ef4444',
      padding: '12px 16px',
      borderRadius: '8px',
      marginBottom: '20px',
    },
    errorText: {
      color: '#b91c1c',
      fontSize: '0.875rem',
    },
    errorDismiss: {
      backgroundColor: 'transparent',
      border: 'none',
      color: '#b91c1c',
      fontSize: '1.125rem',
      lineHeight: '1',
      cursor: 'pointer',
      padding: '4px',
      borderRadius: '4px',
      '&:hover': {
        backgroundColor: '#fecaca',
      },
    },
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim() && numCards > 0) {
      onSubmit(topic.trim(), numCards);
    }
  };

  return (
    <div style={styles.container}>
      {error && (
        <div style={styles.errorBanner} role="alert">
          <span style={styles.errorText}>{error}</span>
          {onDismissError && (
            <button
              type="button"
              onClick={onDismissError}
              style={styles.errorDismiss}
              aria-label="Dismiss error message"
            >
              ×
            </button>
          )}
        </div>
      )}
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.inputGroup}>
          <label htmlFor="topic" style={styles.label}>
            What would you like to learn about?
          </label>
          <input
            id="topic"
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter a topic "
            style={styles.input}
            required
            minLength={3}
            maxLength={100}
          />
          <div style={styles.sampleRow}>
            <span style={styles.sampleLabel}>Try a sample:</span>
            {SAMPLE_TOPICS.map((sample) => (
              <button
                key={sample}
                type="button"
                disabled={isLoading}
                onClick={() => setTopic(sample)}
                style={styles.samplePill}
              >
                {sample}
              </button>
            ))}
          </div>
        </div>

        <div style={styles.inputGroup}>
          <label htmlFor="numCards" style={styles.label}>
            Number of flashcards
          </label>
          <select
            id="numCards"
            value={numCards}
            onChange={(e) => setNumCards(Number(e.target.value))}
            style={styles.select}
          >
            {[3, 5, 7, 10].map((num) => (
              <option key={num} value={num}>
                {num} cards
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={isLoading || !topic.trim()}
          style={styles.button}
        >
          {isLoading ? 'Generating Flashcards...' : 'Create Flashcards'}
        </button>
      </form>
    </div>
  );
};

export default FlashcardCreator;

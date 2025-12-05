import React, { useState } from 'react';

const Assessment = ({ onComplete }) => {
  const [responses, setResponses] = useState({
    feeling: '',
    mood: '',
    desireLevel: '5',
    libidoLevel: '5',
    drinks: '0',
    environment: '',
    setting: ''
  });

  const handleChange = (field, value) => {
    setResponses(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const isComplete = responses.feeling && responses.mood &&
                      responses.environment && responses.setting;

    if (isComplete) {
      onComplete(responses);
    } else {
      alert('Please complete all questions before generating your plan.');
    }
  };

  return (
    <div className="assessment-container">
      <h1>Tonight's Intimacy Assessment</h1>
      <p className="subtitle">Answer these questions to generate your personalized intimacy plan</p>

      <form onSubmit={handleSubmit} className="assessment-form">
        <div className="section">
          <h2>Emotional Check-In</h2>

          <div className="question">
            <label>How are you feeling today?</label>
            <div className="options">
              {['Happy', 'Tired', 'Stressed', 'Excited', 'Content', 'Anxious'].map(option => (
                <button
                  key={option}
                  type="button"
                  className={`option-btn ${responses.feeling === option ? 'selected' : ''}`}
                  onClick={() => handleChange('feeling', option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="question">
            <label>What is your current mood?</label>
            <div className="options">
              {['Calm', 'Energetic', 'Anxious', 'Playful', 'Romantic', 'Tired'].map(option => (
                <button
                  key={option}
                  type="button"
                  className={`option-btn ${responses.mood === option ? 'selected' : ''}`}
                  onClick={() => handleChange('mood', option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="section">
          <h2>Physical Check-In</h2>

          <div className="question">
            <label>
              How high is your desire level tonight? ({responses.desireLevel}/10)
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={responses.desireLevel}
              onChange={(e) => handleChange('desireLevel', e.target.value)}
              className="slider"
            />
            <div className="slider-labels">
              <span>Low</span>
              <span>Medium</span>
              <span>High</span>
            </div>
          </div>

          <div className="question">
            <label>
              How would you rate your current libido? ({responses.libidoLevel}/10)
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={responses.libidoLevel}
              onChange={(e) => handleChange('libidoLevel', e.target.value)}
              className="slider"
            />
            <div className="slider-labels">
              <span>Low</span>
              <span>Medium</span>
              <span>High</span>
            </div>
          </div>

          <div className="question">
            <label>How many drinks have you had tonight?</label>
            <input
              type="number"
              min="0"
              max="20"
              value={responses.drinks}
              onChange={(e) => handleChange('drinks', e.target.value)}
              className="number-input"
            />
          </div>
        </div>

        <div className="section">
          <h2>Environmental Factors</h2>

          <div className="question">
            <label>Describe the current environment</label>
            <div className="options">
              {['Quiet', 'Busy', 'Romantic', 'Comfortable', 'Private'].map(option => (
                <button
                  key={option}
                  type="button"
                  className={`option-btn ${responses.environment === option ? 'selected' : ''}`}
                  onClick={() => handleChange('environment', option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="question">
            <label>What kind of setting do you prefer for tonight?</label>
            <div className="options">
              {['Candlelit', 'Music', 'Dim lights', 'Natural', 'Cozy'].map(option => (
                <button
                  key={option}
                  type="button"
                  className={`option-btn ${responses.setting === option ? 'selected' : ''}`}
                  onClick={() => handleChange('setting', option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button type="submit" className="submit-btn">
          Generate My Intimacy Plan
        </button>
      </form>
    </div>
  );
};

export default Assessment;

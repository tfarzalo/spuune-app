import React, { useState } from 'react';

const IntimacyPlan = ({ plan, onReset }) => {
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedback, setFeedback] = useState({
    satisfaction: 5,
    wouldRecommend: true,
    comments: ''
  });

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your feedback! Your responses help us provide better recommendations.');
    setShowFeedback(false);
  };

  return (
    <div className="plan-container">
      <div className="plan-header">
        <h1>Tonight's Intimacy Plan</h1>
        <button onClick={onReset} className="reset-btn">
          Create New Plan
        </button>
      </div>

      <div className="plan-content">
        <section className="plan-section">
          <h2>Pre-Foreplay: Setting the Atmosphere</h2>
          <div className="subsection">
            <h3>Atmosphere</h3>
            <ul>
              <li><strong>Lighting:</strong> {plan.preforeplay.atmosphere.lighting}</li>
              <li><strong>Scents:</strong> {plan.preforeplay.atmosphere.scents}</li>
              <li><strong>Music:</strong> {plan.preforeplay.atmosphere.music}</li>
            </ul>
          </div>
          <div className="subsection">
            <h3>Suggested Playlists</h3>
            <ul>
              {plan.preforeplay.playlist.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="plan-section">
          <h2>Foreplay Activities</h2>
          <p className="section-intro">
            Take your time with these activities to build anticipation and connection.
          </p>
          {plan.foreplay.map((activity) => (
            <div key={activity.id} className="activity-card">
              <h3>{activity.name}</h3>
              <p>{activity.description}</p>
              <div className="techniques">
                <h4>Suggested Techniques:</h4>
                <ul>
                  {activity.techniques.map((technique, idx) => (
                    <li key={idx}>{technique}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </section>

        {plan.games.length > 0 && (
          <section className="plan-section">
            <h2>Games & Activities</h2>
            {plan.games.map((game) => (
              <div key={game.id} className="game-card">
                <h3>{game.name}</h3>
                <p>{game.description}</p>
                {game.examples && (
                  <div className="examples">
                    <h4>Examples:</h4>
                    <ul>
                      {game.examples.map((example, idx) => (
                        <li key={idx}>{example}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {game.rules && (
                  <p><strong>Rules:</strong> {game.rules}</p>
                )}
              </div>
            ))}
          </section>
        )}

        <section className="plan-section">
          <h2>Dominant Partner</h2>
          <div className="highlight-box">
            <p className="dominant-text">
              Tonight's suggested lead: <strong>{plan.dominant}</strong>
            </p>
            <p className="note">
              Remember, this is just a suggestion. Communication and consent are key.
            </p>
          </div>
        </section>

        <section className="plan-section">
          <h2>Position Recommendations</h2>

          <div className="position-highlight">
            <h3>Starting Position</h3>
            <div className="position-card featured">
              <h4>{plan.startingPosition.name}</h4>
              <p>{plan.startingPosition.description}</p>
              <div className="position-stats">
                <span className="stat">Intensity: {plan.startingPosition.intensity}</span>
                <span className="stat">Intimacy: {plan.startingPosition.intimacy}</span>
              </div>
            </div>
          </div>

          <div className="position-highlight">
            <h3>Finishing Position</h3>
            <div className="position-card featured">
              <h4>{plan.finishingPosition.name}</h4>
              <p>{plan.finishingPosition.description}</p>
              <div className="position-stats">
                <span className="stat">Intensity: {plan.finishingPosition.intensity}</span>
                <span className="stat">Intimacy: {plan.finishingPosition.intimacy}</span>
              </div>
            </div>
          </div>

          <div className="additional-positions">
            <h3>Additional Positions to Try</h3>
            <div className="positions-grid">
              {plan.additionalPositions.map((position) => (
                <div key={position.id} className="position-card">
                  <h4>{position.name}</h4>
                  <p>{position.description}</p>
                  <div className="position-stats">
                    <span className="stat-small">Intensity: {position.intensity}</span>
                    <span className="stat-small">Intimacy: {position.intimacy}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="plan-section">
          <h2>Finish Options</h2>
          <p className="section-intro">
            Based on your preferences, here are some suggested finish options:
          </p>
          <div className="finish-options">
            {plan.finishOptions.map((option) => (
              <div key={option.id} className="finish-card">
                <h3>{option.name}</h3>
                <p>{option.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="plan-section">
          <h2>Post-Intimacy Activities</h2>
          <p className="section-intro">
            Enhance your emotional connection with these post-intimacy activities:
          </p>
          {plan.postIntimacy.map((activity) => (
            <div key={activity.id} className="post-activity-card">
              <h3>{activity.name}</h3>
              <p>{activity.description}</p>
              {activity.suggestions && (
                <div className="suggestions">
                  <h4>Suggestions:</h4>
                  <ul>
                    {activity.suggestions.map((suggestion, idx) => (
                      <li key={idx}>{suggestion}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </section>

        <section className="plan-section feedback-section">
          <h2>Feedback</h2>
          {!showFeedback ? (
            <button onClick={() => setShowFeedback(true)} className="feedback-btn">
              Provide Feedback on This Plan
            </button>
          ) : (
            <form onSubmit={handleFeedbackSubmit} className="feedback-form">
              <div className="question">
                <label>
                  How satisfied were you with tonight? ({feedback.satisfaction}/10)
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={feedback.satisfaction}
                  onChange={(e) => setFeedback({...feedback, satisfaction: e.target.value})}
                  className="slider"
                />
              </div>

              <div className="question">
                <label>Would you recommend this plan to others?</label>
                <div className="radio-group">
                  <label>
                    <input
                      type="radio"
                      checked={feedback.wouldRecommend === true}
                      onChange={() => setFeedback({...feedback, wouldRecommend: true})}
                    />
                    Yes
                  </label>
                  <label>
                    <input
                      type="radio"
                      checked={feedback.wouldRecommend === false}
                      onChange={() => setFeedback({...feedback, wouldRecommend: false})}
                    />
                    No
                  </label>
                </div>
              </div>

              <div className="question">
                <label>Additional Comments:</label>
                <textarea
                  value={feedback.comments}
                  onChange={(e) => setFeedback({...feedback, comments: e.target.value})}
                  rows="4"
                  placeholder="Share your thoughts..."
                  className="feedback-textarea"
                />
              </div>

              <button type="submit" className="submit-btn">
                Submit Feedback
              </button>
            </form>
          )}
        </section>

        <div className="privacy-notice">
          <h3>Privacy & Security</h3>
          <p>
            All data is encrypted and stored securely. Your privacy is our top priority.
            This app can be used anonymously without linking to any personal accounts.
          </p>
        </div>
      </div>
    </div>
  );
};

export default IntimacyPlan;

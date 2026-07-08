import React, { useState } from 'react';

/**
 * FitnessTrackerCard - A React component with elastic slide interaction
 * Designed for fitness tracker interfaces with smooth transitions
 */
export default function FitnessTrackerCard({
  title = 'Daily Activity',
  icon = '🏃',
  value = 0,
  target = 10000,
  unit = 'steps',
  color = '#6366f1',
  progress = 0,
  onCardClick = null,
  showDetails = true,
  children = null
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const progressPercent = Math.min((value / target) * 100, 100);
  const displayProgress = progress || progressPercent;

  const handleCardClick = () => {
    setIsPressed(true);
    setTimeout(() => setIsPressed(false), 150);
    
    if (onCardClick) {
      onCardClick();
    } else {
      setIsExpanded(!isExpanded);
    }
  };

  const getProgressColor = () => {
    if (displayProgress >= 80) return '#10b981';
    if (displayProgress >= 50) return '#6366f1';
    if (displayProgress >= 25) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div 
      className={`fitness-card ${isExpanded ? 'expanded' : ''} ${isPressed ? 'pressed' : ''}`}
      onClick={handleCardClick}
      style={{ '--card-color': color, '--progress-color': getProgressColor() }}
    >
      {/* Card Header */}
      <div className="fitness-card-header">
        <div className="fitness-card-icon">
          {icon}
        </div>
        <div className="fitness-card-title">
          <h3>{title}</h3>
          <span className="fitness-card-subtitle">Today's Progress</span>
        </div>
        <div className="fitness-card-toggle">
          <span className={`toggle-icon ${isExpanded ? 'rotated' : ''}`}>
            ▼
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="fitness-card-content">
        <div className="fitness-value-display">
          <div className="fitness-value">
            {value.toLocaleString()}
          </div>
          <div className="fitness-unit">{unit}</div>
        </div>

        {/* Progress Bar */}
        <div className="fitness-progress-container">
          <div className="fitness-progress-bar">
            <div 
              className="fitness-progress-fill"
              style={{ width: `${displayPercent}%` }}
            />
          </div>
          <div className="fitness-progress-label">
            {displayProgress.toFixed(0)}% of {target.toLocaleString()} {unit}
          </div>
        </div>

        {/* Expanded Details */}
        {showDetails && isExpanded && (
          <div className="fitness-card-details ease-slide-down ease-fade-in">
            {children || (
              <div className="fitness-details-default">
                <div className="fitness-detail-item">
                  <span className="detail-label">Remaining</span>
                  <span className="detail-value">
                    {Math.max(target - value, 0).toLocaleString()} {unit}
                  </span>
                </div>
                <div className="fitness-detail-item">
                  <span className="detail-label">Status</span>
                  <span className={`detail-value status-${displayProgress >= 50 ? 'good' : 'warning'}`}>
                    {displayProgress >= 80 ? 'Excellent' : displayProgress >= 50 ? 'On Track' : 'Needs Work'}
                  </span>
                </div>
                <div className="fitness-detail-item">
                  <span className="detail-label">Trend</span>
                  <span className="detail-value">
                    {displayProgress >= 50 ? '↑ Increasing' : '↓ Decreasing'}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Elastic Slide Effect Indicator */}
      <div className="elastic-slide-indicator" />
    </div>
  );
}

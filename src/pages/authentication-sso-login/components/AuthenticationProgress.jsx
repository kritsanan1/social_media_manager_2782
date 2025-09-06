import React from 'react';
import Icon from '../../../components/AppIcon';

const AuthenticationProgress = ({ currentStep, totalSteps, stepLabels }) => {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        {stepLabels?.map((label, index) => (
          <div key={index} className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-micro ${
                index < currentStep
                  ? 'bg-success text-success-foreground'
                  : index === currentStep
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              {index < currentStep ? (
                <Icon name="Check" size={16} />
              ) : (
                index + 1
              )}
            </div>
            {index < stepLabels?.length - 1 && (
              <div
                className={`w-12 h-0.5 mx-2 transition-micro ${
                  index < currentStep ? 'bg-success' : 'bg-muted'
                }`}
              />
            )}
          </div>
        ))}
      </div>
      <div className="text-center">
        <span className="text-sm text-muted-foreground">
          Step {currentStep + 1} of {totalSteps}: {stepLabels?.[currentStep]}
        </span>
      </div>
    </div>
  );
};

export default AuthenticationProgress;
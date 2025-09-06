import React from 'react';
import Icon from '../../../components/AppIcon';

const PasswordRequirements = ({ password, isVisible }) => {
  const requirements = [
    {
      id: 1,
      text: "At least 12 characters long",
      test: (pwd) => pwd?.length >= 12
    },
    {
      id: 2,
      text: "Contains uppercase letter",
      test: (pwd) => /[A-Z]/?.test(pwd)
    },
    {
      id: 3,
      text: "Contains lowercase letter",
      test: (pwd) => /[a-z]/?.test(pwd)
    },
    {
      id: 4,
      text: "Contains number",
      test: (pwd) => /\d/?.test(pwd)
    },
    {
      id: 5,
      text: "Contains special character",
      test: (pwd) => /[!@#$%^&*(),.?\":{}|<>]/?.test(pwd)
    },
    {
      id: 6,
      text: "No common dictionary words",
      test: (pwd) => !/(password|123456|qwerty|admin|user)/i?.test(pwd)
    }
  ];

  if (!isVisible) return null;

  return (
    <div className="mt-3 p-3 bg-muted rounded-lg">
      <h4 className="text-sm font-medium text-foreground mb-2">Password Requirements</h4>
      <div className="space-y-1">
        {requirements?.map((req) => {
          const isValid = req?.test(password);
          return (
            <div key={req?.id} className="flex items-center space-x-2">
              <Icon
                name={isValid ? "CheckCircle" : "Circle"}
                size={14}
                className={isValid ? "text-success" : "text-muted-foreground"}
              />
              <span
                className={`text-xs ${
                  isValid ? "text-success" : "text-muted-foreground"
                }`}
              >
                {req?.text}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PasswordRequirements;
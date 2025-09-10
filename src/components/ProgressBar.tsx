import React from "react";

export interface ProgressBarProps {
  steps: string[];
  currentStep: number;
}

/**
 * ProgressBar component for displaying step progress
 */
const ProgressBar: React.FC<ProgressBarProps> = ({ steps, currentStep }) => {
  const pct = Math.round((currentStep / (steps.length - 1)) * 100);
  return (
    <div className="w-full my-4">
      <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-600 transition-all duration-300"
          style={{ width: pct + "%" }}
        ></div>
      </div>
      <div className="flex justify-between text-xs mt-2 text-gray-600">
        {steps.map((step, i) => (
          <span key={i} className={i === currentStep ? "font-bold text-blue-700" : ""}>{step}</span>
        ))}
      </div>
    </div>
  );
};

export default ProgressBar;

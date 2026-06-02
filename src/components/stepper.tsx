"use client";
import React, { useState } from "react";
import styles from "../styles/stepper.module.css";

type Step = {
  id: number;
  title: string;
  description?: string;
};

type StepperProps = {
  steps: Step[];
};

const Stepper: React.FC<StepperProps> = ({ steps }) => {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <div className="flex flex-col">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-start relative mb-8 last:mb-0">
          {/* Vertical Line */}
          {index !== steps.length - 1 && (
            <div className={styles.vertical_line}></div>
          )}

          {/* Step Circle */}
          <div
            className={`${styles.step_circle} ${
              activeStep === index ? styles.active : styles.inactive
            }`}
            onClick={() => setActiveStep(index)}
          >
            {/* //   ${activeStep === index ? "active" : "inactive"} */}
            {index + 1}
          </div>

          {/* Step Content */}
          <div className="ml-4">
            <h4
              className={`${styles.stepper_title} ${
                activeStep === index ? styles.active_text : styles.inactive_text
              }`}
              onClick={() => setActiveStep(index)}
            >
              {step.title}
            </h4>
            {step.description && (
              <p className={`${styles.stepper_description}`}>
                {step.description}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Stepper;

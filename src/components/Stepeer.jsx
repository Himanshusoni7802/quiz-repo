import React, { useState } from "react";
import "./Stepeer.css";

const CHECKOUT_STEPS = [
  {
    name: "Customer Info",
    Component: () => <div>Provide Your Contact details.</div>,
  },
  {
    name: "Shipping Info",
    Component: () => <div>Enter your shipping address.</div>,
  },
  {
    name: "Payment",
    Component: () => <div>Complete payment for your order.</div>,
  },
  {
    name: "Delivered",
    Component: () => <div>Your order has been delivered.</div>,
  },
];

const Stepeer = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const [isComplete, setIsComplete] = useState(false);

  const ActiveComponent = CHECKOUT_STEPS[currentStep - 1]?.Component;

  function handleNext() {
    setCurrentStep((prevstep) => {
      if (prevstep === CHECKOUT_STEPS.length) {
        setIsComplete(true);
        return prevstep;
      } else {
        return prevstep + 1;
      }
    });
  }


  function calculateProgressBarWidth(){
       console.log("width--->",Math.floor(((currentStep -1) / (CHECKOUT_STEPS.length -1))*100))
      return Math.floor(((currentStep -1) / (CHECKOUT_STEPS.length -1))*100 ) ;

  }

  return (
    <>
      <div className="stepper">
        {CHECKOUT_STEPS.map((step, index) => (
          <div
            key={step.name}
            className={`step ${
              currentStep > index + 1 || isComplete ? "complete" : ""
            } ${currentStep === index + 1 ? "active" : ""}`}
          >
            <div className="step-number">
              {currentStep > index + 1 || isComplete ? (
                <span>&#10003;</span>
              ) : (
                index + 1
              )}
            </div>
            <div className="step-name">{step.name}</div>
          </div>
        ))}



      <div className="progress-bar">
          <div className="progress" style={{ width: `${calculateProgressBarWidth()}%` }}></div>
      </div>

        </div>

      <ActiveComponent />

      <div>
        {!isComplete && (
          <button className="btn" onClick={handleNext}>
            {currentStep === CHECKOUT_STEPS.length ? "Finish" : "Next"}
          </button>
        )}
      </div>
    </>
  );
};

export default Stepeer;

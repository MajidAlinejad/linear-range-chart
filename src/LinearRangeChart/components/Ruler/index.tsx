import React, { HTMLAttributes, useEffect, useState } from "react";

interface Props extends RulerSettingType {
  thresholdData: twoParameterArray;
  ruler?: boolean;
}

const Ruler: React.FC<Props & HTMLAttributes<HTMLDivElement>> = ({
  className = "border-dashed border-gray-400 border-t-2",
  rulerClassName = "text-gray-400 h-8 bg-slate-200",
  thresholdData,
  degree,
  ruler,
  step,
  threshold,
  children,
}) => {
  const [degrees, setDegrees] = useState([]);
  const [steps, setSteps] = useState([]);
  useEffect(() => {
    if (ruler && degree && degree > 1) {
      const distance =
        Math.ceil(((thresholdData[1] - thresholdData[0]) / degree) * 100) / 100;
      const stepArray = Array(step).fill(1);
      const degreeArray = Array(degree)
        .fill(null)
        .map((value, index) => Math.floor(distance * index));
      degreeArray.shift();

      setDegrees(degreeArray as []);
      step && setSteps(stepArray as []);
    }
  }, [thresholdData, ruler, degree, step]);

  return (
    <div className={` w-full  ${className}`}>
      {children}
      {ruler && degree ? (
        <>
          {step ? (
            <div
              className={`flex relative w-full items-end justify-evenly text-xs overflow-hidden ${rulerClassName}`}
            >
              {[0, ...degrees].map((degreeValue, degreeIndex) => (
                <React.Fragment key={degreeIndex}>
                  {steps.map((stepValue, stepIndex) => (
                    <div
                      key={`${degreeIndex}-${stepIndex}`}
                      className="text-center flex -mb-1"
                    >
                      |
                    </div>
                  ))}
                  {degreeIndex !== degrees.length ? (
                    <div className="text-center flex font-bold">|</div>
                  ) : (
                    ""
                  )}
                </React.Fragment>
              ))}
            </div>
          ) : (
            ""
          )}
          <div className="flex relative w-full h-full items-start justify-evenly text-xs text-gray-400 ">
            {threshold ? (
              <div className="absolute left-0 top-0 flex justify-start">
                <div className="text-center flex font-bold absolute -top-full">
                  |
                </div>
                {thresholdData[0]}
              </div>
            ) : (
              <></>
            )}
            {[0, ...degrees].map((value, index) => {
              return index ? (
                <div key={index} className="flex w-full justify-center ">
                  {value + thresholdData[0]}
                </div>
              ) : (
                <div key={index} className="flex w-1/2 "></div>
              );
            })}
            <div className="flex w-1/2 "></div>
            {threshold ? (
              <div className="absolute right-0 top-0 flex justify-end">
                <div className="text-center flex font-bold absolute -top-full">
                  |
                </div>
                {thresholdData[1]}
              </div>
            ) : (
              <></>
            )}
          </div>
        </>
      ) : (
        <></>
      )}
    </div>
  );
};

export default Ruler;

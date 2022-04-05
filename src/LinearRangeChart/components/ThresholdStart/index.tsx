import React, { useRef } from "react";
import { seprate } from "src/LinearRangeChart/helper";
import { ThresholdStartIcon } from "src/LinearRangeChart/Icons";

type Props = {
  data: number;
  icon?: JSX.Element;
  color?: string;
};

const ThresholdStart: React.FC<Props & React.HTMLAttributes<HTMLDivElement>> =
  ({ data, className = "text-sm", icon = <ThresholdStartIcon /> }) => {
    const textRef = useRef<HTMLDivElement>(null);
    return (
      <div className="flex flex-col items-start absolute">
        <div ref={textRef} className={className}>
          {seprate(data)}
        </div>
        <div>{icon}</div>
      </div>
    );
  };

export default ThresholdStart;

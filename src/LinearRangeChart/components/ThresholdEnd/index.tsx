import React, { useEffect, useRef, useState } from "react";
import { seprate } from "src/LinearRangeChart/helper";
import { ThresholdEndIcon } from "src/LinearRangeChart/Icons";

type Props = {
  data: number;
  icon?: JSX.Element;
  color?: string;
};

const ThresholdEnd: React.FC<Props & React.HTMLAttributes<HTMLDivElement>> = ({
  data,
  icon = <ThresholdEndIcon />,
  className = "text-sm",
}) => {
  const textRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(100);

  useEffect(() => {
    setWidth(textRef?.current?.clientWidth as number);
  }, [data]);

  return (
    <div
      style={{ left: `calc(100% - ${width}px)` }}
      // style={{ left: `100%` }}
      className="flex flex-col items-end absolute left-auto"
    >
      <div ref={textRef} className={className}>
        {seprate(data)}
      </div>
      <div>{icon}</div>
    </div>
  );
};

export default ThresholdEnd;

import React, { useEffect, useRef, useState } from "react";
import { seprate } from "src/LinearRangeChart/helper";
import { OriginIcon } from "src/LinearRangeChart/Icons";
type Props = {
  data: number;
  icon?: JSX.Element;
  color?: string;
  thresholdData: twoParameterArray;
};
const Origin: React.FC<Props & React.HTMLAttributes<HTMLDivElement>> = ({
  data,
  thresholdData,
  icon = <OriginIcon />,
  className = "text-sm",
}) => {
  const textRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [position, setPosition] = useState(50);

  useEffect(() => {
    /** find position of origin position in distance  */
    const position =
      Math.ceil(
        (((data - thresholdData[0]) * 100) /
          (thresholdData[1] - thresholdData[0])) *
          100
      ) / 100;
    setWidth((textRef?.current?.clientWidth as number) / 2);
    setPosition(position > 100 ? 100 : position);
  }, [thresholdData, data]);

  return (
    <div
      style={{ left: `calc(${position}% - ${width}px)` }}
      className="flex flex-col items-center absolute"
    >
      <div ref={textRef} className={className}>
        {seprate(data)}
      </div>
      <div>{icon}</div>
    </div>
  );
};

export default Origin;

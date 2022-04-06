import React, { HTMLAttributes, useEffect, useState } from "react";
import {
  ExchengeEndIcons,
  ExchengeStartIcons,
} from "src/LinearRangeChart/Icons";

interface Props {
  exchangeData: twoParameterArray;
  thresholdData: twoParameterArray;
  exchangeSetting?: ExchengeSettingType;
  exchengeIcons?: StartEndIcon;
}

const Exchange: React.FC<Props & HTMLAttributes<HTMLDivElement>> = ({
  exchengeIcons = {
    start: (
      <ExchengeStartIcons className="absolute right-1/2 translate-x-1/2" />
    ),
    end: <ExchengeEndIcons className="absolute right-1/2 translate-x-1/2" />,
  },
  exchangeData,
  exchangeSetting,
  thresholdData,
}) => {
  const [position, setPosition] = useState([0, 0]);
  useEffect(() => {
    console.log({ exchangeData, thresholdData });
    const startPosition =
      Math.ceil(
        (((exchangeData[0] - thresholdData[0]) * 100) /
          (thresholdData[1] - thresholdData[0])) *
          100
      ) / 100;

    const EndPosition =
      Math.ceil(
        (((exchangeData[1] - thresholdData[0]) * 100) /
          (thresholdData[1] - thresholdData[0])) *
          100
      ) / 100;
    console.log(startPosition, EndPosition);
    setPosition([startPosition, EndPosition]);
  }, [thresholdData, exchangeData]);

  return (
    <div className="relative w-full">
      <span
        style={{ transform: `translateX(${position[0]}%)` }}
        className="absolute -top-6 z-20 left-0 w-full"
      >
        <span className="relative w-0 ">{exchengeIcons.start}</span>
      </span>

      <span
        style={{ transform: `translateX(${position[1]}%)` }}
        className="absolute top-0.5 z-20 left-0 w-full"
      >
        <span className="relative w-0 ">{exchengeIcons.end}</span>
      </span>
    </div>
  );
};

export default Exchange;

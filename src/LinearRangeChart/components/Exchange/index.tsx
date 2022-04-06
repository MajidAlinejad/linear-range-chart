import React, { HTMLAttributes, useEffect, useState } from "react";
import { positionPercentage } from "src/LinearRangeChart/helper";
import {
  ExchangeEndIcons,
  ExchangeStartIcons,
} from "src/LinearRangeChart/Icons";

interface Props {
  exchangeData: twoParameterArray;
  thresholdData: twoParameterArray;
  exchangeSetting?: ExchangeSettingType;
  exchangeIcons?: StartEndIcon;
}

const Exchange: React.FC<Props & HTMLAttributes<HTMLDivElement>> = ({
  exchangeIcons = {
    start: <ExchangeStartIcons />,
    end: <ExchangeEndIcons />,
  },
  exchangeData,
  exchangeSetting,
  thresholdData,
}) => {
  const [position, setPosition] = useState([0, 0]);
  useEffect(() => {
    const startPosition = positionPercentage(thresholdData, exchangeData[0]);
    const EndPosition = positionPercentage(thresholdData, exchangeData[1]);
    setPosition([startPosition, EndPosition]);
  }, [thresholdData, exchangeData]);

  return (
    <div className="relative w-full">
      <span
        style={{ transform: `translateX(${position[0]}%)` }}
        className={`absolute -top-6 z-20 left-0 w-full ${exchangeSetting?.exchangeStartClassName}`}
      >
        <span className="relative w-0 ">
          {React.cloneElement(exchangeIcons.start, {
            className:
              exchangeIcons.start.props.className +
              " absolute right-1/2 translate-x-1/2",
          })}
        </span>
      </span>

      <span
        style={{ transform: `translateX(${position[1]}%)` }}
        className={`absolute top-0.5 z-20 left-0 w-full ${exchangeSetting?.exchangeEndClassName}`}
      >
        <span className="relative w-0 ">
          {React.cloneElement(exchangeIcons.end, {
            className:
              exchangeIcons.end.props.className +
              " absolute right-1/2 translate-x-1/2",
          })}
        </span>
      </span>
    </div>
  );
};

export default Exchange;

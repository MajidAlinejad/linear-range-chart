import React, { HTMLAttributes, useEffect, useState } from "react";
import { positionPercentage } from "src/LinearRangeChart/helper";
import { DotIcon, ExcludeDotIcon } from "src/LinearRangeChart/Icons";

interface Props {
  exchangeData: twoParameterArray;
  thresholdData: twoParameterArray;
  exchangeSetting?: ExchangeSettingType;
  exchangeIcons?: StartEndIcon;
}

const Exchange: React.FC<Props & HTMLAttributes<HTMLDivElement>> = ({
  exchangeIcons = {
    start: <DotIcon className="-translate-y-1" />,
    end: <ExcludeDotIcon className="-translate-y-1" />,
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
    <div className="relative w-full overflow-hidden h-12 -mb-12 -top-6 ">
      <span
        style={{ transform: `translateX(${position[0]}%)` }}
        className={`absolute duration-300 top-0 z-20 left-0 w-full ${exchangeSetting?.exchangeStartClassName}`}
      >
        <span className="absolute w-0 h-6 " title={exchangeData[0].toString()}>
          {React.cloneElement(exchangeIcons.start, {
            className:
              exchangeIcons.start.props.className +
              " absolute right-1/2 translate-x-1/2 ",
          })}
        </span>
      </span>

      <span
        style={{ transform: `translateX(${position[1]}%)` }}
        className={`absolute duration-300 top-7 z-20 left-0  w-full ${exchangeSetting?.exchangeEndClassName}`}
      >
        <span className="absolute w-0 h-6 " title={exchangeData[1].toString()}>
          {React.cloneElement(exchangeIcons.end, {
            className:
              exchangeIcons.end.props.className +
              " absolute right-1/2 translate-x-1/2 ",
          })}
        </span>
      </span>
    </div>
  );
};

export default Exchange;

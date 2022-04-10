import React, { HTMLAttributes, useEffect, useState } from "react";
import { positionPercentage } from "src/LinearRangeChart/helper";
import { TriangleIcon } from "src/LinearRangeChart/Icons";

interface Props {
  boundaryData: twoParameterArray;
  thresholdData: twoParameterArray;
  originData: number;
  boundarySetting?: BoundarySettingType;
  boundaryIcons?: StartEndIcon;
  negativeColor?: string;
  positiveColor?: string;
}

const Boundary: React.FC<Props & HTMLAttributes<HTMLDivElement>> = ({
  boundaryIcons,
  boundaryData,
  boundarySetting,
  originData,
  negativeColor = "#ff8282",
  positiveColor = "#2db5e0",
  thresholdData,
}) => {
  const [position, setPosition] = useState([1, 1]);
  const [origin, setOrigin] = useState(50);

  useEffect(() => {
    const originPosition = positionPercentage(thresholdData, originData);
    setOrigin(originPosition);
  }, [thresholdData, originData]);

  useEffect(() => {
    const NegativePosition =
      (100 -
        positionPercentage([thresholdData[0], originData], boundaryData[0])) /
      100;

    const PositivePosition =
      positionPercentage([originData, thresholdData[1]], boundaryData[1]) / 100;

    setPosition([
      NegativePosition > 1 ? 1 : NegativePosition <= 0 ? 0 : NegativePosition,
      PositivePosition > 1 ? 1 : PositivePosition <= 0 ? 0 : PositivePosition,
    ]);
  }, [origin, boundaryData]);

  return (
    <div
      className={` absolute top-0 z-10 w-full ${boundarySetting?.className}`}
    >
      <div
        style={{ width: `${100 - origin}%`, left: `${origin}%` }}
        className="w-full h-full absolute left-1/2"
      >
        <div
          style={{
            transform: `scaleX(${position[1]})`,
            backgroundColor: positiveColor,
          }}
          className={`w-full h-full opacity-90 duration-300 origin-left  ${boundarySetting?.boundaryEndClassName} `}
        ></div>

        <div className="relative w-full overflow-hidden h-6 -top-3 ">
          {boundaryIcons ? (
            <div className={`absolute z-20 w-full left-0 h-3 top-0 `}>
              <div
                style={{
                  transform: `translateX(${position[1] * 100 - 50}%)`,
                  color: positiveColor,
                }}
                className="origin-right duration-300 "
              >
                {React.cloneElement(boundaryIcons?.end, {
                  className:
                    boundaryIcons?.end.props.className +
                    " absolute right-1/2 translate-x-1/2 ",
                })}
              </div>
            </div>
          ) : (
            <></>
          )}
        </div>

        <div className="relative w-full overflow-hidden h-20 -top-10 -translate-y-8 ">
          {boundarySetting?.badge ? (
            <div
              className={`absolute z-20 w-full left-0 h-2 duration-300 top-0 translate-y-10 ${
                position[1] * 100 === 0 ? "opacity-0 " : ""
              }`}
            >
              <div
                style={{
                  transform: `translateX(${position[1] * 100 - 50}%)`,
                }}
                className="origin-right duration-300 "
              >
                <div
                  datatype={`${position[1] * 100}`}
                  style={{
                    backgroundColor: positiveColor,
                    transform: `translateX(${
                      position[1] * 100 > 97 ? "0" : "50"
                    }%)`,
                  }}
                  className={`absolute right-1/2 translate-x-1/2 -top-8 after:z-0 text-white font-semibold text-sm rounded px-1 ${
                    position[1] * 100 > 97 ? "rounded-br-none " : ""
                  } `}
                >
                  {boundaryData[1]}
                  <div className="absolute left-0 flex w-full justify-center overflow-hidden -mb-2">
                    <TriangleIcon
                      style={{
                        color: positiveColor,
                      }}
                      className={`rotate-180 scale-75 scale-x-110 -mt-1 ${
                        position[1] * 100 > 97
                          ? " -mr-3.5 translate-x-full "
                          : " "
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <></>
          )}
        </div>
      </div>

      <div
        style={{ width: `${origin}%`, right: `${100 - origin}%` }}
        className="w-full h-full absolute right-1/2"
      >
        <div
          style={{
            transform: `scaleX(${position[0]})`,
            backgroundColor: negativeColor,
          }}
          className={`w-full h-full opacity-90 duration-300 origin-right ${boundarySetting?.boundaryStartClassName}`}
        ></div>
        <div className="relative w-full overflow-hidden h-6 -top-3">
          {boundaryIcons ? (
            <div className={`absolute z-20 w-full right-0 h-3 top-0 `}>
              <div
                style={{
                  transform: `translateX(${-(position[0] * 100) + 50}%)`,
                  color: negativeColor,
                }}
                className="origin-right duration-300 "
              >
                {React.cloneElement(boundaryIcons?.end, {
                  className:
                    boundaryIcons?.end.props.className +
                    " absolute right-1/2 translate-x-1/2 ",
                })}
              </div>
            </div>
          ) : (
            <></>
          )}
        </div>
        <div className="relative w-full overflow-hidden h-20 -top-10 -translate-y-8 ">
          {boundarySetting?.badge ? (
            <div
              className={`absolute z-20 w-full right-0  duration-300 h-2 top-0  translate-y-10 ${
                position[0] * 100 === 0 ? "opacity-0 " : ""
              }`}
            >
              <div
                style={{
                  transform: `translateX(${-(position[0] * 100) + 50}%)`,
                  color: negativeColor,
                }}
                className="origin-right duration-300 "
              >
                <div
                  style={{
                    backgroundColor: negativeColor,
                    transform: `translateX(${
                      position[0] * 100 > 97 ? "100" : "50"
                    }%)`,
                  }}
                  className={`absolute right-1/2 translate-x-1/2 -top-8 after:z-0 text-white font-semibold text-sm px-1 rounded ${
                    position[0] * 100 > 97 ? "rounded-bl-none " : ""
                  } `}
                >
                  {boundaryData[0]}
                  <div className="absolute left-0 flex w-full justify-center -mb-2 overflow-hidden">
                    <TriangleIcon
                      style={{
                        color: negativeColor,
                      }}
                      className={`rotate-180 scale-75 scale-x-110 -mt-1 ${
                        position[0] * 100 > 97
                          ? " -ml-3 -translate-x-full "
                          : " "
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <></>
          )}
        </div>

        {/*  */}
      </div>
    </div>
  );
};

export default Boundary;

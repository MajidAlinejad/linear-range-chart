import React from "react";
import { TriangleIcon } from "src/LinearRangeChart/Icons";

export function boundaryPositive(
  origin: number,
  position: number[],
  positiveColor: string,
  boundarySetting: BoundarySettingType | undefined,
  boundaryIcons: StartEndIcon | undefined,
  boundaryData: twoParameterArray
) {
  return (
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
  );
}

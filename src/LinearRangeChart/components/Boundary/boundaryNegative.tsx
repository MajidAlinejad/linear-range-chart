import React from "react";
import { TriangleIcon } from "src/LinearRangeChart/Icons";

export function boundaryNegative(
  origin: number,
  position: number[],
  negativeColor: string,
  boundarySetting: BoundarySettingType | undefined,
  boundaryIcons: StartEndIcon | undefined,
  boundaryData: twoParameterArray
) {
  return (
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
                      position[0] * 100 > 97 ? " -ml-3 -translate-x-full " : " "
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
  );
}

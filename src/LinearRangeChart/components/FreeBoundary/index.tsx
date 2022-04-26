import React, { HTMLAttributes, useEffect, useRef, useState } from "react";
import { positionPercentage } from "../../helper";
interface Props {
  boundaryData: twoParameterArray;
  thresholdData: twoParameterArray;
  originData: number;
  boundarySetting?: BoundarySettingType;
  negativeColor?: string;
  positiveColor?: string;
  gradient?: boolean;
}

const FreeBoundary: React.FC<Props & HTMLAttributes<HTMLDivElement>> = ({
  boundaryData,
  boundarySetting,
  originData,
  gradient,
  negativeColor = "#ff8282",
  positiveColor = "#2db5e0",
  thresholdData,
}) => {
  const totalRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState([1, 1]);
  const [origin, setOrigin] = useState(50);

  const [distanse, setDistanse] = useState(0);

  useEffect(() => {
    const BoundaryRectContaner = totalRef.current?.getBoundingClientRect();
    const totalWidth = thresholdData[1] - thresholdData[0];
    const activeWidth = boundaryData[1] - boundaryData[0];

    const distanse = Math.round((activeWidth / totalWidth) * 1000) / 1000;
    setDistanse(distanse);

    const startPos =
      Math.round(
        ((BoundaryRectContaner?.width! * (boundaryData[0] - thresholdData[0])) /
          totalWidth) *
          100
      ) / 100;

    setPosition([startPos, 0]);

    const splitPercent = positionPercentage(
      [boundaryData[0], boundaryData[1]],
      originData
    );

    setOrigin(splitPercent);
  }, [boundaryData, thresholdData]);

  return (
    <div
      className={`  lc-absolute lc-top-0 lc-z-10  lc-w-full ${boundarySetting?.className}`}
    >
      <div
        style={{ padding: "0 10px" }}
        className="lc-w-full lc-h-full lc-absolute "
      >
        <div
          ref={totalRef}
          className="lc-relative lc-w-full lc-h-full lc-overflow-hidden "
        >
          <div
            style={
              gradient
                ? {
                    background: `linear-gradient(90deg, ${
                      boundaryData[0] >= originData
                        ? positiveColor
                        : negativeColor
                    } 0%, ${
                      boundaryData[0] <= originData &&
                      boundaryData[1] >= originData
                        ? `#c1c1c1 ${origin}%,`
                        : ""
                    } ${
                      boundaryData[1] >= originData
                        ? positiveColor
                        : negativeColor
                    } 100%)`,
                    left: "0",
                    willChange: "left,transform",
                    transform: `matrix(${distanse}, 0, 0, 1,${position[0]}, 0)`,
                  }
                : {
                    background: `linear-gradient(90deg, ${negativeColor} 0%,  ${negativeColor} ${origin}%, ${
                      boundaryData[1] >= originData
                        ? positiveColor
                        : negativeColor
                    } ${origin}%, ${
                      boundaryData[1] >= originData
                        ? positiveColor
                        : negativeColor
                    } 100%)`,
                    left: "0",
                    willChange: "left,transform",
                    transform: `matrix(${distanse}, 0, 0, 1,${position[0]}, 0)`,
                  }
            }
            className="lc-w-full lc-h-full lc-duration-300 lc-absolute lc-origin-left"
          ></div>
        </div>
      </div>
    </div>
  );
};

export default FreeBoundary;

import React, { HTMLAttributes } from "react";
import { seprate } from "src/LinearRangeChart/helper";
import {
  BoundaryEndIcon,
  BoundaryStartIcon,
  ExchengeEndIcons,
  ExchengeStartIcons,
} from "src/LinearRangeChart/Icons";

interface Props {
  exchangeData: twoParameterArray;
  boundaryData: twoParameterArray;
  positiveColor?: string;
  negativeColor?: string;
  boundaryIcons?: StartEndIcon;
  exchengeIcons?: StartEndIcon;
  rtl?: boolean;
  className?: string;
}

const Footer: React.FC<
  Props &
    ExchengeSettingType &
    BoundarySettingType &
    HTMLAttributes<HTMLDivElement>
> = ({
  className,
  exchengeIcons = { start: <ExchengeStartIcons />, end: <ExchengeEndIcons /> },
  boundaryIcons = { start: <BoundaryStartIcon />, end: <BoundaryEndIcon /> },
  rtl,
  positiveColor,
  negativeColor,
  exchengeEndLabel = "default_exchengeEndLabel",
  exchengeStartLabel = "default_exchengeStartLabel",
  boundaryStartLabel = "default_boundaryStartLabel",
  boundaryEndLabel = "default_boundaryEndLabel",
  boundaryData,
  exchangeData,
}) => {
  return (
    <div
      className={`flex justify-between p-2 mt-5 border-solid border-t border-gray-100 ${className}`}
      dir={rtl ? "rtl" : "ltr"}
    >
      <div className="flex flex-col">
        <div className="flex items-center gap-2 justify-between">
          <span style={{ color: negativeColor }}>{boundaryIcons.start}</span>
          <span style={{ color: negativeColor }}>{boundaryStartLabel}</span>
          <span style={{ color: negativeColor }}>
            ({seprate(boundaryData[0])})
          </span>
        </div>
        <div className="flex items-center gap-2 justify-between">
          <span style={{ color: positiveColor }}>{boundaryIcons.end}</span>
          <span style={{ color: positiveColor }}>{boundaryEndLabel}</span>
          <span style={{ color: positiveColor }}>
            ({seprate(boundaryData[1])})
          </span>
        </div>
      </div>
      <div className="flex flex-col ">
        <div className="flex items-center gap-2 justify-between">
          <span>{exchengeIcons.start}</span>
          <span>{exchengeStartLabel}</span>
          <span>({seprate(exchangeData[0])})</span>
        </div>
        <div className="flex items-center gap-2 justify-between">
          <span>{exchengeIcons.end}</span>
          <span>{exchengeEndLabel}</span>
          <span>({seprate(exchangeData[1])})</span>
        </div>
      </div>
    </div>
  );
};

export default Footer;

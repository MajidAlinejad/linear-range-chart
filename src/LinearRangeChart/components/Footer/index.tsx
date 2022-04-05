import React, { HTMLAttributes } from "react";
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
      className="flex justify-between p-2 mt-5 border-solid border-t border-gray-100"
      dir={rtl ? "rtl" : "ltr"}
    >
      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span style={{ color: positiveColor }}>{boundaryIcons.start}</span>
          <span style={{ color: positiveColor }}>{boundaryStartLabel}</span>
          <span style={{ color: positiveColor }}>({boundaryData[0]})</span>
        </div>
        <div className="flex items-center gap-2">
          <span style={{ color: negativeColor }}>{boundaryIcons.end}</span>
          <span style={{ color: negativeColor }}>{boundaryEndLabel}</span>
          <span style={{ color: negativeColor }}>({boundaryData[1]})</span>
        </div>
      </div>
      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span style={{ color: positiveColor }}>{exchengeIcons.start}</span>
          <span style={{ color: positiveColor }}>{exchengeStartLabel}</span>
          <span style={{ color: positiveColor }}>({exchangeData[0]})</span>
        </div>
        <div className="flex items-center gap-2">
          <span style={{ color: negativeColor }}>{exchengeIcons.end}</span>
          <span style={{ color: negativeColor }}>{exchengeEndLabel}</span>
          <span style={{ color: negativeColor }}>({exchangeData[1]})</span>
        </div>
      </div>
    </div>
  );
};

export default Footer;

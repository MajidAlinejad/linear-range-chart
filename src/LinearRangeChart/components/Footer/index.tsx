import React, { HTMLAttributes } from "react";
import { seprate } from "src/LinearRangeChart/helper";
import { DotIcon, ExcludeDotIcon } from "src/LinearRangeChart/Icons";

interface Props {
  exchangeData: twoParameterArray;
  boundaryData: twoParameterArray;
  positiveColor?: string;
  negativeColor?: string;
  boundaryIcons?: StartEndIcon;
  exchangeIcons?: StartEndIcon;
  rtl?: boolean;
}

const Footer: React.FC<
  Props &
    ExchangeSettingType &
    BoundarySettingType &
    HTMLAttributes<HTMLDivElement>
> = ({
  className,
  exchangeIcons = { start: <DotIcon />, end: <ExcludeDotIcon /> },
  boundaryIcons,
  rtl,
  positiveColor,
  negativeColor,
  exchangeEndLabel = "default_exchangeEndLabel",
  exchangeStartLabel = "default_exchangeStartLabel",
  boundaryStartLabel = "default_boundaryStartLabel",
  boundaryEndLabel = "default_boundaryEndLabel",
  boundaryData,
  exchangeData,
}) => {
  return (
    <div
      className={`flex justify-between p-2 mt-7 border-solid border-t border-gray-100 ${className}`}
      dir={rtl ? "rtl" : "ltr"}
    >
      <div className="flex flex-col">
        <div className="flex items-center gap-2 justify-between">
          {boundaryIcons ? (
            <span style={{ color: negativeColor }}>{boundaryIcons.start}</span>
          ) : (
            <></>
          )}
          <span style={{ color: negativeColor }}>{boundaryStartLabel}</span>
          <span style={{ color: negativeColor }}>
            ({seprate(boundaryData[0])})
          </span>
        </div>
        <div className="flex items-center gap-2 justify-between">
          {boundaryIcons ? (
            <span style={{ color: positiveColor }}>{boundaryIcons.end}</span>
          ) : (
            <></>
          )}
          <span style={{ color: positiveColor }}>{boundaryEndLabel}</span>
          <span style={{ color: positiveColor }}>
            ({seprate(boundaryData[1])})
          </span>
        </div>
      </div>
      <div className="flex flex-col ">
        <div className="flex items-center gap-2 justify-between">
          <span>{exchangeIcons.start}</span>
          <span>{exchangeStartLabel}</span>
          <span>({seprate(exchangeData[0])})</span>
        </div>
        <div className="flex items-center gap-2 justify-between">
          <span>{exchangeIcons.end}</span>
          <span>{exchangeEndLabel}</span>
          <span>({seprate(exchangeData[1])})</span>
        </div>
      </div>
    </div>
  );
};

export default Footer;

import React from "react";

interface Props {
  ruler?: boolean;
  rulerSetting?: RulerSettingType;
}

const Disabled: React.FC<Props> = ({ rulerSetting, ruler }) => {
  return (
    <div className={` w-full mt-9 ${rulerSetting?.className}`}>
      <div className={`w-full ${rulerSetting?.rulerClassName}`}>
        {ruler ? (
          <div className="flex justify-between pt-3">
            {Array(rulerSetting?.step! * rulerSetting?.degree! * 2)
              .fill(1)
              .map((x, inx) =>
                inx % rulerSetting?.degree! === 0 ? (
                  <div>|</div>
                ) : (
                  <div className="scale-50">|</div>
                )
              )}
            <div>|</div>
          </div>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};

export default Disabled;

import React from "react";
import Boundary from "./components/Boundary";
import Disabled from "./components/Disabled";
import Exchange from "./components/Exchange";
import Footer from "./components/Footer";
import Origin from "./components/Origin";
import Ruler from "./components/Ruler";
import ThresholdEnd from "./components/ThresholdEnd";
import ThresholdStart from "./components/ThresholdStart";
import "./styles.css";
const LinearRangeChart = (props: ILinearRangeChartApi) => {
  const {
    thresholdData,
    originData,
    exchangeData,
    boundaryData,
    ruler,
    rulerSetting,
    originSetting,
    thresholdSetting,
    positiveColor,
    negativeColor,
    boundarySetting,
    exchangeSetting,
    footer,
    exchangeIcons,
    originIcons,
    thresholdIcons,
    boundaryIcons,
    footerSetting,
    rtl,
  } = props;
  return (
    <div
      dir="ltr"
      style={{ minWidth: "280px" }}
      className="w-full flex flex-col "
    >
      {thresholdData ? (
        <>
          {/* Upper numbers */}
          <div className="relative w-full inline-flex h-9 items-end  ">
            <ThresholdStart
              data={thresholdData[0]}
              className={thresholdSetting?.thresholdStartClassName}
              icon={thresholdIcons?.start}
            />
            <Origin
              data={originData}
              thresholdData={thresholdData}
              {...originSetting}
              icon={originIcons}
            />
            <ThresholdEnd
              data={thresholdData[1]}
              className={thresholdSetting?.thresholdEndClassName}
              icon={thresholdIcons?.end}
            />
          </div>
          {/*  */}
          {/* Ruler */}
          <div className="relative w-full inline-flex ">
            <Ruler
              thresholdData={thresholdData}
              ruler={ruler}
              {...rulerSetting}
            >
              <Exchange
                exchangeData={exchangeData}
                exchangeSetting={exchangeSetting}
                thresholdData={thresholdData}
                exchangeIcons={exchangeIcons}
              />
              <Boundary
                boundaryData={boundaryData}
                originData={originData}
                boundarySetting={boundarySetting}
                thresholdData={thresholdData}
                boundaryIcons={boundaryIcons}
                negativeColor={negativeColor}
                positiveColor={positiveColor}
              />
            </Ruler>
          </div>
          {/*  */}
          {/* Footer */}
          {footer ? (
            <Footer
              exchangeData={exchangeData}
              boundaryData={boundaryData}
              rtl={rtl}
              positiveColor={positiveColor}
              negativeColor={negativeColor}
              {...exchangeSetting}
              {...boundarySetting}
              className={footerSetting?.className}
              boundaryIcons={boundaryIcons}
              exchangeIcons={exchangeIcons}
            />
          ) : (
            ""
          )}
        </>
      ) : (
        <Disabled ruler={ruler} rulerSetting={rulerSetting} />
      )}
    </div>
  );
};

export default LinearRangeChart;

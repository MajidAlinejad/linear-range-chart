import React, { useEffect, useState } from "react";
import Exchange from "./components/Exchange";
import Footer from "./components/Footer";
import Origin from "./components/Origin";
import Ruler from "./components/Ruler";
import ThresholdEnd from "./components/ThresholdEnd";
import ThresholdStart from "./components/ThresholdStart";
import "./styles.css";
const LinearRangeChart = (props: ILinearRangeChartApi) => {
  const [xs, setXs] = useState([0, 0]);

  const random = () => {
    const a = Math.floor(Math.random() * 100) / 100;
    const b = Math.floor(Math.random() * 100) / 100;
    setXs([a, b]);
  };

  const start = () => {
    setInterval(random, 1000);
  };

  useEffect(() => {
    start();
  }, []);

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
    exchengeIcons,
    thresholdIcons,
    boundaryIcons,
    footerSetting,
    rtl,
  } = props;
  return (
    <div style={{ minWidth: "280px" }} className="w-full flex flex-col ">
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
        <Ruler thresholdData={thresholdData} ruler={ruler} {...rulerSetting}>
          <Exchange
            exchangeData={exchangeData}
            exchangeSetting={exchangeSetting}
            thresholdData={thresholdData}
            exchengeIcons={exchengeIcons}
          />
          <div className="flex absolute top-0 h-2 z-10 w-full">
            <div
              style={{
                transform: `scaleX(${xs[0]})`,
                backgroundColor: negativeColor,
              }}
              className={`w-full h-full bg-red-400 opacity-90 duration-300 origin-right `}
            ></div>
            <div
              style={{
                transform: `scaleX(${xs[1]})`,
                backgroundColor: positiveColor,
              }}
              className={`w-full h-full bg-blue-400 opacity-90 duration-300 origin-left`}
            ></div>
          </div>
        </Ruler>
      </div>
      {/*  */}
      {/* Footer */}
      {footer ? (
        <Footer
          {...footerSetting}
          exchangeData={exchangeData}
          boundaryData={boundaryData}
          rtl={rtl}
          positiveColor={positiveColor}
          negativeColor={negativeColor}
          {...exchangeSetting}
          {...boundarySetting}
          boundaryIcons={boundaryIcons}
          exchengeIcons={exchengeIcons}
        />
      ) : (
        ""
      )}
    </div>
  );
};

export default LinearRangeChart;

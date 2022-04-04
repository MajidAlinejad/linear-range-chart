import React from "react";
import Origin from "./components/Origin";
import ThresholdEnd from "./components/ThresholdEnd";
import ThresholdStart from "./components/ThresholdStart";
import "./styles.css";
const LinearRangeChart = (props: ILinearRangeChartApi) => {
  const { thresholdData, originData, exchangeData, boundaryData } = props;
  return (
    <div className="flex w-full justify-between">
      <ThresholdStart data={thresholdData[0]} />
      <Origin data={originData} />
      <ThresholdEnd data={thresholdData[1]} />

      <div></div>
    </div>
  );
};

export default LinearRangeChart;

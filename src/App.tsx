import React, { useEffect, useState } from "react";
import "./App.css";
import LinearRangeChart from "./LinearRangeChart";
import { RandomBetween } from "./LinearRangeChart/helper";
export type IAppProps = {
  demo?: boolean;
  dark?: boolean;
  disable?: boolean;
  updateTime?: number;
  data: ILinearRangeChartApi;
};

//@ts-ignore
var inter;
function App({
  demo = true,
  dark,
  disable,
  updateTime = 1000,
  data,
}: IAppProps) {
  const [dimensions, setDimensions] = useState({
    x: window.innerWidth,
    y: 150,
  });
  const [demoData, setDemoData] = useState(data);

  const random = () => {
    const boundary0 =
      data.thresholdData &&
      RandomBetween(data.thresholdData[0], data.thresholdData[1]);
    const boundary1 =
      data.thresholdData && RandomBetween(boundary0!, data.thresholdData[1]);
    const exchange0 =
      data.thresholdData &&
      RandomBetween(data.thresholdData[0], data.thresholdData[1]);
    const exchange1 =
      data.thresholdData &&
      RandomBetween(data.thresholdData[0], data.thresholdData[1]);
    boundary0 &&
      boundary1 &&
      exchange0 &&
      exchange1 &&
      setDemoData({
        ...data,
        boundaryData: [boundary0, boundary1],
        exchangeData: [exchange0, exchange1],
      });
  };

  const start = () => {
    //@ts-ignore
    inter && clearInterval(inter);
    inter = setInterval(random, updateTime);
  };

  const stop = () => {
    //@ts-ignore
    inter && clearInterval(inter);
    setDemoData(data);
  };

  useEffect(() => {
    demo ? start() : stop();
    disable && setDemoData({ ...data, thresholdData: undefined });
  }, [demo, data, disable]);

  useEffect(() => {
    window.addEventListener("resize", (e) =>
      setDimensions({ x: window.innerWidth, y: window.innerHeight })
    );
    return () => {
      window.removeEventListener("resize", (e) =>
        setDimensions({ x: window.innerWidth, y: window.innerHeight })
      );
    };
  }, []);

  return (
    <div
      style={{ height: "calc( 100vh - 40px )" }}
      className={` ${dark ? "dark:lc-bg-gray-800" : ""}`}
    >
      <span className=" ">
        LinearRangeChart
        <LinearRangeChart {...demoData} />
      </span>

      {/* <CanvasRangeChart
        lowThreshold={1000}
        highThreshold={5000}
        LowerExchange={4000}
        higherExchange={2000}
        highBoundary={demoData.boundaryData[0]}
        lowBoundary={demoData.boundaryData[1]}
        origin={3000}
        height={150}
        width={dimensions.x - 50}
      /> */}
    </div>
  );
}

export default App;

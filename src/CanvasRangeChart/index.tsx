import React, { useEffect, useRef } from "react";
import {
  drawBaseLine,
  drawBoundary,
  // drawBaseLine,
  drawExchanges,
  drawHeader,
  drawRuler,
} from "./functions";
import exchangeEnd from "./Icons/ExchangeEnd.svg";
import exchangeStart from "./Icons/ExchangeStart.svg";
import { ICanvasRangeChartType } from "./types";

console.log(exchangeEnd, exchangeStart);
interface IContextStateApi {
  context: CanvasRenderingContext2D | null | undefined;
}

const CanvasRangeChart = ({
  highThreshold,
  lowThreshold,
  higherExchange,
  lowBoundary,
  highBoundary,
  LowerExchange,
  origin,
  width,
  height,
}: ICanvasRangeChartType) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const exchangeCanvasRef = useRef<HTMLCanvasElement>(null);
  const boundaryCanvasRef = useRef<HTMLCanvasElement>(null);
  let ctxRef: CanvasRenderingContext2D | null | undefined;
  let exCtxRef: CanvasRenderingContext2D | null | undefined;
  let bndryCtxRef: CanvasRenderingContext2D | null | undefined;
  let pointer = 0;
  let exPointer = 0;
  let boundaryFrame = 0;

  useEffect(() => {
    ctxRef = canvasRef?.current?.getContext("2d");
    bndryCtxRef = boundaryCanvasRef?.current?.getContext("2d");
    exCtxRef = exchangeCanvasRef?.current?.getContext("2d");

    drawHeader({
      ctx: ctxRef!,
      // showThreshold: false,
      highThreshold,
      lowThreshold,
      origin,
      height: 30,
      y: 20,
      color: "#adadad",
      padding: 80,
    });
    drawBaseLine({
      ctx: ctxRef!,
      highThreshold,
      lowThreshold,
      height: 10,
      y: 50,
      color: "#e7e7e7",
      padding: 80,
      paddingY: 4,
      dashline: false,
    });
    drawRuler({
      ctx: ctxRef!,
      highThreshold,
      lowThreshold,
      section: 4,
      height: 40,
      y: 70,
      color: "#adadad",
      padding: 80,
    });

    drawExchanges({
      ctx: exCtxRef!,
      highThreshold,
      lowThreshold,
      higherExchange,
      LowerExchange,
      height: 10,
      y: 50,
      padding: 80,
      svg1: exchangeEnd,
      svg2: exchangeStart,
      svg1PaddingY: 11,
      svg2PaddingY: 18,
      svg1PaddingX: 10,
      svg2PaddingX: 10,
    });
  }, []);

  useEffect(() => {
    bndryCtxRef = boundaryCanvasRef?.current?.getContext("2d");
    console.log([lowBoundary, highBoundary], bndryCtxRef);
    let props = {
      ctx: bndryCtxRef!,
      highThreshold,
      lowThreshold,
      lowBoundary,
      highBoundary,
      y: 50,
      dashline: false,
      height: 10,
      padding: 80,
      origin,
    };
    boundaryFrame = requestAnimationFrame(() => drawBoundary(props));

    return () => {
      cancelAnimationFrame(boundaryFrame);
    };
  }, [lowBoundary, highBoundary]);

  return (
    <div
      style={{
        top: "200px",
        height: "130px",
        width: "96%",
        marginLeft: "2%",
        position: "relative",
      }}
    >
      <canvas
        width={width}
        height={height}
        ref={canvasRef}
        style={{ margin: "0 auto" }}
      ></canvas>
      <canvas
        width={width}
        height={height}
        ref={exchangeCanvasRef}
        style={{
          margin: "0 auto",
          position: "absolute",
          top: "0",
          left: "0",
          zIndex: "5",
        }}
      ></canvas>
      <canvas
        width={width}
        height={height}
        ref={boundaryCanvasRef}
        style={{
          margin: "0 auto",
          position: "absolute",
          top: "0",
          left: "0",
          zIndex: "5",
        }}
      ></canvas>
    </div>
  );
};

export default CanvasRangeChart;

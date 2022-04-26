import {
  IDrawBaseLineApi,
  IDrawBoundaryApi,
  IDrawExchangeApi,
  IDrawHeaderInputApi,
  IDrawRulerInputApi,
} from "./types";
let exchangeFrame = 0;
let rulerFrame = 0;
let headerFrame = 0;
let baseLineFrame = 0;
let boundaryFrame = 0;

// export const updataCanvas = (
//   ctx: CanvasRenderingContext2D,
//   current: HTMLCanvasElement,
//   width: number,
//   height: number,
//   pointer: number
// ) => {
//   // cancelAnimationFrame(pointer);
//   if (ctx) {
//     ctx.canvas.width = width || 300;
//     ctx.canvas.height = height || 300;
//   }
//   // pointer = requestAnimationFrame(() => updataCanvas(ctx, current, pointer));
// };

export const drawRuler = (props: IDrawRulerInputApi) => {
  cancelAnimationFrame(rulerFrame);
  const {
    ctx,
    highThreshold,
    lowThreshold,
    section,
    color,
    y,
    height,
    padding,
  } = props;
  const width = ctx.canvas.width - padding;
  const diffrence = highThreshold - lowThreshold;
  const sectionWidth = Math.ceil(width / section);

  ctx.fillStyle = "#FFF";
  ctx.clearRect(2, y, width + padding + 2, height);

  ctx.strokeRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  // drawBackRect();

  drawSectionLines();

  function drawSectionLines() {
    for (let sectionIndex = 0; sectionIndex <= section; sectionIndex++) {
      ctx.fillStyle = color;
      /** bold strock */
      ctx.fillRect(
        sectionIndex * sectionWidth - 1.25 + padding / 2,
        y,
        2.5,
        15
      );
      /** numbers */
      ctx.fillText(
        Math.ceil(
          (diffrence / section) * sectionIndex + lowThreshold
        ).toString(),
        sectionIndex * sectionWidth -
          1.25 +
          padding / 2 +
          (sectionIndex ? -10 : 0) +
          (sectionIndex === section ? -11 : 0),
        height + y - 8
      );

      ctx.fillStyle = color + "80";
      /** thiner stroke */
      for (let blockIndex = 0; blockIndex < 5; blockIndex++) {
        blockIndex &&
          sectionIndex !== section &&
          ctx.fillRect(
            blockIndex * (sectionWidth / 5) +
              sectionWidth * sectionIndex +
              padding / 2,
            y + 3,
            2,
            10
          );
      }
    }
  }

  /** rerender frame inside of canvas (ruler section) every time  */
  // rulerFrame = requestAnimationFrame(() => drawRuler(props));
};

export const drawHeader = (props: IDrawHeaderInputApi) => {
  cancelAnimationFrame(headerFrame);
  const {
    ctx,
    showThreshold = true,
    highThreshold,
    lowThreshold,
    origin,
    y,
    height,
    padding,
    color,
  } = props;
  const width = ctx.canvas.width - padding;
  const diffrence = highThreshold - lowThreshold;

  ctx.fillStyle = "#ccc";
  ctx.clearRect(padding / 2 - 10, y, width + padding / 2 - 10, height);
  // ctx.strokeRect(padding / 2 - 11, y, width + 20, height);

  /** bold strock */
  // Low threshold
  if (showThreshold) {
    ctx.fillStyle = color;
    ctx.fillText(Math.ceil(lowThreshold).toString(), padding / 2, y + 10);
    ctx.fillRect(padding / 2 - 1, y + height - 15, 2.5, 15);
    // high threshold
    ctx.fillStyle = color;
    ctx.fillText(Math.ceil(highThreshold).toString(), width + 20, y + 10);
    ctx.fillRect(width + padding / 2 - 1, y + height - 15, 2.5, 15);
  }

  // origin
  ctx.fillStyle = color;
  ctx.fillText(
    Math.ceil(origin).toString(),
    padding / 2 + ((origin - lowThreshold) * width) / diffrence - 10,
    y + 10
  );
  ctx.fillRect(
    padding / 2 + ((origin - lowThreshold) * width) / diffrence,
    y + height - 15,
    2.5,
    15
  );

  /** rerender frame inside of canvas (header section) every time  */
  // headerFrame = requestAnimationFrame(() => drawHeader(props));
};

export const drawBaseLine = (props: IDrawBaseLineApi) => {
  cancelAnimationFrame(baseLineFrame);
  const {
    ctx,
    highThreshold,
    lowThreshold,
    y,
    height,
    padding,
    color,
    paddingY,
    dashline = false,
  } = props;
  const width = ctx.canvas.width - padding;
  const diffrence = highThreshold - lowThreshold;

  ctx.clearRect(padding / 2 - 10, y, width + padding / 2 - 10, height);
  // ctx.strokeRect(padding / 2 - 10, y, width + padding / 2 - 10, height);

  if (dashline) {
    /**draw dashed line */
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.setLineDash([15, 8]);
    ctx.moveTo(padding / 2, y + paddingY / 2 + height / 2 - 1);
    ctx.lineTo(width + padding / 2, y + paddingY / 2 + height / 2 - 1);
    ctx.stroke();
    ctx.setLineDash([]);
  } else {
    ctx.fillStyle = color;
    ctx.fillRect(padding / 2, y + paddingY / 2, width, height - paddingY / 2);
  }

  //

  /** rerender frame inside of canvas (header section) every time  */
  // baseLineFrame = requestAnimationFrame(() => drawBaseLine(props));
};

var img = new Image();
var img2 = new Image();
export const drawExchanges = (props: IDrawExchangeApi) => {
  cancelAnimationFrame(exchangeFrame);
  const {
    ctx,
    highThreshold,
    lowThreshold,
    higherExchange,
    LowerExchange,
    y,
    height,
    padding,
    svg1,
    svg2,
    svg1PaddingY = 0,
    svg1PaddingX = 0,
    svg2PaddingY = 0,
    svg2PaddingX = 0,
  } = props;

  //@ts-ignore
  img.src = svg1;
  //@ts-ignore
  img2.src = svg2;
  const width = ctx.canvas.width - padding;
  const diffrence = highThreshold - lowThreshold;
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  if (svg1 && svg2) {
    const position1 = ((LowerExchange - lowThreshold) * width) / diffrence;

    ctx.drawImage(
      img,
      padding / 2 - svg1PaddingX + position1,
      y + svg1PaddingY
    );

    const position2 = ((higherExchange - lowThreshold) * width) / diffrence;

    ctx.drawImage(
      img2,
      padding / 2 - svg2PaddingX + position2,
      y - svg2PaddingY
    );
  }

  /** rerender frame inside of canvas (header section) every time  */
  // exchangeFrame = requestAnimationFrame(() => drawExchanges(props));
};

export const drawBoundary = (props: IDrawBoundaryApi) => {
  cancelAnimationFrame(boundaryFrame);
  const {
    ctx,
    highThreshold,
    lowThreshold,
    lowBoundary,
    dashline = false,
    highBoundary,
    y,
    height,
    padding,
    origin,
  } = props;
  console.log("first", lowBoundary, highBoundary);

  const width = ctx.canvas.width - padding;
  const diffrence = highThreshold - lowThreshold;
  // ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  // ctx.strokeRect(padding / 2 - 11, y, width + 20, height);

  // origin
  ctx.fillStyle = "red";

  ctx.strokeStyle = "orange";
  ctx.beginPath();
  ctx.moveTo(
    padding / 2 + ((highBoundary - lowThreshold) * width) / diffrence,
    dashline ? height / 2 + y + 1 : y + height / 2 + 0.5
  );
  ctx.lineTo(
    padding / 2 + ((lowBoundary - lowThreshold) * width) / diffrence,
    dashline ? height / 2 + y + 1 : y + height / 2 + 0.5
  );

  ctx.closePath();
  ctx.lineWidth = dashline ? 2 : height - 1;
  ctx.stroke();

  ctx.fillRect(
    padding / 2 + ((highBoundary - lowThreshold) * width) / diffrence,
    dashline ? height / 2 + y + 1 : y + 1,
    2.5,
    dashline ? 3 : height - 1
  );
  ctx.fillStyle = "green";
  ctx.fillRect(
    padding / 2 + ((lowBoundary - lowThreshold) * width) / diffrence,
    dashline ? height / 2 + y + 1 : y + 1,
    2.5,
    dashline ? 3 : height - 1
  );

  boundaryFrame = requestAnimationFrame(() => drawBoundary(props));
};

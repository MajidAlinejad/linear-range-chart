import { RefObject } from "react";

interface ICanvasRangeChartType {
  highThreshold: number;
  lowThreshold: number;
  higherExchange: number;
  LowerExchange: number;
  origin: number;
  width: number;
  height: number;
  lowBoundary: number;
  highBoundary: number;
}

type IUseCtxContextInputApi = RefObject<HTMLCanvasElement>;
type IUseCtxContextExportApi = CanvasRenderingContext2D | null | undefined;

function CtxContextApi(
  initialState: RefObject<HTMLCanvasElement | null>
): [IUseCtxContextExportApi, Dispatch<SetStateAction<IUseCtxContextInputApi>>];

interface IDrawRulerInputApi {
  ctx: CanvasRenderingContext2D;
  section: number;
  highThreshold: number;
  lowThreshold: number;
  y: number;
  height: number;
  color: string;
  padding: number;
}

interface IDrawHeaderInputApi {
  ctx: CanvasRenderingContext2D;
  showThreshold?: boolean;
  highThreshold: number;
  lowThreshold: number;
  color: string;
  y: number;
  height: number;
  padding: number;
  origin: number;
}

interface IDrawBaseLineApi {
  ctx: CanvasRenderingContext2D;
  highThreshold: number;
  lowThreshold: number;
  color: string;
  dashline?: boolean;
  y: number;
  height: number;
  padding: number;
  paddingY: number;
}

interface IDrawExchangeApi {
  ctx: CanvasRenderingContext2D;
  highThreshold: number;
  lowThreshold: number;
  higherExchange: number;
  LowerExchange: number;
  y: number;
  height: number;
  padding: number;
  svg1?: string;
  svg1PaddingY?: number;
  svg1PaddingX: number;
  svg2?: string;
  svg2PaddingY?: number;
  svg2PaddingX: number;
}

interface IDrawBoundaryApi {
  ctx: CanvasRenderingContext2D;
  highThreshold: number;
  lowThreshold: number;
  highBoundary: number;
  lowBoundary: number;
  origin: number;
  padding: number;
  dashline?: boolean;
  y: number;
  height: number;
}

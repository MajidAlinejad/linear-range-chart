interface ILinearRangeChartApi {
  /** boolean */
  footer?: boolean;
  rtl?: boolean;
  /** data */
  thresholdData: [number, number];
  boundaryData: [number, number];
  exchangeData: [number, number];
  originData: number;

  /** Icons for */
  thresholdIcons?: {
    start: JSX.Element;
    end: JSX.Element;
  };
  originIcons?: JSX.Element;
  boundaryIcons?: {
    start: JSX.Element;
    end: JSX.Element;
  };
  exchengeIcons?: {
    start: JSX.Element;
    end: JSX.Element;
  };

  /** colors */
  thresholdColor?: {
    start: string;
    end: string;
  };
  boundaryColor?: {
    start: string;
    end: string;
  };
}

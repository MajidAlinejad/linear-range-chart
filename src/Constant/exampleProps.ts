export const exampleOptions: ILinearRangeChartApi = {
  footer: true,
  ruler: true,
  rtl: true,
  thresholdData: [1000, 5000],
  originData: 3000,
  boundaryData: [1666, 3770],
  exchangeData: [2312, 3365],
  positiveColor: "#2a9",
  negativeColor: "#E04",
  rulerSetting: {
    step: 3,
    degree: 6,
    className: "border-solid border-slate-300 border-t-8",
    rulerClassName: "text-gray-400 h-10 bg-slate-100",
    threshold: true,
  },
  thresholdSetting: {
    thresholdStartClassName: "hidden",
    thresholdEndClassName: "hidden",
  },
  originSetting: {
    className: "text-sm bg-slate-200 text-slate-400 px-2 py-1 mb-2 rounded",
  },
  boundarySetting: {
    boundaryStartLabel: "کمترین قیمت",
    boundaryEndLabel: "بیشترین قیمت",
    className: "h-2",
  },
  exchangeSetting: {
    exchangeStartLabel: "اولین قیمت",
    exchangeEndLabel: "آخرین قیمت ",
  },
  footerSetting: {
    className: "text-slate-600",
  },
};

export const exampleTraderOptions: ILinearRangeChartApi = {
  footer: false,
  ruler: true,
  rtl: true,
  thresholdData: [1000, 5000],
  originData: 3000,
  boundaryData: [1666, 3770],
  exchangeData: [2312, 3365],
  positiveColor: "#24AE64",
  negativeColor: "#E04040",
  rulerSetting: {
    step: 3,
    degree: 6,
    className: "border-solid border-slate-300 border-t-8",
    rulerClassName: "text-gray-400 h-6",
    threshold: true,
  },
  thresholdSetting: {
    thresholdStartClassName: "hidden",
    thresholdEndClassName: "hidden",
  },
  originSetting: {
    className: "text-sm bg-slate-200 text-slate-400 px-2 py-1 mb-2 rounded",
  },
  boundarySetting: {
    boundaryStartLabel: "کمترین قیمت",
    boundaryEndLabel: "بیشترین قیمت",
    className: "h-2",
    boundaryStartClassName: "h-2",
    boundaryEndClassName: "h-2",
    badge: true,
  },
  exchangeSetting: {
    exchangeStartLabel: "اولین قیمت",
    exchangeEndLabel: "آخرین قیمت ",
  },
  footerSetting: {
    className: "text-slate-600",
  },
};

export const exampleMobileOptions: ILinearRangeChartApi = {
  footer: true,
  ruler: false,
  rtl: true,
  thresholdData: [0, 4000],
  originData: 2000,
  boundaryData: [1210, 3340],
  exchangeData: [1312, 2365],
  positiveColor: "#24AE64",
  negativeColor: "#E04040",
  rulerSetting: {
    step: 3,
    degree: 4,
    className: "border-dashed border-gray-400 border-t-2 ",
    rulerClassName: "text-gray-400 h-8 bg-slate-200",
  },
  thresholdSetting: {
    thresholdStartClassName: "text-sm dark:text-white",
    thresholdEndClassName: "text-sm dark:text-white",
  },
  originSetting: {
    className: "text-sm dark:text-white",
  },
  boundarySetting: {
    boundaryStartLabel: "کمترین قیمت",
    boundaryEndLabel: "بیشترین قیمت",
    className: "h-1",
  },
  exchangeSetting: {
    exchangeStartLabel: "اولین قیمت",
    exchangeEndLabel: "آخرین قیمت ",
  },
  footerSetting: {
    className: "text-slate-600 mt-10 dark:text-gray-100 dark:border-gray-600",
  },
};

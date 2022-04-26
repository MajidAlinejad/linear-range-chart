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
    className: "lc-border-solid lc-border-slate-300 lc-border-t-8",
    rulerClassName: "lc-text-gray-400 lc-h-10 lc-bg-slate-100",
    threshold: true,
  },
  thresholdSetting: {
    thresholdStartClassName: "lc-hidden",
    thresholdEndClassName: "lc-hidden",
  },
  originSetting: {
    className:
      "lc-text-sm lc-bg-slate-200 lc-text-slate-400 lc-px-2 lc-py-1 lc-mb-2 lc-rounded",
  },
  boundarySetting: {
    boundaryStartLabel: "کمترین قیمت",
    boundaryEndLabel: "بیشترین قیمت",
    className: "lc-h-2",
  },
  exchangeSetting: {
    exchangeStartLabel: "اولین قیمت",
    exchangeEndLabel: "آخرین قیمت ",
  },
  footerSetting: {
    className: "lc-text-slate-600",
  },
};

export const exampleTraderOptions: ILinearRangeChartApi = {
  footer: false,
  ruler: true,
  gradient: false,

  badge: true,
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
    className: "lc-border-solid lc-border-slate-300 lc-border-t-8",
    rulerClassName: "lc-text-gray-400 lc-h-6",
    threshold: true,
  },
  thresholdSetting: {
    thresholdStartClassName: "lc-hidden",
    thresholdEndClassName: "lc-hidden",
  },
  originSetting: {
    className:
      "lc-text-sm lc-bg-slate-200 lc-text-slate-400 lc-px-2 lc-py-1 lc-mb-2 lc-rounded",
  },
  boundarySetting: {
    boundaryStartLabel: "کمترین قیمت",
    boundaryEndLabel: "بیشترین قیمت",
    className: "lc-h-2",
    boundaryStartClassName: "lc-h-2",
    boundaryEndClassName: "lc-h-2",
    badge: true,
  },
  exchangeSetting: {
    exchangeStartLabel: "اولین قیمت",
    exchangeEndLabel: "آخرین قیمت ",
    exchangeEndClassName: "lc-top-6",
    exchangeStartClassName: "lc-top-1",
  },
  footerSetting: {
    className: "lc-text-slate-600",
  },
};

export const exampleMobileOptions: ILinearRangeChartApi = {
  footer: true,
  ruler: false,
  rtl: true,
  gradient: false,
  thresholdData: [0, 4000],
  originData: 2000,
  boundaryData: [1210, 3340],
  exchangeData: [1312, 2365],
  positiveColor: "#24AE64",
  negativeColor: "#E04040",
  rulerSetting: {
    step: 3,
    degree: 4,
    className: "lc-border-dashed lc-border-gray-400 lc-border-t-2 ",
    rulerClassName: "lc-text-gray-400 lc-h-8 lc-bg-slate-200",
  },
  thresholdSetting: {
    thresholdStartClassName: "lc-text-sm dark:lc-text-white",
    thresholdEndClassName: "lc-text-sm dark:lc-text-white",
  },
  originSetting: {
    className: "lc-text-sm dark:lc-text-white ",
  },
  boundarySetting: {
    boundaryStartLabel: "کمترین قیمت",
    boundaryEndLabel: "بیشترین قیمت",
    className: "lc-h-1",
  },
  exchangeSetting: {
    exchangeStartLabel: "اولین قیمت",
    exchangeEndLabel: "آخرین قیمت ",
    exchangeEndClassName: "lc-top-5",
    exchangeStartClassName: "-lc-top-1",
  },
  footerSetting: {
    className:
      "lc-text-slate-600 lc-mt-10 dark:lc-text-gray-100 dark:lc-border-gray-600",
  },
};

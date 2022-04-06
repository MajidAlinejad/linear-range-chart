// Button.stories.js|jsx

import { ComponentMeta, ComponentStory } from "@storybook/react";
import React from "react";
// Button.stories.ts|tsx
import LinearRangeChart from ".";
import { exampleOptions } from "../Constant/exampleProps";
import { ThresholdStartIcon, TriangleIcon } from "./Icons";

export default {
  title: "LinearRangeChart",
  component: LinearRangeChart,
  // More on argTypes: https://storybook.js.org/docs/react/api/argtypes
} as ComponentMeta<typeof LinearRangeChart>;

export const Default: ComponentStory<typeof LinearRangeChart> = () => (
  <LinearRangeChart {...exampleOptions} />
);

const Template: ComponentStory<typeof LinearRangeChart> = (
  args: ILinearRangeChartApi
) => <LinearRangeChart {...args} />;

export const Primary = Template.bind({});
Primary.args = {
  demo: false,
  footer: false,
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
    className: "border-dashed border-gray-400 border-t-2",
    rulerClassName: "text-gray-400 h-8 bg-slate-200",
  },
  thresholdSetting: {
    thresholdStartClassName: "text-sm",
    thresholdEndClassName: "text-sm",
  },
  originSetting: {
    className: "text-sm",
  },
  boundarySetting: {
    boundaryStartLabel: "کمترین قیمت",
    boundaryEndLabel: "بیشترین قیمت",
  },
  exchangeSetting: {
    exchengeStartLabel: "اولین قیمت",
    exchengeEndLabel: "آخرین قیمت ",
  },
  footerSetting: {
    className: "text-slate-600",
  },
};

export const Mobile = Template.bind({});
Mobile.args = {
  demo: false,
  footer: true,
  ruler: false,
  rtl: true,
  thresholdData: [0, 4000],
  originData: 2000,
  boundaryData: [1210, 3340],
  exchangeData: [1312, 2365],
  positiveColor: "#24AE64",
  negativeColor: "#E04040",
  thresholdIcons: {
    start: <ThresholdStartIcon />,
    end: <ThresholdStartIcon />,
  },
  rulerSetting: {
    step: 3,
    degree: 4,
    className: "border-dashed border-gray-400 border-t-2",
    rulerClassName: "text-gray-400 h-8 bg-slate-200",
  },
  thresholdSetting: {
    thresholdStartClassName: "text-sm",
    thresholdEndClassName: "text-sm",
  },
  originSetting: {
    className: "text-sm",
  },
  boundarySetting: {
    boundaryStartLabel: "کمترین قیمت",
    boundaryEndLabel: "بیشترین قیمت",
  },
  exchangeSetting: {
    exchengeStartLabel: "اولین قیمت",
    exchengeEndLabel: "آخرین قیمت ",
  },
  footerSetting: {
    className: "text-slate-600 mt-10",
  },
};

export const Trader = Template.bind({});
Trader.args = {
  demo: false,
  footer: false,
  ruler: true,
  rtl: true,
  thresholdData: [0, 4000],
  originData: 2000,
  boundaryData: [1210, 3340],
  exchangeData: [1312, 2365],
  positiveColor: "#24AE64",
  negativeColor: "#E04040",
  exchengeIcons: {
    start: <TriangleIcon className="rotate-180" />,
    end: <TriangleIcon />,
  },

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
    className: "text-sm",
  },
  boundarySetting: {
    boundaryStartLabel: "کمترین قیمت",
    boundaryEndLabel: "بیشترین قیمت",
  },
  exchangeSetting: {
    exchengeStartLabel: "اولین قیمت",
    exchengeEndLabel: "آخرین قیمت ",
  },
  footerSetting: {
    className: "text-slate-600",
  },
};

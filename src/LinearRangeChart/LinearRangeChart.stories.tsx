// Button.stories.js|jsx

import { ComponentMeta, ComponentStory } from "@storybook/react";
import React from "react";
// Button.stories.ts|tsx
import LinearRangeChart from ".";
import { exampleOptions } from "../Constant/exampleProps";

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

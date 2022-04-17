// Button.stories.js|jsx

import { ComponentMeta, ComponentStory } from "@storybook/react";
import React from "react";
// Button.stories.ts|tsx
import LinearRangeChart from ".";
import {
  exampleMobileOptions,
  exampleOptions,
  exampleTraderOptions,
} from "../Constant/LinearChartExampleProps";
import {
  BoundaryEndIcon,
  BoundaryStartIcon,
  ExchangeEndIcons,
  ExchangeStartIcons,
  OriginIcon,
  ThresholdStartIcon,
  TriangleIcon,
} from "./Icons";

export default {
  title: "LinearRangeChart",
  component: LinearRangeChart,
  // More on argTypes: https://storybook.js.org/docs/react/api/argtypes
} as ComponentMeta<typeof LinearRangeChart>;

// export const Default: ComponentStory<typeof LinearRangeChart> = () => (
//   <LinearRangeChart {...exampleOptions} />
// );

const Template: ComponentStory<typeof LinearRangeChart> = (
  args: ILinearRangeChartApi
) => <LinearRangeChart {...args} />;

export const Default = Template.bind({});
Default.args = exampleOptions;

export const Mobile = Template.bind({});
Mobile.args = {
  ...exampleMobileOptions,
  thresholdIcons: {
    start: <ThresholdStartIcon className="dark:lc-text-white" />,
    end: <ThresholdStartIcon className="dark:lc-text-white" />,
  },
  originIcons: <OriginIcon />,
  boundaryIcons: {
    start: <BoundaryStartIcon className="lc-top-0.5" />,
    end: <BoundaryEndIcon className="lc-top-0.5" />,
  },
  exchangeIcons: {
    start: <ExchangeStartIcons className="dark:lc-text-white" />,
    end: <ExchangeEndIcons className="dark:lc-text-white" />,
  },
};

export const Trader = Template.bind({});
Trader.args = {
  ...exampleTraderOptions,
  exchangeIcons: {
    start: (
      <TriangleIcon className=" lc-rotate-180  lc-text-gray-700 lc-scale-75" />
    ),
    end: <TriangleIcon className=" lc-text-gray-700 lc-scale-75" />,
  },
};

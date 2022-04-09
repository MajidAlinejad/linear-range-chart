// Button.stories.js|jsx

import { ComponentMeta, ComponentStory } from "@storybook/react";
import React from "react";
// Button.stories.ts|tsx
import LinearRangeChart from ".";
import {
  exampleMobileOptions,
  exampleOptions,
  exampleTraderOptions,
} from "../Constant/exampleProps";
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
    start: <ThresholdStartIcon className="dark:text-white" />,
    end: <ThresholdStartIcon className="dark:text-white" />,
  },
  originIcons: <OriginIcon />,
  boundaryIcons: {
    start: <BoundaryStartIcon className="-top-1.5" />,
    end: <BoundaryEndIcon className="-top-1.5" />,
  },
  exchangeIcons: {
    start: <ExchangeStartIcons className="dark:text-white" />,
    end: <ExchangeEndIcons className="dark:text-white" />,
  },
};

export const Trader = Template.bind({});
Trader.args = {
  ...exampleTraderOptions,
  exchangeIcons: {
    start: <TriangleIcon className="rotate-180 text-gray-700" />,
    end: <TriangleIcon className="text-gray-700" />,
  },
};

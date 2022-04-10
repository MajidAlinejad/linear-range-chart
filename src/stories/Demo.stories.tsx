import { ComponentMeta, ComponentStory } from "@storybook/react";
import App, { IAppProps } from "src/App";
import {
  exampleMobileOptions,
  exampleTraderOptions,
} from "src/Constant/exampleProps";
import {
  BoundaryEndIcon,
  BoundaryStartIcon,
  ExchangeEndIcons,
  ExchangeStartIcons,
  OriginIcon,
  ThresholdStartIcon,
  TriangleIcon,
} from "src/LinearRangeChart/Icons";

export default {
  title: "Demo",
  component: App,
  // More on argTypes: https://storybook.js.org/docs/react/api/argtypes
} as ComponentMeta<typeof App>;

const Default: ComponentStory<typeof App> = (args: IAppProps) => (
  <App {...args} />
);

export const Trader = Default.bind({});
Trader.args = {
  demo: false,
  dark: false,
  disable: false,
  updateTime: 500,
  data: {
    ...exampleTraderOptions,
    exchangeIcons: {
      start: (
        <TriangleIcon className="rotate-180 text-gray-700 dark:text-white" />
      ),
      end: <TriangleIcon className="text-gray-700 dark:text-white" />,
    },
  },
};

export const Mobile = Default.bind({});
Mobile.args = {
  demo: false,
  dark: false,
  disable: false,
  updateTime: 500,
  data: {
    ...exampleMobileOptions,
    thresholdIcons: {
      start: <ThresholdStartIcon className="dark:text-white" />,
      end: <ThresholdStartIcon className="dark:text-white" />,
    },
    originIcons: <OriginIcon className="dark:text-white" />,
    boundaryIcons: {
      start: <BoundaryStartIcon className="top-0.5" />,
      end: <BoundaryEndIcon className="top-0.5" />,
    },
    exchangeIcons: {
      start: <ExchangeStartIcons className="dark:text-white" />,
      end: <ExchangeEndIcons className="dark:text-white" />,
    },
  },
};

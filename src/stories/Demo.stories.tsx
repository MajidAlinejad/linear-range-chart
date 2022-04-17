import { ComponentMeta, ComponentStory } from "@storybook/react";
import App, { IAppProps } from "src/App";
import {
  exampleMobileOptions,
  exampleTraderOptions,
} from "src/Constant/LinearChartExampleProps";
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
        <TriangleIcon className=" lc-rotate-180  lc-text-gray-700 dark:lc-text-white" />
      ),
      end: <TriangleIcon className=" lc-text-gray-700 dark:lc-text-white" />,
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
      start: <ThresholdStartIcon className="dark:lc-text-white" />,
      end: <ThresholdStartIcon className="dark:lc-text-white" />,
    },
    originIcons: <OriginIcon className="dark:lc-text-white" />,
    boundaryIcons: {
      start: <BoundaryStartIcon className="lc-top-0.5" />,
      end: <BoundaryEndIcon className="lc-top-0.5" />,
    },
    exchangeIcons: {
      start: <ExchangeStartIcons className="dark:lc-text-white" />,
      end: <ExchangeEndIcons className="dark:lc-text-white" />,
    },
  },
};

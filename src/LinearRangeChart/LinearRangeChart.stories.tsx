// Button.stories.js|jsx

import { ComponentMeta, ComponentStory } from "@storybook/react";
import React from "react";
// Button.stories.ts|tsx
import LinearRangeChart from ".";
import { exampleOptions } from "../Constant/exampleProps";

export default {
  title: "Example/LinearRangeChart",
  component: LinearRangeChart,
  // More on argTypes: https://storybook.js.org/docs/react/api/argtypes
} as ComponentMeta<typeof LinearRangeChart>;

export const Primary: ComponentStory<typeof LinearRangeChart> = () => (
  <LinearRangeChart {...exampleOptions} />
);

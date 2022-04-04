import React from "react";
import { ThresholdStartIcon } from "src/LinearRangeChart/Icons";

type Props = {
  data: number;
  icon?: JSX.Element;
  color?: string;
};

const ThresholdStart = ({ data, icon = <ThresholdStartIcon /> }: Props) => {
  return (
    <div>
      <div>{data}</div>
      <div>{icon}</div>
    </div>
  );
};

export default ThresholdStart;

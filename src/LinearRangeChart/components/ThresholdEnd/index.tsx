import React from "react";
import { ThresholdEndIcon } from "src/LinearRangeChart/Icons";

type Props = {
  data: number;
  icon?: JSX.Element;
  color?: string;
};

const ThresholdEnd = ({ data, icon = <ThresholdEndIcon /> }: Props) => {
  return (
    <div>
      <div>{data}</div>
      <div>{icon}</div>
    </div>
  );
};

export default ThresholdEnd;

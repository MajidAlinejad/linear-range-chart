import React from "react";
import { OriginIcon } from "src/LinearRangeChart/Icons";
type Props = {
  data: number;
  icon?: JSX.Element;
  color?: string;
};
const Origin = ({ data, icon = <OriginIcon /> }: Props) => {
  return (
    <div className="flex flex-col justify-between">
      <div>{data}</div>
      <div>{icon}</div>
    </div>
  );
};

export default Origin;

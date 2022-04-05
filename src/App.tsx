import React from "react";
import "./App.css";
import { exampleOptions } from "./Constant/exampleProps";
import LinearRangeChart from "./LinearRangeChart";

function App() {
  return (
    <div className=" px-20 ">
      <span className="hidden">LinearRangeChart</span>
      <LinearRangeChart {...exampleOptions} />
    </div>
  );
}

export default App;

import React from "react";
import "./App.css";
import { exampleOptions } from "./Constant/exampleProps";
import LinearRangeChart from "./LinearRangeChart";

function App() {
  return (
    <div>
      <LinearRangeChart {...exampleOptions} />
    </div>
  );
}

export default App;

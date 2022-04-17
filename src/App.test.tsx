import { render, screen } from "@testing-library/react";
import React from "react";
import App from "./App";
import { exampleOptions } from "./Constant/LinearChartExampleProps";

test("renders learn react link", () => {
  render(<App data={exampleOptions} />);
  const linkElement = screen.getByText(/LinearRangeChart/i);
  expect(linkElement).toBeInTheDocument();
});

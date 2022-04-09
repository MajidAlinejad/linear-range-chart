import { render, screen } from "@testing-library/react";
import React from "react";
import LinearRangeChart from ".";
import { exampleOptions } from "../Constant/exampleProps";

test("renders learn react link", () => {
  render(<LinearRangeChart {...exampleOptions} />);
  const linkElement = screen.getByText(/LinearRangeChart/i);
  expect(linkElement).toBeInTheDocument();
});

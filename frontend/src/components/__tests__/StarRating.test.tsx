import "@testing-library/jest-dom";
import React from "react";
import { render, screen } from "@testing-library/react";
import StarRating from "@/components/StarRating";

function renderRating(rating: number) {
  return render(<StarRating rating={rating} reviewCount={0} />);
}

// Full, half and empty stars are rendered as <svg> elements by lucide-react,
// so the count of filled stars is read from the `fill` attribute.
function countFilled(container: HTMLElement) {
  return container.querySelectorAll('svg[fill="currentColor"]').length;
}

describe("StarRating non-finite input", () => {
  it.each([
    ["NaN", NaN],
    ["undefined", undefined as unknown as number],
    ["Infinity", Infinity],
    ["-Infinity", -Infinity],
  ])("renders 0.0 and no stars for %s instead of throwing", (_label, value) => {
    const { container } = renderRating(value);

    expect(screen.getByText("0.0")).toBeInTheDocument();
    expect(countFilled(container)).toBe(0);
    expect(container.querySelectorAll("svg")).toHaveLength(5);
  });
});

describe("StarRating valid ratings", () => {
  it("renders 0 as an empty row", () => {
    const { container } = renderRating(0);

    expect(screen.getByText("0.0")).toBeInTheDocument();
    expect(countFilled(container)).toBe(0);
    expect(container.querySelectorAll("svg")).toHaveLength(5);
  });

  it("renders 4.5 as four full stars and a half star", () => {
    const { container } = renderRating(4.5);

    expect(screen.getByText("4.5")).toBeInTheDocument();
    // four filled full stars; the half star is rendered via StarHalf with fill
    expect(countFilled(container)).toBe(5);
    expect(container.querySelectorAll("svg")).toHaveLength(5);
  });

  it("renders 5 as five full stars", () => {
    const { container } = renderRating(5);

    expect(screen.getByText("5.0")).toBeInTheDocument();
    expect(countFilled(container)).toBe(5);
  });

  it("clamps values above 5 to 5.0", () => {
    renderRating(7);

    expect(screen.getByText("5.0")).toBeInTheDocument();
  });

  it("clamps negative values to 0.0", () => {
    renderRating(-3);

    expect(screen.getByText("0.0")).toBeInTheDocument();
  });

  it("still shows the review count when provided", () => {
    render(<StarRating rating={4} reviewCount={3} />);

    expect(screen.getByText("(3 reviews)")).toBeInTheDocument();
  });
});

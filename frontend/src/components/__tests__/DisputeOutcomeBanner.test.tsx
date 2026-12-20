import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import DisputeOutcomeBanner from "@/components/DisputeOutcomeBanner";

describe("DisputeOutcomeBanner", () => {
  it("renders pending state for OPEN status", () => {
    render(<DisputeOutcomeBanner status="OPEN" />);
    expect(screen.getByText(/pending/i)).toBeInTheDocument();
    expect(screen.queryByTestId("dispute-outcome-banner")).not.toBeInTheDocument();
  });

  it("renders pending state for IN_PROGRESS status", () => {
    render(<DisputeOutcomeBanner status="IN_PROGRESS" outcome={null} />);
    expect(screen.getByText(/pending/i)).toBeInTheDocument();
  });

  it("renders blue banner for a resolved CLIENT outcome", () => {
    render(<DisputeOutcomeBanner status="RESOLVED" outcome="CLIENT" />);
    const banner = screen.getByTestId("dispute-outcome-banner");
    expect(banner.className).toMatch(/blue/);
    expect(screen.getByText("Client Dispute Won")).toBeInTheDocument();
  });

  it("renders green banner for a resolved FREELANCER outcome", () => {
    render(<DisputeOutcomeBanner status="RESOLVED" outcome="FREELANCER" />);
    const banner = screen.getByTestId("dispute-outcome-banner");
    expect(banner.className).toMatch(/green/);
    expect(screen.getByText("Freelancer Verdict")).toBeInTheDocument();
  });

  it("renders amber banner with percentage breakdown for a resolved SPLIT outcome", () => {
    render(
      <DisputeOutcomeBanner status="RESOLVED" outcome="SPLIT" clientSplit={60} freelancerSplit={40} />,
    );
    const banner = screen.getByTestId("dispute-outcome-banner");
    expect(banner.className).toMatch(/amber/);
    expect(screen.getByText("Split Decision")).toBeInTheDocument();
    expect(screen.getByText(/60%/)).toBeInTheDocument();
    expect(screen.getByText(/40%/)).toBeInTheDocument();
  });

  it("does not show the pending spinner for a dispute resolved by an admin with a code", () => {
    render(<DisputeOutcomeBanner status="RESOLVED" outcome="CLIENT" />);
    expect(screen.queryByText(/pending/i)).not.toBeInTheDocument();
    expect(screen.getByTestId("dispute-outcome-banner")).toBeInTheDocument();
  });

  it("keeps showing pending for a resolved dispute with no usable outcome code", () => {
    render(<DisputeOutcomeBanner status="RESOLVED" outcome={null} />);
    expect(screen.getByText(/pending/i)).toBeInTheDocument();
  });

  it("does not treat legacy free text in outcome as a verdict", () => {
    render(
      <DisputeOutcomeBanner
        status="RESOLVED"
        outcome={"Resolved in favor of client based on community vote" as unknown as "CLIENT"}
      />,
    );
    expect(screen.getByText(/pending/i)).toBeInTheDocument();
    expect(screen.queryByTestId("dispute-outcome-banner")).not.toBeInTheDocument();
  });
});

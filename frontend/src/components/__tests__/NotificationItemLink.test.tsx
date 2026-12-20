import "@testing-library/jest-dom";
import React from "react";
import { render, screen } from "@testing-library/react";
import NotificationItem from "@/components/NotificationItem";
import type { Notification } from "@/types";

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({
    children,
    href,
    ...rest
  }: {
    children: React.ReactNode;
    href: string;
    [key: string]: unknown;
  }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

function newMessage(metadata: Record<string, unknown>): Notification {
  return {
    id: "n1",
    userId: "u1",
    type: "NEW_MESSAGE",
    title: "New Message",
    message: "You received a new message from alice",
    read: false,
    createdAt: new Date("2026-01-01T10:00:00.000Z").toISOString(),
    metadata,
  } as Notification;
}

function linkHref(metadata: Record<string, unknown>) {
  render(<NotificationItem notification={newMessage(metadata)} />);
  return screen.getByRole("link").getAttribute("href");
}

describe("NEW_MESSAGE notification link", () => {
  it("keeps the job-tied link unchanged", () => {
    expect(linkHref({ messageId: "m1", jobId: "job-42", senderId: "s1" })).toBe(
      "/messages?jobId=job-42",
    );
  });

  it("opens the job-less conversation directly by its conversation id", () => {
    expect(linkHref({ messageId: "m1", jobId: null, senderId: "user-7" })).toBe(
      "/messages/user-7-no-job",
    );
  });

  it("falls back to the inbox when neither jobId nor senderId is usable", () => {
    expect(linkHref({ messageId: "m1", jobId: null })).toBe("/messages");
  });

  it.each([
    ["jobId null", { jobId: null, senderId: "s1" }],
    ["jobId undefined", { jobId: undefined, senderId: "s1" }],
    ["jobId literal null string", { jobId: "null", senderId: "s1" }],
    ["jobId literal undefined string", { jobId: "undefined", senderId: "s1" }],
    ["no metadata", undefined],
  ])("never produces a jobId=null URL (%s)", (_label, metadata) => {
    const href = linkHref((metadata ?? {}) as Record<string, unknown>);

    expect(href).not.toContain("jobId=null");
    expect(href).not.toContain("jobId=undefined");
    expect(href).not.toContain("null");
  });
});

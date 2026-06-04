import { test, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { ToolCallBadge } from "../ToolCallBadge";

afterEach(() => {
  cleanup();
});

test("shows 'Creating <path>' for str_replace_editor create command", () => {
  render(<ToolCallBadge toolName="str_replace_editor" args={{ command: "create", path: "/App.jsx" }} />);
  expect(screen.getByText("Creating /App.jsx")).toBeDefined();
});

test("shows 'Editing <path>' for str_replace_editor str_replace command", () => {
  render(<ToolCallBadge toolName="str_replace_editor" args={{ command: "str_replace", path: "/App.jsx" }} />);
  expect(screen.getByText("Editing /App.jsx")).toBeDefined();
});

test("shows 'Editing <path>' for str_replace_editor insert command", () => {
  render(<ToolCallBadge toolName="str_replace_editor" args={{ command: "insert", path: "/components/Button.tsx" }} />);
  expect(screen.getByText("Editing /components/Button.tsx")).toBeDefined();
});

test("shows 'Viewing <path>' for str_replace_editor view command", () => {
  render(<ToolCallBadge toolName="str_replace_editor" args={{ command: "view", path: "/App.jsx" }} />);
  expect(screen.getByText("Viewing /App.jsx")).toBeDefined();
});

test("shows 'Renaming <path> → <new_path>' for file_manager rename command", () => {
  render(<ToolCallBadge toolName="file_manager" args={{ command: "rename", path: "/old.jsx", new_path: "/new.jsx" }} />);
  expect(screen.getByText("Renaming /old.jsx → /new.jsx")).toBeDefined();
});

test("shows 'Deleting <path>' for file_manager delete command", () => {
  render(<ToolCallBadge toolName="file_manager" args={{ command: "delete", path: "/App.jsx" }} />);
  expect(screen.getByText("Deleting /App.jsx")).toBeDefined();
});

test("falls back to tool name for unknown tool", () => {
  render(<ToolCallBadge toolName="some_unknown_tool" args={{}} />);
  expect(screen.getByText("some_unknown_tool")).toBeDefined();
});

test("falls back to tool name when path is missing", () => {
  render(<ToolCallBadge toolName="str_replace_editor" args={{ command: "create" }} />);
  expect(screen.getByText("str_replace_editor")).toBeDefined();
});

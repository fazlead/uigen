interface ToolCallBadgeProps {
  toolName: string;
  args: Record<string, unknown>;
}

function getLabel(toolName: string, args: Record<string, unknown>): string {
  const path = typeof args.path === "string" ? args.path : null;
  const command = typeof args.command === "string" ? args.command : null;
  const newPath = typeof args.new_path === "string" ? args.new_path : null;

  if (toolName === "str_replace_editor" && path) {
    if (command === "create") return `Creating ${path}`;
    if (command === "str_replace" || command === "insert") return `Editing ${path}`;
    if (command === "view") return `Viewing ${path}`;
  }

  if (toolName === "file_manager" && path) {
    if (command === "rename" && newPath) return `Renaming ${path} → ${newPath}`;
    if (command === "delete") return `Deleting ${path}`;
  }

  return toolName;
}

export function ToolCallBadge({ toolName, args }: ToolCallBadgeProps) {
  return <span className="text-neutral-700">{getLabel(toolName, args)}</span>;
}

import type { FileTreeNode } from "@/types/kodo";

function Row({
  node,
  depth,
  prefix,
  activeFile,
  onPick,
}: {
  node: FileTreeNode;
  depth: number;
  prefix: string;
  activeFile: string;
  onPick: (fileName: string) => void;
}) {
  const path = prefix ? `${prefix}/${node.name}` : node.name;
  const isFolder = Boolean(node.children?.length);
  const isActive = !isFolder && activeFile === node.name;

  return (
    <div style={{ paddingLeft: depth * 12 }}>
      <button
        type="button"
        onClick={() => {
          if (!isFolder) onPick(node.name);
        }}
        className={[
          "kodo-meta w-full rounded-lg px-2 py-1 text-left font-mono transition",
          isActive
            ? "bg-kodo-blue/15 text-kodo-fg"
            : "text-kodo-muted hover:bg-white/[0.04] hover:text-kodo-fg",
          isFolder ? "cursor-default opacity-80" : "",
        ].join(" ")}
      >
        {isFolder ? `${node.name}/` : node.name}
      </button>
      {node.children?.map((ch) => (
        <Row
          key={`${path}/${ch.name}`}
          node={ch}
          depth={depth + 1}
          prefix={path}
          activeFile={activeFile}
          onPick={onPick}
        />
      ))}
    </div>
  );
}

export function FileTree({
  nodes,
  activeFile,
  onPick,
}: {
  nodes: FileTreeNode[];
  activeFile: string;
  onPick: (fileName: string) => void;
}) {
  return (
    <div className="space-y-0.5">
      {nodes.map((n) => (
        <Row key={n.name} node={n} depth={0} prefix="" activeFile={activeFile} onPick={onPick} />
      ))}
    </div>
  );
}

import React from "react";

function TreeNode({ node, data }) {
  return (
    <div
      style={{
        marginLeft: "20px",
        borderLeft: "2px solid #ccc",
        paddingLeft: "10px",
      }}
    >
      <div>• {node}</div>

      {Object.keys(data).map((child) => (
        <TreeNode key={child} node={child} data={data[child]} />
      ))}
    </div>
  );
}

function TreeView({ tree }) {
  const root = Object.keys(tree)[0];

  return (
    <div>
      <TreeNode node={root} data={tree[root]} />
    </div>
  );
}

export default TreeView;
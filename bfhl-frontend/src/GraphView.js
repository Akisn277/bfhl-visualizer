import React from "react";
import ReactFlow from "reactflow";
import "reactflow/dist/style.css";
import dagre from "dagre";

const nodeWidth = 120;
const nodeHeight = 50;

function getLayoutedElements(nodes, edges) {
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));

  dagreGraph.setGraph({ rankdir: "TB" }); // Top to Bottom

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  nodes.forEach((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    node.position = {
      x: nodeWithPosition.x - nodeWidth / 2,
      y: nodeWithPosition.y - nodeHeight / 2,
    };
  });

  return { nodes, edges };
}

function convertToGraph(tree) {
  const nodes = [];
  const edges = [];

  let id = 0;

  function traverse(node, parent = null) {
    const nodeId = `${node}-${id++}`;

    nodes.push({
      id: nodeId,
      data: { label: node },
      style: {
        background: "#4CAF50",
        color: "white",
        borderRadius: "8px",
      },
      position: { x: 0, y: 0 }, // temp
    });

    if (parent) {
      edges.push({
        id: `${parent}-${nodeId}`,
        source: parent,
        target: nodeId,
      });
    }

    const children = Object.keys(tree[node] || {});
    children.forEach((child) => traverse(child, nodeId));
  }

  const root = Object.keys(tree)[0];
  traverse(root);

  return getLayoutedElements(nodes, edges);
}

function GraphView({ tree }) {
  const { nodes, edges } = convertToGraph(tree);

  return (
    <div style={{ height: "300px", border: "1px solid #ccc", borderRadius: "10px" }}>
      <ReactFlow
        edges={edges}
        nodes={nodes}
        fitView
        fitViewOptions={{ padding: 0.35 }}
        panOnScroll
        zoomOnScroll
      />
    </div>
  );
}

export default GraphView;
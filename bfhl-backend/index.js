const express = require("express");
const cors = require("cors");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

app.post("/bfhl", (req, res) => {
  const input = req.body.data;

  let validEdges = [];
  let invalidEntries = [];
  let duplicateEdges = [];

  const seen = new Set();

  // STEP 1: Validate + Remove duplicates
  for (let item of input) {
    const trimmed = item.trim();

    if (!/^[A-Z]->[A-Z]$/.test(trimmed) || trimmed[0] === trimmed[3]) {
      invalidEntries.push(item);
      continue;
    }

    if (seen.has(trimmed)) {
      if (!duplicateEdges.includes(trimmed)) {
        duplicateEdges.push(trimmed);
      }
      continue;
    }

    seen.add(trimmed);
    validEdges.push(trimmed);
  }

  // STEP 2: Build graph
  const graph = {};
  const childSet = new Set();

  for (let edge of validEdges) {
    const [parent, child] = edge.split("->");

    if (!graph[parent]) {
      graph[parent] = [];
    }

    graph[parent].push(child);
    childSet.add(child);
  }

  // STEP 3: Find all nodes
  const nodes = new Set();
  validEdges.forEach(edge => {
    const [p, c] = edge.split("->");
    nodes.add(p);
    nodes.add(c);
  });

  // STEP 4: Find roots
  const roots = [];
  nodes.forEach(node => {
    if (!childSet.has(node)) {
      roots.push(node);
    }
  });
// FIX: handle pure cycle (no roots)
if (roots.length === 0 && nodes.size > 0) {
  const sortedNodes = Array.from(nodes).sort();
  roots.push(sortedNodes[0]); // pick smallest node
}
  // STEP 5: Cycle Detection (FIXED VERSION)
  function hasCycleDFS(node, visited, recStack) {
    if (!visited.has(node)) {
      visited.add(node);
      recStack.add(node);

      const children = graph[node] || [];

      for (let child of children) {
        if (!visited.has(child) && hasCycleDFS(child, visited, recStack)) {
          return true;
        } else if (recStack.has(child)) {
          return true;
        }
      }
    }

    recStack.delete(node);
    return false;
  }

  const cycleNodes = new Set();

  nodes.forEach(node => {
    const visited = new Set();
    const recStack = new Set();

    if (hasCycleDFS(node, visited, recStack)) {
      cycleNodes.add(node);
    }
  });

  // STEP 6: Build tree
  function buildTree(node) {
    const children = graph[node] || [];

    let subtree = {};

    for (let child of children) {
      subtree[child] = buildTree(child);
    }

    return subtree;
  }
function getDepth(node) {
  const children = graph[node] || [];

  if (children.length === 0) return 1;

  let maxDepth = 0;

  for (let child of children) {
    maxDepth = Math.max(maxDepth, getDepth(child));
  }

  return maxDepth + 1;
}
  // STEP 7: Create hierarchies
  const hierarchies = [];


let totalTrees = 0;
let totalCycles = 0;
let maxDepth = 0;
let largestTreeRoot = "";

for (let root of roots) {
  if (cycleNodes.has(root)) {
    totalCycles++;

    hierarchies.push({
      root: root,
      tree: {},
      has_cycle: true
    });
  } else {
    const depth = getDepth(root);
    totalTrees++;

    if (
      depth > maxDepth ||
      (depth === maxDepth && root < largestTreeRoot)
    ) {
      maxDepth = depth;
      largestTreeRoot = root;
    }

    hierarchies.push({
      root: root,
      tree: {
        [root]: buildTree(root)
      },
      depth: depth
    });
  }
}

  // FINAL RESPONSE (fixed naming)
res.json({
  user_id: "yourname_01012000",
  email_id: "your@email.com",
  college_roll_number: "your_roll",

  hierarchies,
  invalid_entries: invalidEntries,
  duplicate_edges: duplicateEdges,

  summary: {
    total_trees: totalTrees,
    total_cycles: totalCycles,
    largest_tree_root: largestTreeRoot
  }
});
});

// start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
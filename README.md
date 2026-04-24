# BFHL Hierarchy Visualizer

A full-stack web application that processes hierarchical node relationships, detects cycles, constructs tree structures, and visualizes them using an interactive graph-based interface.

---

## Overview

This application accepts a list of directed node relationships (e.g., `"A->B"`), validates the input, constructs hierarchical trees, detects cycles, and presents the results both as structured JSON data and as an interactive visual graph.

---

## Features

- Input validation for node relationships (format: `X->Y`)
- Detection and removal of duplicate edges
- Identification of invalid entries
- Construction of hierarchical tree structures
- Cycle detection in graphs
- Depth calculation for valid trees
- Summary generation:
  - Total number of trees
  - Total number of cycles
  - Root of the largest tree
- Interactive graph visualization using React Flow and Dagre
- Side-by-side UI for input and output
- Collapsible raw JSON output

---

## Tech Stack

### Frontend
- React.js

### Backend
- Node.js
- Express.js

### Visualization
- React Flow
- Dagre (for automatic layout)

---

## Project Structure

```text
bfhl-visualizer/
├── bfhl-frontend/
└── bfhl-backend/
```

---

## API Specification

### Endpoint

```http
POST /bfhl
```

### Request Body

```json
{
  "data": ["A->B", "A->C", "B->D"]
}
```

### Response Structure

```json
{
  "user_id": "yourname_ddmmyyyy",
  "email_id": "your@email.com",
  "college_roll_number": "your_roll",
  "hierarchies": [
    {
      "root": "A",
      "tree": {
        "A": {
          "B": {
            "D": {}
          },
          "C": {}
        }
      },
      "depth": 3
    }
  ],
  "invalid_entries": [],
  "duplicate_edges": [],
  "summary": {
    "total_trees": 1,
    "total_cycles": 0,
    "largest_tree_root": "A"
  }
}
```

---

## How It Works

1. Input is parsed and validated.
2. Invalid entries and duplicates are filtered out.
3. A graph is constructed using valid edges.
4. Root nodes are identified.
5. Trees are built using depth-first traversal.
6. Cycles are detected using DFS with recursion tracking.
7. Depth is calculated for each valid tree.
8. Summary statistics are generated.
9. Output is displayed as both JSON and a visual graph.

---

## Running the Project

### Backend

```bash
cd bfhl-backend
npm install
node index.js
```

Runs on:

```text
http://localhost:5000
```

### Frontend

```bash
cd bfhl-frontend
npm install
npm start
```

Runs on:

```text
http://localhost:3000
```

---

## Deployment

### Frontend
https://bfhl-visualizer.vercel.app

### Backend (Base URL)
https://bfhl-visualizer.onrender.com

---

## Example Input

```json
["A->B", "A->C", "B->D"]
```

---

## Notes

- The API supports up to 50 nodes.
- CORS is enabled for cross-origin requests.
- Handles edge cases:
1. Invalid formats
2. Duplicate edges
3. Cyclic graphs
4. Multiple independent trees
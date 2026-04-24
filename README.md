BFHL Hierarchy Visualizer

A full-stack web application that processes hierarchical node relationships, detects cycles, constructs tree structures, and visualizes them using an interactive graph-based interface.

Overview

This application accepts a list of directed node relationships (e.g., "A->B"), validates the input, constructs hierarchical trees, detects cycles, and presents the results both as structured data and as a visual graph.

Features
Input validation for node relationships (format: X->Y)
Detection and removal of duplicate edges
Identification of invalid entries
Construction of hierarchical tree structures
Cycle detection in graphs
Depth calculation for valid trees
Summary generation:
Total number of trees
Total number of cycles
Root of the largest tree
Interactive graph visualization using React Flow and Dagre
Side-by-side user interface for input and output
Collapsible raw JSON output
Tech Stack

Frontend:

React.js

Backend:

Node.js
Express.js

Visualization:

React Flow
Dagre (for automatic layout)
Project Structure
bfhl-project/
 ├── bfhl-frontend/
 ├── bfhl-backend/
API Specification
Endpoint
POST /bfhl
Request Body
{
  "data": ["A->B", "A->C", "B->D"]
}
Response Structure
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
How It Works
Input is parsed and validated.
Invalid entries and duplicates are filtered out.
A graph is constructed using valid edges.
Root nodes are identified.
Trees are built using depth-first traversal.
Cycles are detected using DFS with recursion tracking.
Depth is calculated for each valid tree.
Summary statistics are generated.
Output is displayed as both JSON and a visual graph.
Running the Project
Backend
cd bfhl-backend
npm install
node index.js

Server runs on:

http://localhost:5000
Frontend
cd bfhl-frontend
npm install
npm start

Application runs on:

http://localhost:3000
Example Input
["A->B", "A->C", "B->D"]
Example Output
Graph visualization of the hierarchy
Depth calculation
Summary statistics
Optional raw JSON view
Deployment

Recommended platforms:

Frontend: Vercel or Netlify
Backend: Render or Railway
Notes
The API supports up to 50 nodes as per performance constraints.
CORS is enabled for cross-origin requests.
The system handles edge cases including:
Invalid formats
Duplicate edges
Cyclic graphs
Multiple independent trees
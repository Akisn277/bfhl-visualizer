# BFHL Hierarchy Visualizer

A full-stack web application that processes hierarchical node relationships, detects cycles, constructs tree structures, and visualizes them using an interactive graph-based interface.

---

## Overview

This application accepts a list of directed node relationships (e.g., `"A->B"`), validates the input, constructs hierarchical trees, detects cycles, and presents the results both as structured data and as a visual graph.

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
- Side-by-side user interface for input and output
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

# Snippet Saver MCP

A simple MCP server that saves code snippets to files. Each snippet has a name, language, and content, and is saved to the `snippets/` folder.

## Install

```bash
npm install
```

## Run

```bash
npm start
```

## Usage

Ask Claude to save a snippet:

> Save a snippet called "hello" in Python: `print("Hello World")`

This creates `snippets/hello-python.txt` with the code inside.

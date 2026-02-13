// ============================================
// Snippet Saver MCP Server
// A simple MCP server for Claude Code that
// saves code snippets to files.
// ============================================

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import fs from "fs";
import path from "path";

// Creats a new server that Claude can connect to
const server = new McpServer({
  name: "snippet-saver",
  version: "1.0.0",
});

// All snippets are stored here
const SNIPPETS_DIR = path.join(process.cwd(), "snippets");


//Claude saves snippets as text files
server.tool(
  "save_snippet",
  "Save a code snippet to a file in the snippets folder.",
  {
    name: z.string().describe("A short name for the snippet (e.g. 'hello-world')"),
    language: z.string().describe("The programming language (e.g. 'javascript', 'python')"),
    content: z.string().describe("The code content to save"),
  },
  async ({ name, language, content }) => {
    // Make the snippets folder if not already made
    if (!fs.existsSync(SNIPPETS_DIR)) {
      fs.mkdirSync(SNIPPETS_DIR, { recursive: true });
    }

    // Creates filename
    const filename = `${name}-${language}.txt`;
    const filepath = path.join(SNIPPETS_DIR, filename);

    // Save the code
    fs.writeFileSync(filepath, content, "utf-8");

    //Confirm with Claude
    return {
      content: [
        {
          type: "text",
          text: `Snippet saved successfully!\n  File: snippets/${filename}`,
        },
      ],
    };
  }
);

// Communicates with Claude
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Snippet Saver MCP server running on stdio");
}

main();

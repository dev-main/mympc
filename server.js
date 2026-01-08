// 1) Imports
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


// 2) Create the server
const server = new McpServer({ name: "designcourse", version: "0.1.0" });

server.registerTool(
    "hello_world", {
        title: "Hello World",
        description: "Returns a simple Hello World text.",
        inputSchema: {} // no inputs
    },
    async () => {
        return { content: [{ type: "text", text: "Hello, World2!" }] };
    }
)
;


const transport = new StdioServerTransport();
await server.connect(transport);
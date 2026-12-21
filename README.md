# Shadow discovery fixture

A test fixture for Rulehall's shadow discovery. It holds files that use AI services directly, so that a scan of this repository, or an upload of its files, has something to find.

Nothing here runs. The calls are sample code with no real keys: source files read their key from an environment variable by name, and `.mcp.json` holds no credentials. The HTTP MCP server is Rulehall's public demo echo stub, and the A2A agent and the OpenAPI server use reserved `.example` hosts.

| File | What shadow discovery should report |
| --- | --- |
| `.mcp.json` | Two MCP servers: `demo-echo` over HTTP and `local-notes` over stdio |
| `src/summarize.ts` | Direct OpenAI SDK use. Found in an upload only: a repository scan does not read source files |
| `scripts/classify.py` | Direct Anthropic SDK use. Found in an upload only |
| `package.json` | The OpenAI Agents SDK |
| `requirements.txt` | LangGraph |
| `.well-known/agent-card.json` | An A2A agent |
| `openapi.json` | An OpenAPI spec |

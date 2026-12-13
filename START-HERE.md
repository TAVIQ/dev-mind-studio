# DevMind Studio — API gateway update

## Run on Windows

Use Node.js 22.12 or newer. Extract the ZIP into a new folder; keep your previous installation as a backup.
Double-click `START-DEVMIND.cmd`, then open http://localhost:3000.
The ZIP includes a freshly built frontend and standalone server. It does not include an old Windows executable or saved accounts/API keys.

For source development:

```powershell
npm install
npm run dev
```

## Connect an AI provider

1. Open the local workspace, then Settings / LLM configuration.
2. Choose the provider. Known distinctive key prefixes can suggest a provider; generic keys cannot identify their issuer.
3. For another AI service, choose the matching **Custom API format** and enter its documented Base URL. Use the API endpoint, not its website address.
4. Click **Discover models**, or type the exact model ID if the service does not expose model discovery.
5. Enter a fresh API key in the app, then **Test connection** and **Verify & Save**.
6. Select Online or Auto routing. Import a project and submit a specific task in AI Workspace.
7. Inspect the proposed patch and approve it. Run the project's own tests; source checks alone do not prove runtime correctness.

### Supported protocols

| Selection | Protocol | Authentication |
|---|---|---|
| OpenAI, OpenRouter, Gemini preset, Groq, DeepSeek, NVIDIA, Ollama, Custom OpenAI-compatible | Chat Completions | Bearer token; local services can omit it |
| Anthropic / Custom Anthropic | Messages | x-api-key + anthropic-version |
| Custom Gemini native | generateContent | x-goog-api-key |
| Custom OpenAI Responses | Responses | Bearer token |

For unknown providers, select the protocol their documentation specifies. An arbitrary key is not sufficient to determine the endpoint, model, or request format. Services using different protocols, custom auth mechanisms, signed requests, or mandatory URL query parameters need another adapter. This build does not claim compatibility with every AI service.

Native Gemini currently delivers the full generated response. Chat Completions, Anthropic and Responses support incremental text when the upstream supports streaming. If supported chat-completions providers reject streaming, the gateway falls back to a complete response.

### Errors and limits

- 401 / 403: check the key, provider and model permissions.
- 404: check the API Base URL and model ID.
- 429: check quota and rate limits.
- Connection timeout: check network access and whether a local model server is running.
- Model discovery unavailable: manually enter a model ID; this does not necessarily mean generation is unavailable.
- Invalid JSON / truncated agent output: use a coding model capable of structured output, or reduce the task scope.

Provider requests have bounded timeouts. A failed save preserves the previous working configuration. Cancel stops applying task results; it cannot guarantee that an upstream provider stops generation or billing.

Keys shared in chat should be revoked and replaced. No user-supplied key has been embedded in this package.

## Extensions and debugging

44 native extensions execute workspace commands: 36 review scanners and 8 tools. These are DevMind-native tools, not the VS Code runtime. Open VSX browsing does not imply arbitrary VS Code extensions can execute here.

20 runtime guides suggest investigation steps from observed error messages. Heuristic source findings are review candidates, not proof of a defect. `examples/api-error-scenarios.json` contains labeled demonstration inputs for the Debugging Center.

## Validation

```powershell
npm run lint
npm run build
npm run build:server
npm run test:regression
npm test
```

Regression suites cover provider request/response contracts, local HTTP data transfer, Unicode streaming, agent context and proposed patches, approval/rollback/cancellation, restart recovery, routing failures, all native extension commands, and debugging suggestions.

Commercial-provider live credentials were not used. Valid subscription/quota and model access must be tested in your own provider account. Browser visual validation and a newly packaged Windows EXE were not completed in this environment. The production frontend and server build were validated.

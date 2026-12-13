# DevMind Studio — Setup and Run Guide

## Prerequisites
- **Node.js** 20+ (22.x recommended)
- **npm** 10+

## Development Mode
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server (Express backend + Vite middleware):
   ```bash
   npm run dev
   ```
3. Run TypeScript type checking:
   ```bash
   npm run lint
   ```

## Production & E2E Testing
1. Build frontend & PWA:
   ```bash
   npm run build
   ```
2. Build standalone backend bundle (`dist-server/server.cjs`):
   ```bash
   npm run build:server
   ```
3. Run the full E2E verification suite:
   ```bash
   npm test
   ```

## Windows Desktop Packaging (EXE)
Run in a networked Windows environment (requires access to download Electron / NSIS binaries if not cached):
```bash
npm run build:win
```
Outputs are generated in `dist-electron/`:
- `DevMind Studio-1.0.0-win-x64-Setup.exe` (NSIS Installer)
- `DevMind Studio-1.0.0-win-x64-Portable.exe` (Portable Executable)

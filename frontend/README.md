# Projects/Tasks Plugin Frontend

This directory contains the frontend components for the Projects/Tasks plugin.

## Structure

- `src/components/` - React components (Projects, Tasks, ActiveProjectSelector, ProjectBreakdown)
- `src/hooks/` - React hooks (useProjects, useTasks)
- `src/index.ts` - Plugin entry point that registers components with the core app
- `src/types.ts` - Plugin frontend API type definitions

## Building

```bash
npm install
npm run build
```

This creates `dist/index.js` which is the plugin frontend bundle.

## Note on Imports

The copied components currently have import paths that reference the core app (e.g., `../../types`, `../../utils/toast`, `../../services/api`). These need to be refactored to work as standalone plugin components. Options:

1. **Copy shared utilities**: Copy necessary utilities/types to the plugin
2. **Use plugin API**: Access core functionality through the PluginFrontendAPI
3. **External dependencies**: Use npm packages for shared functionality

## Integration

The plugin frontend bundle is loaded dynamically by the core app and registers:
- Dashboard widgets: ActiveProjectSelector, ProjectBreakdown
- Settings tabs: Projects, Tasks

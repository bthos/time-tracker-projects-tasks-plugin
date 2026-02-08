// Frontend entry point for Projects/Tasks plugin
// This file registers plugin components with the core app

import type { PluginFrontendModule, PluginFrontendAPI } from './types';
import { Projects } from './components/Projects';
import { Tasks } from './components/Tasks';
import ActiveProjectSelector from './components/ActiveProjectSelector';
import ProjectBreakdown from './components/ProjectBreakdown';

const initialize: PluginFrontendModule['initialize'] = (api: PluginFrontendAPI) => {
  // Register sidebar items
  // Note: Projects and Tasks are currently in Settings tabs, not separate routes
  // They can be registered as settings tabs instead
  
  // Register dashboard widgets
  api.registerDashboardWidget({
    id: 'active-project-selector',
    component: ActiveProjectSelector,
    order: 10,
    gridColSpan: 1,
  });
  
  api.registerDashboardWidget({
    id: 'project-breakdown',
    component: ProjectBreakdown,
    order: 50,
    gridColSpan: 1,
  });
  
  // Register settings tabs
  api.registerSettingsTab({
    id: 'projects',
    label: 'Projects',
    component: Projects,
    order: 3,
  });
  
  api.registerSettingsTab({
    id: 'tasks',
    label: 'Tasks',
    component: Tasks,
    order: 4,
  });
};

const module: PluginFrontendModule = {
  initialize,
};

export default module;

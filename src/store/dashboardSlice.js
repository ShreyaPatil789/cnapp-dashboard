import { createSlice } from '@reduxjs/toolkit';
import initialDashboardData from '../data/dashboardData.json';

const STORAGE_KEY = 'cnapp_dashboard_state_v1';

function isValidCategoriesData(data) {
  return (
    Array.isArray(data) &&
    data.length > 0 &&
    data.every(
      (cat) =>
        cat &&
        typeof cat.id === 'string' &&
        typeof cat.name === 'string' &&
        typeof cat.shortName === 'string' &&
        Array.isArray(cat.widgets) &&
        cat.widgets.every(
          (w) => w && typeof w.id === 'string' && typeof w.name === 'string'
        )
    )
  );
}

function loadSavedCategories() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialDashboardData.categories;
    const parsed = JSON.parse(raw);
    if (isValidCategoriesData(parsed)) {
      return parsed;
    }
  } catch {
    // Fallback to default JSON if localStorage is unavailable or invalid
  }
  return initialDashboardData.categories;
}

const initialState = {
  categories: loadSavedCategories(),
  searchQuery: '',
  timeRange: 'Last 2 days',
  drawerOpen: false,
  activeCategoryId: 'cspm',
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    setTimeRange(state, action) {
      state.timeRange = action.payload;
    },
    openDrawer(state, action) {
      state.activeCategoryId = action.payload || state.categories[0]?.id || 'cspm';
      state.drawerOpen = true;
    },
    closeDrawer(state) {
      state.drawerOpen = false;
    },
    setActiveCategoryTab(state, action) {
      state.activeCategoryId = action.payload;
    },
    removeWidget(state, action) {
      const { categoryId, widgetId } = action.payload;
      const category = state.categories.find((cat) => cat.id === categoryId);
      if (!category) return;
      const widget = category.widgets.find((item) => item.id === widgetId);
      if (widget) {
        widget.visible = false;
      }
    },
    addCustomWidget(state, action) {
      const { categoryId, name, text } = action.payload;
      const category = state.categories.find((cat) => cat.id === categoryId);
      if (!category) return;
      category.widgets.push({
        id: `widget-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: name.trim(),
        text: text.trim(),
        visible: true,
        type: 'text',
        isCustom: true,
      });
    },
    saveDrawerChanges(state, action) {
      const { visibilityMap, newWidgets } = action.payload;

      Object.entries(newWidgets).forEach(([categoryId, widgetsToAdd]) => {
        const category = state.categories.find((cat) => cat.id === categoryId);
        if (!category) return;
        widgetsToAdd.forEach((widget) => {
          category.widgets.push(widget);
        });
      });

      state.categories.forEach((category) => {
        category.widgets.forEach((widget) => {
          if (Object.prototype.hasOwnProperty.call(visibilityMap, widget.id)) {
            widget.visible = visibilityMap[widget.id];
          }
        });
      });

      state.drawerOpen = false;
    },
    deleteCustomWidget(state, action) {
      const { categoryId, widgetId } = action.payload;
      const category = state.categories.find((cat) => cat.id === categoryId);
      if (!category) return;
      category.widgets = category.widgets.filter((item) => item.id !== widgetId);
    },
    resetDashboard(state) {
      state.categories = JSON.parse(JSON.stringify(initialDashboardData.categories));
      state.searchQuery = '';
      state.timeRange = 'Last 2 days';
    },
  },
});

export const {
  setSearchQuery,
  setTimeRange,
  openDrawer,
  closeDrawer,
  setActiveCategoryTab,
  removeWidget,
  addCustomWidget,
  saveDrawerChanges,
  deleteCustomWidget,
  resetDashboard,
} = dashboardSlice.actions;

export { STORAGE_KEY };
export default dashboardSlice.reducer;

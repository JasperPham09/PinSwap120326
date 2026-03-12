"use client"

// ✅ Tab icons configuration
export const TAB_ICONS = {
  HomeTab: {
    active: "home",
    inactive: "home-outline",
    emoji: "🏠",
    color: "#4C7744",
  },
  MapTab: {
    active: "map",
    inactive: "map-outline",
    emoji: "🗺️",
    color: "#007AFF",
  },
  LeaderboardTab: {
    active: "trophy",
    inactive: "trophy-outline",
    emoji: "🏆",
    color: "#FF9500",
  },
  ProfileTab: {
    active: "person-circle",
    inactive: "person-circle-outline",
    emoji: "👤",
    color: "#8E44AD",
  },
} as const

export type TabName = keyof typeof TAB_ICONS

// ✅ Helper function to get icon name
export const getTabIcon = (tabName: TabName, focused: boolean): string => {
  return focused ? TAB_ICONS[tabName].active : TAB_ICONS[tabName].inactive
}

// ✅ Helper function to get tab color
export const getTabColor = (tabName: TabName): string => {
  return TAB_ICONS[tabName].color
}

// ✅ Helper function to get tab emoji
export const getTabEmoji = (tabName: TabName): string => {
  return TAB_ICONS[tabName].emoji
}

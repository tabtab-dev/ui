export * from './components'

export type {
  LayoutMode,
  LayoutVariant,
  LayoutProps,
  LayoutHeaderProps,
  LayoutSidebarProps,
  LayoutContentProps,
  LayoutFooterProps,
  LayoutPageProps,
  LayoutPageHeaderProps,
  LayoutPageBodyProps,
  MenuItem,
} from './components/layout/types'

export {
  resolvedRoutesToMenuItems,
  getFlattenedMenuMap,
  findActiveMenuItem,
  filterMenuByPermission,
  getAffixTabs,
} from './components/layout/utils/menu'

export { default as Layout } from './components/layout/Layout.vue'
export { default as LayoutHeader } from './components/layout/LayoutHeader.vue'
export { default as LayoutContent } from './components/layout/LayoutContent.vue'
export { default as LayoutFooter } from './components/layout/LayoutFooter.vue'
export { default as LayoutPage } from './components/layout/LayoutPage.vue'
export { default as LayoutPageHeader } from './components/layout/LayoutPageHeader.vue'
export { default as LayoutPageBody } from './components/layout/LayoutPageBody.vue'
export { default as LayoutSearch } from './components/layout/LayoutSearch.vue'
export type { LayoutSearchProps } from './components/layout'
export { default as DoubleSidebar } from './components/layout/DoubleSidebar.vue'
export { default as DoubleSidebarMenu } from './components/layout/DoubleSidebarMenu.vue'
export { default as DoubleSidebarFooter } from './components/layout/DoubleSidebarFooter.vue'
export { default as TopNavItem } from './components/layout/TopNavItem.vue'
export { default as TopNavDropdownItem } from './components/layout/TopNavDropdownItem.vue'
export { default as LayoutTabs } from './components/layout/LayoutTabs.vue'
export { default as LayoutTabsItem } from './components/layout/LayoutTabsItem.vue'
export { default as LayoutSidebarTrigger } from './components/layout/SidebarTrigger.vue'
export type { TabItem } from './components/layout'

export {
  AppSidebar,
  DesktopSidebar,
  MobileSidebar,
  SidebarItem,
  SidebarSubMenu,
  SidebarFooter,
  MenuItemRecursive,
  AppLogo,
  UserAvatar,
  defaultSidebarConfig,
  type SidebarConfig,
  type SidebarMenuItem as LayoutSidebarMenuItem,
} from './components/layout/sidebar'

export {
  SidebarResizable,
  LayoutSidebarMenuItem as LayoutSidebarMenuItemComponent,
  LayoutSidebarSubMenu,
  LayoutSidebarMenuItemRecursive,
} from './components/layout/components'

export {
  useSidebar as useLayoutSidebar,
  useMenuUtils,
  pxToPercent,
  percentToPx,
  isComponent,
  formatBadge,
  getButtonVariant,
  type UseMenuUtilsOptions,
  type MatchMode,
} from './components/layout/composables'

export { useLayout, provideLayoutContext, createLayoutComputed } from './components/layout/utils'
export type { LayoutContextValue } from './components/layout/utils'

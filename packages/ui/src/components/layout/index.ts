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
  LayoutSearchProps,
  MenuItem,
  TabItem,
} from './types'

export {
  resolvedRoutesToMenuItems,
  getFlattenedMenuMap,
  findActiveMenuItem,
  filterMenuByPermission,
  getAffixTabs,
} from './utils/menu'

export { default as Layout } from './Layout.vue'
export { default as LayoutHeader } from './LayoutHeader.vue'
export { default as LayoutContent } from './LayoutContent.vue'
export { default as LayoutFooter } from './LayoutFooter.vue'
export { default as LayoutPage } from './LayoutPage.vue'
export { default as LayoutPageHeader } from './LayoutPageHeader.vue'
export { default as LayoutPageBody } from './LayoutPageBody.vue'
export { default as LayoutSearch } from './LayoutSearch.vue'
export { default as LayoutTabs } from './LayoutTabs.vue'
export { default as LayoutTabsItem } from './LayoutTabsItem.vue'
export { default as LayoutSidebarTrigger } from './SidebarTrigger.vue'
export { default as DoubleSidebar } from './DoubleSidebar.vue'
export { default as DoubleSidebarMenu } from './DoubleSidebarMenu.vue'
export { default as DoubleSidebarFooter } from './DoubleSidebarFooter.vue'
export { default as TopNavItem } from './TopNavItem.vue'
export { default as TopNavDropdownItem } from './TopNavDropdownItem.vue'

export {
  AppSidebar,
  DesktopSidebar,
  MobileSidebar,
  SidebarItem,
  SidebarSubMenu,
  MenuItemRecursive,
  UserAvatar,
  AppLogo,
  SidebarFooter,
  defaultSidebarConfig,
  type SidebarConfig,
  type SidebarMenuItem,
} from './sidebar'

export {
  SidebarResizable,
  LayoutSidebarMenuItem,
  LayoutSidebarSubMenu,
  LayoutSidebarMenuItemRecursive,
} from './components'

export {
  useSidebar,
  useMenuUtils,
  defaultSidebarConfig as defaultSidebarConfigFromComposables,
  pxToPercent,
  percentToPx,
  isComponent,
  formatBadge,
  getButtonVariant,
  type UseMenuUtilsOptions,
  type MatchMode,
} from './composables'

export { useLayout, provideLayoutContext, createLayoutComputed } from './utils'
export type { LayoutContextValue } from './utils'

export { Toast, ToastContainer, ToastItem, useToast, toast } from './toast'
export type {
  ToastType,
  ToastPosition,
  ToastOptions,
  ToastData,
  ToasterProps,
  PromiseToastOptions,
} from './toast'
export {
  DEFAULT_TOAST_DURATION,
  DEFAULT_TOAST_POSITION,
  DEFAULT_VISIBLE_TOASTS,
  DEFAULT_GAP,
} from './toast'

import { defineStore } from 'pinia'
import { watch, computed, onScopeDispose, type WatchStopHandle } from 'vue'
import { useLocalStorage } from '@vueuse/core'
import type { LayoutMode, LayoutVariant } from '@tabtab/ui'

export type ThemeMode = 'light' | 'dark' | 'system'
export type ThemeColor =
  | 'neutral'
  | 'slate'
  | 'stone'
  | 'red'
  | 'rose'
  | 'orange'
  | 'amber'
  | 'yellow'
  | 'lime'
  | 'green'
  | 'emerald'
  | 'teal'
  | 'cyan'
  | 'sky'
  | 'blue'
  | 'indigo'
  | 'violet'
  | 'purple'
  | 'fuchsia'
  | 'pink'

interface ThemeColors {
  primary: string
  primaryForeground: string
  secondary: string
  secondaryForeground: string
  accent: string
  accentForeground: string
  background: string
  foreground: string
  card: string
  cardForeground: string
  popover: string
  popoverForeground: string
  muted: string
  mutedForeground: string
  border: string
  input: string
  ring: string
  destructive: string
  destructiveForeground: string
  sidebar: string
  sidebarForeground: string
  sidebarPrimary: string
  sidebarPrimaryForeground: string
  sidebarAccent: string
  sidebarAccentForeground: string
  sidebarBorder: string
  sidebarRing: string
}

/**
 * 从 OKLCH 颜色字符串中提取色相值
 * @param oklchColor - OKLCH 格式的颜色字符串，如 'oklch(0.55 0.22 25)'
 * @returns 色相值，如果无法提取则返回 0
 */
function extractHue(oklchColor: string): number {
  const match = oklchColor.match(/oklch\([\d.]+\s+[\d.]+\s+([\d.]+)\)/)
  return match ? parseFloat(match[1]) : 0
}

/**
 * 基础浅色配色
 */
const baseLightColors: Partial<ThemeColors> = {
  secondary: 'oklch(0.97 0 0)',
  secondaryForeground: 'oklch(0.205 0 0)',
  background: 'oklch(1 0 0)',
  foreground: 'oklch(0.145 0 0)',
  card: 'oklch(1 0 0)',
  cardForeground: 'oklch(0.145 0 0)',
  popover: 'oklch(1 0 0)',
  popoverForeground: 'oklch(0.145 0 0)',
  muted: 'oklch(0.97 0 0)',
  border: 'oklch(0.922 0 0)',
  input: 'oklch(0.922 0 0)',
  destructive: 'oklch(0.577 0.245 27.325)',
  destructiveForeground: 'oklch(0.985 0 0)',
  sidebar: 'oklch(0.985 0 0)',
  sidebarForeground: 'oklch(0.145 0 0)',
  sidebarAccent: 'oklch(0.97 0 0)',
  sidebarAccentForeground: 'oklch(0.205 0 0)',
  sidebarBorder: 'oklch(0.922 0 0)',
}

/**
 * 基础深色配色
 */
const baseDarkColors: Partial<ThemeColors> = {
  secondary: 'oklch(0.269 0 0)',
  secondaryForeground: 'oklch(0.985 0 0)',
  background: 'oklch(0.145 0 0)',
  foreground: 'oklch(0.985 0 0)',
  card: 'oklch(0.205 0 0)',
  cardForeground: 'oklch(0.985 0 0)',
  popover: 'oklch(0.205 0 0)',
  popoverForeground: 'oklch(0.985 0 0)',
  muted: 'oklch(0.269 0 0)',
  border: 'oklch(1 0 0 / 10%)',
  input: 'oklch(1 0 0 / 15%)',
  destructive: 'oklch(0.704 0.191 22.216)',
  destructiveForeground: 'oklch(0.985 0 0)',
  sidebar: 'oklch(0.205 0 0)',
  sidebarForeground: 'oklch(0.985 0 0)',
  sidebarAccent: 'oklch(0.269 0 0)',
  sidebarAccentForeground: 'oklch(0.985 0 0)',
  sidebarBorder: 'oklch(1 0 0 / 10%)',
}

/**
 * 主题配色配置
 */
const themeConfigs: Record<
  string,
  {
    name: string
    primary: string
    primaryForeground?: string
    darkPrimary?: string
    darkPrimaryForeground?: string
    accent?: string
  }
> = {
  neutral: {
    name: '默认',
    primary: 'oklch(0.205 0 0)',
    primaryForeground: 'oklch(0.985 0 0)',
    darkPrimary: 'oklch(0.45 0 0)',
    darkPrimaryForeground: 'oklch(0.985 0 0)',
    accent: 'oklch(0.708 0 0)',
  },
  slate: {
    name: '岩灰',
    primary: 'oklch(0.55 0.04 260)',
    primaryForeground: 'oklch(0.985 0 0)',
    darkPrimary: 'oklch(0.75 0.04 260)',
    accent: 'oklch(0.65 0.05 260)',
  },
  stone: {
    name: '石色',
    primary: 'oklch(0.55 0.02 80)',
    primaryForeground: 'oklch(0.985 0 0)',
    darkPrimary: 'oklch(0.72 0.02 80)',
    accent: 'oklch(0.68 0.03 80)',
  },
  red: {
    name: '红色',
    primary: 'oklch(0.55 0.22 25)',
    primaryForeground: 'oklch(0.985 0 0)',
    darkPrimary: 'oklch(0.75 0.18 25)',
    accent: 'oklch(0.65 0.22 25)',
  },
  rose: {
    name: '玫瑰',
    primary: 'oklch(0.58 0.18 15)',
    primaryForeground: 'oklch(0.985 0 0)',
    darkPrimary: 'oklch(0.76 0.15 15)',
    accent: 'oklch(0.68 0.18 15)',
  },
  orange: {
    name: '橙色',
    primary: 'oklch(0.62 0.18 45)',
    primaryForeground: 'oklch(0.985 0 0)',
    darkPrimary: 'oklch(0.78 0.14 45)',
    accent: 'oklch(0.70 0.18 45)',
  },
  amber: {
    name: '琥珀',
    primary: 'oklch(0.72 0.16 75)',
    primaryForeground: 'oklch(0.25 0 0)',
    darkPrimary: 'oklch(0.85 0.12 75)',
    accent: 'oklch(0.75 0.16 75)',
  },
  yellow: {
    name: '黄色',
    primary: 'oklch(0.78 0.17 85)',
    primaryForeground: 'oklch(0.25 0 0)',
    darkPrimary: 'oklch(0.88 0.12 85)',
    accent: 'oklch(0.80 0.15 85)',
  },
  lime: {
    name: '青柠',
    primary: 'oklch(0.72 0.2 125)',
    primaryForeground: 'oklch(0.25 0 0)',
    darkPrimary: 'oklch(0.82 0.15 125)',
    accent: 'oklch(0.75 0.18 125)',
  },
  green: {
    name: '绿色',
    primary: 'oklch(0.55 0.15 145)',
    primaryForeground: 'oklch(0.985 0 0)',
    darkPrimary: 'oklch(0.72 0.12 145)',
    accent: 'oklch(0.68 0.14 145)',
  },
  emerald: {
    name: '翠绿',
    primary: 'oklch(0.58 0.16 160)',
    primaryForeground: 'oklch(0.985 0 0)',
    darkPrimary: 'oklch(0.74 0.12 160)',
    accent: 'oklch(0.70 0.14 160)',
  },
  teal: {
    name: '青绿',
    primary: 'oklch(0.55 0.12 185)',
    primaryForeground: 'oklch(0.985 0 0)',
    darkPrimary: 'oklch(0.72 0.10 185)',
    accent: 'oklch(0.68 0.11 185)',
  },
  cyan: {
    name: '青色',
    primary: 'oklch(0.65 0.14 195)',
    primaryForeground: 'oklch(0.25 0 0)',
    darkPrimary: 'oklch(0.80 0.10 195)',
    accent: 'oklch(0.72 0.12 195)',
  },
  sky: {
    name: '天空',
    primary: 'oklch(0.62 0.13 225)',
    primaryForeground: 'oklch(0.25 0 0)',
    darkPrimary: 'oklch(0.78 0.10 225)',
    accent: 'oklch(0.70 0.12 225)',
  },
  blue: {
    name: '蓝色',
    primary: 'oklch(0.55 0.2 260)',
    primaryForeground: 'oklch(0.985 0 0)',
    darkPrimary: 'oklch(0.72 0.16 260)',
    accent: 'oklch(0.65 0.18 260)',
  },
  indigo: {
    name: '靛蓝',
    primary: 'oklch(0.52 0.18 275)',
    primaryForeground: 'oklch(0.985 0 0)',
    darkPrimary: 'oklch(0.70 0.14 275)',
    accent: 'oklch(0.62 0.16 275)',
  },
  violet: {
    name: '紫罗兰',
    primary: 'oklch(0.58 0.2 285)',
    primaryForeground: 'oklch(0.985 0 0)',
    darkPrimary: 'oklch(0.75 0.15 285)',
    accent: 'oklch(0.68 0.18 285)',
  },
  purple: {
    name: '紫色',
    primary: 'oklch(0.55 0.22 300)',
    primaryForeground: 'oklch(0.985 0 0)',
    darkPrimary: 'oklch(0.72 0.17 300)',
    accent: 'oklch(0.65 0.20 300)',
  },
  fuchsia: {
    name: '洋红',
    primary: 'oklch(0.6 0.22 325)',
    primaryForeground: 'oklch(0.985 0 0)',
    darkPrimary: 'oklch(0.76 0.17 325)',
    accent: 'oklch(0.68 0.20 325)',
  },
  pink: {
    name: '粉色',
    primary: 'oklch(0.62 0.2 355)',
    primaryForeground: 'oklch(0.985 0 0)',
    darkPrimary: 'oklch(0.78 0.15 355)',
    accent: 'oklch(0.70 0.18 355)',
  },
}

/**
 * 生成主题颜色
 */
function generateThemeColors(config: (typeof themeConfigs)[string]): {
  light: ThemeColors
  dark: ThemeColors
} {
  const primary = config.primary
  const darkPrimary = config.darkPrimary || primary
  const primaryForeground = config.primaryForeground || 'oklch(0.985 0 0)'
  const darkPrimaryForeground = config.darkPrimaryForeground || primaryForeground
  const accent = config.accent || primary

  const lightDestructive = 'oklch(0.577 0.245 27.325)'
  const darkDestructive = 'oklch(0.704 0.191 22.216)'

  const hue = extractHue(primary)
  const darkHue = extractHue(darkPrimary)

  const lightMutedForeground = `oklch(0.55 0.02 ${hue})`
  const darkMutedForeground = `oklch(0.68 0.03 ${darkHue})`

  return {
    light: {
      ...baseLightColors,
      primary,
      primaryForeground,
      accent: accent,
      accentForeground: primaryForeground,
      ring: primary,
      mutedForeground: lightMutedForeground,
      destructive: lightDestructive,
      destructiveForeground: 'oklch(0.985 0 0)',
      sidebarPrimary: primary,
      sidebarPrimaryForeground: primaryForeground,
      sidebarRing: primary,
      sidebarAccent: accent,
      sidebarAccentForeground: primaryForeground,
    } as ThemeColors,
    dark: {
      ...baseDarkColors,
      primary: darkPrimary,
      primaryForeground: darkPrimaryForeground,
      accent: darkPrimary,
      accentForeground: darkPrimaryForeground,
      ring: darkPrimary,
      mutedForeground: darkMutedForeground,
      destructive: darkDestructive,
      destructiveForeground: 'oklch(0.985 0 0)',
      sidebarPrimary: darkPrimary,
      sidebarPrimaryForeground: darkPrimaryForeground,
      sidebarRing: darkPrimary,
      sidebarAccent: darkPrimary,
      sidebarAccentForeground: darkPrimaryForeground,
    } as ThemeColors,
  }
}

/**
 * 预设主题
 */
const presetThemes: Record<
  string,
  { name: string; colors: { light: ThemeColors; dark: ThemeColors } }
> = Object.fromEntries(
  Object.entries(themeConfigs).map(([key, config]) => [
    key,
    { name: config.name, colors: generateThemeColors(config) },
  ]),
)

/**
 * CSS 变量映射
 */
const cssVarMap: Record<keyof ThemeColors, string> = {
  primary: '--primary',
  primaryForeground: '--primary-foreground',
  secondary: '--secondary',
  secondaryForeground: '--secondary-foreground',
  accent: '--accent',
  accentForeground: '--accent-foreground',
  background: '--background',
  foreground: '--foreground',
  card: '--card',
  cardForeground: '--card-foreground',
  popover: '--popover',
  popoverForeground: '--popover-foreground',
  muted: '--muted',
  mutedForeground: '--muted-foreground',
  border: '--border',
  input: '--input',
  ring: '--ring',
  destructive: '--destructive',
  destructiveForeground: '--destructive-foreground',
  sidebar: '--sidebar',
  sidebarForeground: '--sidebar-foreground',
  sidebarPrimary: '--sidebar-primary',
  sidebarPrimaryForeground: '--sidebar-primary-foreground',
  sidebarAccent: '--sidebar-accent',
  sidebarAccentForeground: '--sidebar-accent-foreground',
  sidebarBorder: '--sidebar-border',
  sidebarRing: '--sidebar-ring',
}

/**
 * 主题状态管理 Store
 * 管理应用的主题模式、配色方案和布局配置
 */
export const useThemeStore = defineStore('theme', () => {
  const themeMode = useLocalStorage<ThemeMode>('theme-mode', 'system')
  const themeColor = useLocalStorage<ThemeColor>('theme-color', 'neutral')
  const borderRadius = useLocalStorage<number>('theme-radius', 0.625)
  const layoutMode = useLocalStorage<LayoutMode>('layout-mode', 'sidebar')
  const layoutVariant = useLocalStorage<LayoutVariant>('layout-variant', 'streamer')
  const sidebarCollapsed = useLocalStorage<boolean>('sidebar-collapsed', false)
  const sidebarWidth = useLocalStorage<number>('sidebar-width', 260)
  const showTabs = useLocalStorage<boolean>('show-tabs', true)
  const tabsFixed = useLocalStorage<boolean>('tabs-fixed', true)

  /**
   * 清理函数集合
   */
  const cleanupFns: Array<() => void> = []
  const watchStops: WatchStopHandle[] = []

  /**
   * 注册清理函数
   */
  function registerCleanup(fn: () => void): void {
    cleanupFns.push(fn)
  }

  /**
   * 注册 watch 停止函数
   */
  function registerWatchStop(stop: WatchStopHandle): void {
    watchStops.push(stop)
  }

  /**
   * 获取当前主题颜色
   */
  const currentColors = computed(() => {
    const theme = presetThemes[themeColor.value]
    const mode = getAppliedTheme()
    return theme?.colors[mode] || presetThemes.neutral.colors.light
  })

  /**
   * 获取可用主题列表
   */
  const availableThemes = computed(() =>
    Object.entries(presetThemes).map(([key, value]) => ({
      key,
      name: value.name,
      primaryColor: value.colors.light.primary,
      darkPrimaryColor: value.colors.dark.primary,
    })),
  )

  /**
   * 获取系统主题偏好
   */
  function getSystemTheme(): 'light' | 'dark' {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }

  /**
   * 获取实际应用的主题
   */
  function getAppliedTheme(): 'light' | 'dark' {
    if (themeMode.value === 'system') {
      return getSystemTheme()
    }
    return themeMode.value
  }

  /**
   * 应用主题到 DOM
   */
  function applyTheme() {
    const appliedTheme = getAppliedTheme()
    const html = document.documentElement

    if (appliedTheme === 'dark') {
      html.classList.add('dark')
    } else {
      html.classList.remove('dark')
    }
  }

  /**
   * 应用主题颜色到 DOM（动态 CSS 变量注入）
   */
  function applyThemeColors() {
    const colors = currentColors.value
    if (!colors) return

    const root = document.documentElement

    Object.entries(cssVarMap).forEach(([key, cssVar]) => {
      root.style.setProperty(cssVar, colors[key as keyof ThemeColors])
    })
  }

  /**
   * 应用布局配置到 DOM
   */
  function applyLayoutConfig() {
    const root = document.documentElement
    root.style.setProperty('--radius', `${borderRadius.value}rem`)
  }

  /**
   * 设置主题模式
   */
  function setMode(mode: 'light' | 'dark') {
    themeMode.value = mode
    applyTheme()
    applyThemeColors()
  }

  /**
   * 切换主题模式（使用 View Transitions API 圆形扩散动画）
   */
  async function toggleThemeMode(event?: MouseEvent) {
    const currentMode = getAppliedTheme()
    const newMode = currentMode === 'light' ? 'dark' : 'light'

    if ('startViewTransition' in document) {
      const x = event?.clientX ?? window.innerWidth / 2
      const y = event?.clientY ?? window.innerHeight / 2
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      )

      const transition = (
        document as Document & {
          startViewTransition: (callback: () => void) => { ready: Promise<void> }
        }
      ).startViewTransition(() => setMode(newMode))

      await transition.ready

      document.documentElement.animate(
        [
          { clipPath: `circle(0px at ${x}px ${y}px)` },
          { clipPath: `circle(${endRadius}px at ${x}px ${y}px)` },
        ],
        {
          duration: 500,
          easing: 'ease-in-out',
          pseudoElement: '::view-transition-new(root)',
        },
      )
    } else {
      setMode(newMode)
    }
  }

  /**
   * 设置主题模式
   */
  function setThemeMode(mode: ThemeMode) {
    themeMode.value = mode
    applyTheme()
    applyThemeColors()
  }

  /**
   * 设置布局模式
   */
  function setLayoutMode(mode: LayoutMode) {
    layoutMode.value = mode
  }

  /**
   * 设置布局变体
   */
  function setLayoutVariant(variant: LayoutVariant) {
    layoutVariant.value = variant
  }

  /**
   * 切换侧边栏折叠状态
   */
  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  /**
   * 设置侧边栏折叠状态
   */
  function setSidebarCollapsed(collapsed: boolean) {
    sidebarCollapsed.value = collapsed
  }

  /**
   * 设置侧边栏宽度
   */
  function setSidebarWidth(width: number) {
    sidebarWidth.value = width
  }

  /**
   * 设置标签栏显示状态
   */
  function setShowTabs(show: boolean) {
    showTabs.value = show
  }

  /**
   * 切换标签栏显示状态
   */
  function toggleShowTabs() {
    showTabs.value = !showTabs.value
  }

  /**
   * 设置标签栏固定状态
   */
  function setTabsFixed(fixed: boolean) {
    tabsFixed.value = fixed
  }

  /**
   * 切换标签栏固定状态
   */
  function toggleTabsFixed() {
    tabsFixed.value = !tabsFixed.value
  }

  /**
   * 设置主题配色方案
   */
  function setThemeColor(color: ThemeColor) {
    themeColor.value = color
    applyThemeColors()
  }

  /**
   * 设置圆角大小
   */
  function setBorderRadius(radius: number) {
    borderRadius.value = radius
    applyLayoutConfig()
  }

  /**
   * 重置主题设置为默认值
   */
  function resetThemeSettings() {
    setThemeColor('neutral')
    setBorderRadius(0.625)
    setLayoutVariant('fixed')
    setSidebarCollapsed(false)
    setSidebarWidth(260)
    setShowTabs(true)
    setTabsFixed(true)
  }

  /**
   * 清理事件监听器
   */
  function cleanup() {
    cleanupFns.forEach((fn) => fn())
    cleanupFns.length = 0
    watchStops.forEach((stop) => stop())
    watchStops.length = 0
  }

  /**
   * 初始化主题
   */
  function initTheme() {
    applyTheme()
    applyThemeColors()
    applyLayoutConfig()

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = () => {
      if (themeMode.value === 'system') {
        applyTheme()
        applyThemeColors()
      }
    }

    mediaQuery.addEventListener('change', handleChange)
    registerCleanup(() => mediaQuery.removeEventListener('change', handleChange))

    onScopeDispose(cleanup)
  }

  const themeModeWatchStop = watch(themeMode, () => {
    applyTheme()
    applyThemeColors()
  })
  registerWatchStop(themeModeWatchStop)

  return {
    themeMode,
    themeColor,
    borderRadius,
    layoutMode,
    layoutVariant,
    sidebarCollapsed,
    sidebarWidth,
    showTabs,
    tabsFixed,
    currentColors,
    availableThemes,
    setThemeMode,
    toggleThemeMode,
    setThemeColor,
    setBorderRadius,
    setLayoutMode,
    setLayoutVariant,
    toggleSidebar,
    setSidebarCollapsed,
    setSidebarWidth,
    setShowTabs,
    toggleShowTabs,
    setTabsFixed,
    toggleTabsFixed,
    initTheme,
    getAppliedTheme,
    resetThemeSettings,
    cleanup,
  }
})

import type { Router } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { i18n } from '@/i18n'

/**
 * 设置路由守卫
 * @param router - Vue Router 实例
 */
export function setupRouterGuard(router: Router) {
  router.beforeEach(async (to) => {
    const userStore = useUserStore()
    const token = localStorage.getItem('token')

    // 1. 登录检查
    if (to.meta.requiresAuth !== false && !token) {
      return {
        name: 'Login',
        query: { redirect: to.fullPath },
      }
    }

    // 2. 已登录用户访问登录页，重定向到首页
    if (to.name === 'Login' && token) {
      return { name: 'Dashboard' }
    }

    // 3. 权限检查
    if (to.meta.permissions?.length) {
      const userPermissions = userStore.permissions || []
      const hasPermission = to.meta.permissions.some((permission) =>
        userPermissions.includes(permission),
      )
      if (!hasPermission) {
        return { name: '403' }
      }
    }

    // 4. 设置页面标题（使用翻译）
    // 在守卫内部获取 t 函数，确保语言包已加载
    const t = i18n.global.t
    const titleKey = to.meta.titleKey as string
    const title = titleKey ? t(titleKey) : (to.meta.title as string)
    document.title = title ? `${title} | TabTab Admin` : 'TabTab Admin'
  })

  router.afterEach(() => {
    window.scrollTo(0, 0)
  })
}

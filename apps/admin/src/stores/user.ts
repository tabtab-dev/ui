import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

/**
 * 用户信息接口
 */
interface UserInfo {
  id: string
  name: string
  email: string
  avatar?: string
}

export const useUserStore = defineStore('user', () => {
  const token = ref<string | null>(localStorage.getItem('token'))
  const user = ref<UserInfo | null>(null)
  const permissions = ref<string[]>([])

  const isAuthenticated = computed(() => token.value !== null)

  /**
   * 生成默认头像 URL（基于用户名）
   * 使用 DiceBear API 生成风格化头像
   */
  const defaultAvatar = computed(() => {
    if (user.value?.avatar) return user.value.avatar
    const name = user.value?.name || 'Admin'
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`
  })

  function login(newToken: string, userData: UserInfo) {
    token.value = newToken
    user.value = userData
    localStorage.setItem('token', newToken)
  }

  function logout() {
    token.value = null
    user.value = null
    permissions.value = []
    localStorage.removeItem('token')
  }

  /**
   * 设置用户权限
   * @param perms - 权限列表
   */
  function setPermissions(perms: string[]) {
    permissions.value = perms
  }

  return {
    token,
    user,
    permissions,
    isAuthenticated,
    defaultAvatar,
    login,
    logout,
    setPermissions,
  }
})

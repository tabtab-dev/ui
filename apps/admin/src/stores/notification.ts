import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  read: boolean
  createdAt: Date
  actionUrl?: string
  actionLabel?: string
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    title: '系统更新',
    message: '系统将于今晚23:00进行更新维护，请提前保存工作。',
    type: 'warning',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 5),
    actionUrl: '/settings',
    actionLabel: '查看详情',
  },
  {
    id: '2',
    title: '新用户注册',
    message: '今日新增用户 128 人，较昨日增长 15%。',
    type: 'success',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 30),
  },
  {
    id: '3',
    title: '安全提醒',
    message: '检测到您的账号在新设备登录，请确认是否为本人操作。',
    type: 'error',
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
  },
  {
    id: '4',
    title: '任务提醒',
    message: '您有一个待处理的任务即将到期，请及时处理。',
    type: 'info',
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
]

/**
 * 通知状态管理 Store
 * 管理应用内的通知消息列表、已读状态和通知操作
 */
export const useNotificationStore = defineStore('notification', () => {
  const notifications = ref<Notification[]>(mockNotifications)

  /**
   * 获取未读通知数量
   */
  const unreadCount = computed(() => {
    return notifications.value.filter((n) => !n.read).length
  })

  /**
   * 获取所有通知列表
   */
  const notificationList = computed(() => {
    return [...notifications.value].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  })

  /**
   * 添加新通知
   */
  function addNotification(notification: Omit<Notification, 'id' | 'createdAt' | 'read'>) {
    const newNotification: Notification = {
      ...notification,
      id: `notification-${Date.now()}`,
      createdAt: new Date(),
      read: false,
    }
    notifications.value.unshift(newNotification)
  }

  /**
   * 标记通知为已读
   */
  function markAsRead(id: string) {
    const notification = notifications.value.find((n) => n.id === id)
    if (notification) {
      notification.read = true
    }
  }

  /**
   * 标记所有通知为已读
   */
  function markAllAsRead() {
    notifications.value.forEach((n) => {
      n.read = true
    })
  }

  /**
   * 删除通知
   */
  function removeNotification(id: string) {
    const index = notifications.value.findIndex((n) => n.id === id)
    if (index > -1) {
      notifications.value.splice(index, 1)
    }
  }

  /**
   * 清空所有通知
   */
  function clearAll() {
    notifications.value = []
  }

  /**
   * 重置为模拟数据
   */
  function resetToMock() {
    notifications.value = [...mockNotifications]
  }

  return {
    notifications,
    unreadCount,
    notificationList,
    addNotification,
    markAsRead,
    markAllAsRead,
    removeNotification,
    clearAll,
    resetToMock,
  }
})

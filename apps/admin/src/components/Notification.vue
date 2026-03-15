<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Bell, Check, Trash2, Info, CheckCircle, AlertTriangle, XCircle } from 'lucide-vue-next'
import { useNotificationStore, type Notification } from '@/stores/notification'
import { Button } from '@tabtab/ui'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@tabtab/ui'

const { t } = useI18n()
const notificationStore = useNotificationStore()

/**
 * 通知组件
 * 显示未读通知数量，提供通知列表下拉菜单
 */

const notificationList = computed(() => notificationStore.notificationList)
const unreadCount = computed(() => notificationStore.unreadCount)

/**
 * 获取通知图标
 */
function getNotificationIcon(type: Notification['type']) {
  switch (type) {
    case 'success':
      return CheckCircle
    case 'warning':
      return AlertTriangle
    case 'error':
      return XCircle
    default:
      return Info
  }
}

/**
 * 获取通知图标颜色
 */
function getIconColor(type: Notification['type']): string {
  switch (type) {
    case 'success':
      return 'text-green-500'
    case 'warning':
      return 'text-amber-500'
    case 'error':
      return 'text-red-500'
    default:
      return 'text-blue-500'
  }
}

/**
 * 格式化时间
 */
function formatTime(date: Date): string {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const minutes = Math.floor(diff / (1000 * 60))
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (minutes < 1) {
    return t('common.notification.justNow')
  }
  if (minutes < 60) {
    return t('common.notification.minutesAgo', { minutes })
  }
  if (hours < 24) {
    return t('common.notification.hoursAgo', { hours })
  }
  if (days < 7) {
    return t('common.notification.daysAgo', { days })
  }
  return date.toLocaleDateString()
}

/**
 * 处理点击通知
 */
function handleNotificationClick(notification: Notification) {
  notificationStore.markAsRead(notification.id)
}

/**
 * 处理删除通知
 */
function handleDelete(event: Event, id: string) {
  event.stopPropagation()
  notificationStore.removeNotification(id)
}

/**
 * 处理全部标记为已读
 */
function handleMarkAllAsRead() {
  notificationStore.markAllAsRead()
}

/**
 * 处理清空所有通知
 */
function handleClearAll() {
  notificationStore.clearAll()
}
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button variant="ghost" size="icon" class="relative">
        <Bell class="h-4 w-4" />
        <span
          v-if="unreadCount > 0"
          class="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-medium text-destructive-foreground"
        >
          {{ unreadCount > 9 ? '9+' : unreadCount }}
        </span>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" class="w-80">
      <div class="flex items-center justify-between px-3 py-2">
        <span class="text-sm font-medium">{{ t('common.notification.title') }}</span>
        <div v-if="notificationList.length > 0" class="flex gap-1">
          <Button
            variant="ghost"
            size="sm"
            class="h-auto px-2 py-0.5 text-xs text-muted-foreground hover:text-foreground"
            @click="handleMarkAllAsRead"
          >
            <Check class="h-3 w-3 mr-1" />
            {{ t('common.notification.markAllRead') }}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            class="h-auto px-2 py-0.5 text-xs text-muted-foreground hover:text-destructive"
            @click="handleClearAll"
          >
            <Trash2 class="h-3 w-3 mr-1" />
            {{ t('common.notification.clearAll') }}
          </Button>
        </div>
      </div>

      <DropdownMenuSeparator v-if="notificationList.length > 0" />

      <div
        v-if="notificationList.length === 0"
        class="py-8 text-center text-sm text-muted-foreground"
      >
        {{ t('common.notification.empty') }}
      </div>

      <div v-else class="max-h-96 overflow-y-auto">
        <DropdownMenuItem
          v-for="notification in notificationList"
          :key="notification.id"
          class="flex flex-col items-start gap-1 px-3 py-2 cursor-pointer"
          :class="{ 'bg-muted/50': !notification.read }"
          @click="handleNotificationClick(notification)"
        >
          <div class="flex items-start gap-2 w-full">
            <component
              :is="getNotificationIcon(notification.type)"
              :class="getIconColor(notification.type)"
              class="h-4 w-4 mt-0.5 shrink-0"
            />
            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between gap-2">
                <span class="text-sm font-medium truncate">{{ notification.title }}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  class="h-5 w-5 shrink-0 opacity-0 group-hover:opacity-100 hover:opacity-100"
                  @click="(e) => handleDelete(e, notification.id)"
                >
                  <Trash2 class="h-3 w-3" />
                </Button>
              </div>
              <p class="text-xs text-muted-foreground line-clamp-2 mt-0.5">
                {{ notification.message }}
              </p>
              <span class="text-[10px] text-muted-foreground mt-1 block">
                {{ formatTime(notification.createdAt) }}
              </span>
            </div>
            <div v-if="!notification.read" class="h-2 w-2 rounded-full bg-primary shrink-0 mt-1" />
          </div>
        </DropdownMenuItem>
      </div>
    </DropdownMenuContent>
  </DropdownMenu>
</template>

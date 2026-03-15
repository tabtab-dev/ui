<script setup lang="ts">
import type { MenuItem } from './types'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { ChevronDown } from 'lucide-vue-next'
import { Button } from '../ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '../ui/dropdown-menu'
import { isComponent } from './composables'
import TopNavDropdownItem from './TopNavDropdownItem.vue'

/**
 * TopNavItem - 顶部导航菜单项组件
 * 支持：
 * - 显示 icon
 * - 单级菜单直接跳转
 * - 多级菜单使用 DropdownMenu 下拉展示
 * - 无限层级嵌套
 */

interface Props {
  /** 菜单项数据 */
  item: MenuItem
  /** 是否激活 */
  active?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  active: false,
})

const emit = defineEmits<{
  /** 导航事件 */
  (e: 'navigate', item: MenuItem): void
}>()

const route = useRoute()

/**
 * 是否有子菜单
 */
const hasChildren = computed(() => {
  return !!props.item.children && props.item.children.length > 0
})

/**
 * 递归检查子菜单是否有激活项
 */
function checkChildrenActive(children: MenuItem[]): boolean {
  // 防御性检查：确保 route 和 children 存在
  const currentPath = route?.path
  if (!currentPath || !children?.length) return false

  return children.some((child) => {
    if (!child?.path) return false
    if (currentPath === child.path || currentPath.startsWith(`${child.path}/`)) {
      return true
    }
    if (child.children) {
      return checkChildrenActive(child.children)
    }
    return false
  })
}

/**
 * 子菜单中是否有激活项（使用 computed 缓存结果）
 */
const hasActiveChild = computed(() => {
  if (!props.item.children) return false
  return checkChildrenActive(props.item.children)
})

/**
 * 是否显示为激活状态
 */
const isActive = computed(() => {
  return props.active || hasActiveChild.value
})

/**
 * 处理点击
 */
function handleClick() {
  emit('navigate', props.item)
}

/**
 * 处理子菜单导航
 */
function handleChildNavigate(item: MenuItem) {
  emit('navigate', item)
}
</script>

<template>
  <!-- 有子菜单：显示下拉菜单 -->
  <DropdownMenu v-if="hasChildren">
    <DropdownMenuTrigger as-child>
      <Button
        :variant="isActive ? 'secondary' : 'ghost'"
        size="sm"
        class="relative transition-all duration-200 group"
      >
        <component
          :is="item.icon"
          v-if="item.icon && isComponent(item.icon)"
          class="h-4 w-4 mr-1.5"
          :class="
            isActive ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'
          "
        />
        <span
          :class="
            isActive
              ? 'text-foreground font-medium'
              : 'text-muted-foreground group-hover:text-foreground'
          "
        >
          {{ item.name }}
        </span>
        <ChevronDown class="h-3.5 w-3.5 ml-1 text-muted-foreground" />
        <span
          v-if="isActive"
          class="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-primary rounded-full shadow-sm shadow-primary/50"
        />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="start" class="min-w-[180px]">
      <TopNavDropdownItem
        v-for="child in item.children"
        :key="child.id"
        :item="child"
        @navigate="handleChildNavigate"
      />
    </DropdownMenuContent>
  </DropdownMenu>

  <!-- 无子菜单：显示普通按钮 -->
  <Button
    v-else
    :variant="isActive ? 'secondary' : 'ghost'"
    size="sm"
    class="relative transition-all duration-200 group"
    @click="handleClick"
  >
    <component
      :is="item.icon"
      v-if="item.icon && isComponent(item.icon)"
      class="h-4 w-4 mr-1.5"
      :class="isActive ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'"
    />
    <span
      :class="
        isActive
          ? 'text-foreground font-medium'
          : 'text-muted-foreground group-hover:text-foreground'
      "
    >
      {{ item.name }}
    </span>
    <span
      v-if="isActive"
      class="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-primary rounded-full shadow-sm shadow-primary/50"
    />
  </Button>
</template>

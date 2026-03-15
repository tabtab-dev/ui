<script setup lang="ts">
import type { MenuItem } from './types'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { DropdownMenuItem } from '../ui/dropdown-menu'
import DropdownMenuSub from '../ui/dropdown-menu/DropdownMenuSub.vue'
import DropdownMenuSubContent from '../ui/dropdown-menu/DropdownMenuSubContent.vue'
import DropdownMenuSubTrigger from '../ui/dropdown-menu/DropdownMenuSubTrigger.vue'
import { isComponent } from './composables'

/**
 * TopNavDropdownItem - 下拉菜单递归菜单项组件
 * 用于顶部导航下拉菜单内部，支持无限层级嵌套
 */

interface Props {
  /** 菜单项数据 */
  item: MenuItem
}

const props = defineProps<Props>()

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
 * 当前菜单项是否激活
 */
const isActive = computed(() => {
  // 防御性检查
  const currentPath = route?.path
  const itemPath = props.item?.path
  return currentPath && itemPath && currentPath === itemPath
})

/**
 * 子菜单中是否有激活项
 */
const hasActiveChild = computed(() => {
  if (!props.item?.children) return false
  return checkChildrenActive(props.item.children)
})

/**
 * 递归检查子菜单是否有激活项
 */
function checkChildrenActive(children: MenuItem[]): boolean {
  // 防御性检查
  const currentPath = route?.path
  if (!currentPath || !children?.length) return false

  return children.some((child) => {
    if (!child?.path) return false
    if (currentPath === child.path) {
      return true
    }
    if (child.children) {
      return checkChildrenActive(child.children)
    }
    return false
  })
}

/**
 * 是否显示为激活状态
 */
const isActiveState = computed(() => {
  return isActive.value || hasActiveChild.value
})

/**
 * 处理点击
 */
function handleClick() {
  if (!hasChildren.value) {
    emit('navigate', props.item)
  }
}

/**
 * 处理子菜单导航
 */
function handleChildNavigate(item: MenuItem) {
  emit('navigate', item)
}
</script>

<template>
  <!-- 有子菜单：显示嵌套下拉菜单 -->
  <DropdownMenuSub v-if="hasChildren">
    <DropdownMenuSubTrigger
      :class="['cursor-pointer', isActiveState ? 'bg-accent text-accent-foreground' : '']"
    >
      <component
        :is="item.icon"
        v-if="item.icon && isComponent(item.icon)"
        class="h-4 w-4 mr-2"
        :class="isActiveState ? 'text-accent-foreground' : 'text-muted-foreground'"
      />
      <span>{{ item.name }}</span>
    </DropdownMenuSubTrigger>
    <DropdownMenuSubContent align="start" class="min-w-[160px]">
      <TopNavDropdownItem
        v-for="child in item.children"
        :key="child.id"
        :item="child"
        @navigate="handleChildNavigate"
      />
    </DropdownMenuSubContent>
  </DropdownMenuSub>

  <!-- 无子菜单：显示普通菜单项 -->
  <DropdownMenuItem
    v-else
    :class="['cursor-pointer', isActive ? 'bg-accent text-accent-foreground' : '']"
    @click="handleClick"
  >
    <component
      :is="item.icon"
      v-if="item.icon && isComponent(item.icon)"
      class="h-4 w-4 mr-2"
      :class="isActive ? 'text-accent-foreground' : 'text-muted-foreground'"
    />
    <span>{{ item.name }}</span>
  </DropdownMenuItem>
</template>

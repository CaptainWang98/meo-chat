<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'
import { ref, computed, watch } from 'vue'
import { AddCharacterModal } from '#components'

// 使用 pinia-colada 获取角色集数据
const { data: characterSetsData, isLoading } = useCharacterSets()

// 选中的角色组
const activeSet = ref<string | undefined>()
const selectedGroupId = computed(() => {
  if (!activeSet.value) return null
  const index = parseInt(/item-(\d+)/.exec(activeSet.value)?.[1] || '', 10)
  if (isNaN(index)) return null
  return characterSetsData.value?.[index]?.id || null
})

// 当数据加载完成后，自动选中第一个角色组
watch(characterSetsData, (newData) => {
  if (newData && newData.length > 0 && !selectedGroupId.value) {
    activeSet.value = `item-0`
  }
}, { immediate: true, once: true })
const { data: charactersData, isLoading: charactersLoading, error: charactersError, refetch: refetchCharacters } = useCharactersBySetId(selectedGroupId)

// 当前角色组的角色列表
const groupCharacters = computed(() => {
  return charactersData.value?.filter(char => char.characterSetId === selectedGroupId.value) || []
})

// 当前选中的角色组名称
const selectedGroupName = computed(() => {
  return characterSetsData.value?.find(g => g.id === selectedGroupId.value)?.name || '角色列表'
})

// 构建导航菜单项
const navigationItems = computed<NavigationMenuItem[]>(() => characterSetsData.value?.map(group => ({
  label: group.name,
  icon: 'i-lucide-users',
  active: activeSet.value === `item-${characterSetsData.value?.indexOf(group)}`,
  isLoading: isLoading.value
})) || [])

// 添加角色模态框状态
const overlay = useOverlay()
const addModal = overlay.create(AddCharacterModal)
const handleAddCharacter = () => {
  if (!selectedGroupId.value) {
    useToast().add({ title: '错误', description: '请先选择一个角色组', color: 'error' })
    return
  }
  addModal.open({ characterSetId: selectedGroupId.value }).then((result) => {
    if (result) {
      refetchCharacters()
    }
  })
}

// 添加角色组
const handleAddCharacterSet = () => {
  // TODO:
}
</script>

<template>
  <UDashboardPanel id="characters">
    <template #header>
      <UDashboardNavbar :title="selectedGroupName">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>

        <template #right>
          <UButton
            :disabled="!selectedGroupId"
            icon="i-lucide-plus"
            color="primary"
            label="添加角色"
            @click="handleAddCharacter"
          />
        </template>
      </UDashboardNavbar>

      <UDashboardToolbar loading>
        <template #left>
          <UNavigationMenu
            v-model="activeSet"
            :items="navigationItems"
            highlight
            class="-ms-1.5"
          >
            <template #list-trailing>
              <UButton
                icon="ic:baseline-plus"
                variant="ghost"
                color="neutral"
                label="新增角色组"
                @click="handleAddCharacterSet"
              />
            </template>
          </UNavigationMenu>
        </template>
      </UDashboardToolbar>
    </template>

    <template #body>
      <!-- Loading 状态 -->
      <div
        v-if="charactersLoading"
        class="flex flex-col items-center justify-center py-16"
      >
        <UIcon
          name="i-lucide-loader-2"
          class="size-12 text-primary mb-4 animate-spin"
        />
        <p class="text-muted">
          加载角色中...
        </p>
      </div>

      <!-- Error 状态 -->
      <div
        v-else-if="charactersError"
        class="flex flex-col items-center justify-center py-16 text-center"
      >
        <UIcon
          name="i-lucide-alert-circle"
          class="size-12 text-error mb-4"
        />
        <h3 class="text-lg font-medium text-error mb-2">
          加载失败
        </h3>
        <p class="text-muted mb-4">
          {{ charactersError.message || '获取角色数据时发生错误' }}
        </p>
        <UButton
          icon="i-lucide-refresh-cw"
          color="primary"
          variant="soft"
          label="重试"
          :onclick="refetchCharacters"
        />
      </div>

      <!-- 空状态 -->
      <div
        v-else-if="!groupCharacters || groupCharacters.length === 0"
        class="flex flex-col items-center justify-center py-16 text-center"
      >
        <UIcon
          name="i-lucide-inbox"
          class="size-12 text-dimmed mb-4"
        />
        <h3 class="text-lg font-medium text-highlighted mb-2">
          暂无角色
        </h3>
        <p class="text-muted">
          请选择一个角色组来查看角色
        </p>
      </div>

      <!-- 角色网格 -->
      <div
        v-else
        class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
      >
        <UCard
          v-for="character in groupCharacters"
          :key="character.id"
          class="hover:ring-2 hover:ring-primary/50 transition-all cursor-pointer"
        >
          <div class="flex items-start gap-4">
            <!-- <UAvatar
              :src="character.avatar"
              :alt="character.name"
              size="lg"
            /> -->
            <div class="flex-1 min-w-0">
              <h3 class="font-semibold text-highlighted truncate">
                {{ character.name }}
              </h3>
              <p class="text-sm text-muted mt-1">
                {{ character.description }}
              </p>
              <div class="flex items-center gap-2 mt-3">
                <UBadge
                  color="neutral"
                  variant="subtle"
                  size="sm"
                >
                  ID: {{ character.id }}
                </UBadge>
                <!-- <UButton
                  icon="i-lucide-message-circle"
                  color="primary"
                  variant="ghost"
                  size="xs"
                  label="开始对话"
                /> -->
              </div>
            </div>
          </div>
        </UCard>
      </div>
    </template>
  </UDashboardPanel>
</template>

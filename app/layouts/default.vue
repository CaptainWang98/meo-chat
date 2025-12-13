<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

// const route = useRoute()

const links = [[{
  label: 'Home',
  icon: 'i-lucide-house',
  to: '/'
}, {
  label: 'Characters',
  icon: 'i-lucide-users',
  to: '/characters'
}, {
  label: 'Chat',
  icon: 'i-lucide-message-circle',
  to: '/chat'
}], [{
  label: 'GitHub',
  icon: 'i-simple-icons-github',
  to: 'https://github.com/nuxt-ui-templates/starter',
  target: '_blank'
}]] satisfies NavigationMenuItem[][]
</script>

<template>
  <UDashboardGroup>
    <UDashboardSidebar
      collapsible
      resizable
      :ui="{ footer: 'lg:border-t lg:border-default' }"
    >
      <template #header="{ collapsed }">
        <NuxtLink
          to="/"
          class="flex items-center gap-2"
        >
          <AppLogo
            v-if="!collapsed"
            class="h-6 w-auto"
          />
          <UIcon
            v-else
            name="i-lucide-cat"
            class="size-6 text-primary"
          />
        </NuxtLink>
      </template>

      <template #default="{ collapsed }">
        <UNavigationMenu
          :collapsed="collapsed"
          :items="links[0]"
          orientation="vertical"
          tooltip
          popover
        />

        <UNavigationMenu
          :collapsed="collapsed"
          :items="links[1]"
          orientation="vertical"
          tooltip
          class="mt-auto"
        />
      </template>

      <template #footer="{ collapsed }">
        <div class="flex items-center gap-2">
          <UColorModeButton />
          <span
            v-if="!collapsed"
            class="text-xs text-muted"
          >
            © {{ new Date().getFullYear() }} Meo Chat
          </span>
        </div>
      </template>
    </UDashboardSidebar>

    <slot />
  </UDashboardGroup>
</template>

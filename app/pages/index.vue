<template>
  <UDashboardPanel id="home">
    <template #header>
      <UDashboardNavbar title="Home">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>
      </UDashboardNavbar>
    </template>

    <template #body>
      <UPageHero
        title="🐱 Meo Chat"
        description="An AI-powered interactive novel writing platform. Start your magic novel journey with customizable characters and immersive storytelling."
        :links="[{
          label: 'Get started',
          to: '/characters',
          trailingIcon: 'i-lucide-arrow-right',
          size: 'xl'
        }, {
          label: 'View on GitHub',
          to: 'https://github.com/nuxt-ui-templates/starter',
          target: '_blank',
          icon: 'i-simple-icons-github',
          size: 'xl',
          color: 'neutral',
          variant: 'subtle'
        }]"
      />

      <UPageSection
        id="features"
        title="Build your own interactive novel"
        description="Create engaging stories with AI-powered characters that remember context and evolve throughout your narrative."
        :features="[{
          icon: 'i-lucide-users',
          title: 'Custom Characters',
          description: 'Create and manage diverse characters with unique personalities, backgrounds, and dialogue styles.'
        }, {
          icon: 'i-lucide-message-circle',
          title: 'AI-Powered Chat',
          description: 'Engage in natural conversations with your characters powered by advanced AI technology.'
        }, {
          icon: 'i-lucide-book-open',
          title: 'Story Management',
          description: 'Organize your narratives with chapters, scenes, and branching storylines.'
        }, {
          icon: 'i-lucide-palette',
          title: 'Beautiful Interface',
          description: 'Enjoy a modern, responsive design with dark mode support and intuitive navigation.'
        }, {
          icon: 'i-lucide-zap',
          title: 'Fast & Responsive',
          description: 'Lightning-fast performance with server-side rendering and optimized loading.'
        }, {
          icon: 'i-lucide-shield-check',
          title: 'Secure & Private',
          description: 'Your stories and characters are safely stored with enterprise-grade security.'
        }]"
      />
    </template>
  </UDashboardPanel>
</template>

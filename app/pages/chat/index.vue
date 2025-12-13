<template>
  <div class="flex flex-col h-screen">
    <!-- Header -->
    <UHeader>
      <template #left>
        <div class="flex items-center gap-2">
          <UAvatar
            icon="i-lucide-bot"
            size="sm"
          />
          <div>
            <h1 class="text-base font-semibold">
              AI 助手
            </h1>
            <p class="text-xs text-muted">
              在线
            </p>
          </div>
        </div>
      </template>
    </UHeader>

    <!-- Messages Container -->
    <div class="flex-1 overflow-hidden overflow-y-auto px-4 py-6">
      <UChatMessages
        :messages="messages"
        :user="{
          side: 'right',
          variant: 'soft',
          avatar: {
            icon: 'i-lucide-user'
          }
        }"
        :assistant="{
          side: 'left',
          variant: 'soft',
          avatar: {
            icon: 'i-lucide-bot'
          },
          actions: [
            {
              label: '复制到剪贴板',
              icon: 'i-lucide-copy'
            },
            {
              label: '重新生成',
              icon: 'i-lucide-refresh-cw'
            }
          ]
        }"
        status="ready"
        :auto-scroll="{
          color: 'neutral',
          variant: 'outline'
        }"
      />
    </div>

    <!-- Input Area -->
    <div class="border-t border-default p-4">
      <UChatPrompt
        v-model="input"
        placeholder="输入消息..."
      >
        <UChatPromptSubmit status="ready" />
      </UChatPrompt>
    </div>
  </div>
</template>

<script lang="ts" setup>
const input = ref('')

const messages = ref([
  {
    id: '1',
    role: 'user' as const,
    parts: [
      {
        type: 'text',
        text: '你好！我想了解一下如何使用 Nuxt UI 构建聊天界面。'
      }
    ]
  },
  {
    id: '2',
    role: 'assistant' as const,
    parts: [
      {
        type: 'text',
        text: '你好！很高兴为你介绍 Nuxt UI 的聊天组件。Nuxt UI 提供了 `UChatMessage` 和 `UChatMessages` 组件，可以轻松构建现代化的聊天界面。\n\n主要特点包括：\n- 支持用户和助手两种角色\n- 可自定义头像和图标\n- 多种样式变体（solid、soft、naked 等）\n- 支持 AI SDK v5 的消息格式'
      }
    ]
  },
  {
    id: '3',
    role: 'user' as const,
    parts: [
      {
        type: 'text',
        text: '听起来很棒！那如何实现消息的流式输出呢？'
      }
    ]
  },
  {
    id: '4',
    role: 'assistant' as const,
    parts: [
      {
        type: 'text',
        text: '流式输出可以通过 Vercel AI SDK 来实现。你需要：\n\n1. **安装依赖**：`pnpm add ai @ai-sdk/openai`\n2. **创建 API 端点**：在 `server/api` 目录下创建处理函数\n3. **使用 `useChat` Hook**：在前端组件中调用\n\n```typescript\nconst { messages, input, handleSubmit } = useChat()\n```\n\n这样就能实现实时的流式响应效果了！'
      }
    ]
  },
  {
    id: '5',
    role: 'user' as const,
    parts: [
      {
        type: 'text',
        text: '太感谢了！这些信息非常有帮助。'
      }
    ]
  },
  {
    id: '6',
    role: 'assistant' as const,
    parts: [
      {
        type: 'text',
        text: '不客气！如果你在构建过程中遇到任何问题，随时可以问我。祝你开发顺利！🚀'
      }
    ]
  },
  {
    id: '7',
    role: 'user' as const,
    parts: [
      {
        type: 'text',
        text: '太感谢了！这些信息非常有帮助。'
      }
    ]
  },
  {
    id: '8',
    role: 'assistant' as const,
    parts: [
      {
        type: 'text',
        text: '不客气！如果你在构建过程中遇到任何问题，随时可以问我。祝你开发顺利！🚀'
      }
    ]
  },
  {
    id: '9',
    role: 'user' as const,
    parts: [
      {
        type: 'text',
        text: '太感谢了！这些信息非常有帮助。'
      }
    ]
  },
  {
    id: '10',
    role: 'assistant' as const,
    parts: [
      {
        type: 'text',
        text: '不客气！如果你在构建过程中遇到任何问题，随时可以问我。祝你开发顺利！🚀'
      }
    ]
  },
  {
    id: '11',
    role: 'user' as const,
    parts: [
      {
        type: 'text',
        text: '太感谢了！这些信息非常有帮助。'
      }
    ]
  },
  {
    id: '12',
    role: 'assistant' as const,
    parts: [
      {
        type: 'text',
        text: '不客气！如果你在构建过程中遇到任何问题，随时可以问我。祝你开发顺利！🚀'
      }
    ]
  },
  {
    id: '13',
    role: 'user' as const,
    parts: [
      {
        type: 'text',
        text: '太感谢了！这些信息非常有帮助。'
      }
    ]
  },
  {
    id: '14',
    role: 'assistant' as const,
    parts: [
      {
        type: 'text',
        text: '不客气！如果你在构建过程中遇到任何问题，随时可以问我。祝你开发顺利！🚀'
      }
    ]
  },
  {
    id: '15',
    role: 'user' as const,
    parts: [
      {
        type: 'text',
        text: '太感谢了！这些信息非常有帮助。'
      }
    ]
  },
  {
    id: '16',
    role: 'assistant' as const,
    parts: [
      {
        type: 'text',
        text: '不客气！如果你在构建过程中遇到任何问题，随时可以问我。祝你开发顺利！🚀'
      }
    ]
  },
  {
    id: '17',
    role: 'user' as const,
    parts: [
      {
        type: 'text',
        text: '太感谢了！这些信息非常有帮助。'
      }
    ]
  },
  {
    id: '18',
    role: 'assistant' as const,
    parts: [
      {
        type: 'text',
        text: '不客气！如果你在构建过程中遇到任何问题，随时可以问我。祝你开发顺利！🚀'
      }
    ]
  },
  {
    id: '19',
    role: 'user' as const,
    parts: [
      {
        type: 'text',
        text: '太感谢了！这些信息非常有帮助。'
      }
    ]
  },
  {
    id: '20',
    role: 'assistant' as const,
    parts: [
      {
        type: 'text',
        text: '不客气！如果你在构建过程中遇到任何问题，随时可以问我。祝你开发顺利！🚀'
      }
    ]
  },
  {
    id: '21',
    role: 'user' as const,
    parts: [
      {
        type: 'text',
        text: '太感谢了！这些信息非常有帮助。'
      }
    ]
  },
  {
    id: '22',
    role: 'assistant' as const,
    parts: [
      {
        type: 'text',
        text: '不客气！如果你在构建过程中遇到任何问题，随时可以问我。祝你开发顺利！🚀'
      }
    ]
  }
])
</script>

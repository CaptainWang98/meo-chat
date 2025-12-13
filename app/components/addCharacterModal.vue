<template>
  <UModal
    :close="{ onClick: () => emit('close', false) }"
    title="添加角色"
    :ui="{ footer: 'justify-end' }"
  >
    <template #body>
      <div class="flex justify-center">
        <UForm
          :state="state"
          :schema="CharacterUncheckedCreateInputSchema"
          class="space-y-4"
          @submit="handleSubmit"
        >
          <UFormField
            v-model="state.name"
            label="角色名称"
            placeholder="请输入角色名称"
            required
          >
            <UInput
              v-model="state.name"
              placeholder="请输入角色名称"
              required
            />
          </UFormField>
          <UFormField
            v-model="state.description"
            label="角色描述"
            placeholder="请输入角色描述"
            type="textarea"
          >
            <UTextarea
              v-model="state.description"
              placeholder="请输入角色描述"
            />
          </UFormField>
        </UForm>
      </div>
    </template>
    <template #footer="{ close }">
      <UButton
        type="submit"
        @click="() => { handleSubmit() ; close() }"
      >
        添加角色
      </UButton>
    </template>
  </UModal>
</template>

<script setup lang="ts">
import type { Prisma } from '@prisma/client'
import { CharacterUncheckedCreateInputSchema } from '~~/prisma/generated/zod'

const emit = defineEmits<{
  close: [boolean]
}>()

const props = defineProps<{
  characterSetId: string
}>()

const state = reactive<Prisma.CharacterUncheckedCreateInput>({
  characterSetId: props.characterSetId,
  name: '',
  description: ''
})

const toast = useToast()
const addCharacter = useAddCharacter()
async function handleSubmit() {
  // 提交角色数据的逻辑
  await addCharacter.mutate(state)
  toast.add({ title: '成功', description: '角色已添加', color: 'success' })
}
</script>

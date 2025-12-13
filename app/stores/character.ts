import { useMutation, useQuery, useQueryCache } from '@pinia/colada'
import { computed, type Ref } from 'vue'
import type { Character, CharacterSet } from '~~/prisma/generated/zod'

// ============ Character Set 相关 ============

// 查询所有角色集
export function useCharacterSets() {
  return useQuery({
    key: ['characterSets'],
    query: () => $fetch<CharacterSet[]>('/api/characterset/query')
  })
}

// 添加角色集
export function useAddCharacterSet() {
  const queryCache = useQueryCache()

  return useMutation({
    mutation: (data: { name: string, description: string }) =>
      $fetch<{ count: number }>('/api/characterset/create', {
        method: 'POST',
        body: {
          newCharacterSets: data
        }
      }),
    onSettled: () => {
      queryCache.invalidateQueries({ key: ['characterSets'] })
    }
  })
}

// 删除角色集
export function useDeleteCharacterSet() {
  const queryCache = useQueryCache()

  return useMutation({
    mutation: (characterSetId: string) =>
      $fetch<{ count: number }>('/api/characterset/delete', {
        method: 'POST',
        body: { ids: characterSetId }
      }),
    onSettled: () => {
      queryCache.invalidateQueries({ key: ['characterSets'] })
    }
  })
}

// 更新角色集
export function useUpdateCharacterSet() {
  const queryCache = useQueryCache()

  return useMutation({
    mutation: (data: { id: string, name?: string, description?: string }) =>
      $fetch<CharacterSet>('/api/characterset/update', {
        method: 'POST',
        body: data
      }),
    onSettled: () => {
      queryCache.invalidateQueries({ key: ['characterSets'] })
    }
  })
}

// ============ Character 相关 ============

// 根据角色集 ID 查询角色
export function useCharactersBySetId(characterSetId: Ref<string | null>) {
  return useQuery({
    key: () => ['characters', characterSetId.value],
    query: () =>
      $fetch<Character[]>('/api/character/query', {
        params: { groupIds: [characterSetId.value] }
      }),
    enabled: computed(() => characterSetId.value !== null)
  })
}

// 添加角色
export function useAddCharacter() {
  const queryCache = useQueryCache()

  return useMutation({
    mutation: (data: {
      characterSetId: string
      name: string
      description: string
    }) =>
      $fetch<{ count: number }>('/api/character/create', {
        method: 'POST',
        body: {
          newCharacters: data
        }
      }),
    onSettled: (_data, _error, variables) => {
      queryCache.invalidateQueries({ key: ['characters', variables.characterSetId] })
    }
  })
}

// 删除角色
export function useDeleteCharacter() {
  const queryCache = useQueryCache()

  return useMutation({
    mutation: (data: { characterId: string, characterSetId: string }) =>
      $fetch<{ count: number }>('/api/character/delete', {
        method: 'POST',
        body: { ids: data.characterId }
      }),
    onSettled: (_data, _error, variables) => {
      queryCache.invalidateQueries({ key: ['characters', variables.characterSetId] })
    }
  })
}

// 更新角色
export function useUpdateCharacter() {
  const queryCache = useQueryCache()

  return useMutation({
    mutation: (data: {
      id: string
      characterSetId: string
      name?: string
      description?: string
    }) =>
      $fetch<Character>('/api/character/update', {
        method: 'POST',
        body: {
          id: data.id,
          characterSetId: data.characterSetId,
          name: data.name,
          description: data.description
        }
      }),
    onSettled: (_data, _error, variables) => {
      queryCache.invalidateQueries({ key: ['characters', variables.characterSetId] })
    }
  })
}

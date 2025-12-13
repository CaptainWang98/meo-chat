import z from 'zod'
import prisma from '~~/lib/prisma'
import { CharacterSetUncheckedCreateInputSchema } from '~~/prisma/generated/zod'

// 使用 Prisma 生成的 Zod schema
const bodySchema = z.object({
  // 支持单个角色集或角色集数组
  newCharacterSets: z.union([
    CharacterSetUncheckedCreateInputSchema,
    z.array(CharacterSetUncheckedCreateInputSchema)
  ]).transform(val => Array.isArray(val) ? val : [val])
})

export default defineEventHandler(async (event) => {
  const { newCharacterSets } = await readValidatedBody(event, bodySchema.parse)

  // 批量创建角色集
  const createdCharacterSets = await prisma.characterSet.createMany({
    data: newCharacterSets
  })

  return createdCharacterSets
})

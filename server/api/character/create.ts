import z from 'zod'
import prisma from '~~/lib/prisma'
import { CharacterUncheckedCreateInputSchema } from '~~/prisma/generated/zod'

// 使用 Prisma 生成的 Zod schema
const bodySchema = z.object({
  // 支持单个角色或角色数组
  newCharacters: z.union([
    CharacterUncheckedCreateInputSchema,
    z.array(CharacterUncheckedCreateInputSchema)
  ]).transform(val => Array.isArray(val) ? val : [val])
})

export default defineEventHandler(async (event) => {
  const { newCharacters } = await readValidatedBody(event, bodySchema.parse)

  // 批量创建角色
  const createdCharacters = await prisma.character.createMany({
    data: newCharacters
  })

  return createdCharacters
})

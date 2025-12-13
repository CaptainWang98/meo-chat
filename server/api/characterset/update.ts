import z from 'zod'
import prisma from '~~/lib/prisma'
import { CharacterSetUncheckedUpdateInputSchema } from '~~/prisma/generated/zod'

// 使用 Prisma 生成的 Zod schema，添加必需的 id 字段
const bodySchema = z.object({
  id: z.string()
}).and(CharacterSetUncheckedUpdateInputSchema)

export default defineEventHandler(async (event) => {
  const body = await readValidatedBody(event, bodySchema.parse)
  const { id, ...updateData } = body

  // 更新角色集
  const updatedCharacterSet = await prisma.characterSet.update({
    where: { id },
    data: updateData
  })

  return updatedCharacterSet
})

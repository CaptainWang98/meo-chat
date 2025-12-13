import z from 'zod'
import prisma from '~~/lib/prisma'

const bodySchema = z.object({
  // 支持单个 ID 或 ID 数组
  ids: z.union([z.string(), z.array(z.string())]).transform(val => Array.isArray(val) ? val : [val])
})

export default defineEventHandler(async (event) => {
  const { ids } = await readValidatedBody(event, bodySchema.parse)

  // 批量删除角色
  const deletedCharacters = await prisma.character.deleteMany({
    where: {
      id: { in: ids }
    }
  })

  return deletedCharacters
})

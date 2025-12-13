import z from 'zod'
import prisma from '~~/lib/prisma'

const bodySchema = z.object({
  // 支持单个 ID 或 ID 数组
  ids: z.union([z.string(), z.array(z.string())]).transform(val => Array.isArray(val) ? val : [val])
})

export default defineEventHandler(async (event) => {
  const { ids } = await readValidatedBody(event, bodySchema.parse)

  // 批量删除角色集（关联的角色会因为 onDelete: Cascade 自动删除）
  const deletedCharacterSets = await prisma.characterSet.deleteMany({
    where: {
      id: { in: ids }
    }
  })

  return deletedCharacterSets
})

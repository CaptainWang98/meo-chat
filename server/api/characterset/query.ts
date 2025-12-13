import z from 'zod'
import prisma from '~~/lib/prisma'

const querySchema = z.object({
  // 可选：支持单个 ID 或 ID 数组，不传则返回所有
  ids: z.union([z.string(), z.array(z.string())]).transform(val => Array.isArray(val) ? val : [val]).optional(),
  // 可选：是否包含关联的角色
  includeCharacters: z.string().transform(val => val === 'true').optional()
})

export default defineEventHandler(async (event) => {
  const { ids, includeCharacters } = await getValidatedQuery(event, querySchema.parse)

  const characterSets = await prisma.characterSet.findMany({
    where: ids ? { id: { in: ids } } : undefined,
    include: includeCharacters ? { characters: true } : undefined
  })

  return characterSets
})

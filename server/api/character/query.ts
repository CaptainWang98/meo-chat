import prisma from '~~/lib/prisma'
import { z } from 'zod'

const querySchema = z.object({
  // 支持单个字符串或数组，统一转换为数组
  groupIds: z.union([z.string(), z.array(z.string())]).transform(val => Array.isArray(val) ? val : [val])
})

export default defineEventHandler(async (event) => {
  const { groupIds } = await getValidatedQuery(event, querySchema.parse)
  const characters = await prisma.character.findMany({
    where: {
      characterSetId: { in: groupIds }
    }
  })
  return characters
})

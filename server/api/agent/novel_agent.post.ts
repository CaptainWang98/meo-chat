import z from 'zod'
// import { CharacterSchema } from '~~/shared/types/character'
// import { ChatAnthropic } from '@langchain/anthropic'
// import { getAnthropicLLM } from '../utils/agents'

// const NovelAgentRequestSchema = z.object({
//   characters: z.array(CharacterSchema).min(1).max(5).describe('List of characters that show up in this chapter.'),
//   worldView: z.string().max(500).describe('A brief description of the world where the story takes place.'),
//   chapterContext: z.string().max(500).describe('Context information for the current chapter, including plot points from previous chapters, and what may happen in the next.'),
//   actNumber: z.number().min(1).max(4).describe('The number of acts involved in this chapter.'),
//   maxLength: z.number().min(500).max(5000).describe('Maximum length of the generated chapter in characters.')
// })

export default defineEventHandler(async () => {
  // const body = await readValidatedBody(event, body => NovelAgentRequestSchema.parse(body))
  // const llm = getAnthropicLLM()
  return '222'
})

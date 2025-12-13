import { ChatAnthropic } from '@langchain/anthropic'
import { Annotation, StateGraph, START, END } from '@langchain/langgraph'
import z from 'zod'
import { Character } from '~~/shared/types/character'

export function getAnthropicLLM() {
  const llm = new ChatAnthropic({
    model: 'claude-sonnet-4-5-20250929',
    temperature: 0.7,
    maxTokens: 16384, // 增加最大输出 token 数
    apiKey: process.env.API_KEY!,
    clientOptions: {
      baseURL: process.env.LLM_BASE_URL
    }
  })
  return llm
}

export function buildGraph() {
  const llm = getAnthropicLLM()

  const StateAnnotation = Annotation.Root({
    chapterDescription: Annotation<string>(),
    characters: Annotation<string[]>(),
    chapterTitle: Annotation<string>,
    characterInteractions: Annotation<z.infer<typeof CharacterInteraction>[]>,
    plotStructure: Annotation<string>,
    chapterContent: Annotation<string>
  })

  /**
     * 情节规划器
     * 根据参演角色和动机，生成小说情节大纲
     */
  const plotPlanner = llm.withStructuredOutput(
    z.object({
      title: z.string().describe('The title of the chapter'),
      structure: z.string().describe('The structure of the chapter')
    })
  )

  const planPlot = async (state: typeof StateAnnotation.State) => {
    const response = await plotPlanner.invoke([
      {
        role: 'system',
        content:
            'You are a creative writing assistant. Help to plan the plot of a novel chapter. Based on the given characters and their interactions, create an engaging chapter title and outline the plot structure.'
      },
      {
        role: 'user',
        content: `Given the following characters and potential characters interactions:
          Characters: ${state.characters.join(', ')};
          Potential Interactions: ${state.characterInteractions.map(interaction => `From ${interaction.characterA}'s perspective, he has a ${interaction.interactionType} interaction with ${interaction.characterB}: ${interaction.description}`).join('; ')};
          Please create a chapter title and outline the plot structure.`
      }
    ])

    return {
      chapterTitle: response.title,
      plotStructure: response.structure
    }
  }

  /**
     * 人物互动分析器
     * 分析章节中人物之间的互动关系
     */
  const CharacterInteraction = z.object({
    characterA: z.string().describe('Name of the first character'),
    characterB: z.string().describe('Name of the second character'),
    interactionType: z
      .string()
      .describe('Type of interaction between the characters'),
    description: z.string().describe('Description of the interaction')
  })
  const CharacterInteractionArray = z.object({
    interactions: z.array(CharacterInteraction)
  })
  const characterInteractionAnalyzer = llm.withStructuredOutput(
    CharacterInteractionArray,
    { name: 'character_interactions' }
  )

  const analysisCharacterInteractions = async (
    state: typeof StateAnnotation.State
  ) => {
    // get character profiles using toolsService

    // Fetch character profiles from the database
    const characterProfiles: Character[]
      = await this.prisma.character.findMany({
        where: {
          name: {
            in: state.characters
          }
        }
      })
      // TODO：关联查询，A -> B -> C，人物的间接关系
    const relationships = await this.prisma.relation.findMany({
      where: {
        characterAId: { in: characterProfiles.map(char => char.id) }
      }
    })

    const characterDescriptions = characterProfiles
      .map(
        char =>
          `Character ${char.name} has the following background: ${char.description}`
      )
      .join('\n')
    const relationshipsDescriptions = relationships
      .map((rel) => {
        const charA = characterProfiles.find(
          char => char.id === rel.characterAId
        )
        const charB = characterProfiles.find(
          char => char.id === rel.characterBId
        )
        if (charA && charB) {
          return `Relationship between ${charA.name} and ${charB.name}: ${rel.description}`
        }
        return ''
      })
      .join('\n')

    const response = await characterInteractionAnalyzer.invoke([
      {
        role: 'system',
        content: `Analyze the most potential interactions between characters based on their profiles and the background of this chapter.\n\nCharacter Profiles:\n${characterDescriptions}\n\nRelationships:\n${relationshipsDescriptions}`
      },
      {
        role: 'user',
        content: `Here are the Chapter Characters: ${state.chapterDescription}`
      }
    ])

    return {
      characterInteractions: response.interactions
    }
  }

  // 使用 withStructuredOutput 因为代理服务不兼容普通的 invoke 响应格式
  const contentGenerator = llm.withStructuredOutput(
    z.object({
      chapterContent: z.string().describe('The full chapter content')
    }),
    { name: 'write_chapter_content' }
  )

  const generateContent = async (state: typeof StateAnnotation.State) => {
    const response = await contentGenerator.invoke([
      {
        role: 'system',
        content:
            'You are a skilled novelist. Write engaging chapter content based on the provided title and plot structure.'
      },
      {
        role: 'user',
        content: `Chapter Title: ${state.chapterTitle}\nPlot Structure: ${state.plotStructure}\nCharacter Interactions: ${state.characterInteractions.map(interaction => `From ${interaction.characterA}'s perspective, he has a ${interaction.interactionType} interaction with ${interaction.characterB}: ${interaction.description}`).join('; ')}\nPlease write the full chapter content.`
      }
    ])

    return {
      chapterContent: response.chapterContent
    }
  }

  const orchestratorWorker = new StateGraph(StateAnnotation)
    .addNode('analyzeCharacterInteractions', analysisCharacterInteractions)
    .addNode('planPlot', planPlot)
    .addNode('generateContent', generateContent)
    .addEdge(START, 'analyzeCharacterInteractions')
    .addEdge('analyzeCharacterInteractions', 'planPlot')
    .addEdge('planPlot', 'generateContent')
    .addEdge('generateContent', END)
    .compile()

  return orchestratorWorker
}

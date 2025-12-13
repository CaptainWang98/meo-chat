import { z } from 'zod'
import type { Prisma } from '@prisma/client'

/////////////////////////////////////////
// HELPER FUNCTIONS
/////////////////////////////////////////

/////////////////////////////////////////
// ENUMS
/////////////////////////////////////////

export const TransactionIsolationLevelSchema = z.enum(['ReadUncommitted', 'ReadCommitted', 'RepeatableRead', 'Serializable'])

export const CharacterSetScalarFieldEnumSchema = z.enum(['id', 'name', 'description', 'createdAt', 'updatedAt'])

export const CharacterScalarFieldEnumSchema = z.enum(['id', 'characterSetId', 'name', 'description', 'createdAt', 'updatedAt'])

export const EquipmentScalarFieldEnumSchema = z.enum(['id', 'name', 'type', 'description', 'createdAt', 'updatedAt'])

export const SkillScalarFieldEnumSchema = z.enum(['id', 'name', 'level', 'description', 'createdAt', 'updatedAt'])

export const RelationScalarFieldEnumSchema = z.enum(['id', 'characterAId', 'characterBId', 'createdAt', 'updatedAt', 'description', 'relationType'])

export const SortOrderSchema = z.enum(['asc', 'desc'])

export const QueryModeSchema = z.enum(['default', 'insensitive'])

export const NullsOrderSchema = z.enum(['first', 'last'])
/////////////////////////////////////////
// MODELS
/////////////////////////////////////////

/////////////////////////////////////////
// CHARACTER SET SCHEMA
/////////////////////////////////////////

export const CharacterSetSchema = z.object({
  id: z.cuid(),
  name: z.string(),
  description: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date()
})

export type CharacterSet = z.infer<typeof CharacterSetSchema>

/////////////////////////////////////////
// CHARACTER SCHEMA
/////////////////////////////////////////

export const CharacterSchema = z.object({
  id: z.cuid(),
  characterSetId: z.string(),
  name: z.string(),
  description: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date()
})

export type Character = z.infer<typeof CharacterSchema>

/////////////////////////////////////////
// EQUIPMENT SCHEMA
/////////////////////////////////////////

export const EquipmentSchema = z.object({
  id: z.cuid(),
  name: z.string(),
  type: z.string(),
  description: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date()
})

export type Equipment = z.infer<typeof EquipmentSchema>

/////////////////////////////////////////
// SKILL SCHEMA
/////////////////////////////////////////

export const SkillSchema = z.object({
  id: z.cuid(),
  name: z.string(),
  level: z.number().int(),
  description: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date()
})

export type Skill = z.infer<typeof SkillSchema>

/////////////////////////////////////////
// RELATION SCHEMA
/////////////////////////////////////////

export const RelationSchema = z.object({
  id: z.cuid(),
  characterAId: z.string(),
  characterBId: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  description: z.string().nullable(),
  relationType: z.string()
})

export type Relation = z.infer<typeof RelationSchema>

/////////////////////////////////////////
// SELECT & INCLUDE
/////////////////////////////////////////

// CHARACTER SET
// ------------------------------------------------------

export const CharacterSetIncludeSchema: z.ZodType<Prisma.CharacterSetInclude> = z.object({
  characters: z.union([z.boolean(), z.lazy(() => CharacterFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => CharacterSetCountOutputTypeArgsSchema)]).optional()
}).strict()

export const CharacterSetArgsSchema: z.ZodType<Prisma.CharacterSetDefaultArgs> = z.object({
  select: z.lazy(() => CharacterSetSelectSchema).optional(),
  include: z.lazy(() => CharacterSetIncludeSchema).optional()
}).strict()

export const CharacterSetCountOutputTypeArgsSchema: z.ZodType<Prisma.CharacterSetCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => CharacterSetCountOutputTypeSelectSchema).nullish()
}).strict()

export const CharacterSetCountOutputTypeSelectSchema: z.ZodType<Prisma.CharacterSetCountOutputTypeSelect> = z.object({
  characters: z.boolean().optional()
}).strict()

export const CharacterSetSelectSchema: z.ZodType<Prisma.CharacterSetSelect> = z.object({
  id: z.boolean().optional(),
  name: z.boolean().optional(),
  description: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  characters: z.union([z.boolean(), z.lazy(() => CharacterFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => CharacterSetCountOutputTypeArgsSchema)]).optional()
}).strict()

// CHARACTER
// ------------------------------------------------------

export const CharacterIncludeSchema: z.ZodType<Prisma.CharacterInclude> = z.object({
  relationsAsA: z.union([z.boolean(), z.lazy(() => RelationFindManyArgsSchema)]).optional(),
  relationsAsB: z.union([z.boolean(), z.lazy(() => RelationFindManyArgsSchema)]).optional(),
  equipments: z.union([z.boolean(), z.lazy(() => EquipmentFindManyArgsSchema)]).optional(),
  skills: z.union([z.boolean(), z.lazy(() => SkillFindManyArgsSchema)]).optional(),
  characterSet: z.union([z.boolean(), z.lazy(() => CharacterSetArgsSchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => CharacterCountOutputTypeArgsSchema)]).optional()
}).strict()

export const CharacterArgsSchema: z.ZodType<Prisma.CharacterDefaultArgs> = z.object({
  select: z.lazy(() => CharacterSelectSchema).optional(),
  include: z.lazy(() => CharacterIncludeSchema).optional()
}).strict()

export const CharacterCountOutputTypeArgsSchema: z.ZodType<Prisma.CharacterCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => CharacterCountOutputTypeSelectSchema).nullish()
}).strict()

export const CharacterCountOutputTypeSelectSchema: z.ZodType<Prisma.CharacterCountOutputTypeSelect> = z.object({
  relationsAsA: z.boolean().optional(),
  relationsAsB: z.boolean().optional(),
  equipments: z.boolean().optional(),
  skills: z.boolean().optional()
}).strict()

export const CharacterSelectSchema: z.ZodType<Prisma.CharacterSelect> = z.object({
  id: z.boolean().optional(),
  characterSetId: z.boolean().optional(),
  name: z.boolean().optional(),
  description: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  relationsAsA: z.union([z.boolean(), z.lazy(() => RelationFindManyArgsSchema)]).optional(),
  relationsAsB: z.union([z.boolean(), z.lazy(() => RelationFindManyArgsSchema)]).optional(),
  equipments: z.union([z.boolean(), z.lazy(() => EquipmentFindManyArgsSchema)]).optional(),
  skills: z.union([z.boolean(), z.lazy(() => SkillFindManyArgsSchema)]).optional(),
  characterSet: z.union([z.boolean(), z.lazy(() => CharacterSetArgsSchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => CharacterCountOutputTypeArgsSchema)]).optional()
}).strict()

// EQUIPMENT
// ------------------------------------------------------

export const EquipmentIncludeSchema: z.ZodType<Prisma.EquipmentInclude> = z.object({
  characters: z.union([z.boolean(), z.lazy(() => CharacterFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => EquipmentCountOutputTypeArgsSchema)]).optional()
}).strict()

export const EquipmentArgsSchema: z.ZodType<Prisma.EquipmentDefaultArgs> = z.object({
  select: z.lazy(() => EquipmentSelectSchema).optional(),
  include: z.lazy(() => EquipmentIncludeSchema).optional()
}).strict()

export const EquipmentCountOutputTypeArgsSchema: z.ZodType<Prisma.EquipmentCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => EquipmentCountOutputTypeSelectSchema).nullish()
}).strict()

export const EquipmentCountOutputTypeSelectSchema: z.ZodType<Prisma.EquipmentCountOutputTypeSelect> = z.object({
  characters: z.boolean().optional()
}).strict()

export const EquipmentSelectSchema: z.ZodType<Prisma.EquipmentSelect> = z.object({
  id: z.boolean().optional(),
  name: z.boolean().optional(),
  type: z.boolean().optional(),
  description: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  characters: z.union([z.boolean(), z.lazy(() => CharacterFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => EquipmentCountOutputTypeArgsSchema)]).optional()
}).strict()

// SKILL
// ------------------------------------------------------

export const SkillIncludeSchema: z.ZodType<Prisma.SkillInclude> = z.object({
  characters: z.union([z.boolean(), z.lazy(() => CharacterFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => SkillCountOutputTypeArgsSchema)]).optional()
}).strict()

export const SkillArgsSchema: z.ZodType<Prisma.SkillDefaultArgs> = z.object({
  select: z.lazy(() => SkillSelectSchema).optional(),
  include: z.lazy(() => SkillIncludeSchema).optional()
}).strict()

export const SkillCountOutputTypeArgsSchema: z.ZodType<Prisma.SkillCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => SkillCountOutputTypeSelectSchema).nullish()
}).strict()

export const SkillCountOutputTypeSelectSchema: z.ZodType<Prisma.SkillCountOutputTypeSelect> = z.object({
  characters: z.boolean().optional()
}).strict()

export const SkillSelectSchema: z.ZodType<Prisma.SkillSelect> = z.object({
  id: z.boolean().optional(),
  name: z.boolean().optional(),
  level: z.boolean().optional(),
  description: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  characters: z.union([z.boolean(), z.lazy(() => CharacterFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => SkillCountOutputTypeArgsSchema)]).optional()
}).strict()

// RELATION
// ------------------------------------------------------

export const RelationIncludeSchema: z.ZodType<Prisma.RelationInclude> = z.object({
  characterA: z.union([z.boolean(), z.lazy(() => CharacterArgsSchema)]).optional(),
  characterB: z.union([z.boolean(), z.lazy(() => CharacterArgsSchema)]).optional()
}).strict()

export const RelationArgsSchema: z.ZodType<Prisma.RelationDefaultArgs> = z.object({
  select: z.lazy(() => RelationSelectSchema).optional(),
  include: z.lazy(() => RelationIncludeSchema).optional()
}).strict()

export const RelationSelectSchema: z.ZodType<Prisma.RelationSelect> = z.object({
  id: z.boolean().optional(),
  characterAId: z.boolean().optional(),
  characterBId: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  description: z.boolean().optional(),
  relationType: z.boolean().optional(),
  characterA: z.union([z.boolean(), z.lazy(() => CharacterArgsSchema)]).optional(),
  characterB: z.union([z.boolean(), z.lazy(() => CharacterArgsSchema)]).optional()
}).strict()

/////////////////////////////////////////
// INPUT TYPES
/////////////////////////////////////////

export const CharacterSetWhereInputSchema: z.ZodType<Prisma.CharacterSetWhereInput> = z.strictObject({
  AND: z.union([z.lazy(() => CharacterSetWhereInputSchema), z.lazy(() => CharacterSetWhereInputSchema).array()]).optional(),
  OR: z.lazy(() => CharacterSetWhereInputSchema).array().optional(),
  NOT: z.union([z.lazy(() => CharacterSetWhereInputSchema), z.lazy(() => CharacterSetWhereInputSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  name: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  description: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
  characters: z.lazy(() => CharacterListRelationFilterSchema).optional()
})

export const CharacterSetOrderByWithRelationInputSchema: z.ZodType<Prisma.CharacterSetOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  characters: z.lazy(() => CharacterOrderByRelationAggregateInputSchema).optional()
})

export const CharacterSetWhereUniqueInputSchema: z.ZodType<Prisma.CharacterSetWhereUniqueInput> = z.object({
  id: z.cuid()
})
  .and(z.strictObject({
    id: z.cuid().optional(),
    AND: z.union([z.lazy(() => CharacterSetWhereInputSchema), z.lazy(() => CharacterSetWhereInputSchema).array()]).optional(),
    OR: z.lazy(() => CharacterSetWhereInputSchema).array().optional(),
    NOT: z.union([z.lazy(() => CharacterSetWhereInputSchema), z.lazy(() => CharacterSetWhereInputSchema).array()]).optional(),
    name: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
    description: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
    createdAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
    updatedAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
    characters: z.lazy(() => CharacterListRelationFilterSchema).optional()
  }))

export const CharacterSetOrderByWithAggregationInputSchema: z.ZodType<Prisma.CharacterSetOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => CharacterSetCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => CharacterSetMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => CharacterSetMinOrderByAggregateInputSchema).optional()
})

export const CharacterSetScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.CharacterSetScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([z.lazy(() => CharacterSetScalarWhereWithAggregatesInputSchema), z.lazy(() => CharacterSetScalarWhereWithAggregatesInputSchema).array()]).optional(),
  OR: z.lazy(() => CharacterSetScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([z.lazy(() => CharacterSetScalarWhereWithAggregatesInputSchema), z.lazy(() => CharacterSetScalarWhereWithAggregatesInputSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringWithAggregatesFilterSchema), z.string()]).optional(),
  name: z.union([z.lazy(() => StringWithAggregatesFilterSchema), z.string()]).optional(),
  description: z.union([z.lazy(() => StringWithAggregatesFilterSchema), z.string()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date()]).optional()
})

export const CharacterWhereInputSchema: z.ZodType<Prisma.CharacterWhereInput> = z.strictObject({
  AND: z.union([z.lazy(() => CharacterWhereInputSchema), z.lazy(() => CharacterWhereInputSchema).array()]).optional(),
  OR: z.lazy(() => CharacterWhereInputSchema).array().optional(),
  NOT: z.union([z.lazy(() => CharacterWhereInputSchema), z.lazy(() => CharacterWhereInputSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  characterSetId: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  name: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  description: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
  relationsAsA: z.lazy(() => RelationListRelationFilterSchema).optional(),
  relationsAsB: z.lazy(() => RelationListRelationFilterSchema).optional(),
  equipments: z.lazy(() => EquipmentListRelationFilterSchema).optional(),
  skills: z.lazy(() => SkillListRelationFilterSchema).optional(),
  characterSet: z.union([z.lazy(() => CharacterSetNullableScalarRelationFilterSchema), z.lazy(() => CharacterSetWhereInputSchema)]).optional().nullable()
})

export const CharacterOrderByWithRelationInputSchema: z.ZodType<Prisma.CharacterOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  characterSetId: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  relationsAsA: z.lazy(() => RelationOrderByRelationAggregateInputSchema).optional(),
  relationsAsB: z.lazy(() => RelationOrderByRelationAggregateInputSchema).optional(),
  equipments: z.lazy(() => EquipmentOrderByRelationAggregateInputSchema).optional(),
  skills: z.lazy(() => SkillOrderByRelationAggregateInputSchema).optional(),
  characterSet: z.lazy(() => CharacterSetOrderByWithRelationInputSchema).optional()
})

export const CharacterWhereUniqueInputSchema: z.ZodType<Prisma.CharacterWhereUniqueInput> = z.object({
  id: z.cuid()
})
  .and(z.strictObject({
    id: z.cuid().optional(),
    AND: z.union([z.lazy(() => CharacterWhereInputSchema), z.lazy(() => CharacterWhereInputSchema).array()]).optional(),
    OR: z.lazy(() => CharacterWhereInputSchema).array().optional(),
    NOT: z.union([z.lazy(() => CharacterWhereInputSchema), z.lazy(() => CharacterWhereInputSchema).array()]).optional(),
    characterSetId: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
    name: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
    description: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
    createdAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
    updatedAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
    relationsAsA: z.lazy(() => RelationListRelationFilterSchema).optional(),
    relationsAsB: z.lazy(() => RelationListRelationFilterSchema).optional(),
    equipments: z.lazy(() => EquipmentListRelationFilterSchema).optional(),
    skills: z.lazy(() => SkillListRelationFilterSchema).optional(),
    characterSet: z.union([z.lazy(() => CharacterSetNullableScalarRelationFilterSchema), z.lazy(() => CharacterSetWhereInputSchema)]).optional().nullable()
  }))

export const CharacterOrderByWithAggregationInputSchema: z.ZodType<Prisma.CharacterOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  characterSetId: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => CharacterCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => CharacterMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => CharacterMinOrderByAggregateInputSchema).optional()
})

export const CharacterScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.CharacterScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([z.lazy(() => CharacterScalarWhereWithAggregatesInputSchema), z.lazy(() => CharacterScalarWhereWithAggregatesInputSchema).array()]).optional(),
  OR: z.lazy(() => CharacterScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([z.lazy(() => CharacterScalarWhereWithAggregatesInputSchema), z.lazy(() => CharacterScalarWhereWithAggregatesInputSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringWithAggregatesFilterSchema), z.string()]).optional(),
  characterSetId: z.union([z.lazy(() => StringWithAggregatesFilterSchema), z.string()]).optional(),
  name: z.union([z.lazy(() => StringWithAggregatesFilterSchema), z.string()]).optional(),
  description: z.union([z.lazy(() => StringWithAggregatesFilterSchema), z.string()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date()]).optional()
})

export const EquipmentWhereInputSchema: z.ZodType<Prisma.EquipmentWhereInput> = z.strictObject({
  AND: z.union([z.lazy(() => EquipmentWhereInputSchema), z.lazy(() => EquipmentWhereInputSchema).array()]).optional(),
  OR: z.lazy(() => EquipmentWhereInputSchema).array().optional(),
  NOT: z.union([z.lazy(() => EquipmentWhereInputSchema), z.lazy(() => EquipmentWhereInputSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  name: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  type: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  description: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
  characters: z.lazy(() => CharacterListRelationFilterSchema).optional()
})

export const EquipmentOrderByWithRelationInputSchema: z.ZodType<Prisma.EquipmentOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  type: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  characters: z.lazy(() => CharacterOrderByRelationAggregateInputSchema).optional()
})

export const EquipmentWhereUniqueInputSchema: z.ZodType<Prisma.EquipmentWhereUniqueInput> = z.object({
  id: z.cuid()
})
  .and(z.strictObject({
    id: z.cuid().optional(),
    AND: z.union([z.lazy(() => EquipmentWhereInputSchema), z.lazy(() => EquipmentWhereInputSchema).array()]).optional(),
    OR: z.lazy(() => EquipmentWhereInputSchema).array().optional(),
    NOT: z.union([z.lazy(() => EquipmentWhereInputSchema), z.lazy(() => EquipmentWhereInputSchema).array()]).optional(),
    name: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
    type: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
    description: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
    createdAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
    updatedAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
    characters: z.lazy(() => CharacterListRelationFilterSchema).optional()
  }))

export const EquipmentOrderByWithAggregationInputSchema: z.ZodType<Prisma.EquipmentOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  type: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => EquipmentCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => EquipmentMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => EquipmentMinOrderByAggregateInputSchema).optional()
})

export const EquipmentScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.EquipmentScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([z.lazy(() => EquipmentScalarWhereWithAggregatesInputSchema), z.lazy(() => EquipmentScalarWhereWithAggregatesInputSchema).array()]).optional(),
  OR: z.lazy(() => EquipmentScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([z.lazy(() => EquipmentScalarWhereWithAggregatesInputSchema), z.lazy(() => EquipmentScalarWhereWithAggregatesInputSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringWithAggregatesFilterSchema), z.string()]).optional(),
  name: z.union([z.lazy(() => StringWithAggregatesFilterSchema), z.string()]).optional(),
  type: z.union([z.lazy(() => StringWithAggregatesFilterSchema), z.string()]).optional(),
  description: z.union([z.lazy(() => StringWithAggregatesFilterSchema), z.string()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date()]).optional()
})

export const SkillWhereInputSchema: z.ZodType<Prisma.SkillWhereInput> = z.strictObject({
  AND: z.union([z.lazy(() => SkillWhereInputSchema), z.lazy(() => SkillWhereInputSchema).array()]).optional(),
  OR: z.lazy(() => SkillWhereInputSchema).array().optional(),
  NOT: z.union([z.lazy(() => SkillWhereInputSchema), z.lazy(() => SkillWhereInputSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  name: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  level: z.union([z.lazy(() => IntFilterSchema), z.number()]).optional(),
  description: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
  characters: z.lazy(() => CharacterListRelationFilterSchema).optional()
})

export const SkillOrderByWithRelationInputSchema: z.ZodType<Prisma.SkillOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  level: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  characters: z.lazy(() => CharacterOrderByRelationAggregateInputSchema).optional()
})

export const SkillWhereUniqueInputSchema: z.ZodType<Prisma.SkillWhereUniqueInput> = z.object({
  id: z.cuid()
})
  .and(z.strictObject({
    id: z.cuid().optional(),
    AND: z.union([z.lazy(() => SkillWhereInputSchema), z.lazy(() => SkillWhereInputSchema).array()]).optional(),
    OR: z.lazy(() => SkillWhereInputSchema).array().optional(),
    NOT: z.union([z.lazy(() => SkillWhereInputSchema), z.lazy(() => SkillWhereInputSchema).array()]).optional(),
    name: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
    level: z.union([z.lazy(() => IntFilterSchema), z.number().int()]).optional(),
    description: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
    createdAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
    updatedAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
    characters: z.lazy(() => CharacterListRelationFilterSchema).optional()
  }))

export const SkillOrderByWithAggregationInputSchema: z.ZodType<Prisma.SkillOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  level: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => SkillCountOrderByAggregateInputSchema).optional(),
  _avg: z.lazy(() => SkillAvgOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => SkillMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => SkillMinOrderByAggregateInputSchema).optional(),
  _sum: z.lazy(() => SkillSumOrderByAggregateInputSchema).optional()
})

export const SkillScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.SkillScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([z.lazy(() => SkillScalarWhereWithAggregatesInputSchema), z.lazy(() => SkillScalarWhereWithAggregatesInputSchema).array()]).optional(),
  OR: z.lazy(() => SkillScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([z.lazy(() => SkillScalarWhereWithAggregatesInputSchema), z.lazy(() => SkillScalarWhereWithAggregatesInputSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringWithAggregatesFilterSchema), z.string()]).optional(),
  name: z.union([z.lazy(() => StringWithAggregatesFilterSchema), z.string()]).optional(),
  level: z.union([z.lazy(() => IntWithAggregatesFilterSchema), z.number()]).optional(),
  description: z.union([z.lazy(() => StringWithAggregatesFilterSchema), z.string()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date()]).optional()
})

export const RelationWhereInputSchema: z.ZodType<Prisma.RelationWhereInput> = z.strictObject({
  AND: z.union([z.lazy(() => RelationWhereInputSchema), z.lazy(() => RelationWhereInputSchema).array()]).optional(),
  OR: z.lazy(() => RelationWhereInputSchema).array().optional(),
  NOT: z.union([z.lazy(() => RelationWhereInputSchema), z.lazy(() => RelationWhereInputSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  characterAId: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  characterBId: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
  description: z.union([z.lazy(() => StringNullableFilterSchema), z.string()]).optional().nullable(),
  relationType: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  characterA: z.union([z.lazy(() => CharacterScalarRelationFilterSchema), z.lazy(() => CharacterWhereInputSchema)]).optional(),
  characterB: z.union([z.lazy(() => CharacterScalarRelationFilterSchema), z.lazy(() => CharacterWhereInputSchema)]).optional()
})

export const RelationOrderByWithRelationInputSchema: z.ZodType<Prisma.RelationOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  characterAId: z.lazy(() => SortOrderSchema).optional(),
  characterBId: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  description: z.union([z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema)]).optional(),
  relationType: z.lazy(() => SortOrderSchema).optional(),
  characterA: z.lazy(() => CharacterOrderByWithRelationInputSchema).optional(),
  characterB: z.lazy(() => CharacterOrderByWithRelationInputSchema).optional()
})

export const RelationWhereUniqueInputSchema: z.ZodType<Prisma.RelationWhereUniqueInput> = z.union([
  z.object({
    id: z.cuid(),
    characterAId_characterBId: z.lazy(() => RelationCharacterAIdCharacterBIdCompoundUniqueInputSchema)
  }),
  z.object({
    id: z.cuid()
  }),
  z.object({
    characterAId_characterBId: z.lazy(() => RelationCharacterAIdCharacterBIdCompoundUniqueInputSchema)
  })
])
  .and(z.strictObject({
    id: z.cuid().optional(),
    characterAId_characterBId: z.lazy(() => RelationCharacterAIdCharacterBIdCompoundUniqueInputSchema).optional(),
    AND: z.union([z.lazy(() => RelationWhereInputSchema), z.lazy(() => RelationWhereInputSchema).array()]).optional(),
    OR: z.lazy(() => RelationWhereInputSchema).array().optional(),
    NOT: z.union([z.lazy(() => RelationWhereInputSchema), z.lazy(() => RelationWhereInputSchema).array()]).optional(),
    characterAId: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
    characterBId: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
    createdAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
    updatedAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
    description: z.union([z.lazy(() => StringNullableFilterSchema), z.string()]).optional().nullable(),
    relationType: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
    characterA: z.union([z.lazy(() => CharacterScalarRelationFilterSchema), z.lazy(() => CharacterWhereInputSchema)]).optional(),
    characterB: z.union([z.lazy(() => CharacterScalarRelationFilterSchema), z.lazy(() => CharacterWhereInputSchema)]).optional()
  }))

export const RelationOrderByWithAggregationInputSchema: z.ZodType<Prisma.RelationOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  characterAId: z.lazy(() => SortOrderSchema).optional(),
  characterBId: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  description: z.union([z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema)]).optional(),
  relationType: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => RelationCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => RelationMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => RelationMinOrderByAggregateInputSchema).optional()
})

export const RelationScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.RelationScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([z.lazy(() => RelationScalarWhereWithAggregatesInputSchema), z.lazy(() => RelationScalarWhereWithAggregatesInputSchema).array()]).optional(),
  OR: z.lazy(() => RelationScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([z.lazy(() => RelationScalarWhereWithAggregatesInputSchema), z.lazy(() => RelationScalarWhereWithAggregatesInputSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringWithAggregatesFilterSchema), z.string()]).optional(),
  characterAId: z.union([z.lazy(() => StringWithAggregatesFilterSchema), z.string()]).optional(),
  characterBId: z.union([z.lazy(() => StringWithAggregatesFilterSchema), z.string()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date()]).optional(),
  description: z.union([z.lazy(() => StringNullableWithAggregatesFilterSchema), z.string()]).optional().nullable(),
  relationType: z.union([z.lazy(() => StringWithAggregatesFilterSchema), z.string()]).optional()
})

export const CharacterSetCreateInputSchema: z.ZodType<Prisma.CharacterSetCreateInput> = z.strictObject({
  id: z.cuid().optional(),
  name: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  characters: z.lazy(() => CharacterCreateNestedManyWithoutCharacterSetInputSchema).optional()
})

export const CharacterSetUncheckedCreateInputSchema: z.ZodType<Prisma.CharacterSetUncheckedCreateInput> = z.strictObject({
  id: z.cuid().optional(),
  name: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  characters: z.lazy(() => CharacterUncheckedCreateNestedManyWithoutCharacterSetInputSchema).optional()
})

export const CharacterSetUpdateInputSchema: z.ZodType<Prisma.CharacterSetUpdateInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  characters: z.lazy(() => CharacterUpdateManyWithoutCharacterSetNestedInputSchema).optional()
})

export const CharacterSetUncheckedUpdateInputSchema: z.ZodType<Prisma.CharacterSetUncheckedUpdateInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  characters: z.lazy(() => CharacterUncheckedUpdateManyWithoutCharacterSetNestedInputSchema).optional()
})

export const CharacterSetCreateManyInputSchema: z.ZodType<Prisma.CharacterSetCreateManyInput> = z.strictObject({
  id: z.cuid().optional(),
  name: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional()
})

export const CharacterSetUpdateManyMutationInputSchema: z.ZodType<Prisma.CharacterSetUpdateManyMutationInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional()
})

export const CharacterSetUncheckedUpdateManyInputSchema: z.ZodType<Prisma.CharacterSetUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional()
})

export const CharacterCreateInputSchema: z.ZodType<Prisma.CharacterCreateInput> = z.strictObject({
  id: z.cuid().optional(),
  name: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  relationsAsA: z.lazy(() => RelationCreateNestedManyWithoutCharacterAInputSchema).optional(),
  relationsAsB: z.lazy(() => RelationCreateNestedManyWithoutCharacterBInputSchema).optional(),
  equipments: z.lazy(() => EquipmentCreateNestedManyWithoutCharactersInputSchema).optional(),
  skills: z.lazy(() => SkillCreateNestedManyWithoutCharactersInputSchema).optional(),
  characterSet: z.lazy(() => CharacterSetCreateNestedOneWithoutCharactersInputSchema).optional()
})

export const CharacterUncheckedCreateInputSchema: z.ZodType<Prisma.CharacterUncheckedCreateInput> = z.strictObject({
  id: z.cuid().optional(),
  characterSetId: z.string(),
  name: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  relationsAsA: z.lazy(() => RelationUncheckedCreateNestedManyWithoutCharacterAInputSchema).optional(),
  relationsAsB: z.lazy(() => RelationUncheckedCreateNestedManyWithoutCharacterBInputSchema).optional(),
  equipments: z.lazy(() => EquipmentUncheckedCreateNestedManyWithoutCharactersInputSchema).optional(),
  skills: z.lazy(() => SkillUncheckedCreateNestedManyWithoutCharactersInputSchema).optional()
})

export const CharacterUpdateInputSchema: z.ZodType<Prisma.CharacterUpdateInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  relationsAsA: z.lazy(() => RelationUpdateManyWithoutCharacterANestedInputSchema).optional(),
  relationsAsB: z.lazy(() => RelationUpdateManyWithoutCharacterBNestedInputSchema).optional(),
  equipments: z.lazy(() => EquipmentUpdateManyWithoutCharactersNestedInputSchema).optional(),
  skills: z.lazy(() => SkillUpdateManyWithoutCharactersNestedInputSchema).optional(),
  characterSet: z.lazy(() => CharacterSetUpdateOneWithoutCharactersNestedInputSchema).optional()
})

export const CharacterUncheckedUpdateInputSchema: z.ZodType<Prisma.CharacterUncheckedUpdateInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  characterSetId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  relationsAsA: z.lazy(() => RelationUncheckedUpdateManyWithoutCharacterANestedInputSchema).optional(),
  relationsAsB: z.lazy(() => RelationUncheckedUpdateManyWithoutCharacterBNestedInputSchema).optional(),
  equipments: z.lazy(() => EquipmentUncheckedUpdateManyWithoutCharactersNestedInputSchema).optional(),
  skills: z.lazy(() => SkillUncheckedUpdateManyWithoutCharactersNestedInputSchema).optional()
})

export const CharacterCreateManyInputSchema: z.ZodType<Prisma.CharacterCreateManyInput> = z.strictObject({
  id: z.cuid().optional(),
  characterSetId: z.string(),
  name: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional()
})

export const CharacterUpdateManyMutationInputSchema: z.ZodType<Prisma.CharacterUpdateManyMutationInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional()
})

export const CharacterUncheckedUpdateManyInputSchema: z.ZodType<Prisma.CharacterUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  characterSetId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional()
})

export const EquipmentCreateInputSchema: z.ZodType<Prisma.EquipmentCreateInput> = z.strictObject({
  id: z.cuid().optional(),
  name: z.string(),
  type: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  characters: z.lazy(() => CharacterCreateNestedManyWithoutEquipmentsInputSchema).optional()
})

export const EquipmentUncheckedCreateInputSchema: z.ZodType<Prisma.EquipmentUncheckedCreateInput> = z.strictObject({
  id: z.cuid().optional(),
  name: z.string(),
  type: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  characters: z.lazy(() => CharacterUncheckedCreateNestedManyWithoutEquipmentsInputSchema).optional()
})

export const EquipmentUpdateInputSchema: z.ZodType<Prisma.EquipmentUpdateInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  type: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  characters: z.lazy(() => CharacterUpdateManyWithoutEquipmentsNestedInputSchema).optional()
})

export const EquipmentUncheckedUpdateInputSchema: z.ZodType<Prisma.EquipmentUncheckedUpdateInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  type: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  characters: z.lazy(() => CharacterUncheckedUpdateManyWithoutEquipmentsNestedInputSchema).optional()
})

export const EquipmentCreateManyInputSchema: z.ZodType<Prisma.EquipmentCreateManyInput> = z.strictObject({
  id: z.cuid().optional(),
  name: z.string(),
  type: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional()
})

export const EquipmentUpdateManyMutationInputSchema: z.ZodType<Prisma.EquipmentUpdateManyMutationInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  type: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional()
})

export const EquipmentUncheckedUpdateManyInputSchema: z.ZodType<Prisma.EquipmentUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  type: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional()
})

export const SkillCreateInputSchema: z.ZodType<Prisma.SkillCreateInput> = z.strictObject({
  id: z.cuid().optional(),
  name: z.string(),
  level: z.number().int(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  characters: z.lazy(() => CharacterCreateNestedManyWithoutSkillsInputSchema).optional()
})

export const SkillUncheckedCreateInputSchema: z.ZodType<Prisma.SkillUncheckedCreateInput> = z.strictObject({
  id: z.cuid().optional(),
  name: z.string(),
  level: z.number().int(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  characters: z.lazy(() => CharacterUncheckedCreateNestedManyWithoutSkillsInputSchema).optional()
})

export const SkillUpdateInputSchema: z.ZodType<Prisma.SkillUpdateInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  level: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  characters: z.lazy(() => CharacterUpdateManyWithoutSkillsNestedInputSchema).optional()
})

export const SkillUncheckedUpdateInputSchema: z.ZodType<Prisma.SkillUncheckedUpdateInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  level: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  characters: z.lazy(() => CharacterUncheckedUpdateManyWithoutSkillsNestedInputSchema).optional()
})

export const SkillCreateManyInputSchema: z.ZodType<Prisma.SkillCreateManyInput> = z.strictObject({
  id: z.cuid().optional(),
  name: z.string(),
  level: z.number().int(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional()
})

export const SkillUpdateManyMutationInputSchema: z.ZodType<Prisma.SkillUpdateManyMutationInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  level: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional()
})

export const SkillUncheckedUpdateManyInputSchema: z.ZodType<Prisma.SkillUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  level: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional()
})

export const RelationCreateInputSchema: z.ZodType<Prisma.RelationCreateInput> = z.strictObject({
  id: z.cuid().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  description: z.string().optional().nullable(),
  relationType: z.string(),
  characterA: z.lazy(() => CharacterCreateNestedOneWithoutRelationsAsAInputSchema),
  characterB: z.lazy(() => CharacterCreateNestedOneWithoutRelationsAsBInputSchema)
})

export const RelationUncheckedCreateInputSchema: z.ZodType<Prisma.RelationUncheckedCreateInput> = z.strictObject({
  id: z.cuid().optional(),
  characterAId: z.string(),
  characterBId: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  description: z.string().optional().nullable(),
  relationType: z.string()
})

export const RelationUpdateInputSchema: z.ZodType<Prisma.RelationUpdateInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputSchema)]).optional().nullable(),
  relationType: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  characterA: z.lazy(() => CharacterUpdateOneRequiredWithoutRelationsAsANestedInputSchema).optional(),
  characterB: z.lazy(() => CharacterUpdateOneRequiredWithoutRelationsAsBNestedInputSchema).optional()
})

export const RelationUncheckedUpdateInputSchema: z.ZodType<Prisma.RelationUncheckedUpdateInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  characterAId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  characterBId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputSchema)]).optional().nullable(),
  relationType: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional()
})

export const RelationCreateManyInputSchema: z.ZodType<Prisma.RelationCreateManyInput> = z.strictObject({
  id: z.cuid().optional(),
  characterAId: z.string(),
  characterBId: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  description: z.string().optional().nullable(),
  relationType: z.string()
})

export const RelationUpdateManyMutationInputSchema: z.ZodType<Prisma.RelationUpdateManyMutationInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputSchema)]).optional().nullable(),
  relationType: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional()
})

export const RelationUncheckedUpdateManyInputSchema: z.ZodType<Prisma.RelationUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  characterAId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  characterBId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputSchema)]).optional().nullable(),
  relationType: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional()
})

export const StringFilterSchema: z.ZodType<Prisma.StringFilter> = z.strictObject({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  not: z.union([z.string(), z.lazy(() => NestedStringFilterSchema)]).optional()
})

export const DateTimeFilterSchema: z.ZodType<Prisma.DateTimeFilter> = z.strictObject({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([z.coerce.date(), z.lazy(() => NestedDateTimeFilterSchema)]).optional()
})

export const CharacterListRelationFilterSchema: z.ZodType<Prisma.CharacterListRelationFilter> = z.strictObject({
  every: z.lazy(() => CharacterWhereInputSchema).optional(),
  some: z.lazy(() => CharacterWhereInputSchema).optional(),
  none: z.lazy(() => CharacterWhereInputSchema).optional()
})

export const CharacterOrderByRelationAggregateInputSchema: z.ZodType<Prisma.CharacterOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional()
})

export const CharacterSetCountOrderByAggregateInputSchema: z.ZodType<Prisma.CharacterSetCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
})

export const CharacterSetMaxOrderByAggregateInputSchema: z.ZodType<Prisma.CharacterSetMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
})

export const CharacterSetMinOrderByAggregateInputSchema: z.ZodType<Prisma.CharacterSetMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
})

export const StringWithAggregatesFilterSchema: z.ZodType<Prisma.StringWithAggregatesFilter> = z.strictObject({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  not: z.union([z.string(), z.lazy(() => NestedStringWithAggregatesFilterSchema)]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedStringFilterSchema).optional(),
  _max: z.lazy(() => NestedStringFilterSchema).optional()
})

export const DateTimeWithAggregatesFilterSchema: z.ZodType<Prisma.DateTimeWithAggregatesFilter> = z.strictObject({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([z.coerce.date(), z.lazy(() => NestedDateTimeWithAggregatesFilterSchema)]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedDateTimeFilterSchema).optional(),
  _max: z.lazy(() => NestedDateTimeFilterSchema).optional()
})

export const RelationListRelationFilterSchema: z.ZodType<Prisma.RelationListRelationFilter> = z.strictObject({
  every: z.lazy(() => RelationWhereInputSchema).optional(),
  some: z.lazy(() => RelationWhereInputSchema).optional(),
  none: z.lazy(() => RelationWhereInputSchema).optional()
})

export const EquipmentListRelationFilterSchema: z.ZodType<Prisma.EquipmentListRelationFilter> = z.strictObject({
  every: z.lazy(() => EquipmentWhereInputSchema).optional(),
  some: z.lazy(() => EquipmentWhereInputSchema).optional(),
  none: z.lazy(() => EquipmentWhereInputSchema).optional()
})

export const SkillListRelationFilterSchema: z.ZodType<Prisma.SkillListRelationFilter> = z.strictObject({
  every: z.lazy(() => SkillWhereInputSchema).optional(),
  some: z.lazy(() => SkillWhereInputSchema).optional(),
  none: z.lazy(() => SkillWhereInputSchema).optional()
})

export const CharacterSetNullableScalarRelationFilterSchema: z.ZodType<Prisma.CharacterSetNullableScalarRelationFilter> = z.strictObject({
  is: z.lazy(() => CharacterSetWhereInputSchema).optional().nullable(),
  isNot: z.lazy(() => CharacterSetWhereInputSchema).optional().nullable()
})

export const RelationOrderByRelationAggregateInputSchema: z.ZodType<Prisma.RelationOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional()
})

export const EquipmentOrderByRelationAggregateInputSchema: z.ZodType<Prisma.EquipmentOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional()
})

export const SkillOrderByRelationAggregateInputSchema: z.ZodType<Prisma.SkillOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional()
})

export const CharacterCountOrderByAggregateInputSchema: z.ZodType<Prisma.CharacterCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  characterSetId: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
})

export const CharacterMaxOrderByAggregateInputSchema: z.ZodType<Prisma.CharacterMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  characterSetId: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
})

export const CharacterMinOrderByAggregateInputSchema: z.ZodType<Prisma.CharacterMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  characterSetId: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
})

export const EquipmentCountOrderByAggregateInputSchema: z.ZodType<Prisma.EquipmentCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  type: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
})

export const EquipmentMaxOrderByAggregateInputSchema: z.ZodType<Prisma.EquipmentMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  type: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
})

export const EquipmentMinOrderByAggregateInputSchema: z.ZodType<Prisma.EquipmentMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  type: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
})

export const IntFilterSchema: z.ZodType<Prisma.IntFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([z.number(), z.lazy(() => NestedIntFilterSchema)]).optional()
})

export const SkillCountOrderByAggregateInputSchema: z.ZodType<Prisma.SkillCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  level: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
})

export const SkillAvgOrderByAggregateInputSchema: z.ZodType<Prisma.SkillAvgOrderByAggregateInput> = z.strictObject({
  level: z.lazy(() => SortOrderSchema).optional()
})

export const SkillMaxOrderByAggregateInputSchema: z.ZodType<Prisma.SkillMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  level: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
})

export const SkillMinOrderByAggregateInputSchema: z.ZodType<Prisma.SkillMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  level: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
})

export const SkillSumOrderByAggregateInputSchema: z.ZodType<Prisma.SkillSumOrderByAggregateInput> = z.strictObject({
  level: z.lazy(() => SortOrderSchema).optional()
})

export const IntWithAggregatesFilterSchema: z.ZodType<Prisma.IntWithAggregatesFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([z.number(), z.lazy(() => NestedIntWithAggregatesFilterSchema)]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _avg: z.lazy(() => NestedFloatFilterSchema).optional(),
  _sum: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedIntFilterSchema).optional(),
  _max: z.lazy(() => NestedIntFilterSchema).optional()
})

export const StringNullableFilterSchema: z.ZodType<Prisma.StringNullableFilter> = z.strictObject({
  equals: z.string().optional().nullable(),
  in: z.string().array().optional().nullable(),
  notIn: z.string().array().optional().nullable(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  not: z.union([z.string(), z.lazy(() => NestedStringNullableFilterSchema)]).optional().nullable()
})

export const CharacterScalarRelationFilterSchema: z.ZodType<Prisma.CharacterScalarRelationFilter> = z.strictObject({
  is: z.lazy(() => CharacterWhereInputSchema).optional(),
  isNot: z.lazy(() => CharacterWhereInputSchema).optional()
})

export const SortOrderInputSchema: z.ZodType<Prisma.SortOrderInput> = z.strictObject({
  sort: z.lazy(() => SortOrderSchema),
  nulls: z.lazy(() => NullsOrderSchema).optional()
})

export const RelationCharacterAIdCharacterBIdCompoundUniqueInputSchema: z.ZodType<Prisma.RelationCharacterAIdCharacterBIdCompoundUniqueInput> = z.strictObject({
  characterAId: z.string(),
  characterBId: z.string()
})

export const RelationCountOrderByAggregateInputSchema: z.ZodType<Prisma.RelationCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  characterAId: z.lazy(() => SortOrderSchema).optional(),
  characterBId: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  relationType: z.lazy(() => SortOrderSchema).optional()
})

export const RelationMaxOrderByAggregateInputSchema: z.ZodType<Prisma.RelationMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  characterAId: z.lazy(() => SortOrderSchema).optional(),
  characterBId: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  relationType: z.lazy(() => SortOrderSchema).optional()
})

export const RelationMinOrderByAggregateInputSchema: z.ZodType<Prisma.RelationMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  characterAId: z.lazy(() => SortOrderSchema).optional(),
  characterBId: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  relationType: z.lazy(() => SortOrderSchema).optional()
})

export const StringNullableWithAggregatesFilterSchema: z.ZodType<Prisma.StringNullableWithAggregatesFilter> = z.strictObject({
  equals: z.string().optional().nullable(),
  in: z.string().array().optional().nullable(),
  notIn: z.string().array().optional().nullable(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  not: z.union([z.string(), z.lazy(() => NestedStringNullableWithAggregatesFilterSchema)]).optional().nullable(),
  _count: z.lazy(() => NestedIntNullableFilterSchema).optional(),
  _min: z.lazy(() => NestedStringNullableFilterSchema).optional(),
  _max: z.lazy(() => NestedStringNullableFilterSchema).optional()
})

export const CharacterCreateNestedManyWithoutCharacterSetInputSchema: z.ZodType<Prisma.CharacterCreateNestedManyWithoutCharacterSetInput> = z.strictObject({
  create: z.union([z.lazy(() => CharacterCreateWithoutCharacterSetInputSchema), z.lazy(() => CharacterCreateWithoutCharacterSetInputSchema).array(), z.lazy(() => CharacterUncheckedCreateWithoutCharacterSetInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutCharacterSetInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => CharacterCreateOrConnectWithoutCharacterSetInputSchema), z.lazy(() => CharacterCreateOrConnectWithoutCharacterSetInputSchema).array()]).optional(),
  createMany: z.lazy(() => CharacterCreateManyCharacterSetInputEnvelopeSchema).optional(),
  connect: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional()
})

export const CharacterUncheckedCreateNestedManyWithoutCharacterSetInputSchema: z.ZodType<Prisma.CharacterUncheckedCreateNestedManyWithoutCharacterSetInput> = z.strictObject({
  create: z.union([z.lazy(() => CharacterCreateWithoutCharacterSetInputSchema), z.lazy(() => CharacterCreateWithoutCharacterSetInputSchema).array(), z.lazy(() => CharacterUncheckedCreateWithoutCharacterSetInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutCharacterSetInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => CharacterCreateOrConnectWithoutCharacterSetInputSchema), z.lazy(() => CharacterCreateOrConnectWithoutCharacterSetInputSchema).array()]).optional(),
  createMany: z.lazy(() => CharacterCreateManyCharacterSetInputEnvelopeSchema).optional(),
  connect: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional()
})

export const StringFieldUpdateOperationsInputSchema: z.ZodType<Prisma.StringFieldUpdateOperationsInput> = z.strictObject({
  set: z.string().optional()
})

export const DateTimeFieldUpdateOperationsInputSchema: z.ZodType<Prisma.DateTimeFieldUpdateOperationsInput> = z.strictObject({
  set: z.coerce.date().optional()
})

export const CharacterUpdateManyWithoutCharacterSetNestedInputSchema: z.ZodType<Prisma.CharacterUpdateManyWithoutCharacterSetNestedInput> = z.strictObject({
  create: z.union([z.lazy(() => CharacterCreateWithoutCharacterSetInputSchema), z.lazy(() => CharacterCreateWithoutCharacterSetInputSchema).array(), z.lazy(() => CharacterUncheckedCreateWithoutCharacterSetInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutCharacterSetInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => CharacterCreateOrConnectWithoutCharacterSetInputSchema), z.lazy(() => CharacterCreateOrConnectWithoutCharacterSetInputSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => CharacterUpsertWithWhereUniqueWithoutCharacterSetInputSchema), z.lazy(() => CharacterUpsertWithWhereUniqueWithoutCharacterSetInputSchema).array()]).optional(),
  createMany: z.lazy(() => CharacterCreateManyCharacterSetInputEnvelopeSchema).optional(),
  set: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  delete: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  connect: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  update: z.union([z.lazy(() => CharacterUpdateWithWhereUniqueWithoutCharacterSetInputSchema), z.lazy(() => CharacterUpdateWithWhereUniqueWithoutCharacterSetInputSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => CharacterUpdateManyWithWhereWithoutCharacterSetInputSchema), z.lazy(() => CharacterUpdateManyWithWhereWithoutCharacterSetInputSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => CharacterScalarWhereInputSchema), z.lazy(() => CharacterScalarWhereInputSchema).array()]).optional()
})

export const CharacterUncheckedUpdateManyWithoutCharacterSetNestedInputSchema: z.ZodType<Prisma.CharacterUncheckedUpdateManyWithoutCharacterSetNestedInput> = z.strictObject({
  create: z.union([z.lazy(() => CharacterCreateWithoutCharacterSetInputSchema), z.lazy(() => CharacterCreateWithoutCharacterSetInputSchema).array(), z.lazy(() => CharacterUncheckedCreateWithoutCharacterSetInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutCharacterSetInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => CharacterCreateOrConnectWithoutCharacterSetInputSchema), z.lazy(() => CharacterCreateOrConnectWithoutCharacterSetInputSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => CharacterUpsertWithWhereUniqueWithoutCharacterSetInputSchema), z.lazy(() => CharacterUpsertWithWhereUniqueWithoutCharacterSetInputSchema).array()]).optional(),
  createMany: z.lazy(() => CharacterCreateManyCharacterSetInputEnvelopeSchema).optional(),
  set: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  delete: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  connect: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  update: z.union([z.lazy(() => CharacterUpdateWithWhereUniqueWithoutCharacterSetInputSchema), z.lazy(() => CharacterUpdateWithWhereUniqueWithoutCharacterSetInputSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => CharacterUpdateManyWithWhereWithoutCharacterSetInputSchema), z.lazy(() => CharacterUpdateManyWithWhereWithoutCharacterSetInputSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => CharacterScalarWhereInputSchema), z.lazy(() => CharacterScalarWhereInputSchema).array()]).optional()
})

export const RelationCreateNestedManyWithoutCharacterAInputSchema: z.ZodType<Prisma.RelationCreateNestedManyWithoutCharacterAInput> = z.strictObject({
  create: z.union([z.lazy(() => RelationCreateWithoutCharacterAInputSchema), z.lazy(() => RelationCreateWithoutCharacterAInputSchema).array(), z.lazy(() => RelationUncheckedCreateWithoutCharacterAInputSchema), z.lazy(() => RelationUncheckedCreateWithoutCharacterAInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => RelationCreateOrConnectWithoutCharacterAInputSchema), z.lazy(() => RelationCreateOrConnectWithoutCharacterAInputSchema).array()]).optional(),
  createMany: z.lazy(() => RelationCreateManyCharacterAInputEnvelopeSchema).optional(),
  connect: z.union([z.lazy(() => RelationWhereUniqueInputSchema), z.lazy(() => RelationWhereUniqueInputSchema).array()]).optional()
})

export const RelationCreateNestedManyWithoutCharacterBInputSchema: z.ZodType<Prisma.RelationCreateNestedManyWithoutCharacterBInput> = z.strictObject({
  create: z.union([z.lazy(() => RelationCreateWithoutCharacterBInputSchema), z.lazy(() => RelationCreateWithoutCharacterBInputSchema).array(), z.lazy(() => RelationUncheckedCreateWithoutCharacterBInputSchema), z.lazy(() => RelationUncheckedCreateWithoutCharacterBInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => RelationCreateOrConnectWithoutCharacterBInputSchema), z.lazy(() => RelationCreateOrConnectWithoutCharacterBInputSchema).array()]).optional(),
  createMany: z.lazy(() => RelationCreateManyCharacterBInputEnvelopeSchema).optional(),
  connect: z.union([z.lazy(() => RelationWhereUniqueInputSchema), z.lazy(() => RelationWhereUniqueInputSchema).array()]).optional()
})

export const EquipmentCreateNestedManyWithoutCharactersInputSchema: z.ZodType<Prisma.EquipmentCreateNestedManyWithoutCharactersInput> = z.strictObject({
  create: z.union([z.lazy(() => EquipmentCreateWithoutCharactersInputSchema), z.lazy(() => EquipmentCreateWithoutCharactersInputSchema).array(), z.lazy(() => EquipmentUncheckedCreateWithoutCharactersInputSchema), z.lazy(() => EquipmentUncheckedCreateWithoutCharactersInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => EquipmentCreateOrConnectWithoutCharactersInputSchema), z.lazy(() => EquipmentCreateOrConnectWithoutCharactersInputSchema).array()]).optional(),
  connect: z.union([z.lazy(() => EquipmentWhereUniqueInputSchema), z.lazy(() => EquipmentWhereUniqueInputSchema).array()]).optional()
})

export const SkillCreateNestedManyWithoutCharactersInputSchema: z.ZodType<Prisma.SkillCreateNestedManyWithoutCharactersInput> = z.strictObject({
  create: z.union([z.lazy(() => SkillCreateWithoutCharactersInputSchema), z.lazy(() => SkillCreateWithoutCharactersInputSchema).array(), z.lazy(() => SkillUncheckedCreateWithoutCharactersInputSchema), z.lazy(() => SkillUncheckedCreateWithoutCharactersInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => SkillCreateOrConnectWithoutCharactersInputSchema), z.lazy(() => SkillCreateOrConnectWithoutCharactersInputSchema).array()]).optional(),
  connect: z.union([z.lazy(() => SkillWhereUniqueInputSchema), z.lazy(() => SkillWhereUniqueInputSchema).array()]).optional()
})

export const CharacterSetCreateNestedOneWithoutCharactersInputSchema: z.ZodType<Prisma.CharacterSetCreateNestedOneWithoutCharactersInput> = z.strictObject({
  create: z.union([z.lazy(() => CharacterSetCreateWithoutCharactersInputSchema), z.lazy(() => CharacterSetUncheckedCreateWithoutCharactersInputSchema)]).optional(),
  connectOrCreate: z.lazy(() => CharacterSetCreateOrConnectWithoutCharactersInputSchema).optional(),
  connect: z.lazy(() => CharacterSetWhereUniqueInputSchema).optional()
})

export const RelationUncheckedCreateNestedManyWithoutCharacterAInputSchema: z.ZodType<Prisma.RelationUncheckedCreateNestedManyWithoutCharacterAInput> = z.strictObject({
  create: z.union([z.lazy(() => RelationCreateWithoutCharacterAInputSchema), z.lazy(() => RelationCreateWithoutCharacterAInputSchema).array(), z.lazy(() => RelationUncheckedCreateWithoutCharacterAInputSchema), z.lazy(() => RelationUncheckedCreateWithoutCharacterAInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => RelationCreateOrConnectWithoutCharacterAInputSchema), z.lazy(() => RelationCreateOrConnectWithoutCharacterAInputSchema).array()]).optional(),
  createMany: z.lazy(() => RelationCreateManyCharacterAInputEnvelopeSchema).optional(),
  connect: z.union([z.lazy(() => RelationWhereUniqueInputSchema), z.lazy(() => RelationWhereUniqueInputSchema).array()]).optional()
})

export const RelationUncheckedCreateNestedManyWithoutCharacterBInputSchema: z.ZodType<Prisma.RelationUncheckedCreateNestedManyWithoutCharacterBInput> = z.strictObject({
  create: z.union([z.lazy(() => RelationCreateWithoutCharacterBInputSchema), z.lazy(() => RelationCreateWithoutCharacterBInputSchema).array(), z.lazy(() => RelationUncheckedCreateWithoutCharacterBInputSchema), z.lazy(() => RelationUncheckedCreateWithoutCharacterBInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => RelationCreateOrConnectWithoutCharacterBInputSchema), z.lazy(() => RelationCreateOrConnectWithoutCharacterBInputSchema).array()]).optional(),
  createMany: z.lazy(() => RelationCreateManyCharacterBInputEnvelopeSchema).optional(),
  connect: z.union([z.lazy(() => RelationWhereUniqueInputSchema), z.lazy(() => RelationWhereUniqueInputSchema).array()]).optional()
})

export const EquipmentUncheckedCreateNestedManyWithoutCharactersInputSchema: z.ZodType<Prisma.EquipmentUncheckedCreateNestedManyWithoutCharactersInput> = z.strictObject({
  create: z.union([z.lazy(() => EquipmentCreateWithoutCharactersInputSchema), z.lazy(() => EquipmentCreateWithoutCharactersInputSchema).array(), z.lazy(() => EquipmentUncheckedCreateWithoutCharactersInputSchema), z.lazy(() => EquipmentUncheckedCreateWithoutCharactersInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => EquipmentCreateOrConnectWithoutCharactersInputSchema), z.lazy(() => EquipmentCreateOrConnectWithoutCharactersInputSchema).array()]).optional(),
  connect: z.union([z.lazy(() => EquipmentWhereUniqueInputSchema), z.lazy(() => EquipmentWhereUniqueInputSchema).array()]).optional()
})

export const SkillUncheckedCreateNestedManyWithoutCharactersInputSchema: z.ZodType<Prisma.SkillUncheckedCreateNestedManyWithoutCharactersInput> = z.strictObject({
  create: z.union([z.lazy(() => SkillCreateWithoutCharactersInputSchema), z.lazy(() => SkillCreateWithoutCharactersInputSchema).array(), z.lazy(() => SkillUncheckedCreateWithoutCharactersInputSchema), z.lazy(() => SkillUncheckedCreateWithoutCharactersInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => SkillCreateOrConnectWithoutCharactersInputSchema), z.lazy(() => SkillCreateOrConnectWithoutCharactersInputSchema).array()]).optional(),
  connect: z.union([z.lazy(() => SkillWhereUniqueInputSchema), z.lazy(() => SkillWhereUniqueInputSchema).array()]).optional()
})

export const RelationUpdateManyWithoutCharacterANestedInputSchema: z.ZodType<Prisma.RelationUpdateManyWithoutCharacterANestedInput> = z.strictObject({
  create: z.union([z.lazy(() => RelationCreateWithoutCharacterAInputSchema), z.lazy(() => RelationCreateWithoutCharacterAInputSchema).array(), z.lazy(() => RelationUncheckedCreateWithoutCharacterAInputSchema), z.lazy(() => RelationUncheckedCreateWithoutCharacterAInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => RelationCreateOrConnectWithoutCharacterAInputSchema), z.lazy(() => RelationCreateOrConnectWithoutCharacterAInputSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => RelationUpsertWithWhereUniqueWithoutCharacterAInputSchema), z.lazy(() => RelationUpsertWithWhereUniqueWithoutCharacterAInputSchema).array()]).optional(),
  createMany: z.lazy(() => RelationCreateManyCharacterAInputEnvelopeSchema).optional(),
  set: z.union([z.lazy(() => RelationWhereUniqueInputSchema), z.lazy(() => RelationWhereUniqueInputSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => RelationWhereUniqueInputSchema), z.lazy(() => RelationWhereUniqueInputSchema).array()]).optional(),
  delete: z.union([z.lazy(() => RelationWhereUniqueInputSchema), z.lazy(() => RelationWhereUniqueInputSchema).array()]).optional(),
  connect: z.union([z.lazy(() => RelationWhereUniqueInputSchema), z.lazy(() => RelationWhereUniqueInputSchema).array()]).optional(),
  update: z.union([z.lazy(() => RelationUpdateWithWhereUniqueWithoutCharacterAInputSchema), z.lazy(() => RelationUpdateWithWhereUniqueWithoutCharacterAInputSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => RelationUpdateManyWithWhereWithoutCharacterAInputSchema), z.lazy(() => RelationUpdateManyWithWhereWithoutCharacterAInputSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => RelationScalarWhereInputSchema), z.lazy(() => RelationScalarWhereInputSchema).array()]).optional()
})

export const RelationUpdateManyWithoutCharacterBNestedInputSchema: z.ZodType<Prisma.RelationUpdateManyWithoutCharacterBNestedInput> = z.strictObject({
  create: z.union([z.lazy(() => RelationCreateWithoutCharacterBInputSchema), z.lazy(() => RelationCreateWithoutCharacterBInputSchema).array(), z.lazy(() => RelationUncheckedCreateWithoutCharacterBInputSchema), z.lazy(() => RelationUncheckedCreateWithoutCharacterBInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => RelationCreateOrConnectWithoutCharacterBInputSchema), z.lazy(() => RelationCreateOrConnectWithoutCharacterBInputSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => RelationUpsertWithWhereUniqueWithoutCharacterBInputSchema), z.lazy(() => RelationUpsertWithWhereUniqueWithoutCharacterBInputSchema).array()]).optional(),
  createMany: z.lazy(() => RelationCreateManyCharacterBInputEnvelopeSchema).optional(),
  set: z.union([z.lazy(() => RelationWhereUniqueInputSchema), z.lazy(() => RelationWhereUniqueInputSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => RelationWhereUniqueInputSchema), z.lazy(() => RelationWhereUniqueInputSchema).array()]).optional(),
  delete: z.union([z.lazy(() => RelationWhereUniqueInputSchema), z.lazy(() => RelationWhereUniqueInputSchema).array()]).optional(),
  connect: z.union([z.lazy(() => RelationWhereUniqueInputSchema), z.lazy(() => RelationWhereUniqueInputSchema).array()]).optional(),
  update: z.union([z.lazy(() => RelationUpdateWithWhereUniqueWithoutCharacterBInputSchema), z.lazy(() => RelationUpdateWithWhereUniqueWithoutCharacterBInputSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => RelationUpdateManyWithWhereWithoutCharacterBInputSchema), z.lazy(() => RelationUpdateManyWithWhereWithoutCharacterBInputSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => RelationScalarWhereInputSchema), z.lazy(() => RelationScalarWhereInputSchema).array()]).optional()
})

export const EquipmentUpdateManyWithoutCharactersNestedInputSchema: z.ZodType<Prisma.EquipmentUpdateManyWithoutCharactersNestedInput> = z.strictObject({
  create: z.union([z.lazy(() => EquipmentCreateWithoutCharactersInputSchema), z.lazy(() => EquipmentCreateWithoutCharactersInputSchema).array(), z.lazy(() => EquipmentUncheckedCreateWithoutCharactersInputSchema), z.lazy(() => EquipmentUncheckedCreateWithoutCharactersInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => EquipmentCreateOrConnectWithoutCharactersInputSchema), z.lazy(() => EquipmentCreateOrConnectWithoutCharactersInputSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => EquipmentUpsertWithWhereUniqueWithoutCharactersInputSchema), z.lazy(() => EquipmentUpsertWithWhereUniqueWithoutCharactersInputSchema).array()]).optional(),
  set: z.union([z.lazy(() => EquipmentWhereUniqueInputSchema), z.lazy(() => EquipmentWhereUniqueInputSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => EquipmentWhereUniqueInputSchema), z.lazy(() => EquipmentWhereUniqueInputSchema).array()]).optional(),
  delete: z.union([z.lazy(() => EquipmentWhereUniqueInputSchema), z.lazy(() => EquipmentWhereUniqueInputSchema).array()]).optional(),
  connect: z.union([z.lazy(() => EquipmentWhereUniqueInputSchema), z.lazy(() => EquipmentWhereUniqueInputSchema).array()]).optional(),
  update: z.union([z.lazy(() => EquipmentUpdateWithWhereUniqueWithoutCharactersInputSchema), z.lazy(() => EquipmentUpdateWithWhereUniqueWithoutCharactersInputSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => EquipmentUpdateManyWithWhereWithoutCharactersInputSchema), z.lazy(() => EquipmentUpdateManyWithWhereWithoutCharactersInputSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => EquipmentScalarWhereInputSchema), z.lazy(() => EquipmentScalarWhereInputSchema).array()]).optional()
})

export const SkillUpdateManyWithoutCharactersNestedInputSchema: z.ZodType<Prisma.SkillUpdateManyWithoutCharactersNestedInput> = z.strictObject({
  create: z.union([z.lazy(() => SkillCreateWithoutCharactersInputSchema), z.lazy(() => SkillCreateWithoutCharactersInputSchema).array(), z.lazy(() => SkillUncheckedCreateWithoutCharactersInputSchema), z.lazy(() => SkillUncheckedCreateWithoutCharactersInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => SkillCreateOrConnectWithoutCharactersInputSchema), z.lazy(() => SkillCreateOrConnectWithoutCharactersInputSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => SkillUpsertWithWhereUniqueWithoutCharactersInputSchema), z.lazy(() => SkillUpsertWithWhereUniqueWithoutCharactersInputSchema).array()]).optional(),
  set: z.union([z.lazy(() => SkillWhereUniqueInputSchema), z.lazy(() => SkillWhereUniqueInputSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => SkillWhereUniqueInputSchema), z.lazy(() => SkillWhereUniqueInputSchema).array()]).optional(),
  delete: z.union([z.lazy(() => SkillWhereUniqueInputSchema), z.lazy(() => SkillWhereUniqueInputSchema).array()]).optional(),
  connect: z.union([z.lazy(() => SkillWhereUniqueInputSchema), z.lazy(() => SkillWhereUniqueInputSchema).array()]).optional(),
  update: z.union([z.lazy(() => SkillUpdateWithWhereUniqueWithoutCharactersInputSchema), z.lazy(() => SkillUpdateWithWhereUniqueWithoutCharactersInputSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => SkillUpdateManyWithWhereWithoutCharactersInputSchema), z.lazy(() => SkillUpdateManyWithWhereWithoutCharactersInputSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => SkillScalarWhereInputSchema), z.lazy(() => SkillScalarWhereInputSchema).array()]).optional()
})

export const CharacterSetUpdateOneWithoutCharactersNestedInputSchema: z.ZodType<Prisma.CharacterSetUpdateOneWithoutCharactersNestedInput> = z.strictObject({
  create: z.union([z.lazy(() => CharacterSetCreateWithoutCharactersInputSchema), z.lazy(() => CharacterSetUncheckedCreateWithoutCharactersInputSchema)]).optional(),
  connectOrCreate: z.lazy(() => CharacterSetCreateOrConnectWithoutCharactersInputSchema).optional(),
  upsert: z.lazy(() => CharacterSetUpsertWithoutCharactersInputSchema).optional(),
  disconnect: z.union([z.boolean(), z.lazy(() => CharacterSetWhereInputSchema)]).optional(),
  delete: z.union([z.boolean(), z.lazy(() => CharacterSetWhereInputSchema)]).optional(),
  connect: z.lazy(() => CharacterSetWhereUniqueInputSchema).optional(),
  update: z.union([z.lazy(() => CharacterSetUpdateToOneWithWhereWithoutCharactersInputSchema), z.lazy(() => CharacterSetUpdateWithoutCharactersInputSchema), z.lazy(() => CharacterSetUncheckedUpdateWithoutCharactersInputSchema)]).optional()
})

export const RelationUncheckedUpdateManyWithoutCharacterANestedInputSchema: z.ZodType<Prisma.RelationUncheckedUpdateManyWithoutCharacterANestedInput> = z.strictObject({
  create: z.union([z.lazy(() => RelationCreateWithoutCharacterAInputSchema), z.lazy(() => RelationCreateWithoutCharacterAInputSchema).array(), z.lazy(() => RelationUncheckedCreateWithoutCharacterAInputSchema), z.lazy(() => RelationUncheckedCreateWithoutCharacterAInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => RelationCreateOrConnectWithoutCharacterAInputSchema), z.lazy(() => RelationCreateOrConnectWithoutCharacterAInputSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => RelationUpsertWithWhereUniqueWithoutCharacterAInputSchema), z.lazy(() => RelationUpsertWithWhereUniqueWithoutCharacterAInputSchema).array()]).optional(),
  createMany: z.lazy(() => RelationCreateManyCharacterAInputEnvelopeSchema).optional(),
  set: z.union([z.lazy(() => RelationWhereUniqueInputSchema), z.lazy(() => RelationWhereUniqueInputSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => RelationWhereUniqueInputSchema), z.lazy(() => RelationWhereUniqueInputSchema).array()]).optional(),
  delete: z.union([z.lazy(() => RelationWhereUniqueInputSchema), z.lazy(() => RelationWhereUniqueInputSchema).array()]).optional(),
  connect: z.union([z.lazy(() => RelationWhereUniqueInputSchema), z.lazy(() => RelationWhereUniqueInputSchema).array()]).optional(),
  update: z.union([z.lazy(() => RelationUpdateWithWhereUniqueWithoutCharacterAInputSchema), z.lazy(() => RelationUpdateWithWhereUniqueWithoutCharacterAInputSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => RelationUpdateManyWithWhereWithoutCharacterAInputSchema), z.lazy(() => RelationUpdateManyWithWhereWithoutCharacterAInputSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => RelationScalarWhereInputSchema), z.lazy(() => RelationScalarWhereInputSchema).array()]).optional()
})

export const RelationUncheckedUpdateManyWithoutCharacterBNestedInputSchema: z.ZodType<Prisma.RelationUncheckedUpdateManyWithoutCharacterBNestedInput> = z.strictObject({
  create: z.union([z.lazy(() => RelationCreateWithoutCharacterBInputSchema), z.lazy(() => RelationCreateWithoutCharacterBInputSchema).array(), z.lazy(() => RelationUncheckedCreateWithoutCharacterBInputSchema), z.lazy(() => RelationUncheckedCreateWithoutCharacterBInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => RelationCreateOrConnectWithoutCharacterBInputSchema), z.lazy(() => RelationCreateOrConnectWithoutCharacterBInputSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => RelationUpsertWithWhereUniqueWithoutCharacterBInputSchema), z.lazy(() => RelationUpsertWithWhereUniqueWithoutCharacterBInputSchema).array()]).optional(),
  createMany: z.lazy(() => RelationCreateManyCharacterBInputEnvelopeSchema).optional(),
  set: z.union([z.lazy(() => RelationWhereUniqueInputSchema), z.lazy(() => RelationWhereUniqueInputSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => RelationWhereUniqueInputSchema), z.lazy(() => RelationWhereUniqueInputSchema).array()]).optional(),
  delete: z.union([z.lazy(() => RelationWhereUniqueInputSchema), z.lazy(() => RelationWhereUniqueInputSchema).array()]).optional(),
  connect: z.union([z.lazy(() => RelationWhereUniqueInputSchema), z.lazy(() => RelationWhereUniqueInputSchema).array()]).optional(),
  update: z.union([z.lazy(() => RelationUpdateWithWhereUniqueWithoutCharacterBInputSchema), z.lazy(() => RelationUpdateWithWhereUniqueWithoutCharacterBInputSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => RelationUpdateManyWithWhereWithoutCharacterBInputSchema), z.lazy(() => RelationUpdateManyWithWhereWithoutCharacterBInputSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => RelationScalarWhereInputSchema), z.lazy(() => RelationScalarWhereInputSchema).array()]).optional()
})

export const EquipmentUncheckedUpdateManyWithoutCharactersNestedInputSchema: z.ZodType<Prisma.EquipmentUncheckedUpdateManyWithoutCharactersNestedInput> = z.strictObject({
  create: z.union([z.lazy(() => EquipmentCreateWithoutCharactersInputSchema), z.lazy(() => EquipmentCreateWithoutCharactersInputSchema).array(), z.lazy(() => EquipmentUncheckedCreateWithoutCharactersInputSchema), z.lazy(() => EquipmentUncheckedCreateWithoutCharactersInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => EquipmentCreateOrConnectWithoutCharactersInputSchema), z.lazy(() => EquipmentCreateOrConnectWithoutCharactersInputSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => EquipmentUpsertWithWhereUniqueWithoutCharactersInputSchema), z.lazy(() => EquipmentUpsertWithWhereUniqueWithoutCharactersInputSchema).array()]).optional(),
  set: z.union([z.lazy(() => EquipmentWhereUniqueInputSchema), z.lazy(() => EquipmentWhereUniqueInputSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => EquipmentWhereUniqueInputSchema), z.lazy(() => EquipmentWhereUniqueInputSchema).array()]).optional(),
  delete: z.union([z.lazy(() => EquipmentWhereUniqueInputSchema), z.lazy(() => EquipmentWhereUniqueInputSchema).array()]).optional(),
  connect: z.union([z.lazy(() => EquipmentWhereUniqueInputSchema), z.lazy(() => EquipmentWhereUniqueInputSchema).array()]).optional(),
  update: z.union([z.lazy(() => EquipmentUpdateWithWhereUniqueWithoutCharactersInputSchema), z.lazy(() => EquipmentUpdateWithWhereUniqueWithoutCharactersInputSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => EquipmentUpdateManyWithWhereWithoutCharactersInputSchema), z.lazy(() => EquipmentUpdateManyWithWhereWithoutCharactersInputSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => EquipmentScalarWhereInputSchema), z.lazy(() => EquipmentScalarWhereInputSchema).array()]).optional()
})

export const SkillUncheckedUpdateManyWithoutCharactersNestedInputSchema: z.ZodType<Prisma.SkillUncheckedUpdateManyWithoutCharactersNestedInput> = z.strictObject({
  create: z.union([z.lazy(() => SkillCreateWithoutCharactersInputSchema), z.lazy(() => SkillCreateWithoutCharactersInputSchema).array(), z.lazy(() => SkillUncheckedCreateWithoutCharactersInputSchema), z.lazy(() => SkillUncheckedCreateWithoutCharactersInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => SkillCreateOrConnectWithoutCharactersInputSchema), z.lazy(() => SkillCreateOrConnectWithoutCharactersInputSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => SkillUpsertWithWhereUniqueWithoutCharactersInputSchema), z.lazy(() => SkillUpsertWithWhereUniqueWithoutCharactersInputSchema).array()]).optional(),
  set: z.union([z.lazy(() => SkillWhereUniqueInputSchema), z.lazy(() => SkillWhereUniqueInputSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => SkillWhereUniqueInputSchema), z.lazy(() => SkillWhereUniqueInputSchema).array()]).optional(),
  delete: z.union([z.lazy(() => SkillWhereUniqueInputSchema), z.lazy(() => SkillWhereUniqueInputSchema).array()]).optional(),
  connect: z.union([z.lazy(() => SkillWhereUniqueInputSchema), z.lazy(() => SkillWhereUniqueInputSchema).array()]).optional(),
  update: z.union([z.lazy(() => SkillUpdateWithWhereUniqueWithoutCharactersInputSchema), z.lazy(() => SkillUpdateWithWhereUniqueWithoutCharactersInputSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => SkillUpdateManyWithWhereWithoutCharactersInputSchema), z.lazy(() => SkillUpdateManyWithWhereWithoutCharactersInputSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => SkillScalarWhereInputSchema), z.lazy(() => SkillScalarWhereInputSchema).array()]).optional()
})

export const CharacterCreateNestedManyWithoutEquipmentsInputSchema: z.ZodType<Prisma.CharacterCreateNestedManyWithoutEquipmentsInput> = z.strictObject({
  create: z.union([z.lazy(() => CharacterCreateWithoutEquipmentsInputSchema), z.lazy(() => CharacterCreateWithoutEquipmentsInputSchema).array(), z.lazy(() => CharacterUncheckedCreateWithoutEquipmentsInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutEquipmentsInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => CharacterCreateOrConnectWithoutEquipmentsInputSchema), z.lazy(() => CharacterCreateOrConnectWithoutEquipmentsInputSchema).array()]).optional(),
  connect: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional()
})

export const CharacterUncheckedCreateNestedManyWithoutEquipmentsInputSchema: z.ZodType<Prisma.CharacterUncheckedCreateNestedManyWithoutEquipmentsInput> = z.strictObject({
  create: z.union([z.lazy(() => CharacterCreateWithoutEquipmentsInputSchema), z.lazy(() => CharacterCreateWithoutEquipmentsInputSchema).array(), z.lazy(() => CharacterUncheckedCreateWithoutEquipmentsInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutEquipmentsInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => CharacterCreateOrConnectWithoutEquipmentsInputSchema), z.lazy(() => CharacterCreateOrConnectWithoutEquipmentsInputSchema).array()]).optional(),
  connect: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional()
})

export const CharacterUpdateManyWithoutEquipmentsNestedInputSchema: z.ZodType<Prisma.CharacterUpdateManyWithoutEquipmentsNestedInput> = z.strictObject({
  create: z.union([z.lazy(() => CharacterCreateWithoutEquipmentsInputSchema), z.lazy(() => CharacterCreateWithoutEquipmentsInputSchema).array(), z.lazy(() => CharacterUncheckedCreateWithoutEquipmentsInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutEquipmentsInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => CharacterCreateOrConnectWithoutEquipmentsInputSchema), z.lazy(() => CharacterCreateOrConnectWithoutEquipmentsInputSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => CharacterUpsertWithWhereUniqueWithoutEquipmentsInputSchema), z.lazy(() => CharacterUpsertWithWhereUniqueWithoutEquipmentsInputSchema).array()]).optional(),
  set: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  delete: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  connect: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  update: z.union([z.lazy(() => CharacterUpdateWithWhereUniqueWithoutEquipmentsInputSchema), z.lazy(() => CharacterUpdateWithWhereUniqueWithoutEquipmentsInputSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => CharacterUpdateManyWithWhereWithoutEquipmentsInputSchema), z.lazy(() => CharacterUpdateManyWithWhereWithoutEquipmentsInputSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => CharacterScalarWhereInputSchema), z.lazy(() => CharacterScalarWhereInputSchema).array()]).optional()
})

export const CharacterUncheckedUpdateManyWithoutEquipmentsNestedInputSchema: z.ZodType<Prisma.CharacterUncheckedUpdateManyWithoutEquipmentsNestedInput> = z.strictObject({
  create: z.union([z.lazy(() => CharacterCreateWithoutEquipmentsInputSchema), z.lazy(() => CharacterCreateWithoutEquipmentsInputSchema).array(), z.lazy(() => CharacterUncheckedCreateWithoutEquipmentsInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutEquipmentsInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => CharacterCreateOrConnectWithoutEquipmentsInputSchema), z.lazy(() => CharacterCreateOrConnectWithoutEquipmentsInputSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => CharacterUpsertWithWhereUniqueWithoutEquipmentsInputSchema), z.lazy(() => CharacterUpsertWithWhereUniqueWithoutEquipmentsInputSchema).array()]).optional(),
  set: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  delete: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  connect: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  update: z.union([z.lazy(() => CharacterUpdateWithWhereUniqueWithoutEquipmentsInputSchema), z.lazy(() => CharacterUpdateWithWhereUniqueWithoutEquipmentsInputSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => CharacterUpdateManyWithWhereWithoutEquipmentsInputSchema), z.lazy(() => CharacterUpdateManyWithWhereWithoutEquipmentsInputSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => CharacterScalarWhereInputSchema), z.lazy(() => CharacterScalarWhereInputSchema).array()]).optional()
})

export const CharacterCreateNestedManyWithoutSkillsInputSchema: z.ZodType<Prisma.CharacterCreateNestedManyWithoutSkillsInput> = z.strictObject({
  create: z.union([z.lazy(() => CharacterCreateWithoutSkillsInputSchema), z.lazy(() => CharacterCreateWithoutSkillsInputSchema).array(), z.lazy(() => CharacterUncheckedCreateWithoutSkillsInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutSkillsInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => CharacterCreateOrConnectWithoutSkillsInputSchema), z.lazy(() => CharacterCreateOrConnectWithoutSkillsInputSchema).array()]).optional(),
  connect: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional()
})

export const CharacterUncheckedCreateNestedManyWithoutSkillsInputSchema: z.ZodType<Prisma.CharacterUncheckedCreateNestedManyWithoutSkillsInput> = z.strictObject({
  create: z.union([z.lazy(() => CharacterCreateWithoutSkillsInputSchema), z.lazy(() => CharacterCreateWithoutSkillsInputSchema).array(), z.lazy(() => CharacterUncheckedCreateWithoutSkillsInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutSkillsInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => CharacterCreateOrConnectWithoutSkillsInputSchema), z.lazy(() => CharacterCreateOrConnectWithoutSkillsInputSchema).array()]).optional(),
  connect: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional()
})

export const IntFieldUpdateOperationsInputSchema: z.ZodType<Prisma.IntFieldUpdateOperationsInput> = z.strictObject({
  set: z.number().optional(),
  increment: z.number().optional(),
  decrement: z.number().optional(),
  multiply: z.number().optional(),
  divide: z.number().optional()
})

export const CharacterUpdateManyWithoutSkillsNestedInputSchema: z.ZodType<Prisma.CharacterUpdateManyWithoutSkillsNestedInput> = z.strictObject({
  create: z.union([z.lazy(() => CharacterCreateWithoutSkillsInputSchema), z.lazy(() => CharacterCreateWithoutSkillsInputSchema).array(), z.lazy(() => CharacterUncheckedCreateWithoutSkillsInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutSkillsInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => CharacterCreateOrConnectWithoutSkillsInputSchema), z.lazy(() => CharacterCreateOrConnectWithoutSkillsInputSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => CharacterUpsertWithWhereUniqueWithoutSkillsInputSchema), z.lazy(() => CharacterUpsertWithWhereUniqueWithoutSkillsInputSchema).array()]).optional(),
  set: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  delete: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  connect: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  update: z.union([z.lazy(() => CharacterUpdateWithWhereUniqueWithoutSkillsInputSchema), z.lazy(() => CharacterUpdateWithWhereUniqueWithoutSkillsInputSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => CharacterUpdateManyWithWhereWithoutSkillsInputSchema), z.lazy(() => CharacterUpdateManyWithWhereWithoutSkillsInputSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => CharacterScalarWhereInputSchema), z.lazy(() => CharacterScalarWhereInputSchema).array()]).optional()
})

export const CharacterUncheckedUpdateManyWithoutSkillsNestedInputSchema: z.ZodType<Prisma.CharacterUncheckedUpdateManyWithoutSkillsNestedInput> = z.strictObject({
  create: z.union([z.lazy(() => CharacterCreateWithoutSkillsInputSchema), z.lazy(() => CharacterCreateWithoutSkillsInputSchema).array(), z.lazy(() => CharacterUncheckedCreateWithoutSkillsInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutSkillsInputSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => CharacterCreateOrConnectWithoutSkillsInputSchema), z.lazy(() => CharacterCreateOrConnectWithoutSkillsInputSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => CharacterUpsertWithWhereUniqueWithoutSkillsInputSchema), z.lazy(() => CharacterUpsertWithWhereUniqueWithoutSkillsInputSchema).array()]).optional(),
  set: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  delete: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  connect: z.union([z.lazy(() => CharacterWhereUniqueInputSchema), z.lazy(() => CharacterWhereUniqueInputSchema).array()]).optional(),
  update: z.union([z.lazy(() => CharacterUpdateWithWhereUniqueWithoutSkillsInputSchema), z.lazy(() => CharacterUpdateWithWhereUniqueWithoutSkillsInputSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => CharacterUpdateManyWithWhereWithoutSkillsInputSchema), z.lazy(() => CharacterUpdateManyWithWhereWithoutSkillsInputSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => CharacterScalarWhereInputSchema), z.lazy(() => CharacterScalarWhereInputSchema).array()]).optional()
})

export const CharacterCreateNestedOneWithoutRelationsAsAInputSchema: z.ZodType<Prisma.CharacterCreateNestedOneWithoutRelationsAsAInput> = z.strictObject({
  create: z.union([z.lazy(() => CharacterCreateWithoutRelationsAsAInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutRelationsAsAInputSchema)]).optional(),
  connectOrCreate: z.lazy(() => CharacterCreateOrConnectWithoutRelationsAsAInputSchema).optional(),
  connect: z.lazy(() => CharacterWhereUniqueInputSchema).optional()
})

export const CharacterCreateNestedOneWithoutRelationsAsBInputSchema: z.ZodType<Prisma.CharacterCreateNestedOneWithoutRelationsAsBInput> = z.strictObject({
  create: z.union([z.lazy(() => CharacterCreateWithoutRelationsAsBInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutRelationsAsBInputSchema)]).optional(),
  connectOrCreate: z.lazy(() => CharacterCreateOrConnectWithoutRelationsAsBInputSchema).optional(),
  connect: z.lazy(() => CharacterWhereUniqueInputSchema).optional()
})

export const NullableStringFieldUpdateOperationsInputSchema: z.ZodType<Prisma.NullableStringFieldUpdateOperationsInput> = z.strictObject({
  set: z.string().optional().nullable()
})

export const CharacterUpdateOneRequiredWithoutRelationsAsANestedInputSchema: z.ZodType<Prisma.CharacterUpdateOneRequiredWithoutRelationsAsANestedInput> = z.strictObject({
  create: z.union([z.lazy(() => CharacterCreateWithoutRelationsAsAInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutRelationsAsAInputSchema)]).optional(),
  connectOrCreate: z.lazy(() => CharacterCreateOrConnectWithoutRelationsAsAInputSchema).optional(),
  upsert: z.lazy(() => CharacterUpsertWithoutRelationsAsAInputSchema).optional(),
  connect: z.lazy(() => CharacterWhereUniqueInputSchema).optional(),
  update: z.union([z.lazy(() => CharacterUpdateToOneWithWhereWithoutRelationsAsAInputSchema), z.lazy(() => CharacterUpdateWithoutRelationsAsAInputSchema), z.lazy(() => CharacterUncheckedUpdateWithoutRelationsAsAInputSchema)]).optional()
})

export const CharacterUpdateOneRequiredWithoutRelationsAsBNestedInputSchema: z.ZodType<Prisma.CharacterUpdateOneRequiredWithoutRelationsAsBNestedInput> = z.strictObject({
  create: z.union([z.lazy(() => CharacterCreateWithoutRelationsAsBInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutRelationsAsBInputSchema)]).optional(),
  connectOrCreate: z.lazy(() => CharacterCreateOrConnectWithoutRelationsAsBInputSchema).optional(),
  upsert: z.lazy(() => CharacterUpsertWithoutRelationsAsBInputSchema).optional(),
  connect: z.lazy(() => CharacterWhereUniqueInputSchema).optional(),
  update: z.union([z.lazy(() => CharacterUpdateToOneWithWhereWithoutRelationsAsBInputSchema), z.lazy(() => CharacterUpdateWithoutRelationsAsBInputSchema), z.lazy(() => CharacterUncheckedUpdateWithoutRelationsAsBInputSchema)]).optional()
})

export const NestedStringFilterSchema: z.ZodType<Prisma.NestedStringFilter> = z.strictObject({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  not: z.union([z.string(), z.lazy(() => NestedStringFilterSchema)]).optional()
})

export const NestedDateTimeFilterSchema: z.ZodType<Prisma.NestedDateTimeFilter> = z.strictObject({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([z.coerce.date(), z.lazy(() => NestedDateTimeFilterSchema)]).optional()
})

export const NestedStringWithAggregatesFilterSchema: z.ZodType<Prisma.NestedStringWithAggregatesFilter> = z.strictObject({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  not: z.union([z.string(), z.lazy(() => NestedStringWithAggregatesFilterSchema)]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedStringFilterSchema).optional(),
  _max: z.lazy(() => NestedStringFilterSchema).optional()
})

export const NestedIntFilterSchema: z.ZodType<Prisma.NestedIntFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([z.number(), z.lazy(() => NestedIntFilterSchema)]).optional()
})

export const NestedDateTimeWithAggregatesFilterSchema: z.ZodType<Prisma.NestedDateTimeWithAggregatesFilter> = z.strictObject({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([z.coerce.date(), z.lazy(() => NestedDateTimeWithAggregatesFilterSchema)]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedDateTimeFilterSchema).optional(),
  _max: z.lazy(() => NestedDateTimeFilterSchema).optional()
})

export const NestedIntWithAggregatesFilterSchema: z.ZodType<Prisma.NestedIntWithAggregatesFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([z.number(), z.lazy(() => NestedIntWithAggregatesFilterSchema)]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _avg: z.lazy(() => NestedFloatFilterSchema).optional(),
  _sum: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedIntFilterSchema).optional(),
  _max: z.lazy(() => NestedIntFilterSchema).optional()
})

export const NestedFloatFilterSchema: z.ZodType<Prisma.NestedFloatFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([z.number(), z.lazy(() => NestedFloatFilterSchema)]).optional()
})

export const NestedStringNullableFilterSchema: z.ZodType<Prisma.NestedStringNullableFilter> = z.strictObject({
  equals: z.string().optional().nullable(),
  in: z.string().array().optional().nullable(),
  notIn: z.string().array().optional().nullable(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  not: z.union([z.string(), z.lazy(() => NestedStringNullableFilterSchema)]).optional().nullable()
})

export const NestedStringNullableWithAggregatesFilterSchema: z.ZodType<Prisma.NestedStringNullableWithAggregatesFilter> = z.strictObject({
  equals: z.string().optional().nullable(),
  in: z.string().array().optional().nullable(),
  notIn: z.string().array().optional().nullable(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  not: z.union([z.string(), z.lazy(() => NestedStringNullableWithAggregatesFilterSchema)]).optional().nullable(),
  _count: z.lazy(() => NestedIntNullableFilterSchema).optional(),
  _min: z.lazy(() => NestedStringNullableFilterSchema).optional(),
  _max: z.lazy(() => NestedStringNullableFilterSchema).optional()
})

export const NestedIntNullableFilterSchema: z.ZodType<Prisma.NestedIntNullableFilter> = z.strictObject({
  equals: z.number().optional().nullable(),
  in: z.number().array().optional().nullable(),
  notIn: z.number().array().optional().nullable(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([z.number(), z.lazy(() => NestedIntNullableFilterSchema)]).optional().nullable()
})

export const CharacterCreateWithoutCharacterSetInputSchema: z.ZodType<Prisma.CharacterCreateWithoutCharacterSetInput> = z.strictObject({
  id: z.cuid().optional(),
  name: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  relationsAsA: z.lazy(() => RelationCreateNestedManyWithoutCharacterAInputSchema).optional(),
  relationsAsB: z.lazy(() => RelationCreateNestedManyWithoutCharacterBInputSchema).optional(),
  equipments: z.lazy(() => EquipmentCreateNestedManyWithoutCharactersInputSchema).optional(),
  skills: z.lazy(() => SkillCreateNestedManyWithoutCharactersInputSchema).optional()
})

export const CharacterUncheckedCreateWithoutCharacterSetInputSchema: z.ZodType<Prisma.CharacterUncheckedCreateWithoutCharacterSetInput> = z.strictObject({
  id: z.cuid().optional(),
  name: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  relationsAsA: z.lazy(() => RelationUncheckedCreateNestedManyWithoutCharacterAInputSchema).optional(),
  relationsAsB: z.lazy(() => RelationUncheckedCreateNestedManyWithoutCharacterBInputSchema).optional(),
  equipments: z.lazy(() => EquipmentUncheckedCreateNestedManyWithoutCharactersInputSchema).optional(),
  skills: z.lazy(() => SkillUncheckedCreateNestedManyWithoutCharactersInputSchema).optional()
})

export const CharacterCreateOrConnectWithoutCharacterSetInputSchema: z.ZodType<Prisma.CharacterCreateOrConnectWithoutCharacterSetInput> = z.strictObject({
  where: z.lazy(() => CharacterWhereUniqueInputSchema),
  create: z.union([z.lazy(() => CharacterCreateWithoutCharacterSetInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutCharacterSetInputSchema)])
})

export const CharacterCreateManyCharacterSetInputEnvelopeSchema: z.ZodType<Prisma.CharacterCreateManyCharacterSetInputEnvelope> = z.strictObject({
  data: z.union([z.lazy(() => CharacterCreateManyCharacterSetInputSchema), z.lazy(() => CharacterCreateManyCharacterSetInputSchema).array()]),
  skipDuplicates: z.boolean().optional()
})

export const CharacterUpsertWithWhereUniqueWithoutCharacterSetInputSchema: z.ZodType<Prisma.CharacterUpsertWithWhereUniqueWithoutCharacterSetInput> = z.strictObject({
  where: z.lazy(() => CharacterWhereUniqueInputSchema),
  update: z.union([z.lazy(() => CharacterUpdateWithoutCharacterSetInputSchema), z.lazy(() => CharacterUncheckedUpdateWithoutCharacterSetInputSchema)]),
  create: z.union([z.lazy(() => CharacterCreateWithoutCharacterSetInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutCharacterSetInputSchema)])
})

export const CharacterUpdateWithWhereUniqueWithoutCharacterSetInputSchema: z.ZodType<Prisma.CharacterUpdateWithWhereUniqueWithoutCharacterSetInput> = z.strictObject({
  where: z.lazy(() => CharacterWhereUniqueInputSchema),
  data: z.union([z.lazy(() => CharacterUpdateWithoutCharacterSetInputSchema), z.lazy(() => CharacterUncheckedUpdateWithoutCharacterSetInputSchema)])
})

export const CharacterUpdateManyWithWhereWithoutCharacterSetInputSchema: z.ZodType<Prisma.CharacterUpdateManyWithWhereWithoutCharacterSetInput> = z.strictObject({
  where: z.lazy(() => CharacterScalarWhereInputSchema),
  data: z.union([z.lazy(() => CharacterUpdateManyMutationInputSchema), z.lazy(() => CharacterUncheckedUpdateManyWithoutCharacterSetInputSchema)])
})

export const CharacterScalarWhereInputSchema: z.ZodType<Prisma.CharacterScalarWhereInput> = z.strictObject({
  AND: z.union([z.lazy(() => CharacterScalarWhereInputSchema), z.lazy(() => CharacterScalarWhereInputSchema).array()]).optional(),
  OR: z.lazy(() => CharacterScalarWhereInputSchema).array().optional(),
  NOT: z.union([z.lazy(() => CharacterScalarWhereInputSchema), z.lazy(() => CharacterScalarWhereInputSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  characterSetId: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  name: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  description: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional()
})

export const RelationCreateWithoutCharacterAInputSchema: z.ZodType<Prisma.RelationCreateWithoutCharacterAInput> = z.strictObject({
  id: z.cuid().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  description: z.string().optional().nullable(),
  relationType: z.string(),
  characterB: z.lazy(() => CharacterCreateNestedOneWithoutRelationsAsBInputSchema)
})

export const RelationUncheckedCreateWithoutCharacterAInputSchema: z.ZodType<Prisma.RelationUncheckedCreateWithoutCharacterAInput> = z.strictObject({
  id: z.cuid().optional(),
  characterBId: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  description: z.string().optional().nullable(),
  relationType: z.string()
})

export const RelationCreateOrConnectWithoutCharacterAInputSchema: z.ZodType<Prisma.RelationCreateOrConnectWithoutCharacterAInput> = z.strictObject({
  where: z.lazy(() => RelationWhereUniqueInputSchema),
  create: z.union([z.lazy(() => RelationCreateWithoutCharacterAInputSchema), z.lazy(() => RelationUncheckedCreateWithoutCharacterAInputSchema)])
})

export const RelationCreateManyCharacterAInputEnvelopeSchema: z.ZodType<Prisma.RelationCreateManyCharacterAInputEnvelope> = z.strictObject({
  data: z.union([z.lazy(() => RelationCreateManyCharacterAInputSchema), z.lazy(() => RelationCreateManyCharacterAInputSchema).array()]),
  skipDuplicates: z.boolean().optional()
})

export const RelationCreateWithoutCharacterBInputSchema: z.ZodType<Prisma.RelationCreateWithoutCharacterBInput> = z.strictObject({
  id: z.cuid().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  description: z.string().optional().nullable(),
  relationType: z.string(),
  characterA: z.lazy(() => CharacterCreateNestedOneWithoutRelationsAsAInputSchema)
})

export const RelationUncheckedCreateWithoutCharacterBInputSchema: z.ZodType<Prisma.RelationUncheckedCreateWithoutCharacterBInput> = z.strictObject({
  id: z.cuid().optional(),
  characterAId: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  description: z.string().optional().nullable(),
  relationType: z.string()
})

export const RelationCreateOrConnectWithoutCharacterBInputSchema: z.ZodType<Prisma.RelationCreateOrConnectWithoutCharacterBInput> = z.strictObject({
  where: z.lazy(() => RelationWhereUniqueInputSchema),
  create: z.union([z.lazy(() => RelationCreateWithoutCharacterBInputSchema), z.lazy(() => RelationUncheckedCreateWithoutCharacterBInputSchema)])
})

export const RelationCreateManyCharacterBInputEnvelopeSchema: z.ZodType<Prisma.RelationCreateManyCharacterBInputEnvelope> = z.strictObject({
  data: z.union([z.lazy(() => RelationCreateManyCharacterBInputSchema), z.lazy(() => RelationCreateManyCharacterBInputSchema).array()]),
  skipDuplicates: z.boolean().optional()
})

export const EquipmentCreateWithoutCharactersInputSchema: z.ZodType<Prisma.EquipmentCreateWithoutCharactersInput> = z.strictObject({
  id: z.cuid().optional(),
  name: z.string(),
  type: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional()
})

export const EquipmentUncheckedCreateWithoutCharactersInputSchema: z.ZodType<Prisma.EquipmentUncheckedCreateWithoutCharactersInput> = z.strictObject({
  id: z.cuid().optional(),
  name: z.string(),
  type: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional()
})

export const EquipmentCreateOrConnectWithoutCharactersInputSchema: z.ZodType<Prisma.EquipmentCreateOrConnectWithoutCharactersInput> = z.strictObject({
  where: z.lazy(() => EquipmentWhereUniqueInputSchema),
  create: z.union([z.lazy(() => EquipmentCreateWithoutCharactersInputSchema), z.lazy(() => EquipmentUncheckedCreateWithoutCharactersInputSchema)])
})

export const SkillCreateWithoutCharactersInputSchema: z.ZodType<Prisma.SkillCreateWithoutCharactersInput> = z.strictObject({
  id: z.cuid().optional(),
  name: z.string(),
  level: z.number().int(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional()
})

export const SkillUncheckedCreateWithoutCharactersInputSchema: z.ZodType<Prisma.SkillUncheckedCreateWithoutCharactersInput> = z.strictObject({
  id: z.cuid().optional(),
  name: z.string(),
  level: z.number().int(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional()
})

export const SkillCreateOrConnectWithoutCharactersInputSchema: z.ZodType<Prisma.SkillCreateOrConnectWithoutCharactersInput> = z.strictObject({
  where: z.lazy(() => SkillWhereUniqueInputSchema),
  create: z.union([z.lazy(() => SkillCreateWithoutCharactersInputSchema), z.lazy(() => SkillUncheckedCreateWithoutCharactersInputSchema)])
})

export const CharacterSetCreateWithoutCharactersInputSchema: z.ZodType<Prisma.CharacterSetCreateWithoutCharactersInput> = z.strictObject({
  id: z.cuid().optional(),
  name: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional()
})

export const CharacterSetUncheckedCreateWithoutCharactersInputSchema: z.ZodType<Prisma.CharacterSetUncheckedCreateWithoutCharactersInput> = z.strictObject({
  id: z.cuid().optional(),
  name: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional()
})

export const CharacterSetCreateOrConnectWithoutCharactersInputSchema: z.ZodType<Prisma.CharacterSetCreateOrConnectWithoutCharactersInput> = z.strictObject({
  where: z.lazy(() => CharacterSetWhereUniqueInputSchema),
  create: z.union([z.lazy(() => CharacterSetCreateWithoutCharactersInputSchema), z.lazy(() => CharacterSetUncheckedCreateWithoutCharactersInputSchema)])
})

export const RelationUpsertWithWhereUniqueWithoutCharacterAInputSchema: z.ZodType<Prisma.RelationUpsertWithWhereUniqueWithoutCharacterAInput> = z.strictObject({
  where: z.lazy(() => RelationWhereUniqueInputSchema),
  update: z.union([z.lazy(() => RelationUpdateWithoutCharacterAInputSchema), z.lazy(() => RelationUncheckedUpdateWithoutCharacterAInputSchema)]),
  create: z.union([z.lazy(() => RelationCreateWithoutCharacterAInputSchema), z.lazy(() => RelationUncheckedCreateWithoutCharacterAInputSchema)])
})

export const RelationUpdateWithWhereUniqueWithoutCharacterAInputSchema: z.ZodType<Prisma.RelationUpdateWithWhereUniqueWithoutCharacterAInput> = z.strictObject({
  where: z.lazy(() => RelationWhereUniqueInputSchema),
  data: z.union([z.lazy(() => RelationUpdateWithoutCharacterAInputSchema), z.lazy(() => RelationUncheckedUpdateWithoutCharacterAInputSchema)])
})

export const RelationUpdateManyWithWhereWithoutCharacterAInputSchema: z.ZodType<Prisma.RelationUpdateManyWithWhereWithoutCharacterAInput> = z.strictObject({
  where: z.lazy(() => RelationScalarWhereInputSchema),
  data: z.union([z.lazy(() => RelationUpdateManyMutationInputSchema), z.lazy(() => RelationUncheckedUpdateManyWithoutCharacterAInputSchema)])
})

export const RelationScalarWhereInputSchema: z.ZodType<Prisma.RelationScalarWhereInput> = z.strictObject({
  AND: z.union([z.lazy(() => RelationScalarWhereInputSchema), z.lazy(() => RelationScalarWhereInputSchema).array()]).optional(),
  OR: z.lazy(() => RelationScalarWhereInputSchema).array().optional(),
  NOT: z.union([z.lazy(() => RelationScalarWhereInputSchema), z.lazy(() => RelationScalarWhereInputSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  characterAId: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  characterBId: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
  description: z.union([z.lazy(() => StringNullableFilterSchema), z.string()]).optional().nullable(),
  relationType: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional()
})

export const RelationUpsertWithWhereUniqueWithoutCharacterBInputSchema: z.ZodType<Prisma.RelationUpsertWithWhereUniqueWithoutCharacterBInput> = z.strictObject({
  where: z.lazy(() => RelationWhereUniqueInputSchema),
  update: z.union([z.lazy(() => RelationUpdateWithoutCharacterBInputSchema), z.lazy(() => RelationUncheckedUpdateWithoutCharacterBInputSchema)]),
  create: z.union([z.lazy(() => RelationCreateWithoutCharacterBInputSchema), z.lazy(() => RelationUncheckedCreateWithoutCharacterBInputSchema)])
})

export const RelationUpdateWithWhereUniqueWithoutCharacterBInputSchema: z.ZodType<Prisma.RelationUpdateWithWhereUniqueWithoutCharacterBInput> = z.strictObject({
  where: z.lazy(() => RelationWhereUniqueInputSchema),
  data: z.union([z.lazy(() => RelationUpdateWithoutCharacterBInputSchema), z.lazy(() => RelationUncheckedUpdateWithoutCharacterBInputSchema)])
})

export const RelationUpdateManyWithWhereWithoutCharacterBInputSchema: z.ZodType<Prisma.RelationUpdateManyWithWhereWithoutCharacterBInput> = z.strictObject({
  where: z.lazy(() => RelationScalarWhereInputSchema),
  data: z.union([z.lazy(() => RelationUpdateManyMutationInputSchema), z.lazy(() => RelationUncheckedUpdateManyWithoutCharacterBInputSchema)])
})

export const EquipmentUpsertWithWhereUniqueWithoutCharactersInputSchema: z.ZodType<Prisma.EquipmentUpsertWithWhereUniqueWithoutCharactersInput> = z.strictObject({
  where: z.lazy(() => EquipmentWhereUniqueInputSchema),
  update: z.union([z.lazy(() => EquipmentUpdateWithoutCharactersInputSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutCharactersInputSchema)]),
  create: z.union([z.lazy(() => EquipmentCreateWithoutCharactersInputSchema), z.lazy(() => EquipmentUncheckedCreateWithoutCharactersInputSchema)])
})

export const EquipmentUpdateWithWhereUniqueWithoutCharactersInputSchema: z.ZodType<Prisma.EquipmentUpdateWithWhereUniqueWithoutCharactersInput> = z.strictObject({
  where: z.lazy(() => EquipmentWhereUniqueInputSchema),
  data: z.union([z.lazy(() => EquipmentUpdateWithoutCharactersInputSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutCharactersInputSchema)])
})

export const EquipmentUpdateManyWithWhereWithoutCharactersInputSchema: z.ZodType<Prisma.EquipmentUpdateManyWithWhereWithoutCharactersInput> = z.strictObject({
  where: z.lazy(() => EquipmentScalarWhereInputSchema),
  data: z.union([z.lazy(() => EquipmentUpdateManyMutationInputSchema), z.lazy(() => EquipmentUncheckedUpdateManyWithoutCharactersInputSchema)])
})

export const EquipmentScalarWhereInputSchema: z.ZodType<Prisma.EquipmentScalarWhereInput> = z.strictObject({
  AND: z.union([z.lazy(() => EquipmentScalarWhereInputSchema), z.lazy(() => EquipmentScalarWhereInputSchema).array()]).optional(),
  OR: z.lazy(() => EquipmentScalarWhereInputSchema).array().optional(),
  NOT: z.union([z.lazy(() => EquipmentScalarWhereInputSchema), z.lazy(() => EquipmentScalarWhereInputSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  name: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  type: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  description: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional()
})

export const SkillUpsertWithWhereUniqueWithoutCharactersInputSchema: z.ZodType<Prisma.SkillUpsertWithWhereUniqueWithoutCharactersInput> = z.strictObject({
  where: z.lazy(() => SkillWhereUniqueInputSchema),
  update: z.union([z.lazy(() => SkillUpdateWithoutCharactersInputSchema), z.lazy(() => SkillUncheckedUpdateWithoutCharactersInputSchema)]),
  create: z.union([z.lazy(() => SkillCreateWithoutCharactersInputSchema), z.lazy(() => SkillUncheckedCreateWithoutCharactersInputSchema)])
})

export const SkillUpdateWithWhereUniqueWithoutCharactersInputSchema: z.ZodType<Prisma.SkillUpdateWithWhereUniqueWithoutCharactersInput> = z.strictObject({
  where: z.lazy(() => SkillWhereUniqueInputSchema),
  data: z.union([z.lazy(() => SkillUpdateWithoutCharactersInputSchema), z.lazy(() => SkillUncheckedUpdateWithoutCharactersInputSchema)])
})

export const SkillUpdateManyWithWhereWithoutCharactersInputSchema: z.ZodType<Prisma.SkillUpdateManyWithWhereWithoutCharactersInput> = z.strictObject({
  where: z.lazy(() => SkillScalarWhereInputSchema),
  data: z.union([z.lazy(() => SkillUpdateManyMutationInputSchema), z.lazy(() => SkillUncheckedUpdateManyWithoutCharactersInputSchema)])
})

export const SkillScalarWhereInputSchema: z.ZodType<Prisma.SkillScalarWhereInput> = z.strictObject({
  AND: z.union([z.lazy(() => SkillScalarWhereInputSchema), z.lazy(() => SkillScalarWhereInputSchema).array()]).optional(),
  OR: z.lazy(() => SkillScalarWhereInputSchema).array().optional(),
  NOT: z.union([z.lazy(() => SkillScalarWhereInputSchema), z.lazy(() => SkillScalarWhereInputSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  name: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  level: z.union([z.lazy(() => IntFilterSchema), z.number()]).optional(),
  description: z.union([z.lazy(() => StringFilterSchema), z.string()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterSchema), z.coerce.date()]).optional()
})

export const CharacterSetUpsertWithoutCharactersInputSchema: z.ZodType<Prisma.CharacterSetUpsertWithoutCharactersInput> = z.strictObject({
  update: z.union([z.lazy(() => CharacterSetUpdateWithoutCharactersInputSchema), z.lazy(() => CharacterSetUncheckedUpdateWithoutCharactersInputSchema)]),
  create: z.union([z.lazy(() => CharacterSetCreateWithoutCharactersInputSchema), z.lazy(() => CharacterSetUncheckedCreateWithoutCharactersInputSchema)]),
  where: z.lazy(() => CharacterSetWhereInputSchema).optional()
})

export const CharacterSetUpdateToOneWithWhereWithoutCharactersInputSchema: z.ZodType<Prisma.CharacterSetUpdateToOneWithWhereWithoutCharactersInput> = z.strictObject({
  where: z.lazy(() => CharacterSetWhereInputSchema).optional(),
  data: z.union([z.lazy(() => CharacterSetUpdateWithoutCharactersInputSchema), z.lazy(() => CharacterSetUncheckedUpdateWithoutCharactersInputSchema)])
})

export const CharacterSetUpdateWithoutCharactersInputSchema: z.ZodType<Prisma.CharacterSetUpdateWithoutCharactersInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional()
})

export const CharacterSetUncheckedUpdateWithoutCharactersInputSchema: z.ZodType<Prisma.CharacterSetUncheckedUpdateWithoutCharactersInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional()
})

export const CharacterCreateWithoutEquipmentsInputSchema: z.ZodType<Prisma.CharacterCreateWithoutEquipmentsInput> = z.strictObject({
  id: z.cuid().optional(),
  name: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  relationsAsA: z.lazy(() => RelationCreateNestedManyWithoutCharacterAInputSchema).optional(),
  relationsAsB: z.lazy(() => RelationCreateNestedManyWithoutCharacterBInputSchema).optional(),
  skills: z.lazy(() => SkillCreateNestedManyWithoutCharactersInputSchema).optional(),
  characterSet: z.lazy(() => CharacterSetCreateNestedOneWithoutCharactersInputSchema).optional()
})

export const CharacterUncheckedCreateWithoutEquipmentsInputSchema: z.ZodType<Prisma.CharacterUncheckedCreateWithoutEquipmentsInput> = z.strictObject({
  id: z.cuid().optional(),
  characterSetId: z.string(),
  name: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  relationsAsA: z.lazy(() => RelationUncheckedCreateNestedManyWithoutCharacterAInputSchema).optional(),
  relationsAsB: z.lazy(() => RelationUncheckedCreateNestedManyWithoutCharacterBInputSchema).optional(),
  skills: z.lazy(() => SkillUncheckedCreateNestedManyWithoutCharactersInputSchema).optional()
})

export const CharacterCreateOrConnectWithoutEquipmentsInputSchema: z.ZodType<Prisma.CharacterCreateOrConnectWithoutEquipmentsInput> = z.strictObject({
  where: z.lazy(() => CharacterWhereUniqueInputSchema),
  create: z.union([z.lazy(() => CharacterCreateWithoutEquipmentsInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutEquipmentsInputSchema)])
})

export const CharacterUpsertWithWhereUniqueWithoutEquipmentsInputSchema: z.ZodType<Prisma.CharacterUpsertWithWhereUniqueWithoutEquipmentsInput> = z.strictObject({
  where: z.lazy(() => CharacterWhereUniqueInputSchema),
  update: z.union([z.lazy(() => CharacterUpdateWithoutEquipmentsInputSchema), z.lazy(() => CharacterUncheckedUpdateWithoutEquipmentsInputSchema)]),
  create: z.union([z.lazy(() => CharacterCreateWithoutEquipmentsInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutEquipmentsInputSchema)])
})

export const CharacterUpdateWithWhereUniqueWithoutEquipmentsInputSchema: z.ZodType<Prisma.CharacterUpdateWithWhereUniqueWithoutEquipmentsInput> = z.strictObject({
  where: z.lazy(() => CharacterWhereUniqueInputSchema),
  data: z.union([z.lazy(() => CharacterUpdateWithoutEquipmentsInputSchema), z.lazy(() => CharacterUncheckedUpdateWithoutEquipmentsInputSchema)])
})

export const CharacterUpdateManyWithWhereWithoutEquipmentsInputSchema: z.ZodType<Prisma.CharacterUpdateManyWithWhereWithoutEquipmentsInput> = z.strictObject({
  where: z.lazy(() => CharacterScalarWhereInputSchema),
  data: z.union([z.lazy(() => CharacterUpdateManyMutationInputSchema), z.lazy(() => CharacterUncheckedUpdateManyWithoutEquipmentsInputSchema)])
})

export const CharacterCreateWithoutSkillsInputSchema: z.ZodType<Prisma.CharacterCreateWithoutSkillsInput> = z.strictObject({
  id: z.cuid().optional(),
  name: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  relationsAsA: z.lazy(() => RelationCreateNestedManyWithoutCharacterAInputSchema).optional(),
  relationsAsB: z.lazy(() => RelationCreateNestedManyWithoutCharacterBInputSchema).optional(),
  equipments: z.lazy(() => EquipmentCreateNestedManyWithoutCharactersInputSchema).optional(),
  characterSet: z.lazy(() => CharacterSetCreateNestedOneWithoutCharactersInputSchema).optional()
})

export const CharacterUncheckedCreateWithoutSkillsInputSchema: z.ZodType<Prisma.CharacterUncheckedCreateWithoutSkillsInput> = z.strictObject({
  id: z.cuid().optional(),
  characterSetId: z.string(),
  name: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  relationsAsA: z.lazy(() => RelationUncheckedCreateNestedManyWithoutCharacterAInputSchema).optional(),
  relationsAsB: z.lazy(() => RelationUncheckedCreateNestedManyWithoutCharacterBInputSchema).optional(),
  equipments: z.lazy(() => EquipmentUncheckedCreateNestedManyWithoutCharactersInputSchema).optional()
})

export const CharacterCreateOrConnectWithoutSkillsInputSchema: z.ZodType<Prisma.CharacterCreateOrConnectWithoutSkillsInput> = z.strictObject({
  where: z.lazy(() => CharacterWhereUniqueInputSchema),
  create: z.union([z.lazy(() => CharacterCreateWithoutSkillsInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutSkillsInputSchema)])
})

export const CharacterUpsertWithWhereUniqueWithoutSkillsInputSchema: z.ZodType<Prisma.CharacterUpsertWithWhereUniqueWithoutSkillsInput> = z.strictObject({
  where: z.lazy(() => CharacterWhereUniqueInputSchema),
  update: z.union([z.lazy(() => CharacterUpdateWithoutSkillsInputSchema), z.lazy(() => CharacterUncheckedUpdateWithoutSkillsInputSchema)]),
  create: z.union([z.lazy(() => CharacterCreateWithoutSkillsInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutSkillsInputSchema)])
})

export const CharacterUpdateWithWhereUniqueWithoutSkillsInputSchema: z.ZodType<Prisma.CharacterUpdateWithWhereUniqueWithoutSkillsInput> = z.strictObject({
  where: z.lazy(() => CharacterWhereUniqueInputSchema),
  data: z.union([z.lazy(() => CharacterUpdateWithoutSkillsInputSchema), z.lazy(() => CharacterUncheckedUpdateWithoutSkillsInputSchema)])
})

export const CharacterUpdateManyWithWhereWithoutSkillsInputSchema: z.ZodType<Prisma.CharacterUpdateManyWithWhereWithoutSkillsInput> = z.strictObject({
  where: z.lazy(() => CharacterScalarWhereInputSchema),
  data: z.union([z.lazy(() => CharacterUpdateManyMutationInputSchema), z.lazy(() => CharacterUncheckedUpdateManyWithoutSkillsInputSchema)])
})

export const CharacterCreateWithoutRelationsAsAInputSchema: z.ZodType<Prisma.CharacterCreateWithoutRelationsAsAInput> = z.strictObject({
  id: z.cuid().optional(),
  name: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  relationsAsB: z.lazy(() => RelationCreateNestedManyWithoutCharacterBInputSchema).optional(),
  equipments: z.lazy(() => EquipmentCreateNestedManyWithoutCharactersInputSchema).optional(),
  skills: z.lazy(() => SkillCreateNestedManyWithoutCharactersInputSchema).optional(),
  characterSet: z.lazy(() => CharacterSetCreateNestedOneWithoutCharactersInputSchema).optional()
})

export const CharacterUncheckedCreateWithoutRelationsAsAInputSchema: z.ZodType<Prisma.CharacterUncheckedCreateWithoutRelationsAsAInput> = z.strictObject({
  id: z.cuid().optional(),
  characterSetId: z.string(),
  name: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  relationsAsB: z.lazy(() => RelationUncheckedCreateNestedManyWithoutCharacterBInputSchema).optional(),
  equipments: z.lazy(() => EquipmentUncheckedCreateNestedManyWithoutCharactersInputSchema).optional(),
  skills: z.lazy(() => SkillUncheckedCreateNestedManyWithoutCharactersInputSchema).optional()
})

export const CharacterCreateOrConnectWithoutRelationsAsAInputSchema: z.ZodType<Prisma.CharacterCreateOrConnectWithoutRelationsAsAInput> = z.strictObject({
  where: z.lazy(() => CharacterWhereUniqueInputSchema),
  create: z.union([z.lazy(() => CharacterCreateWithoutRelationsAsAInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutRelationsAsAInputSchema)])
})

export const CharacterCreateWithoutRelationsAsBInputSchema: z.ZodType<Prisma.CharacterCreateWithoutRelationsAsBInput> = z.strictObject({
  id: z.cuid().optional(),
  name: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  relationsAsA: z.lazy(() => RelationCreateNestedManyWithoutCharacterAInputSchema).optional(),
  equipments: z.lazy(() => EquipmentCreateNestedManyWithoutCharactersInputSchema).optional(),
  skills: z.lazy(() => SkillCreateNestedManyWithoutCharactersInputSchema).optional(),
  characterSet: z.lazy(() => CharacterSetCreateNestedOneWithoutCharactersInputSchema).optional()
})

export const CharacterUncheckedCreateWithoutRelationsAsBInputSchema: z.ZodType<Prisma.CharacterUncheckedCreateWithoutRelationsAsBInput> = z.strictObject({
  id: z.cuid().optional(),
  characterSetId: z.string(),
  name: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  relationsAsA: z.lazy(() => RelationUncheckedCreateNestedManyWithoutCharacterAInputSchema).optional(),
  equipments: z.lazy(() => EquipmentUncheckedCreateNestedManyWithoutCharactersInputSchema).optional(),
  skills: z.lazy(() => SkillUncheckedCreateNestedManyWithoutCharactersInputSchema).optional()
})

export const CharacterCreateOrConnectWithoutRelationsAsBInputSchema: z.ZodType<Prisma.CharacterCreateOrConnectWithoutRelationsAsBInput> = z.strictObject({
  where: z.lazy(() => CharacterWhereUniqueInputSchema),
  create: z.union([z.lazy(() => CharacterCreateWithoutRelationsAsBInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutRelationsAsBInputSchema)])
})

export const CharacterUpsertWithoutRelationsAsAInputSchema: z.ZodType<Prisma.CharacterUpsertWithoutRelationsAsAInput> = z.strictObject({
  update: z.union([z.lazy(() => CharacterUpdateWithoutRelationsAsAInputSchema), z.lazy(() => CharacterUncheckedUpdateWithoutRelationsAsAInputSchema)]),
  create: z.union([z.lazy(() => CharacterCreateWithoutRelationsAsAInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutRelationsAsAInputSchema)]),
  where: z.lazy(() => CharacterWhereInputSchema).optional()
})

export const CharacterUpdateToOneWithWhereWithoutRelationsAsAInputSchema: z.ZodType<Prisma.CharacterUpdateToOneWithWhereWithoutRelationsAsAInput> = z.strictObject({
  where: z.lazy(() => CharacterWhereInputSchema).optional(),
  data: z.union([z.lazy(() => CharacterUpdateWithoutRelationsAsAInputSchema), z.lazy(() => CharacterUncheckedUpdateWithoutRelationsAsAInputSchema)])
})

export const CharacterUpdateWithoutRelationsAsAInputSchema: z.ZodType<Prisma.CharacterUpdateWithoutRelationsAsAInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  relationsAsB: z.lazy(() => RelationUpdateManyWithoutCharacterBNestedInputSchema).optional(),
  equipments: z.lazy(() => EquipmentUpdateManyWithoutCharactersNestedInputSchema).optional(),
  skills: z.lazy(() => SkillUpdateManyWithoutCharactersNestedInputSchema).optional(),
  characterSet: z.lazy(() => CharacterSetUpdateOneWithoutCharactersNestedInputSchema).optional()
})

export const CharacterUncheckedUpdateWithoutRelationsAsAInputSchema: z.ZodType<Prisma.CharacterUncheckedUpdateWithoutRelationsAsAInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  characterSetId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  relationsAsB: z.lazy(() => RelationUncheckedUpdateManyWithoutCharacterBNestedInputSchema).optional(),
  equipments: z.lazy(() => EquipmentUncheckedUpdateManyWithoutCharactersNestedInputSchema).optional(),
  skills: z.lazy(() => SkillUncheckedUpdateManyWithoutCharactersNestedInputSchema).optional()
})

export const CharacterUpsertWithoutRelationsAsBInputSchema: z.ZodType<Prisma.CharacterUpsertWithoutRelationsAsBInput> = z.strictObject({
  update: z.union([z.lazy(() => CharacterUpdateWithoutRelationsAsBInputSchema), z.lazy(() => CharacterUncheckedUpdateWithoutRelationsAsBInputSchema)]),
  create: z.union([z.lazy(() => CharacterCreateWithoutRelationsAsBInputSchema), z.lazy(() => CharacterUncheckedCreateWithoutRelationsAsBInputSchema)]),
  where: z.lazy(() => CharacterWhereInputSchema).optional()
})

export const CharacterUpdateToOneWithWhereWithoutRelationsAsBInputSchema: z.ZodType<Prisma.CharacterUpdateToOneWithWhereWithoutRelationsAsBInput> = z.strictObject({
  where: z.lazy(() => CharacterWhereInputSchema).optional(),
  data: z.union([z.lazy(() => CharacterUpdateWithoutRelationsAsBInputSchema), z.lazy(() => CharacterUncheckedUpdateWithoutRelationsAsBInputSchema)])
})

export const CharacterUpdateWithoutRelationsAsBInputSchema: z.ZodType<Prisma.CharacterUpdateWithoutRelationsAsBInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  relationsAsA: z.lazy(() => RelationUpdateManyWithoutCharacterANestedInputSchema).optional(),
  equipments: z.lazy(() => EquipmentUpdateManyWithoutCharactersNestedInputSchema).optional(),
  skills: z.lazy(() => SkillUpdateManyWithoutCharactersNestedInputSchema).optional(),
  characterSet: z.lazy(() => CharacterSetUpdateOneWithoutCharactersNestedInputSchema).optional()
})

export const CharacterUncheckedUpdateWithoutRelationsAsBInputSchema: z.ZodType<Prisma.CharacterUncheckedUpdateWithoutRelationsAsBInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  characterSetId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  relationsAsA: z.lazy(() => RelationUncheckedUpdateManyWithoutCharacterANestedInputSchema).optional(),
  equipments: z.lazy(() => EquipmentUncheckedUpdateManyWithoutCharactersNestedInputSchema).optional(),
  skills: z.lazy(() => SkillUncheckedUpdateManyWithoutCharactersNestedInputSchema).optional()
})

export const CharacterCreateManyCharacterSetInputSchema: z.ZodType<Prisma.CharacterCreateManyCharacterSetInput> = z.strictObject({
  id: z.cuid().optional(),
  name: z.string(),
  description: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional()
})

export const CharacterUpdateWithoutCharacterSetInputSchema: z.ZodType<Prisma.CharacterUpdateWithoutCharacterSetInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  relationsAsA: z.lazy(() => RelationUpdateManyWithoutCharacterANestedInputSchema).optional(),
  relationsAsB: z.lazy(() => RelationUpdateManyWithoutCharacterBNestedInputSchema).optional(),
  equipments: z.lazy(() => EquipmentUpdateManyWithoutCharactersNestedInputSchema).optional(),
  skills: z.lazy(() => SkillUpdateManyWithoutCharactersNestedInputSchema).optional()
})

export const CharacterUncheckedUpdateWithoutCharacterSetInputSchema: z.ZodType<Prisma.CharacterUncheckedUpdateWithoutCharacterSetInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  relationsAsA: z.lazy(() => RelationUncheckedUpdateManyWithoutCharacterANestedInputSchema).optional(),
  relationsAsB: z.lazy(() => RelationUncheckedUpdateManyWithoutCharacterBNestedInputSchema).optional(),
  equipments: z.lazy(() => EquipmentUncheckedUpdateManyWithoutCharactersNestedInputSchema).optional(),
  skills: z.lazy(() => SkillUncheckedUpdateManyWithoutCharactersNestedInputSchema).optional()
})

export const CharacterUncheckedUpdateManyWithoutCharacterSetInputSchema: z.ZodType<Prisma.CharacterUncheckedUpdateManyWithoutCharacterSetInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional()
})

export const RelationCreateManyCharacterAInputSchema: z.ZodType<Prisma.RelationCreateManyCharacterAInput> = z.strictObject({
  id: z.cuid().optional(),
  characterBId: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  description: z.string().optional().nullable(),
  relationType: z.string()
})

export const RelationCreateManyCharacterBInputSchema: z.ZodType<Prisma.RelationCreateManyCharacterBInput> = z.strictObject({
  id: z.cuid().optional(),
  characterAId: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  description: z.string().optional().nullable(),
  relationType: z.string()
})

export const RelationUpdateWithoutCharacterAInputSchema: z.ZodType<Prisma.RelationUpdateWithoutCharacterAInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputSchema)]).optional().nullable(),
  relationType: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  characterB: z.lazy(() => CharacterUpdateOneRequiredWithoutRelationsAsBNestedInputSchema).optional()
})

export const RelationUncheckedUpdateWithoutCharacterAInputSchema: z.ZodType<Prisma.RelationUncheckedUpdateWithoutCharacterAInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  characterBId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputSchema)]).optional().nullable(),
  relationType: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional()
})

export const RelationUncheckedUpdateManyWithoutCharacterAInputSchema: z.ZodType<Prisma.RelationUncheckedUpdateManyWithoutCharacterAInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  characterBId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputSchema)]).optional().nullable(),
  relationType: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional()
})

export const RelationUpdateWithoutCharacterBInputSchema: z.ZodType<Prisma.RelationUpdateWithoutCharacterBInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputSchema)]).optional().nullable(),
  relationType: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  characterA: z.lazy(() => CharacterUpdateOneRequiredWithoutRelationsAsANestedInputSchema).optional()
})

export const RelationUncheckedUpdateWithoutCharacterBInputSchema: z.ZodType<Prisma.RelationUncheckedUpdateWithoutCharacterBInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  characterAId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputSchema)]).optional().nullable(),
  relationType: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional()
})

export const RelationUncheckedUpdateManyWithoutCharacterBInputSchema: z.ZodType<Prisma.RelationUncheckedUpdateManyWithoutCharacterBInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  characterAId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputSchema)]).optional().nullable(),
  relationType: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional()
})

export const EquipmentUpdateWithoutCharactersInputSchema: z.ZodType<Prisma.EquipmentUpdateWithoutCharactersInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  type: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional()
})

export const EquipmentUncheckedUpdateWithoutCharactersInputSchema: z.ZodType<Prisma.EquipmentUncheckedUpdateWithoutCharactersInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  type: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional()
})

export const EquipmentUncheckedUpdateManyWithoutCharactersInputSchema: z.ZodType<Prisma.EquipmentUncheckedUpdateManyWithoutCharactersInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  type: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional()
})

export const SkillUpdateWithoutCharactersInputSchema: z.ZodType<Prisma.SkillUpdateWithoutCharactersInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  level: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional()
})

export const SkillUncheckedUpdateWithoutCharactersInputSchema: z.ZodType<Prisma.SkillUncheckedUpdateWithoutCharactersInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  level: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional()
})

export const SkillUncheckedUpdateManyWithoutCharactersInputSchema: z.ZodType<Prisma.SkillUncheckedUpdateManyWithoutCharactersInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  level: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional()
})

export const CharacterUpdateWithoutEquipmentsInputSchema: z.ZodType<Prisma.CharacterUpdateWithoutEquipmentsInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  relationsAsA: z.lazy(() => RelationUpdateManyWithoutCharacterANestedInputSchema).optional(),
  relationsAsB: z.lazy(() => RelationUpdateManyWithoutCharacterBNestedInputSchema).optional(),
  skills: z.lazy(() => SkillUpdateManyWithoutCharactersNestedInputSchema).optional(),
  characterSet: z.lazy(() => CharacterSetUpdateOneWithoutCharactersNestedInputSchema).optional()
})

export const CharacterUncheckedUpdateWithoutEquipmentsInputSchema: z.ZodType<Prisma.CharacterUncheckedUpdateWithoutEquipmentsInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  characterSetId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  relationsAsA: z.lazy(() => RelationUncheckedUpdateManyWithoutCharacterANestedInputSchema).optional(),
  relationsAsB: z.lazy(() => RelationUncheckedUpdateManyWithoutCharacterBNestedInputSchema).optional(),
  skills: z.lazy(() => SkillUncheckedUpdateManyWithoutCharactersNestedInputSchema).optional()
})

export const CharacterUncheckedUpdateManyWithoutEquipmentsInputSchema: z.ZodType<Prisma.CharacterUncheckedUpdateManyWithoutEquipmentsInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  characterSetId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional()
})

export const CharacterUpdateWithoutSkillsInputSchema: z.ZodType<Prisma.CharacterUpdateWithoutSkillsInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  relationsAsA: z.lazy(() => RelationUpdateManyWithoutCharacterANestedInputSchema).optional(),
  relationsAsB: z.lazy(() => RelationUpdateManyWithoutCharacterBNestedInputSchema).optional(),
  equipments: z.lazy(() => EquipmentUpdateManyWithoutCharactersNestedInputSchema).optional(),
  characterSet: z.lazy(() => CharacterSetUpdateOneWithoutCharactersNestedInputSchema).optional()
})

export const CharacterUncheckedUpdateWithoutSkillsInputSchema: z.ZodType<Prisma.CharacterUncheckedUpdateWithoutSkillsInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  characterSetId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  relationsAsA: z.lazy(() => RelationUncheckedUpdateManyWithoutCharacterANestedInputSchema).optional(),
  relationsAsB: z.lazy(() => RelationUncheckedUpdateManyWithoutCharacterBNestedInputSchema).optional(),
  equipments: z.lazy(() => EquipmentUncheckedUpdateManyWithoutCharactersNestedInputSchema).optional()
})

export const CharacterUncheckedUpdateManyWithoutSkillsInputSchema: z.ZodType<Prisma.CharacterUncheckedUpdateManyWithoutSkillsInput> = z.strictObject({
  id: z.union([z.cuid(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  characterSetId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputSchema)]).optional()
})

/////////////////////////////////////////
// ARGS
/////////////////////////////////////////

export const CharacterSetFindFirstArgsSchema: z.ZodType<Omit<Prisma.CharacterSetFindFirstArgs, 'select' | 'include'>> = z.object({
  where: CharacterSetWhereInputSchema.optional(),
  orderBy: z.union([CharacterSetOrderByWithRelationInputSchema.array(), CharacterSetOrderByWithRelationInputSchema]).optional(),
  cursor: CharacterSetWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([CharacterSetScalarFieldEnumSchema, CharacterSetScalarFieldEnumSchema.array()]).optional()
}).strict()

export const CharacterSetFindFirstOrThrowArgsSchema: z.ZodType<Omit<Prisma.CharacterSetFindFirstOrThrowArgs, 'select' | 'include'>> = z.object({
  where: CharacterSetWhereInputSchema.optional(),
  orderBy: z.union([CharacterSetOrderByWithRelationInputSchema.array(), CharacterSetOrderByWithRelationInputSchema]).optional(),
  cursor: CharacterSetWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([CharacterSetScalarFieldEnumSchema, CharacterSetScalarFieldEnumSchema.array()]).optional()
}).strict()

export const CharacterSetFindManyArgsSchema: z.ZodType<Omit<Prisma.CharacterSetFindManyArgs, 'select' | 'include'>> = z.object({
  where: CharacterSetWhereInputSchema.optional(),
  orderBy: z.union([CharacterSetOrderByWithRelationInputSchema.array(), CharacterSetOrderByWithRelationInputSchema]).optional(),
  cursor: CharacterSetWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([CharacterSetScalarFieldEnumSchema, CharacterSetScalarFieldEnumSchema.array()]).optional()
}).strict()

export const CharacterSetAggregateArgsSchema: z.ZodType<Prisma.CharacterSetAggregateArgs> = z.object({
  where: CharacterSetWhereInputSchema.optional(),
  orderBy: z.union([CharacterSetOrderByWithRelationInputSchema.array(), CharacterSetOrderByWithRelationInputSchema]).optional(),
  cursor: CharacterSetWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional()
}).strict()

export const CharacterSetGroupByArgsSchema: z.ZodType<Prisma.CharacterSetGroupByArgs> = z.object({
  where: CharacterSetWhereInputSchema.optional(),
  orderBy: z.union([CharacterSetOrderByWithAggregationInputSchema.array(), CharacterSetOrderByWithAggregationInputSchema]).optional(),
  by: CharacterSetScalarFieldEnumSchema.array(),
  having: CharacterSetScalarWhereWithAggregatesInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional()
}).strict()

export const CharacterSetFindUniqueArgsSchema: z.ZodType<Omit<Prisma.CharacterSetFindUniqueArgs, 'select' | 'include'>> = z.object({
  where: CharacterSetWhereUniqueInputSchema
}).strict()

export const CharacterSetFindUniqueOrThrowArgsSchema: z.ZodType<Omit<Prisma.CharacterSetFindUniqueOrThrowArgs, 'select' | 'include'>> = z.object({
  where: CharacterSetWhereUniqueInputSchema
}).strict()

export const CharacterFindFirstArgsSchema: z.ZodType<Omit<Prisma.CharacterFindFirstArgs, 'select' | 'include'>> = z.object({
  where: CharacterWhereInputSchema.optional(),
  orderBy: z.union([CharacterOrderByWithRelationInputSchema.array(), CharacterOrderByWithRelationInputSchema]).optional(),
  cursor: CharacterWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([CharacterScalarFieldEnumSchema, CharacterScalarFieldEnumSchema.array()]).optional()
}).strict()

export const CharacterFindFirstOrThrowArgsSchema: z.ZodType<Omit<Prisma.CharacterFindFirstOrThrowArgs, 'select' | 'include'>> = z.object({
  where: CharacterWhereInputSchema.optional(),
  orderBy: z.union([CharacterOrderByWithRelationInputSchema.array(), CharacterOrderByWithRelationInputSchema]).optional(),
  cursor: CharacterWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([CharacterScalarFieldEnumSchema, CharacterScalarFieldEnumSchema.array()]).optional()
}).strict()

export const CharacterFindManyArgsSchema: z.ZodType<Omit<Prisma.CharacterFindManyArgs, 'select' | 'include'>> = z.object({
  where: CharacterWhereInputSchema.optional(),
  orderBy: z.union([CharacterOrderByWithRelationInputSchema.array(), CharacterOrderByWithRelationInputSchema]).optional(),
  cursor: CharacterWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([CharacterScalarFieldEnumSchema, CharacterScalarFieldEnumSchema.array()]).optional()
}).strict()

export const CharacterAggregateArgsSchema: z.ZodType<Prisma.CharacterAggregateArgs> = z.object({
  where: CharacterWhereInputSchema.optional(),
  orderBy: z.union([CharacterOrderByWithRelationInputSchema.array(), CharacterOrderByWithRelationInputSchema]).optional(),
  cursor: CharacterWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional()
}).strict()

export const CharacterGroupByArgsSchema: z.ZodType<Prisma.CharacterGroupByArgs> = z.object({
  where: CharacterWhereInputSchema.optional(),
  orderBy: z.union([CharacterOrderByWithAggregationInputSchema.array(), CharacterOrderByWithAggregationInputSchema]).optional(),
  by: CharacterScalarFieldEnumSchema.array(),
  having: CharacterScalarWhereWithAggregatesInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional()
}).strict()

export const CharacterFindUniqueArgsSchema: z.ZodType<Omit<Prisma.CharacterFindUniqueArgs, 'select' | 'include'>> = z.object({
  where: CharacterWhereUniqueInputSchema
}).strict()

export const CharacterFindUniqueOrThrowArgsSchema: z.ZodType<Omit<Prisma.CharacterFindUniqueOrThrowArgs, 'select' | 'include'>> = z.object({
  where: CharacterWhereUniqueInputSchema
}).strict()

export const EquipmentFindFirstArgsSchema: z.ZodType<Omit<Prisma.EquipmentFindFirstArgs, 'select' | 'include'>> = z.object({
  where: EquipmentWhereInputSchema.optional(),
  orderBy: z.union([EquipmentOrderByWithRelationInputSchema.array(), EquipmentOrderByWithRelationInputSchema]).optional(),
  cursor: EquipmentWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([EquipmentScalarFieldEnumSchema, EquipmentScalarFieldEnumSchema.array()]).optional()
}).strict()

export const EquipmentFindFirstOrThrowArgsSchema: z.ZodType<Omit<Prisma.EquipmentFindFirstOrThrowArgs, 'select' | 'include'>> = z.object({
  where: EquipmentWhereInputSchema.optional(),
  orderBy: z.union([EquipmentOrderByWithRelationInputSchema.array(), EquipmentOrderByWithRelationInputSchema]).optional(),
  cursor: EquipmentWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([EquipmentScalarFieldEnumSchema, EquipmentScalarFieldEnumSchema.array()]).optional()
}).strict()

export const EquipmentFindManyArgsSchema: z.ZodType<Omit<Prisma.EquipmentFindManyArgs, 'select' | 'include'>> = z.object({
  where: EquipmentWhereInputSchema.optional(),
  orderBy: z.union([EquipmentOrderByWithRelationInputSchema.array(), EquipmentOrderByWithRelationInputSchema]).optional(),
  cursor: EquipmentWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([EquipmentScalarFieldEnumSchema, EquipmentScalarFieldEnumSchema.array()]).optional()
}).strict()

export const EquipmentAggregateArgsSchema: z.ZodType<Prisma.EquipmentAggregateArgs> = z.object({
  where: EquipmentWhereInputSchema.optional(),
  orderBy: z.union([EquipmentOrderByWithRelationInputSchema.array(), EquipmentOrderByWithRelationInputSchema]).optional(),
  cursor: EquipmentWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional()
}).strict()

export const EquipmentGroupByArgsSchema: z.ZodType<Prisma.EquipmentGroupByArgs> = z.object({
  where: EquipmentWhereInputSchema.optional(),
  orderBy: z.union([EquipmentOrderByWithAggregationInputSchema.array(), EquipmentOrderByWithAggregationInputSchema]).optional(),
  by: EquipmentScalarFieldEnumSchema.array(),
  having: EquipmentScalarWhereWithAggregatesInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional()
}).strict()

export const EquipmentFindUniqueArgsSchema: z.ZodType<Omit<Prisma.EquipmentFindUniqueArgs, 'select' | 'include'>> = z.object({
  where: EquipmentWhereUniqueInputSchema
}).strict()

export const EquipmentFindUniqueOrThrowArgsSchema: z.ZodType<Omit<Prisma.EquipmentFindUniqueOrThrowArgs, 'select' | 'include'>> = z.object({
  where: EquipmentWhereUniqueInputSchema
}).strict()

export const SkillFindFirstArgsSchema: z.ZodType<Omit<Prisma.SkillFindFirstArgs, 'select' | 'include'>> = z.object({
  where: SkillWhereInputSchema.optional(),
  orderBy: z.union([SkillOrderByWithRelationInputSchema.array(), SkillOrderByWithRelationInputSchema]).optional(),
  cursor: SkillWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([SkillScalarFieldEnumSchema, SkillScalarFieldEnumSchema.array()]).optional()
}).strict()

export const SkillFindFirstOrThrowArgsSchema: z.ZodType<Omit<Prisma.SkillFindFirstOrThrowArgs, 'select' | 'include'>> = z.object({
  where: SkillWhereInputSchema.optional(),
  orderBy: z.union([SkillOrderByWithRelationInputSchema.array(), SkillOrderByWithRelationInputSchema]).optional(),
  cursor: SkillWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([SkillScalarFieldEnumSchema, SkillScalarFieldEnumSchema.array()]).optional()
}).strict()

export const SkillFindManyArgsSchema: z.ZodType<Omit<Prisma.SkillFindManyArgs, 'select' | 'include'>> = z.object({
  where: SkillWhereInputSchema.optional(),
  orderBy: z.union([SkillOrderByWithRelationInputSchema.array(), SkillOrderByWithRelationInputSchema]).optional(),
  cursor: SkillWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([SkillScalarFieldEnumSchema, SkillScalarFieldEnumSchema.array()]).optional()
}).strict()

export const SkillAggregateArgsSchema: z.ZodType<Prisma.SkillAggregateArgs> = z.object({
  where: SkillWhereInputSchema.optional(),
  orderBy: z.union([SkillOrderByWithRelationInputSchema.array(), SkillOrderByWithRelationInputSchema]).optional(),
  cursor: SkillWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional()
}).strict()

export const SkillGroupByArgsSchema: z.ZodType<Prisma.SkillGroupByArgs> = z.object({
  where: SkillWhereInputSchema.optional(),
  orderBy: z.union([SkillOrderByWithAggregationInputSchema.array(), SkillOrderByWithAggregationInputSchema]).optional(),
  by: SkillScalarFieldEnumSchema.array(),
  having: SkillScalarWhereWithAggregatesInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional()
}).strict()

export const SkillFindUniqueArgsSchema: z.ZodType<Omit<Prisma.SkillFindUniqueArgs, 'select' | 'include'>> = z.object({
  where: SkillWhereUniqueInputSchema
}).strict()

export const SkillFindUniqueOrThrowArgsSchema: z.ZodType<Omit<Prisma.SkillFindUniqueOrThrowArgs, 'select' | 'include'>> = z.object({
  where: SkillWhereUniqueInputSchema
}).strict()

export const RelationFindFirstArgsSchema: z.ZodType<Omit<Prisma.RelationFindFirstArgs, 'select' | 'include'>> = z.object({
  where: RelationWhereInputSchema.optional(),
  orderBy: z.union([RelationOrderByWithRelationInputSchema.array(), RelationOrderByWithRelationInputSchema]).optional(),
  cursor: RelationWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([RelationScalarFieldEnumSchema, RelationScalarFieldEnumSchema.array()]).optional()
}).strict()

export const RelationFindFirstOrThrowArgsSchema: z.ZodType<Omit<Prisma.RelationFindFirstOrThrowArgs, 'select' | 'include'>> = z.object({
  where: RelationWhereInputSchema.optional(),
  orderBy: z.union([RelationOrderByWithRelationInputSchema.array(), RelationOrderByWithRelationInputSchema]).optional(),
  cursor: RelationWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([RelationScalarFieldEnumSchema, RelationScalarFieldEnumSchema.array()]).optional()
}).strict()

export const RelationFindManyArgsSchema: z.ZodType<Omit<Prisma.RelationFindManyArgs, 'select' | 'include'>> = z.object({
  where: RelationWhereInputSchema.optional(),
  orderBy: z.union([RelationOrderByWithRelationInputSchema.array(), RelationOrderByWithRelationInputSchema]).optional(),
  cursor: RelationWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([RelationScalarFieldEnumSchema, RelationScalarFieldEnumSchema.array()]).optional()
}).strict()

export const RelationAggregateArgsSchema: z.ZodType<Prisma.RelationAggregateArgs> = z.object({
  where: RelationWhereInputSchema.optional(),
  orderBy: z.union([RelationOrderByWithRelationInputSchema.array(), RelationOrderByWithRelationInputSchema]).optional(),
  cursor: RelationWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional()
}).strict()

export const RelationGroupByArgsSchema: z.ZodType<Prisma.RelationGroupByArgs> = z.object({
  where: RelationWhereInputSchema.optional(),
  orderBy: z.union([RelationOrderByWithAggregationInputSchema.array(), RelationOrderByWithAggregationInputSchema]).optional(),
  by: RelationScalarFieldEnumSchema.array(),
  having: RelationScalarWhereWithAggregatesInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional()
}).strict()

export const RelationFindUniqueArgsSchema: z.ZodType<Omit<Prisma.RelationFindUniqueArgs, 'select' | 'include'>> = z.object({
  where: RelationWhereUniqueInputSchema
}).strict()

export const RelationFindUniqueOrThrowArgsSchema: z.ZodType<Omit<Prisma.RelationFindUniqueOrThrowArgs, 'select' | 'include'>> = z.object({
  where: RelationWhereUniqueInputSchema
}).strict()

export const CharacterSetCreateArgsSchema: z.ZodType<Omit<Prisma.CharacterSetCreateArgs, 'select' | 'include'>> = z.object({
  data: z.union([CharacterSetCreateInputSchema, CharacterSetUncheckedCreateInputSchema])
}).strict()

export const CharacterSetUpsertArgsSchema: z.ZodType<Omit<Prisma.CharacterSetUpsertArgs, 'select' | 'include'>> = z.object({
  where: CharacterSetWhereUniqueInputSchema,
  create: z.union([CharacterSetCreateInputSchema, CharacterSetUncheckedCreateInputSchema]),
  update: z.union([CharacterSetUpdateInputSchema, CharacterSetUncheckedUpdateInputSchema])
}).strict()

export const CharacterSetCreateManyArgsSchema: z.ZodType<Prisma.CharacterSetCreateManyArgs> = z.object({
  data: z.union([CharacterSetCreateManyInputSchema, CharacterSetCreateManyInputSchema.array()]),
  skipDuplicates: z.boolean().optional()
}).strict()

export const CharacterSetCreateManyAndReturnArgsSchema: z.ZodType<Prisma.CharacterSetCreateManyAndReturnArgs> = z.object({
  data: z.union([CharacterSetCreateManyInputSchema, CharacterSetCreateManyInputSchema.array()]),
  skipDuplicates: z.boolean().optional()
}).strict()

export const CharacterSetDeleteArgsSchema: z.ZodType<Omit<Prisma.CharacterSetDeleteArgs, 'select' | 'include'>> = z.object({
  where: CharacterSetWhereUniqueInputSchema
}).strict()

export const CharacterSetUpdateArgsSchema: z.ZodType<Omit<Prisma.CharacterSetUpdateArgs, 'select' | 'include'>> = z.object({
  data: z.union([CharacterSetUpdateInputSchema, CharacterSetUncheckedUpdateInputSchema]),
  where: CharacterSetWhereUniqueInputSchema
}).strict()

export const CharacterSetUpdateManyArgsSchema: z.ZodType<Prisma.CharacterSetUpdateManyArgs> = z.object({
  data: z.union([CharacterSetUpdateManyMutationInputSchema, CharacterSetUncheckedUpdateManyInputSchema]),
  where: CharacterSetWhereInputSchema.optional(),
  limit: z.number().optional()
}).strict()

export const CharacterSetUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.CharacterSetUpdateManyAndReturnArgs> = z.object({
  data: z.union([CharacterSetUpdateManyMutationInputSchema, CharacterSetUncheckedUpdateManyInputSchema]),
  where: CharacterSetWhereInputSchema.optional(),
  limit: z.number().optional()
}).strict()

export const CharacterSetDeleteManyArgsSchema: z.ZodType<Prisma.CharacterSetDeleteManyArgs> = z.object({
  where: CharacterSetWhereInputSchema.optional(),
  limit: z.number().optional()
}).strict()

export const CharacterCreateArgsSchema: z.ZodType<Omit<Prisma.CharacterCreateArgs, 'select' | 'include'>> = z.object({
  data: z.union([CharacterCreateInputSchema, CharacterUncheckedCreateInputSchema])
}).strict()

export const CharacterUpsertArgsSchema: z.ZodType<Omit<Prisma.CharacterUpsertArgs, 'select' | 'include'>> = z.object({
  where: CharacterWhereUniqueInputSchema,
  create: z.union([CharacterCreateInputSchema, CharacterUncheckedCreateInputSchema]),
  update: z.union([CharacterUpdateInputSchema, CharacterUncheckedUpdateInputSchema])
}).strict()

export const CharacterCreateManyArgsSchema: z.ZodType<Prisma.CharacterCreateManyArgs> = z.object({
  data: z.union([CharacterCreateManyInputSchema, CharacterCreateManyInputSchema.array()]),
  skipDuplicates: z.boolean().optional()
}).strict()

export const CharacterCreateManyAndReturnArgsSchema: z.ZodType<Prisma.CharacterCreateManyAndReturnArgs> = z.object({
  data: z.union([CharacterCreateManyInputSchema, CharacterCreateManyInputSchema.array()]),
  skipDuplicates: z.boolean().optional()
}).strict()

export const CharacterDeleteArgsSchema: z.ZodType<Omit<Prisma.CharacterDeleteArgs, 'select' | 'include'>> = z.object({
  where: CharacterWhereUniqueInputSchema
}).strict()

export const CharacterUpdateArgsSchema: z.ZodType<Omit<Prisma.CharacterUpdateArgs, 'select' | 'include'>> = z.object({
  data: z.union([CharacterUpdateInputSchema, CharacterUncheckedUpdateInputSchema]),
  where: CharacterWhereUniqueInputSchema
}).strict()

export const CharacterUpdateManyArgsSchema: z.ZodType<Prisma.CharacterUpdateManyArgs> = z.object({
  data: z.union([CharacterUpdateManyMutationInputSchema, CharacterUncheckedUpdateManyInputSchema]),
  where: CharacterWhereInputSchema.optional(),
  limit: z.number().optional()
}).strict()

export const CharacterUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.CharacterUpdateManyAndReturnArgs> = z.object({
  data: z.union([CharacterUpdateManyMutationInputSchema, CharacterUncheckedUpdateManyInputSchema]),
  where: CharacterWhereInputSchema.optional(),
  limit: z.number().optional()
}).strict()

export const CharacterDeleteManyArgsSchema: z.ZodType<Prisma.CharacterDeleteManyArgs> = z.object({
  where: CharacterWhereInputSchema.optional(),
  limit: z.number().optional()
}).strict()

export const EquipmentCreateArgsSchema: z.ZodType<Omit<Prisma.EquipmentCreateArgs, 'select' | 'include'>> = z.object({
  data: z.union([EquipmentCreateInputSchema, EquipmentUncheckedCreateInputSchema])
}).strict()

export const EquipmentUpsertArgsSchema: z.ZodType<Omit<Prisma.EquipmentUpsertArgs, 'select' | 'include'>> = z.object({
  where: EquipmentWhereUniqueInputSchema,
  create: z.union([EquipmentCreateInputSchema, EquipmentUncheckedCreateInputSchema]),
  update: z.union([EquipmentUpdateInputSchema, EquipmentUncheckedUpdateInputSchema])
}).strict()

export const EquipmentCreateManyArgsSchema: z.ZodType<Prisma.EquipmentCreateManyArgs> = z.object({
  data: z.union([EquipmentCreateManyInputSchema, EquipmentCreateManyInputSchema.array()]),
  skipDuplicates: z.boolean().optional()
}).strict()

export const EquipmentCreateManyAndReturnArgsSchema: z.ZodType<Prisma.EquipmentCreateManyAndReturnArgs> = z.object({
  data: z.union([EquipmentCreateManyInputSchema, EquipmentCreateManyInputSchema.array()]),
  skipDuplicates: z.boolean().optional()
}).strict()

export const EquipmentDeleteArgsSchema: z.ZodType<Omit<Prisma.EquipmentDeleteArgs, 'select' | 'include'>> = z.object({
  where: EquipmentWhereUniqueInputSchema
}).strict()

export const EquipmentUpdateArgsSchema: z.ZodType<Omit<Prisma.EquipmentUpdateArgs, 'select' | 'include'>> = z.object({
  data: z.union([EquipmentUpdateInputSchema, EquipmentUncheckedUpdateInputSchema]),
  where: EquipmentWhereUniqueInputSchema
}).strict()

export const EquipmentUpdateManyArgsSchema: z.ZodType<Prisma.EquipmentUpdateManyArgs> = z.object({
  data: z.union([EquipmentUpdateManyMutationInputSchema, EquipmentUncheckedUpdateManyInputSchema]),
  where: EquipmentWhereInputSchema.optional(),
  limit: z.number().optional()
}).strict()

export const EquipmentUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.EquipmentUpdateManyAndReturnArgs> = z.object({
  data: z.union([EquipmentUpdateManyMutationInputSchema, EquipmentUncheckedUpdateManyInputSchema]),
  where: EquipmentWhereInputSchema.optional(),
  limit: z.number().optional()
}).strict()

export const EquipmentDeleteManyArgsSchema: z.ZodType<Prisma.EquipmentDeleteManyArgs> = z.object({
  where: EquipmentWhereInputSchema.optional(),
  limit: z.number().optional()
}).strict()

export const SkillCreateArgsSchema: z.ZodType<Omit<Prisma.SkillCreateArgs, 'select' | 'include'>> = z.object({
  data: z.union([SkillCreateInputSchema, SkillUncheckedCreateInputSchema])
}).strict()

export const SkillUpsertArgsSchema: z.ZodType<Omit<Prisma.SkillUpsertArgs, 'select' | 'include'>> = z.object({
  where: SkillWhereUniqueInputSchema,
  create: z.union([SkillCreateInputSchema, SkillUncheckedCreateInputSchema]),
  update: z.union([SkillUpdateInputSchema, SkillUncheckedUpdateInputSchema])
}).strict()

export const SkillCreateManyArgsSchema: z.ZodType<Prisma.SkillCreateManyArgs> = z.object({
  data: z.union([SkillCreateManyInputSchema, SkillCreateManyInputSchema.array()]),
  skipDuplicates: z.boolean().optional()
}).strict()

export const SkillCreateManyAndReturnArgsSchema: z.ZodType<Prisma.SkillCreateManyAndReturnArgs> = z.object({
  data: z.union([SkillCreateManyInputSchema, SkillCreateManyInputSchema.array()]),
  skipDuplicates: z.boolean().optional()
}).strict()

export const SkillDeleteArgsSchema: z.ZodType<Omit<Prisma.SkillDeleteArgs, 'select' | 'include'>> = z.object({
  where: SkillWhereUniqueInputSchema
}).strict()

export const SkillUpdateArgsSchema: z.ZodType<Omit<Prisma.SkillUpdateArgs, 'select' | 'include'>> = z.object({
  data: z.union([SkillUpdateInputSchema, SkillUncheckedUpdateInputSchema]),
  where: SkillWhereUniqueInputSchema
}).strict()

export const SkillUpdateManyArgsSchema: z.ZodType<Prisma.SkillUpdateManyArgs> = z.object({
  data: z.union([SkillUpdateManyMutationInputSchema, SkillUncheckedUpdateManyInputSchema]),
  where: SkillWhereInputSchema.optional(),
  limit: z.number().optional()
}).strict()

export const SkillUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.SkillUpdateManyAndReturnArgs> = z.object({
  data: z.union([SkillUpdateManyMutationInputSchema, SkillUncheckedUpdateManyInputSchema]),
  where: SkillWhereInputSchema.optional(),
  limit: z.number().optional()
}).strict()

export const SkillDeleteManyArgsSchema: z.ZodType<Prisma.SkillDeleteManyArgs> = z.object({
  where: SkillWhereInputSchema.optional(),
  limit: z.number().optional()
}).strict()

export const RelationCreateArgsSchema: z.ZodType<Omit<Prisma.RelationCreateArgs, 'select' | 'include'>> = z.object({
  data: z.union([RelationCreateInputSchema, RelationUncheckedCreateInputSchema])
}).strict()

export const RelationUpsertArgsSchema: z.ZodType<Omit<Prisma.RelationUpsertArgs, 'select' | 'include'>> = z.object({
  where: RelationWhereUniqueInputSchema,
  create: z.union([RelationCreateInputSchema, RelationUncheckedCreateInputSchema]),
  update: z.union([RelationUpdateInputSchema, RelationUncheckedUpdateInputSchema])
}).strict()

export const RelationCreateManyArgsSchema: z.ZodType<Prisma.RelationCreateManyArgs> = z.object({
  data: z.union([RelationCreateManyInputSchema, RelationCreateManyInputSchema.array()]),
  skipDuplicates: z.boolean().optional()
}).strict()

export const RelationCreateManyAndReturnArgsSchema: z.ZodType<Prisma.RelationCreateManyAndReturnArgs> = z.object({
  data: z.union([RelationCreateManyInputSchema, RelationCreateManyInputSchema.array()]),
  skipDuplicates: z.boolean().optional()
}).strict()

export const RelationDeleteArgsSchema: z.ZodType<Omit<Prisma.RelationDeleteArgs, 'select' | 'include'>> = z.object({
  where: RelationWhereUniqueInputSchema
}).strict()

export const RelationUpdateArgsSchema: z.ZodType<Omit<Prisma.RelationUpdateArgs, 'select' | 'include'>> = z.object({
  data: z.union([RelationUpdateInputSchema, RelationUncheckedUpdateInputSchema]),
  where: RelationWhereUniqueInputSchema
}).strict()

export const RelationUpdateManyArgsSchema: z.ZodType<Prisma.RelationUpdateManyArgs> = z.object({
  data: z.union([RelationUpdateManyMutationInputSchema, RelationUncheckedUpdateManyInputSchema]),
  where: RelationWhereInputSchema.optional(),
  limit: z.number().optional()
}).strict()

export const RelationUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.RelationUpdateManyAndReturnArgs> = z.object({
  data: z.union([RelationUpdateManyMutationInputSchema, RelationUncheckedUpdateManyInputSchema]),
  where: RelationWhereInputSchema.optional(),
  limit: z.number().optional()
}).strict()

export const RelationDeleteManyArgsSchema: z.ZodType<Prisma.RelationDeleteManyArgs> = z.object({
  where: RelationWhereInputSchema.optional(),
  limit: z.number().optional()
}).strict()

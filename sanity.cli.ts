import { defineCliConfig } from 'sanity/cli'
import { dataset, projectId } from './sanity/env'

export default defineCliConfig({
  api: { projectId, dataset },
  // `npm run typegen` rewrites sanity/sanity.types.ts from the schema and the queries.
  typegen: {
    path: './sanity/queries.ts',
    schema: './sanity/schema.json',
    generates: './sanity/sanity.types.ts',
  },
})

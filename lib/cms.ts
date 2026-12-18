import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'

export const cms = createCms({ config })
export async function getProjects() {
  const entry = await cms.getEntry('portfolio', 'projects')
  return entry?.data.projects ?? []
}
export type Project = Awaited<ReturnType<typeof getProjects>>[number]

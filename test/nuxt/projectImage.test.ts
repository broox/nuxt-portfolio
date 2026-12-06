import { describe, expect, it } from 'vitest'

describe('getProjectImage', () => {
  const project = getProject('derek-broox-com')!

  it('returns the screenshot for a project or version', () => {
    expect(getProjectImage(project, project.versions.at(-1))).toBe('/images/derek-broox-com-v8.png')
  })

  it('returns undefined when no screenshot exists', () => {
    expect(getProjectImage({ ...project, slug: 'does-not-exist' })).toBeUndefined()
  })
})

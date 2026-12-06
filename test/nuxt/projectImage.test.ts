import { describe, expect, it } from 'vitest'

describe('getProjectImage', () => {
  const project = getProject('derek-broox-com')!

  it('returns the screenshot for a project version', () => {
    expect(getProjectImage(project, project.versions[0])).toBe('/images/derek-broox-com-v1.png')
  })

  it('returns undefined when no screenshot exists', () => {
    expect(getProjectImage({ ...project, slug: 'does-not-exist' })).toBeUndefined()
  })
})

import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import semver from 'semver'

// Guards the rule that the @worldware/msg peer and dev ranges stay in step:
// the version we build and test against must be one consumers are allowed to
// install. On 0.x, `^0.13.0` silently excluded 0.14.0 (see #34).
const readJson = (path: string) =>
  JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))

const pkg = readJson('../../package.json')
const installed = readJson('../../node_modules/@worldware/msg/package.json')

describe('@worldware/msg peer range', () => {
  it('accepts the installed (dev) version', () => {
    const range = pkg.peerDependencies['@worldware/msg']
    expect(semver.satisfies(installed.version, range), `${installed.version} vs ${range}`).toBe(true)
  })

  it('accepts later 0.x minors', () => {
    const range = pkg.peerDependencies['@worldware/msg']
    expect(semver.satisfies('0.99.0', range), range).toBe(true)
  })
})

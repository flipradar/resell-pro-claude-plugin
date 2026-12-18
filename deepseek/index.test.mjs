import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { apply, inject, name } from './index.mjs'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const manifest = JSON.parse(read('package.json'))

test('the bundle inserts just one plugin and uses the public MCP endpoint', () => {
  assert.equal(read(manifest.dsh.bundle.patch).trim(), `- insert:
    - id: ${name}
      name: ${manifest.name}`)
  assert.deepEqual(inject, ['mcpManager'])
  const servers = []
  apply({ mcpManager: { register: (...args) => servers.push(args) }, inject() {} })
  const { type, url } = JSON.parse(read('server.json')).remotes[0]
  assert.deepEqual(servers, [[name, {
    transport: type, url, oauth: { credentialKey: 'mcp-client/resell-pro' }, toolLoading: 'on-demand',
  }]])
})

test('the optional account panel is tied to the same server and unloads with its scope', () => {
  let panel, dispose
  apply({
    mcpManager: { register() {} },
    inject(services, activate) {
      assert.deepEqual(services, ['mcpAccounts'])
      activate({
        effect(start) { dispose = start() },
        mcpAccounts: { register(account) { panel = account; return () => { panel = undefined } } },
      })
    },
  })
  assert.equal(panel.server, name)
  assert.equal(panel.packageName, manifest.name)
  for (const language of ['en', 'zh']) {
    assert.equal(JSON.parse(read(`locale/${language}.json`)).meta.title, 'Resell Pro')
    assert.match(panel.copy.connect[language], /Resell Pro/)
  }
  dispose()
  assert.equal(panel, undefined)
})

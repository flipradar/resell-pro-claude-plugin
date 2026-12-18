// The host owns the OAuth flow, token storage and the lifetime of the registration.
export const name = 'resell-pro'
export const inject = ['mcpManager']

const connect = { en: 'Connect Resell Pro', zh: '连接 Resell Pro' }
const connected = { en: 'Resell Pro is connected.', zh: '已连接 Resell Pro。' }
const copy = {
  title: { en: 'Resell Pro account', zh: 'Resell Pro 账号' },
  connect,
  activation: {
    title: connect,
    body: {
      en: 'Sign in to compare Vinted prices or track sales for a shop you have linked.',
      zh: '登录后即可比较 Vinted 价格或跟踪已关联店铺的销售情况。',
    },
  },
  detail: {
    disconnected: { en: 'Connect your Resell Pro account to get started.', zh: '请先连接你的 Resell Pro 账号。' },
    waitingBrowser: { en: 'Approve access in your browser.', zh: '请在浏览器中授权。' },
    authorizing: { en: 'Checking access to Resell Pro…', zh: '正在验证 Resell Pro 授权…' },
    connecting: { en: 'Connecting to Resell Pro…', zh: '正在连接 Resell Pro…' },
    connected,
    rejected: { en: 'Sign in to Resell Pro again.', zh: '请重新登录 Resell Pro。' },
    scope: { en: 'Reconnect to approve the required permissions.', zh: '请重新连接并授予所需权限。' },
  },
  signOut: {
    title: { en: 'Sign out of Resell Pro?', zh: '退出 Resell Pro？' },
    body: {
      en: 'This removes the saved authorization on this host. Your linked shop stays in Resell Pro.',
      zh: '此操作将移除此主机保存的授权。你的店铺仍与 Resell Pro 关联。',
    },
  },
  notice: { connected, signedOut: { en: 'Signed out of Resell Pro.', zh: '已退出 Resell Pro。' } },
}

export function apply(ctx) {
  ctx.mcpManager.register(name, {
    transport: 'streamable-http',
    url: 'https://resellpro.com/mcp',
    oauth: { credentialKey: 'mcp-client/resell-pro' },
    toolLoading: 'on-demand',
  })

  // Only hosts with the Plugins account UI need the sign-in controls.
  ctx.inject(['mcpAccounts'], (scope) => {
    scope.effect(() => scope.mcpAccounts.register({
      server: name, packageName: 'dsh-resell-pro', copy,
    }), 'Resell Pro account')
  })
}

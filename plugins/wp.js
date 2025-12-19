// plugins/wp.js
import WPApi from 'wpapi'
import * as WPApiExtensions from 'wpapi-extensions'

export default (ctx, inject) => {
  const { $config } = ctx

  let hostname = ''

  if (process.client) {
    hostname = window.location.hostname
  } else if (process.server) {
    const req = ctx.req
    const hostHeader = req?.headers?.['x-forwarded-host'] || req?.headers?.host || ''
    hostname = hostHeader.split(':')[0]
  }

  const isPreprod =
    hostname.includes('staging.pavillonnoir.com') ||
    hostname.includes('localhost') ||
    hostname.startsWith('192.168.')

  const endpointBase = isPreprod
    ? $config.backendBaseUrlLocal
    : $config.backendBaseUrlProd

  const endpoint = endpointBase.replace(/\/$/, '') + '/wp-json'

  const wp = new WPApi({
    endpoint,
    extensions: true,
    sitemap: false,
    username: undefined,
    password: undefined
  })

  WPApiExtensions.registerWuxt(wp)

  inject('wp', wp)
}

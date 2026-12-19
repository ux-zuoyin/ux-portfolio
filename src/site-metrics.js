import site from './production-site.json'

// Only the public SDK identifier belongs in this bundle.
if (
  import.meta.env.PROD &&
  import.meta.env.MODE === 'production' &&
  location.origin === site.origin &&
  window.self === window.top &&
  !document.getElementById('LA_COLLECT')
) {
  const sdk = document.createElement('script')
  sdk.id = 'LA_COLLECT'
  sdk.async = true
  sdk.src = 'https://sdk.51.la/js-sdk-pro.min.js'
  sdk.onload = () => {
    window.LA?.init?.({
      id: site.id,
      ck: site.id,
      hashMode: true,
      autoTrack: true,
      screenRecord: false,
    })
  }
  document.head.append(sdk)

  document.addEventListener(
    'click',
    (event) => {
      const link = event.target.closest?.('a[href]')
      if (
        !link ||
        !/^https?:$/.test(link.protocol) ||
        link.origin === location.origin
      )
        return
      window.LA?.track?.('studio_outbound', { host: link.hostname })
    },
    true,
  )
}

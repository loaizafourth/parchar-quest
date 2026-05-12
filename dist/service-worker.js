self.addEventListener('install', (event) => {
  self.skipWaiting()
  console.log('Service Worker installed.')
})

self.addEventListener('activate', (event) => {
  self.clients.claim()
  console.log('Service Worker activated.')
})

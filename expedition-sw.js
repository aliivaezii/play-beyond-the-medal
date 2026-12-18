// Retire the earlier Story launcher on its own scope. Leave saves and other caches alone.
// Returning tabs can use the updated entry page on their next navigation.
'use strict';
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => {
  event.waitUntil(self.registration.unregister());
});

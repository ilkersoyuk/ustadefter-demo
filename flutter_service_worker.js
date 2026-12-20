'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "ffe10a137255ec45b51ef43668e0fba8",
"assets/AssetManifest.bin.json": "75f2cba3d64cbb0dfda0228871697004",
"assets/AssetManifest.json": "745fe2d574ee0d469a52f98bc424e563",
"assets/assets/bath.webp": "4417b47aa4559124bc0aa834659dfb12",
"assets/assets/book.webp": "39e60c6af7571b15744b8bb56ce8ade1",
"assets/assets/entry.webp": "5df06542aaca023125494a695614db42",
"assets/assets/inter-license.txt": "5e95cb23ed621124015c5d23224ba2d3",
"assets/assets/Inter_400Regular.ttf": "51b6ad87261f18b6433ec52871ddfabc",
"assets/assets/Inter_500Medium.ttf": "90394d5ed46a5342dad1205b7f7f4d07",
"assets/assets/Inter_600SemiBold.ttf": "df51a988952e64b42b6ce13a28e7ffca",
"assets/assets/Inter_700Bold.ttf": "6e237de4f1f413afa2fcc45c77ac343a",
"assets/assets/jakarta-license.txt": "028e355944f58645eb2a8d190e6b24f6",
"assets/assets/Jakarta_700Bold.ttf": "90a98274b99a05f15ac37b415a7246f7",
"assets/assets/Jakarta_800ExtraBold.ttf": "c46cd0ce976daaba8b031bc7684d0b89",
"assets/assets/kitchen.webp": "7f26f7e0a404b98f0cd461dc59c49b21",
"assets/assets/logo.png": "697adc8a73ad39fde2049f99a2abbb3c",
"assets/assets/tv.webp": "b9f4ffe7ba92a38c27e290dcd06e4537",
"assets/assets/wardrobe.webp": "715d7bc96279430b5f29eea624256e59",
"assets/FontManifest.json": "0179d8ea281104e6a91f872bb4da43d0",
"assets/fonts/MaterialIcons-Regular.otf": "8e01505b096066b15622b01e3de8709d",
"assets/NOTICES": "f0dc2a04dc67761e55fd44d2a461eb7b",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"destek.html": "1e7e752f9e2f5fa788e66b1fdf32c6f7",
"favicon.png": "53765ff4d62ec85feb10bad21e274c4f",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "1770e6f9a4d74c2012f76577e39c1995",
"fonts/notosanssymbols/OFL.txt": "b3cff591e58ea52215f0ba0543548b18",
"fonts/notosanssymbols/v43/rP2up3q65FkAtHfwd-eIS2brbDN6gxP34F9jRRCe4W3gfQ8gb_VFRkzrbQ.woff2": "c6a8512ca64752f75550e37c898e3560",
"fonts/roboto/LICENSE.txt": "3b83ef96387f14655fc854ddc3c6bd57",
"fonts/roboto/NOTICE.txt": "38285433d8d2ef247f9b3d291503dc35",
"fonts/roboto/v32/KFOmCnqEu92Fr1Me4GZLCzYlKw.woff2": "e507bd45228483ae2f864d36f26bb43e",
"gizlilik.html": "2d592b954c0275a59ed4371aee0f047c",
"icons/apple-touch-icon.png": "c389d566af9c689286dd302766b9117d",
"icons/Icon-192.png": "437c8dac6240e6cfd25c8eecfc68c1b4",
"icons/Icon-512.png": "a7842005c45e58a6fd6c8426bcc098b1",
"icons/Icon-maskable-192.png": "266ae342fd4bc6abcc7b325d578fab42",
"icons/Icon-maskable-512.png": "959cc1a02f0976a0a26e40dfb39ffd01",
"index.html": "5e39b505e2b5ed3ddef4eb0f6f8b721d",
"/": "5e39b505e2b5ed3ddef4eb0f6f8b721d",
"main.dart.js": "caf4fe0fe86f2c7456af7d97927a93b6",
"manifest.json": "58f89b1bf6fff877a141129a38f19f48",
"version.json": "2fe2379f5e1c938c09a755799cd366c0"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}

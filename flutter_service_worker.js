'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter_bootstrap.js": "366adfdfb66155657602958abe1a138f",
"assets.zip": "ac1818bae1d7de65e48cc460bb70909f",
"version.json": "ef75676b2aa7fd3fd312347b5c0bfe5d",
"index.html": "bf27f5aebf0d6d506a13b56212ffba9e",
"/": "bf27f5aebf0d6d506a13b56212ffba9e",
"main.dart.js": "2877c1a77956e950806435462119ff95",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"icons.zip": "8c0ae191d748af2b87e383492e35d548",
"favicon.png": "39cbac54f166c77d513c4c17c2f041b4",
"icons/apple-icon-144x144.png": "51eca19e15133df542e1f2fa4d682637",
"icons/android-icon-192x192.png": "08cf359de206363368341509bd471812",
"icons/apple-icon-precomposed.png": "0a5e95ce1bd68aec49fd97e9b667c201",
"icons/apple-icon-114x114.png": "f68296809316d38f3ab1072ac9ddbc08",
"icons/Icon-192.png": "08cf359de206363368341509bd471812",
"icons/Icon-maskable-192.png": "08cf359de206363368341509bd471812",
"icons/apple-icon-57x57.png": "576ab87b583832ebb366c10c36763677",
"icons/apple-icon-152x152.png": "5a62add81a49cc062d6fae090f3ceaf9",
"icons/android-icon-72x72.png": "8d2d647166cb0dc84eb0aabe21283f77",
"icons/android-icon-96x96.png": "53c9d28bd14562bfcb3a68b37223e10e",
"icons/android-icon-36x36.png": "ddfb7715b380fd9c8b8e12528ec1696b",
"icons/apple-icon-180x180.png": "0a5e95ce1bd68aec49fd97e9b667c201",
"icons/android-icon-48x48.png": "afa036102ff58491095ab39c61a80d54",
"icons/apple-icon-76x76.png": "821e26f0bffbe03747bd1f6cebbe25bf",
"icons/apple-icon-60x60.png": "1b94ac70bb308e4cf4fa24ecba888f64",
"icons/Icon-maskable-512.png": "e6e32c724591720f708af56ac81f6ca3",
"icons/android-icon-144x144.png": "51eca19e15133df542e1f2fa4d682637",
"icons/apple-icon-72x72.png": "8d2d647166cb0dc84eb0aabe21283f77",
"icons/apple-icon-120x120.png": "79abf2b7fcffe856bc3a4de83759ae71",
"icons/Icon-512.png": "e6e32c724591720f708af56ac81f6ca3",
"manifest.json": "1c9fb5b3e9ba14d28655e749c9b333b7",
"canvaskit.zip": "2f2cfaf74764f28aa030715cf74b53ad",
"assets/NOTICES": "f2720a5e925f7e869460ab6792949289",
"assets/FontManifest.json": "06cbc76a6d1a30023878edb8b83c5c3a",
"assets/AssetManifest.bin.json": "2c33359fe210db35dbed333ecef45788",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"assets/AssetManifest.bin": "0b1e295e65bf6d061a8c943150bd6809",
"assets/fonts/MaterialIcons-Regular.otf": "3c66ad23aedf8b6c7fca29f6e85170af",
"assets/assets/images/train.png": "027be7db1c7ad5d3afac518d92a4fb86",
"assets/assets/images/WeekendLogo.png": "dfb3f81a64d4e0deb9db421d54e29b18",
"assets/assets/images/link.png": "dabce3e3f1f256bf01eb796ff3145818",
"assets/assets/images/instagram.png": "b609b3578f719f8b8e7b2c1748b39962",
"assets/assets/images/noPic.png": "5205060453ad787c44a38d42ea05ab04",
"assets/assets/images/weekend.png": "1a59c2669f5443d04008dc5e6786736a",
"assets/assets/images/remove.png": "7edbef54b2f423a4ae3ff9219305f44b",
"assets/assets/images/location.png": "934749b1881d8706cbd8a5477a0f03f5",
"assets/assets/images/phone.png": "b23f8423f484582351ff75009e4797b8",
"assets/assets/images/radLogo.png": "8033769e8d86df19618fd2653bd757c5",
"assets/assets/images/radview.png": "9dc76f29747df0f0efa9729368a4ffb9",
"assets/assets/fonts/Peyda-SemiBold.ttf": "e4cfa679e340a41e3cb586e1586efa56",
"assets/assets/fonts/peyda-extralight.ttf": "cfc56c6d586df9bca985d3828e60eee4",
"assets/assets/fonts/NPINAZANINBOLD.TTF": "c60ff24b97e23eabd722f44f4fcc23de",
"assets/assets/fonts/popb.ttf": "6f1520d107205975713ba09df778f93f",
"assets/assets/fonts/SHABNAM-BOLD-FD.TTF": "6434a8c072c7c2bbc349ccfff4f5c496",
"assets/assets/fonts/Peyda-Black.ttf": "d073b988d2a560be7e799de3487767aa",
"assets/assets/fonts/SHABNAM-MEDIUM-FD.TTF": "c4edea41d105d1060a4d9b7bee7798f0",
"assets/assets/fonts/MJ_PROMOTERLT.TTF": "5a801a311081669ae4ad8e1cc2c23232",
"assets/assets/fonts/lilj.otf": "b17114e6118c9161729793b216657134",
"assets/assets/fonts/Peyda-Bold.ttf": "30fa25c99fe33691d39c95bf780bf7c1",
"assets/assets/fonts/Peyda-Thin.ttf": "2e435ba1d29a2d797af6e0604a567de7",
"assets/assets/fonts/Peyda-Regular.ttf": "de0f248c718bc9b98ea243373ab7a413",
"assets/assets/fonts/Peyda-ExtraBold.ttf": "fa1a748d389e8a6cf85e137174c760d6",
"assets/assets/fonts/Peyda-Medium.ttf": "3178e938ec48f366595b499256ee8934",
"assets/assets/fonts/peyda-light.ttf": "db4dfe8453812d1fe42701918e1b6398",
"assets/assets/fonts/popm.ttf": "bf59c687bc6d3a70204d3944082c5cc0",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01"};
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

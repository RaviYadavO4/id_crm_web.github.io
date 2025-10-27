'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "f7b6b72baca015b0e4765311a7f816a5",
"assets/AssetManifest.bin.json": "892acb8c02c400eeefb5507be43a9965",
"assets/AssetManifest.json": "8edfd4a09d08d440bd98881fd7ad4780",
"assets/assets/images/home/dashboard_active_print_orders.png": "8e67d3d7dafa19ab8b60b5a1c0fef3ba",
"assets/assets/images/home/dashboard_total_billing.png": "870f357c9a8f38c3c79aff93d44f0cb7",
"assets/assets/images/home/dashboard_total_companies.png": "0a7cf37fdd45b32b8e1a84cd5fa2bcbb",
"assets/assets/images/home/total_trust_card.png": "e1a1421aed243e1c3c1eb8eac44779d1",
"assets/assets/images/print/poa_completed_bg.png": "252b858e0e5f19a6c7041a49cd15ff12",
"assets/assets/images/print/poa_printed_bg.png": "eda2b200093c5ef1b9435d2ce6f8fe73",
"assets/assets/images/print/poa_printing_bg.png": "1b487fe713a2a5b8001055847a434b41",
"assets/assets/images/print/poa_queued_bg.png": "f15ef13881935ca17fdc62cc069ba772",
"assets/assets/images/print/poa_submitted_bg.png": "2069e89e2fe8156d088bdba8f18d1de8",
"assets/assets/images/print/poa_total_orders_bg.png": "be6a65ce62bfd5eb2c32271b547c10c1",
"assets/assets/images/trust/trust_total_revenue_bg.png": "965b48a2a63e80ab1d56fe5b84c97c7c",
"assets/assets/images/trust/trust_total_schools_bg.png": "b6781aa4b66a5f8916d759e89d2ee369",
"assets/assets/images/trust/trust_total_trusts_bg.png": "996d16ee2afe4331f02e5feb0495fc0c",
"assets/assets/svg/home/billing_icon.svg": "4f2d34cfd8a0e7be0b98c2173d41e379",
"assets/assets/svg/home/compnies_icon.svg": "af58aa1e27585987bed1963c9fc15df0",
"assets/assets/svg/home/print_icon.svg": "74eeb8cdef65eb08774d23ddbe8c0873",
"assets/assets/svg/home/stock_icon.svg": "5960b652ee865c09233d750a9141cb0a",
"assets/assets/svg/home/trust_icon.svg": "3c8553807911997533f743cfc69f270d",
"assets/assets/svg/print/poa_completed_bg.svg": "ef05c1d16a959f09c19c1a7906d9bc3b",
"assets/assets/svg/print/poa_printed_bg.svg": "c5469c078cc67710f3361728fc02f9ce",
"assets/assets/svg/print/poa_printing_bg.svg": "3748b43cccbe4ab57c2bc7b5a4848bd1",
"assets/assets/svg/print/poa_queued_bg.svg": "030bc62dfb9a7a75776cf93a7ad61d5a",
"assets/assets/svg/print/poa_submitted_bg.svg": "3c9665c9f95bf2a8c763a17121d1012e",
"assets/assets/svg/print/poa_total_orders%2520_bg.svg": "410fcc0fb10fd60e5536fa28d3c1d24e",
"assets/assets/svg/school/sdb_school_icon.svg": "d2574d509876129c7ab258cbcc878b36",
"assets/assets/svg/school/sdb_total_student_icon.svg": "b258f7e76d6752ec0451a23f283b1d5a",
"assets/assets/svg/trust/tm_school_icon.svg": "2639bbdb01f47c4d06e9279b659cbfd2",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "21bc2e31ba74fcc086eb0c282652ee20",
"assets/NOTICES": "20f5ff4ac84069d7161c0db4216d9da1",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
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
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "b41407bbc5c2c6ebe43aed34bcdcb12c",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "3d5f091ab063889d2f1a23223bc8acec",
"/": "3d5f091ab063889d2f1a23223bc8acec",
"main.dart.js": "5704e038a64044753b320dbea7d02e36",
"manifest.json": "9f691eab152363936a5867ff1b577fa4",
"version.json": "43e135e407c18be775f82f6b4cddd647"};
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

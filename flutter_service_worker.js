'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "a8297d555dd34879e8e48e1cf12acefa",
".git/config": "a5c096364c42c857aa9602bc56f7072e",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "cfb9a582bffbbbe02b0f545228f2ab77",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "2d52c565b906d6bbadd13e41682b5f57",
".git/logs/refs/heads/main": "e9e24a16c8998de275e6a7e0534c49ec",
".git/logs/refs/remotes/origin/main": "14ca36f9e7d080b48a3d053972d8311e",
".git/objects/00/36b32ee7244c497ff8cdf12f6d92d54d288cbd": "8514dfba08eed15baa9cee4128a47d69",
".git/objects/02/1d4f3579879a4ac147edbbd8ac2d91e2bc7323": "9e9721befbee4797263ad5370cd904ff",
".git/objects/11/bc5dcc75bb5b282ecbc57993ed0b5b93b7864d": "afc6b86f9696947926b7791c98ad4e01",
".git/objects/15/13aeddaa335a4fd825214bbbdd27d6bd331c6c": "033fc139f3a686dd9b80a86154d5bf51",
".git/objects/20/3a3ff5cc524ede7e585dff54454bd63a1b0f36": "4b23a88a964550066839c18c1b5c461e",
".git/objects/25/4bfaffdf5eefdee5fde367732e74145c089cfa": "0631b624b3384e37f771d78fcfa5acf1",
".git/objects/27/0044bcbaf8ce4fe496e1e8bcd7f7198dd8bfda": "ded5267d26d84ea1bf790a743d4ed7b9",
".git/objects/29/f22f56f0c9903bf90b2a78ef505b36d89a9725": "e85914d97d264694217ae7558d414e81",
".git/objects/36/44d01ede676db55f01d32dc26328f6ef458989": "1b760ea3f7b260126f8c5fdc544247d6",
".git/objects/3b/fc4a09113c2c0bc22ac634f3c761d418a8babe": "56aa020996e2e556ca40328e9b73b96d",
".git/objects/4b/d7a0f60db865c5c507a17e9c3a21cc5459900e": "5e7bcf3cc79e9758fbaeeb50222997ee",
".git/objects/4c/3737f8cf87cd3836e3b92907a6a776d933cf1e": "2f662d545f55a652073f4e7900670dbc",
".git/objects/4d/bf9da7bcce5387354fe394985b98ebae39df43": "534c022f4a0845274cbd61ff6c9c9c33",
".git/objects/4f/40dabe4430b4d7288c6ae92d8fc3e17cf8e410": "7c1843130f2c3787540ded5445c7793a",
".git/objects/4f/fbe6ec4693664cb4ff395edf3d949bd4607391": "2beb9ca6c799e0ff64e0ad79f9e55e69",
".git/objects/51/3f28c1ffbfd5cbb3e533280c058805f64cde52": "0c329170d3f3f10cc81a9d9ff3971eb5",
".git/objects/61/35c78e2c0efdef8b847e6de0440fb2a5bbe377": "90ec6d08c1a5c2e15e8fac25f9577a97",
".git/objects/66/c8331249eb441d004c7eb71fd952e5fdc31c3d": "c9c8113e2eae4c4db008afd28dd9669f",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/78/83a631ba7adb1702f7368b0266cc6e58bc3b6b": "7b9ec155545368acadfb606fee3df06a",
".git/objects/7a/6c1911dddaea52e2dbffc15e45e428ec9a9915": "f1dee6885dc6f71f357a8e825bda0286",
".git/objects/7e/33c6fae69d30d21a990c5b6dfdc357a0414736": "84f95639195ab992f375926c700f61ee",
".git/objects/82/039646eae58381941a128edf3dd254c98a2961": "ba71a4099c57c699fe2ac9b609735b8e",
".git/objects/84/345646d8f4cfce27a098f79aa8a70063f3a3c5": "5f27722b73535c35ea81322d26f60176",
".git/objects/88/cfd48dff1169879ba46840804b412fe02fefd6": "e42aaae6a4cbfbc9f6326f1fa9e3380c",
".git/objects/8a/aa46ac1ae21512746f852a42ba87e4165dfdd1": "1d8820d345e38b30de033aa4b5a23e7b",
".git/objects/95/ffcef8b5a8f31ded332a935735d31eb4e4629f": "33547398a4a050f9f39e7771ad24ea46",
".git/objects/98/0d49437042d93ffa850a60d02cef584a35a85c": "8e18e4c1b6c83800103ff097cc222444",
".git/objects/9b/3ef5f169177a64f91eafe11e52b58c60db3df2": "91d370e4f73d42e0a622f3e44af9e7b1",
".git/objects/9e/3b4630b3b8461ff43c272714e00bb47942263e": "accf36d08c0545fa02199021e5902d52",
".git/objects/9f/89ab6fe4c19b2ed8a7dac78f69a5422e9dfdb9": "d81f8f3b96ae9589d837398926958dad",
".git/objects/ae/c43ddc45a57158388d3777cf39bc1d33c6981e": "a0558dcb8d8648acbd8de405fd4e22a4",
".git/objects/b1/3f4fafc2d33fd4b085eed805fe8c0d8e6d9be0": "43aa50379a06b1586e7ed8649c67dea6",
".git/objects/b6/b8806f5f9d33389d53c2868e6ea1aca7445229": "b14016efdbcda10804235f3a45562bbf",
".git/objects/b7/49bfef07473333cf1dd31e9eed89862a5d52aa": "36b4020dca303986cad10924774fb5dc",
".git/objects/b8/dbf67646fec2996c925e8af4dafc768a5f31a5": "6aef511c25a1737543757999c1bf7045",
".git/objects/b9/2a0d854da9a8f73216c4a0ef07a0f0a44e4373": "f62d1eb7f51165e2a6d2ef1921f976f3",
".git/objects/c1/6d2c4ecdafd74b2bf5ad2a2e7152b0746410a5": "fa7b5c90450c994b4569aa416228351d",
".git/objects/c4/016f7d68c0d70816a0c784867168ffa8f419e1": "fdf8b8a8484741e7a3a558ed9d22f21d",
".git/objects/c4/cfc41316b1ac2b34e4378b6af677b720ed84a5": "602c0933357d21c5ddf019c00c2d1d2d",
".git/objects/c5/ccef9fa53653fa394df5ebbe4940e9df232c6f": "79374cac2c5fe15c33989250b0a3c7cd",
".git/objects/c8/ed67e61d8baf788a6793e422cf4234bee781be": "1b92beaac56a981cdcffe9599e79a224",
".git/objects/ca/3bba02c77c467ef18cffe2d4c857e003ad6d5d": "316e3d817e75cf7b1fd9b0226c088a43",
".git/objects/cd/550347011a9a7e3d2594302ef5c868e2bd769e": "0629a39e54aa2e414570fe4666d5eb11",
".git/objects/cf/dddc9c0425e19fcf54dba06e5b7e5f24630869": "1a0fe62eebb18c0bcea4099a5652ce8d",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d6/9c56691fbdb0b7efa65097c7cc1edac12a6d3e": "868ce37a3a78b0606713733248a2f579",
".git/objects/d7/757a7ac4d2e678602a567b664d3d423fab4ccf": "e195628e1d7125ec71ec6b8cf5e72751",
".git/objects/e2/52abd724e444de1ecf5606ae0bc87a618daf2b": "186a91dd0f918fad98f7095b36c19068",
".git/objects/e3/e9ee754c75ae07cc3d19f9b8c1e656cc4946a1": "14066365125dcce5aec8eb1454f0d127",
".git/objects/e6/88265f2082cc14bf723ade9c668417c3e24d54": "e8404263f26b29444c2ed7f1190a5f6a",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/eb/9b4d76e525556d5d89141648c724331630325d": "37c0954235cbe27c4d93e74fe9a578ef",
".git/objects/ed/3c0d38efb9b3f4ed21198a1936805440bac0d9": "9438281300f01a69772035175e4cc5dc",
".git/objects/ed/704ae5cc8a6c590289678489c2f5d2dbdc2fa0": "17a934a7d20b9352ee31832dde1641c5",
".git/objects/ed/b2fe696fdf3413f3363994b49d0347777ad76b": "ba70588fde6242bdb186b48563ed499f",
".git/objects/ed/b55d4deb8363b6afa65df71d1f9fd8c7787f22": "886ebb77561ff26a755e09883903891d",
".git/objects/ed/d990a6b4a972cc2a0a4df30efc171244d37fe2": "404db3c3f07afc16a33b1b586b253d95",
".git/objects/ef/5974b139591b567b4436ef96d8af9a33e4e448": "5c51fb83222cb2d29d6c2b7797051af9",
".git/objects/ef/860d3fb4b9e20033fa0a65d0b707edd1aa1d66": "b9f47ca6d9af74ee16255ba9efaf9d51",
".git/objects/f2/04823a42f2d890f945f70d88b8e2d921c6ae26": "6b47f314ffc35cf6a1ced3208ecc857d",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/fe/3b987e61ed346808d9aa023ce3073530ad7426": "dc7db10bf25046b27091222383ede515",
".git/objects/fe/644340a537354e4d143fcbbb10cd8e3e2a398e": "ca90a0710702dac678634632d0142f97",
".git/refs/heads/main": "cb943702d1e1fa582d33ad9d48b74306",
".git/refs/remotes/origin/main": "cb943702d1e1fa582d33ad9d48b74306",
"assets/AssetManifest.bin": "37f8679a666a3692111fed6ee46251bd",
"assets/AssetManifest.bin.json": "a5fbf7e49a9d681f3d8780ec8e32c209",
"assets/AssetManifest.json": "68ab4141326ddf0c9e2291681e14e90b",
"assets/assets/bg/lines_bg.png": "1f396cdcedfeb60ec28dd07aaf8ceaf0",
"assets/assets/bgvideo/bg.mp4": "f4fc9ba062f68744c143a0cf2625059b",
"assets/assets/images/1.png": "350e998cae7a9cae5a151923f37b6913",
"assets/assets/images/2.png": "ed52605bdc14fc04e69327b29958d977",
"assets/assets/images/3.png": "bec1ff6b4c1d6daae9be4e3e43dff690",
"assets/assets/images/4.png": "8f1cdc1f0839df29d5a9b0c028f0dc01",
"assets/assets/images/my.jpg": "a115a14e14e55ec5a921d02ca10ed7c5",
"assets/assets/json/Female%2520Employee%2520Working%2520on%2520Data%2520Security.json": "7f24b6a1807caa53ee3fe06bde4c6517",
"assets/assets/json/Robot%2520says%2520hello.json": "b2334c33eeaa317e11b3a651c7532b9c",
"assets/FontManifest.json": "c75f7af11fb9919e042ad2ee704db319",
"assets/fonts/MaterialIcons-Regular.otf": "c6fe628912518a2525f05886a10bf022",
"assets/NOTICES": "74648beb78694312fe572ddaacd883eb",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Brands-Regular-400.otf": "b7a225eb557dd600e4834771a6b0d16a",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Free-Regular-400.otf": "b2703f18eee8303425a5342dba6958db",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Free-Solid-900.otf": "5b8d20acec3e57711717f61417c1be44",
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
"flutter_bootstrap.js": "d38160f22fd8b4b06de0646802f3bda5",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "93968ac3f1dc3589cff19adf30cf6bd7",
"/": "93968ac3f1dc3589cff19adf30cf6bd7",
"main.dart.js": "7e8f3ccb07792231803a500340a07fa2",
"manifest.json": "4e030cd91fb3e7f2af2900e345bf797f",
"version.json": "1b9ff053bbb16f7bd41557cd5a16feba"};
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

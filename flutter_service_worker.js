'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "721adf08bba9c40297457742c34256ab",
"assets/AssetManifest.bin.json": "7f7f575e8672efe88ec2d93afeac45ef",
"assets/AssetManifest.json": "5838c115b550ab761b8ff5ba264d5c27",
"assets/assets/chat_background/light.svg": "9a23eff9c38d791c0d9472bb4850f29b",
"assets/assets/fonts/Manrope-Bold.ttf": "2af19b388ce4f0e3617fed61faea284e",
"assets/assets/fonts/Manrope-ExtraBold.ttf": "5167c303a88f05722db3b07c584cbb40",
"assets/assets/fonts/Manrope-Medium.ttf": "36bd05140475db525b9617f601c201a6",
"assets/assets/fonts/Manrope-Regular.ttf": "d132ed5224d61c7c2c71e44cd2750999",
"assets/assets/fonts/Manrope-SemiBold.ttf": "be79203f7047b78f1374f8658fe01208",
"assets/assets/images/blur_logo.png": "98aadc05fb69387f0129f6bde93a03c8",
"assets/assets/languages/template.json": "a94dc7965aab5e4b72dadef6a579c13f",
"assets/assets/lottie/loading_success.json": "3a3e14a3c00d76bc2bd01630817b286a",
"assets/assets/lottie/loading_success_old.json": "ca796a1b83fdeed6848153ee6d0ac3fb",
"assets/assets/lottie/loading_white.json": "2860f20a905e88c1a56e98b2fc15a86c",
"assets/assets/lottie/maintenancemode.json": "7af4b97de56465d7924bf58aa41139d7",
"assets/assets/lottie/success_check.json": "905c4ca3d57d9331b0713781f03345f9",
"assets/assets/map.png": "82bea22e8f5114111dc692a56be37a8b",
"assets/assets/svg/about_us.svg": "29ca79a4e6127fa90471dc33e6f9cac8",
"assets/assets/svg/active_mark.svg": "cc198b000bf247b45e6376f84599b262",
"assets/assets/svg/apple_icon.svg": "956324ec1c023560ec1498812d193972",
"assets/assets/svg/arrow_left.svg": "806f3b557338641ab60ed1a2f7ca1c67",
"assets/assets/svg/arrow_right.svg": "f93d5a07a24b2f1fdf818bc7e79acabb",
"assets/assets/svg/article.svg": "ee6339b2a6b1a41c3896a0b830c3fb21",
"assets/assets/svg/attachment.svg": "04fdb7b50770a6ca9719bcff43f41c27",
"assets/assets/svg/blockuser.svg": "7830964f094854593f8b2e3a69a8db02",
"assets/assets/svg/bottomnav/chat.svg": "99554029227a25c2150a0350fb175c8b",
"assets/assets/svg/bottomnav/chat_active.svg": "25a5887b2983499ebc4491f8a086f4e2",
"assets/assets/svg/bottomnav/home.svg": "d796af5922fd89afb9df4b8cd219e6f4",
"assets/assets/svg/bottomnav/home_active.svg": "684b74fce4d1128a1e3c95a2987d2397",
"assets/assets/svg/bottomnav/myads.svg": "63a9b63752fb9cff2bafb966e5e08122",
"assets/assets/svg/bottomnav/myads_active.svg": "34487f2d95389e18cc801600ee33476f",
"assets/assets/svg/bottomnav/profile.svg": "15dc909a6d019c35e9e595d0acd9e7a7",
"assets/assets/svg/bottomnav/profile_active.svg": "8dce17ac8ead4bb079884ddfbbf1bbb4",
"assets/assets/svg/call.svg": "e761713cdf6c6f2ff058f57118406c1e",
"assets/assets/svg/camara_image_attach.svg": "9856557351e75bd85b8c938c1da0640e",
"assets/assets/svg/category_icon.svg": "27dd6512b22ac0a06854fdc4ce3f3299",
"assets/assets/svg/contact_us.svg": "1c19495869993a7c2e73b878a68c6fe9",
"assets/assets/svg/dark_theme.svg": "6c86661327cd6423071a02e1070953f9",
"assets/assets/svg/deactive_mark.svg": "62dba0b9f1aa48c15af86d3c53512181",
"assets/assets/svg/defaultProfileIcon.svg": "1d68ca83a49fc357dd653f1c058eef85",
"assets/assets/svg/delete_account.svg": "0fca941fe3bbbf3842471c4f270b8d46",
"assets/assets/svg/document_attach.svg": "fed1b2c6fc75738711ee0e7ea4b4bf6b",
"assets/assets/svg/dropdown.svg": "3db2a71ad448098d66a0f7a020d4971e",
"assets/assets/svg/edit.svg": "686c1267271388f8c7dc442b33f684c8",
"assets/assets/svg/edit_profile.svg": "e9c8aff5f52e28e2dee12d3c6dddf0b3",
"assets/assets/svg/eye.svg": "1634d776cb96efddcc8ad4b58fb9277c",
"assets/assets/svg/faqs.svg": "bf03f8b5f53526d48eb536d711e8fdcd",
"assets/assets/svg/featured_Ad.svg": "f229fdde59a15a5d1be463cd61a04a22",
"assets/assets/svg/filter.svg": "290a1f887eab26bc825e2801455257f1",
"assets/assets/svg/filter_by.svg": "3a1525b57c64c3d8dd81131677ba0a5b",
"assets/assets/svg/gallery_image_attach.svg": "6942711a422728284ba76386d866d846",
"assets/assets/svg/google_icon.svg": "8a5b2586ada6ce05c053678c201866a0",
"assets/assets/svg/grid_view.svg": "307d659f655fe0b1875adbf400be58ba",
"assets/assets/svg/heart.svg": "6e95f701c8d3661c6b78eaab527ccdba",
"assets/assets/svg/home_dark.svg": "6fd436d803e0af4018d0edaf5da5c911",
"assets/assets/svg/Illustrators/create_add.svg": "fede065f358768fff813d76cdd9d3d48",
"assets/assets/svg/Illustrators/delete_illustrator.svg": "d71f246dd5947dfd4cf3c598f4e1a720",
"assets/assets/svg/Illustrators/location_access.svg": "c42afd902813d4ea14559088f273acf4",
"assets/assets/svg/Illustrators/logout_illustrator.svg": "0e432371c51e3bd94ea88796fd7fbb44",
"assets/assets/svg/Illustrators/mail_verification.svg": "dd9dae7e5d2b1a9f55c83b8a8b5cd5dd",
"assets/assets/svg/Illustrators/no_chat_found.svg": "c1c5c134685a7034d05c5d3ffa6324ea",
"assets/assets/svg/Illustrators/no_data_found_illustrator.svg": "28c7aa6769963d1c8b27dfe68ed5face",
"assets/assets/svg/Illustrators/no_internet_illustrator.svg": "2d61ff1a8fd111c48b7a069dcafb4c6e",
"assets/assets/svg/Illustrators/onbo_a.svg": "c6fd6d173145dd2302dd60c3dd5be396",
"assets/assets/svg/Illustrators/onbo_b.svg": "8c54fb2d1c92ecc76d589543827e2b54",
"assets/assets/svg/Illustrators/onbo_c.svg": "3b89e6c4e90f6ca77d0437e969ba3aff",
"assets/assets/svg/Illustrators/safety_tips.svg": "79c1ca0131517147385387f93ccde71b",
"assets/assets/svg/Illustrators/something_went_wrong.svg": "f1cea1ab014b5f1fb55b9666cc72a373",
"assets/assets/svg/Illustrators/user_verification.svg": "9bb08c572458f82b2a0e60ceec093dba",
"assets/assets/svg/language.svg": "0674754aff5fc3f0ab63682803e1d4c5",
"assets/assets/svg/like.svg": "a98ebdeb7cdbad26ed3f4070167a7ea5",
"assets/assets/svg/like_fill.svg": "9e866fcf70f636c8abd9567e072084c4",
"assets/assets/svg/list_view.svg": "be4d2c6646191ae037dbc3c9d65c2820",
"assets/assets/svg/location.svg": "fb7ee46cbcc2e267be3b4a662c9492c9",
"assets/assets/svg/location_icon.svg": "33465f149088d1c96a06cc6920c478b6",
"assets/assets/svg/Logo/company_logo.png": "ec15e2ca3c74640a32a5b36457e4bf7f",
"assets/assets/svg/Logo/header_logo.png": "ec15e2ca3c74640a32a5b36457e4bf7f",
"assets/assets/svg/Logo/placeholder.png": "7002b5a0686f54b91497e7e8fccafea0",
"assets/assets/svg/Logo/splashlogo.png": "7d8550b04ed3c9fed04ec034b7453c3b",
"assets/assets/svg/logout.svg": "b8310c5dc1b292ae4b3f7a12d205e9cb",
"assets/assets/svg/message.svg": "8fe1197635726a3472316c7213cfd25f",
"assets/assets/svg/more.svg": "929229d66e8607daa886947e2d95f427",
"assets/assets/svg/msg_send_icon.svg": "3303aec0d95c227c793cb6cb59b2956a",
"assets/assets/svg/my_review.svg": "27dbca27caf34824ae6a3c90446e34fd",
"assets/assets/svg/notification.svg": "c6560b85abc50b743cfaaa7dcf73a68f",
"assets/assets/svg/payment/ic_banktransfer.svg": "2cadc27008261f8069ace612067234ef",
"assets/assets/svg/payment/ic_flutterwave.svg": "791720a8a14d7cef98298fe752c8a57f",
"assets/assets/svg/payment/ic_paystack.svg": "a0e091b93bc0751da46751f7c0a6c5ad",
"assets/assets/svg/payment/ic_phonepe.svg": "585bd2cc7ef0505ad6098461460071b4",
"assets/assets/svg/payment/ic_razorpay.svg": "f30186868508db3abd20014910c86afd",
"assets/assets/svg/payment/ic_stripe.svg": "9e077f12a3b74b5e27e78fd48d3322e3",
"assets/assets/svg/pdf.svg": "0c207efd6d02754e69a0729c0e5e1308",
"assets/assets/svg/plus_button.svg": "418c7a4756e7ae384e712d7a48168493",
"assets/assets/svg/privacypolicy.svg": "29806b620c44a840b4e445257e432d99",
"assets/assets/svg/profile.svg": "783bdffc1eeae7db20de3682f7306b34",
"assets/assets/svg/promoted.svg": "bf05cae312460711a589de68e0dc0230",
"assets/assets/svg/rate_us.svg": "1c8fc22659a706317ac40839e81014d4",
"assets/assets/svg/report_review.svg": "8a9038b05d6100cc74b2ffaf4b82641b",
"assets/assets/svg/search.svg": "5a6704830eb88375bacea55501853ac4",
"assets/assets/svg/share.svg": "c4135ef408dffb27ca0ab32efd416168",
"assets/assets/svg/since_icon.svg": "8eedd05d1a02e6be2755f6b2dc28b633",
"assets/assets/svg/sort_by.svg": "e2413057acc48e769d5a8b5fa99ca528",
"assets/assets/svg/subscription.svg": "03c34418162858456a403f7db9ba8b77",
"assets/assets/svg/transaction.svg": "f99c0b38ab7c231251b193076af3ba0a",
"assets/assets/svg/t_c.svg": "1ba33c3de15e4dbccff52819042cd2dd",
"assets/assets/svg/update.svg": "0f54f9bbf74b308f1ceca96581d859d8",
"assets/assets/svg/verified.svg": "08fb281eb48a639ee8367cfb87762692",
"assets/FontManifest.json": "0197a51b22f20b68883f6b9c47085d44",
"assets/fonts/MaterialIcons-Regular.otf": "81ade8b1de10ecdf886a745344f8281a",
"assets/NOTICES": "aa738879642ab5b31d7295afc179dda5",
"assets/packages/any_link_preview/lib/assets/giphy.gif": "b0db8189c4cfba8340d61b1e72b1acdc",
"assets/packages/awesome_notifications/test/assets/images/test_image.png": "c27a71ab4008c83eba9b554775aa12ca",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "d7d83bd9ee909f8a9b348f56ca7b68c6",
"assets/packages/fluttertoast/assets/toastify.css": "a85675050054f179444bc5ad70ffc635",
"assets/packages/fluttertoast/assets/toastify.js": "56e2c9cedd97f10e7e5f1cebd85d53e3",
"assets/packages/flutter_inappwebview/assets/t_rex_runner/t-rex.css": "5a8d0222407e388155d7d1395a75d5b9",
"assets/packages/flutter_inappwebview/assets/t_rex_runner/t-rex.html": "16911fcc170c8af1c5457940bd0bf055",
"assets/packages/flutter_inappwebview_web/assets/web/web_support.js": "509ae636cfdd93e49b5a6eaf0f06d79f",
"assets/packages/record_web/assets/js/record.fixwebmduration.js": "1f0108ea80c8951ba702ced40cf8cdce",
"assets/packages/record_web/assets/js/record.worklet.js": "356bcfeddb8a625e3e2ba43ddf1cc13e",
"assets/packages/wakelock_plus/assets/no_sleep.js": "7748a45cd593f33280669b29c2c8919a",
"assets/packages/youtube_player_flutter/assets/speedometer.webp": "50448630e948b5b3998ae5a5d112622b",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"favicon-old.png": "be148c858b1835a6ad7514d4513d73cd",
"favicon.png": "7002b5a0686f54b91497e7e8fccafea0",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"flutter_bootstrap.js": "1284c4fe4e148c05d00d5e78b3d16f3c",
"icons/icon-192.png": "3339a686b2cf789279aea7fc950cfa47",
"icons/icon-512.png": "7002b5a0686f54b91497e7e8fccafea0",
"icons/icon-maskable-192.png": "3339a686b2cf789279aea7fc950cfa47",
"icons/icon-maskable-512.png": "7002b5a0686f54b91497e7e8fccafea0",
"index.html": "8101cab24878a1309c6d75d086b8f187",
"/": "8101cab24878a1309c6d75d086b8f187",
"main.dart.js": "1e548a059129db82cb277e46493e35ae",
"manifest.json": "3bc393ca6ac78a98f91b8be03550aefa",
"version.json": "326ef60c7d73b06911418732f0105efe"};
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

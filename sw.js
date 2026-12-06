const CACHE = 'perfumes-v116';
const ASSETS = ['./index.html', './manifest.json', './icon-180-v12.png', './icon-192-v12.png', './icon-512-v12.png', './icon-192-maskable-v12.png', './icon-512-maskable-v12.png', './sample-chanel5-v1.jpg', './sample-chanel5-2-v1.jpg', './sample-chanel5-3-v1.jpg', './scentic-joy-v1.jpg', './scentic-joy-thumb-v1.webp', './scentic-joy-v2.webp', './notas/rosa.webp', './notas/rosa-grande.webp', './notas/violeta.webp', './notas/violeta-grande.webp', './notas/vetiver.webp', './notas/vetiver-grande.webp', './notas/algalia.webp', './notas/algalia-grande.webp', './notas/limon.webp', './notas/limon-grande.webp', './notas/canela.webp', './notas/canela-grande.webp', './notas/castoreo.webp', './notas/castoreo-grande.webp', './notas/ambar.webp', './notas/ambar-grande.webp', './notas/manzana.webp', './notas/manzana-grande.webp', './notas/vainilla.webp', './notas/vainilla-grande.webp', './notas/clavel.webp', './notas/clavel-grande.webp', './notas/lavanda.webp', './notas/lavanda-grande.webp', './notas/pachuli.webp', './notas/pachuli-grande.webp', './notas/naranja.webp', './notas/naranja-grande.webp', './notas/neroli.webp', './notas/neroli-grande.webp', './notas/melon.webp', './notas/melon-grande.webp', './notas/iris.webp', './notas/iris-grande.webp', './notas/cedro.webp', './notas/cedro-grande.webp', './notas/tuberosa.webp', './notas/tuberosa-grande.webp', './notas/jazmin.webp', './notas/jazmin-grande.webp', './notas/gardenia.webp', './notas/gardenia-grande.webp', './notas/magnolia.webp', './notas/magnolia-grande.webp', './notas/jacinto.webp', './notas/jacinto-grande.webp', './notas/cistus.webp', './notas/cistus-grande.webp', './notas/habatonka.webp', './notas/habatonka-grande.webp', './notas/albahaca.webp', './notas/albahaca-grande.webp', './notas/menta.webp', './notas/menta-grande.webp', './notas/pimientarosa.webp', './notas/pimientarosa-grande.webp', './notas/ambroxan.webp', './notas/ambroxan-grande.webp', './notas/sandia.webp', './notas/sandia-grande.webp', './notas/hojavioleta.webp', './notas/hojavioleta-grande.webp', './notas/frutosrojos.webp', './notas/frutosrojos-grande.webp', './notas/liriovalles.webp', './notas/liriovalles-grande.webp', './notas/pino.webp', './notas/pino-grande.webp', './notas/ylangylang.webp', './notas/ylangylang-grande.webp', './notas/sandalo.webp', './notas/sandalo-grande.webp', './notas/almizcle.webp', './notas/almizcle-grande.webp', './notas/almizclenatural.webp', './notas/almizclenatural-grande.webp', './notas/whitemusk.webp', './notas/whitemusk-grande.webp', './notas/geranio.webp', './notas/geranio-grande.webp', './notas/heliotropo.webp', './notas/heliotropo-grande.webp', './notas/pimientanegra.webp', './notas/pimientanegra-grande.webp', './notas/pomelo.webp', './notas/pomelo-grande.webp', './notas/ruibarbo.webp', './notas/ruibarbo-grande.webp', './notas/yuzu.webp', './notas/yuzu-grande.webp', './notas/mimosa.webp', './notas/mimosa-grande.webp', './scentic-s-v1.webp', './notas/bergamota.webp', './notas/bergamota-grande.webp', './notas/incienso.webp', './notas/incienso-grande.webp', './notas/cuero.webp', './notas/cuero-grande.webp', './notas/tabaco.webp', './notas/tabaco-grande.webp', './notas/mandarina.webp', './notas/mandarina-grande.webp', './notas/peonia.webp', './notas/peonia-grande.webp', './notas/jengibre.webp', './notas/jengibre-grande.webp', './notas/cardamomo.webp', './notas/cardamomo-grande.webp', './notas/pera.webp', './notas/pera-grande.webp', './notas/musgoderoble.webp', './notas/musgoderoble-grande.webp', './notas/melocoton.webp', './notas/melocoton-grande.webp', './notas/coco.webp', './notas/coco-grande.webp', './notas/frambuesa.webp', './notas/frambuesa-grande.webp', './notas/fresa.webp', './notas/fresa-grande.webp', './notas/grosellanegra.webp', './notas/grosellanegra-grande.webp', './notas/cacao.webp', './notas/cacao-grande.webp', './notas/chocolate.webp', './notas/chocolate-grande.webp', './notas/cafe.webp', './notas/cafe-grande.webp', './notas/caramelo.webp', './notas/caramelo-grande.webp', './notas/oud.webp', './notas/oud-grande.webp', './notas/miel.webp', './notas/miel-grande.webp', './notas/mirra.webp', './notas/mirra-grande.webp', './notas/benjui.webp', './notas/benjui-grande.webp', './notas/azahar.webp', './notas/azahar-grande.webp', './notas/lila.webp', './notas/lila-grande.webp', './notas/salvia.webp', './notas/salvia-grande.webp', './notas/salviaesclarea.webp', './notas/salviaesclarea-grande.webp', './notas/romero.webp', './notas/romero-grande.webp', './notas/tomillo.webp', './notas/tomillo-grande.webp', './notas/cumarina.webp', './notas/cumarina-grande.webp', './notas/osmanthus.webp', './notas/osmanthus-grande.webp', './notas/isoesuper.webp', './notas/isoesuper-grande.webp', './notas/teverde.webp', './notas/teverde-grande.webp', './notas/cipres.webp', './notas/cipres-grande.webp', './notas/enebro.webp', './notas/enebro-grande.webp', './notas/clavo.webp', './notas/clavo-grande.webp', './notas/nuezmoscada.webp', './notas/nuezmoscada-grande.webp', './notas/anisestrellado.webp', './notas/anisestrellado-grande.webp', './notas/regaliz.webp', './notas/regaliz-grande.webp', './notas/almendra.webp', './notas/almendra-grande.webp', './notas/azafran.webp', './notas/azafran-grande.webp', './notas/macis.webp', './notas/macis-grande.webp', './notas/tenegro.webp', './notas/tenegro-grande.webp', './notas/teblanco.webp', './notas/teblanco-grande.webp', './notas/matcha.webp', './notas/matcha-grande.webp', './notas/almendraamarga.webp', './notas/almendraamarga-grande.webp', './notas/almendradulce.webp', './notas/almendradulce-grande.webp', './notas/hedione.webp', './notas/hedione-grande.webp', './notas/galaxolide.webp', './notas/galaxolide-grande.webp', './notas/aldehidos.webp', './notas/aldehidos-grande.webp', './notas/flordealmendro.webp', './notas/flordealmendro-grande.webp', './notas/calone.webp', './notas/calone-grande.webp', './notas/cashmeran.webp', './notas/cashmeran-grande.webp', './notas/ron.webp', './notas/ron-grande.webp', './notas/whisky.webp', './notas/whisky-grande.webp', './notas/pistacho.webp', './notas/pistacho-grande.webp', './notas/fresia.webp', './notas/fresia-grande.webp', './notas/lirio.webp', './notas/lirio-grande.webp', './notas/abedul.webp', './notas/abedul-grande.webp', './notas/abeto.webp', './notas/abeto-grande.webp', './notas/absenta.webp', './notas/absenta-grande.webp', './notas/acacia.webp', './notas/acacia-grande.webp', './notas/aciano.webp', './notas/aciano-grande.webp', './notas/aguadecoco.webp', './notas/aguadecoco-grande.webp', './notas/narciso.webp', './notas/narciso-grande.webp', './notas/ajenjo.webp', './notas/ajenjo-grande.webp', './notas/albaricoque.webp', './notas/albaricoque-grande.webp', './notas/alcanfor.webp', './notas/alcanfor-grande.webp', './notas/aldehidoc11.webp', './notas/aldehidoc11-grande.webp', './notas/aldehidoc12.webp', './notas/aldehidoc12-grande.webp', './notas/aldehidoc12mna.webp', './notas/aldehidoc12mna-grande.webp', './notas/aldehidoc14.webp', './notas/aldehidoc14-grande.webp', './notas/alfaionona.webp', './notas/alfaionona-grande.webp', './notas/algas.webp', './notas/algas-grande.webp', './notas/algodon.webp', './notas/algodon-grande.webp', './notas/almaciga.webp', './notas/almaciga-grande.webp', './notas/undecanal.webp', './notas/undecanal-grande.webp', './notas/10undecenal.webp', './notas/10undecenal-grande.webp', './notas/algodondulce.webp', './notas/algodondulce-grande.webp', './notas/aldehidosflorales.webp', './notas/aldehidosflorales-grande.webp', './notas/alerce.webp', './notas/alerce-grande.webp', './notas/aloevera.webp', './notas/aloevera-grande.webp', './notas/alquitrandeabedul.webp', './notas/alquitrandeabedul-grande.webp', './notas/amapola.webp', './notas/amapola-grande.webp', './notas/ambreta.webp', './notas/ambreta-grande.webp', './notas/arce.webp', './notas/arce-grande.webp', './notas/arena.webp', './notas/arena-grande.webp', './notas/arroz.webp', './notas/arroz-grande.webp', './notas/artemisa.webp', './notas/artemisa-grande.webp', './notas/asfalto.webp', './notas/asfalto-grande.webp', './notas/avellana.webp', './notas/avellana-grande.webp', './notas/ambargris.webp', './notas/ambargris-grande.webp', './notas/davana.webp', './notas/davana-grande.webp', './notas/estragon.webp', './notas/estragon-grande.webp', './notas/lechedearroz.webp', './notas/lechedearroz-grande.webp', './notas/polvodearroz.webp', './notas/polvodearroz-grande.webp', './notas/siropedearce.webp', './notas/siropedearce-grande.webp', './notas/avena.webp', './notas/avena-grande.webp', './notas/balsamodetolu.webp', './notas/balsamodetolu-grande.webp', './notas/balsamodelperu.webp', './notas/balsamodelperu-grande.webp', './notas/benzaldehido.webp', './notas/benzaldehido-grande.webp', './notas/alquitran.webp', './notas/alquitran-grande.webp', './notas/bambu.webp', './notas/bambu-grande.webp', './notas/betaionona.webp', './notas/betaionona-grande.webp', './notas/bigarada.webp', './notas/bigarada-grande.webp', './notas/petitgrain.webp', './notas/petitgrain-grande.webp', './notas/boj.webp', './notas/boj-grande.webp', './notas/brotedegrosella.webp', './notas/brotedegrosella-grande.webp', './notas/cacahuete.webp', './notas/cacahuete-grande.webp', './notas/cachemira.webp', './notas/cachemira-grande.webp', './notas/cactus.webp', './notas/cactus-grande.webp', './notas/calabaza.webp', './notas/calabaza-grande.webp', './notas/caucho.webp', './notas/caucho-grande.webp', './notas/cerillas.webp', './notas/cerillas-grande.webp', './notas/chicle.webp', './notas/chicle-grande.webp', './notas/citronelol.webp', './notas/citronelol-grande.webp', './notas/civetona.webp', './notas/civetona-grande.webp', './notas/boronia.webp', './notas/boronia-grande.webp'];

self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(CACHE).then(function(cache) {
      // cache.add each file separately so one slow/missing file (e.g. a CDN
      // propagation delay right after deploying) doesn't block the whole
      // update — previously cache.addAll() failed all-or-nothing here.
      return Promise.all(
        ASSETS.map(function(url) {
          return cache.add(url).catch(function(err) {
            console.warn('sw: failed to precache', url, err);
          });
        })
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(key) { return key.indexOf('perfumes-') === 0 && key !== CACHE; })
            .map(function(key) { return caches.delete(key); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function(e) {
  // For the HTML page itself: always try the network first, so users get
  // the latest version as soon as it's deployed. Only fall back to the
  // cached copy if there's no connection (offline support).
  var isHTML = e.request.mode === 'navigate' ||
    (e.request.method === 'GET' && (e.request.headers.get('accept') || '').includes('text/html'));

  if (isHTML) {
    e.respondWith(
      fetch(e.request).then(function(response) {
        var copy = response.clone();
        caches.open(CACHE).then(function(cache) { cache.put(e.request, copy); });
        return response;
      }).catch(function() {
        return caches.match(e.request).then(function(cached) {
          return cached || caches.match('./index.html');
        });
      })
    );
    return;
  }

  // For everything else (images, icons, manifest): cache-first is fine,
  // these don't change often and this keeps the app fast/offline-capable.
  e.respondWith(
    caches.match(e.request).then(function(response) {
      return response || fetch(e.request);
    })
  );
});

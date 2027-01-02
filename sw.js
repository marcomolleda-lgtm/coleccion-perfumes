const CACHE = 'perfumes-v168';
const ASSETS = ['./notas/anis.webp', './notas/angelica.webp', './notas/salmarina.webp', './notas/ceradeabejas.webp', './notas/caqui.webp', './notas/ginseng.webp', './notas/vino.webp', './notas/sasafras.webp', './notas/sasafras-grande.webp', './notas/lupulo.webp', './notas/lupulo-grande.webp', './notas/flordesauco.webp', './notas/flordesauco-grande.webp', './notas/calamo.webp', './notas/calamo-grande.webp', './notas/propoleo.webp', './notas/propoleo-grande.webp', './index.html', './manifest.json', './icon-180-v12.png', './icon-192-v12.png', './icon-512-v12.png', './icon-192-maskable-v12.png', './icon-512-maskable-v12.png', './sample-chanel5-v1.jpg', './sample-chanel5-2-v1.jpg', './sample-chanel5-3-v1.jpg', './scentic-joy-v1.jpg', './scentic-joy-thumb-v1.webp', './scentic-joy-v2.webp', './scentics/scentic-loulou-v1.webp', './scentics/scentic-loulou-thumb-v1.webp', './notas/rosa.webp', './notas/violeta.webp', './notas/vetiver.webp', './notas/algalia.webp', './notas/limon.webp', './notas/canela.webp', './notas/castoreo.webp', './notas/ambar.webp', './notas/manzana.webp', './notas/vainilla.webp', './notas/clavel.webp', './notas/lavanda.webp', './notas/pachuli.webp', './notas/naranja.webp', './notas/neroli.webp', './notas/melon.webp', './notas/iris.webp', './notas/cedro.webp', './notas/tuberosa.webp', './notas/jazmin.webp', './notas/gardenia.webp', './notas/magnolia.webp', './notas/jacinto.webp', './notas/cistus.webp', './notas/habatonka.webp', './notas/albahaca.webp', './notas/menta.webp', './notas/pimientarosa.webp', './notas/ambroxan.webp', './notas/sandia.webp', './notas/hojavioleta.webp', './notas/frutosrojos.webp', './notas/liriovalles.webp', './notas/pino.webp', './notas/ylangylang.webp', './notas/sandalo.webp', './notas/almizcle.webp', './notas/almizclenatural.webp', './notas/whitemusk.webp', './notas/geranio.webp', './notas/heliotropo.webp', './notas/pimientanegra.webp', './notas/pomelo.webp', './notas/ruibarbo.webp', './notas/yuzu.webp', './notas/mimosa.webp', './scentic-s-v1.webp', './notas/bergamota.webp', './notas/incienso.webp', './notas/cuero.webp', './notas/tabaco.webp', './notas/mandarina.webp', './notas/peonia.webp', './notas/jengibre.webp', './notas/cardamomo.webp', './notas/pera.webp', './notas/musgoderoble.webp', './notas/melocoton.webp', './notas/coco.webp', './notas/frambuesa.webp', './notas/fresa.webp', './notas/grosellanegra.webp', './notas/cacao.webp', './notas/chocolate.webp', './notas/cafe.webp', './notas/caramelo.webp', './notas/oud.webp', './notas/miel.webp', './notas/mirra.webp', './notas/benjui.webp', './notas/azahar.webp', './notas/lila.webp', './notas/salvia.webp', './notas/salviaesclarea.webp', './notas/romero.webp', './notas/tomillo.webp', './notas/cumarina.webp', './notas/osmanthus.webp', './notas/isoesuper.webp', './notas/teverde.webp', './notas/cipres.webp', './notas/enebro.webp', './notas/clavo.webp', './notas/nuezmoscada.webp', './notas/anisestrellado.webp', './notas/regaliz.webp', './notas/almendra.webp', './notas/azafran.webp', './notas/macis.webp', './notas/tenegro.webp', './notas/teblanco.webp', './notas/matcha.webp', './notas/almendraamarga.webp', './notas/almendradulce.webp', './notas/hedione.webp', './notas/galaxolide.webp', './notas/aldehidos.webp', './notas/flordealmendro.webp', './notas/calone.webp', './notas/cashmeran.webp', './notas/ron.webp', './notas/whisky.webp', './notas/pistacho.webp', './notas/fresia.webp', './notas/lirio.webp', './notas/abedul.webp', './notas/abeto.webp', './notas/absenta.webp', './notas/acacia.webp', './notas/aciano.webp', './notas/aguadecoco.webp', './notas/narciso.webp', './notas/ajenjo.webp', './notas/albaricoque.webp', './notas/alcanfor.webp', './notas/aldehidoc11.webp', './notas/aldehidoc12.webp', './notas/aldehidoc12mna.webp', './notas/aldehidoc14.webp', './notas/alfaionona.webp', './notas/algas.webp', './notas/algodon.webp', './notas/almaciga.webp', './notas/undecanal.webp', './notas/10undecenal.webp', './notas/algodondulce.webp', './notas/aldehidosflorales.webp', './notas/alerce.webp', './notas/aloevera.webp', './notas/alquitrandeabedul.webp', './notas/amapola.webp', './notas/ambreta.webp', './notas/arce.webp', './notas/arena.webp', './notas/arroz.webp', './notas/artemisa.webp', './notas/asfalto.webp', './notas/avellana.webp', './notas/ambargris.webp', './notas/davana.webp', './notas/estragon.webp', './notas/lechedearroz.webp', './notas/polvodearroz.webp', './notas/siropedearce.webp', './notas/avena.webp', './notas/balsamodetolu.webp', './notas/balsamodelperu.webp', './notas/benzaldehido.webp', './notas/alquitran.webp', './notas/bambu.webp', './notas/betaionona.webp', './notas/bigarada.webp', './notas/petitgrain.webp', './notas/boj.webp', './notas/brotedegrosella.webp', './notas/cacahuete.webp', './notas/cachemira.webp', './notas/cactus.webp', './notas/calabaza.webp', './notas/caucho.webp', './notas/cerillas.webp', './notas/chicle.webp', './notas/citronelol.webp', './notas/civetona.webp', './notas/boronia.webp', './notas/curry.webp', './notas/curcuma.webp', './notas/cuerosuave.webp', './notas/cueroruso.webp', './notas/crisantemo.webp', './notas/copal.webp', './notas/conac.webp', './notas/clementina.webp', './notas/comino.webp', './notas/citronela.webp', './notas/ciruela.webp', './notas/champan.webp', './notas/cerveza.webp', './notas/cereza.webp', './notas/castana.webp', './notas/caoba.webp', './notas/crema.webp', './notas/camelia.webp', './notas/brezo.webp', './notas/calamansi.webp', './notas/calendula.webp', './notas/canamo.webp', './notas/casia.webp', './notas/cassie.webp', './notas/cedrodelatlas.webp', './notas/cedrodevirginia.webp', './notas/cetalox.webp', './notas/cetonadeframbuesa.webp', './notas/chai.webp', './notas/cilantro.webp', './notas/citron.webp', './notas/dalia.webp', './notas/champaca.webp', './notas/damadenoche.webp', './notas/damascenona.webp', './notas/damascona.webp', './notas/elemi.webp', './notas/eneldo.webp', './notas/escatol.webp', './notas/estoraque.webp', './notas/eucalipto.webp', './notas/eugenol.webp', './notas/exaltolide.webp', './notas/flordecerezo.webp', './notas/etilmaltol.webp', './notas/floralozone.webp', './notas/flordelimonero.webp', './notas/flordeloto.webp', './notas/flordetilo.webp', './notas/galleta.webp', './notas/gammaundecalactona.webp', './notas/empolvado.webp', './notas/galbano.webp', './notas/indol.webp', './notas/eucaliptolimon.webp', './notas/hojadecerezo.webp', './notas/flordetiare.webp', './notas/gamuza.webp', './notas/gasolina.webp', './notas/geosmina.webp', './notas/geraniol.webp', './notas/ginebra.webp', './notas/ginesta.webp', './notas/guayaco.webp', './notas/habanolide.webp', './notas/helado.webp', './notas/helecho.webp', './notas/glicinia.webp', './notas/hierbaluisa.webp', './notas/hierbalimon.webp', './notas/hierbabuena.webp', './notas/hielo.webp', './notas/hidroxicitronelal.webp', './notas/hibisco.webp', './notas/heno.webp', './notas/helvetolide.webp', './notas/heliotropina.webp', './notas/helional.webp', './notas/granada.webp', './notas/guayacol.webp', './notas/hierbacortada.webp', './notas/higo.webp', './notas/hinojo.webp', './notas/hojadehiguera.webp', './notas/hojadenaranjo.webp', './notas/hojadetomate.webp', './notas/nerol.webp', './notas/palosantodeperu.webp', './notas/petricor.webp', './notas/hojasdevid.webp', './notas/hojasverdes.webp', './notas/humo.webp', './notas/ionona.webp', './notas/isoeugenol.webp', './notas/jabon.webp', './notas/javanol.webp', './notas/leche.webp', './notas/lentisco.webp', './notas/lino.webp', './notas/nieve.webp', './notas/jazmindesambac.webp', './notas/jara.webp', './notas/kumquat.webp', './notas/lactonadecoco.webp', './notas/lactonademelocoton.webp', './notas/laurel.webp', './notas/lavandin.webp', './notas/libro.webp', './notas/lichi.webp', './notas/lilial.webp', './notas/lima.webp', './notas/kewda.webp', './notas/alheli.webp', './notas/cascaradelimon.webp', './notas/cascaradenaranja.webp', './notas/floresblancas.webp', './notas/floresamarillas.webp', './notas/floressilvestres.webp', './notas/fucsia.webp', './notas/gladiolo.webp', './notas/hinoki.webp', './notas/girasol.webp', './notas/lena.webp', './notas/oxidoderosa.webp', './notas/pandan.webp', './notas/mango.webp', './notas/maracuya.webp', './notas/mazapan.webp', './notas/mejorana.webp', './notas/melisa.webp', './notas/muscona.webp', './notas/mora.webp', './notas/limonconfitado.webp', './notas/lluvia.webp', './notas/lotoazul.webp', './notas/lyral.webp', './notas/maderaahumada.webp', './notas/madrono.webp', './notas/maltol.webp', './notas/malva.webp', './notas/malvavisco.webp', './notas/mandarinaverde.webp', './notas/manzanilla.webp', './notas/madreselva.webp', './notas/cala.webp', './notas/ciclamen.webp', './notas/datiles.webp', './notas/frutadeldragon.webp', './notas/linalol.webp', './notas/mantequilla.webp', './notas/mentol.webp', './notas/metal.webp', './notas/musgo.webp', './notas/nectarina.webp', './notas/naranjasanguina.webp', './notas/manodebuda.webp', './notas/mirto.webp', './notas/mostaza.webp', './notas/nispero.webp', './notas/nootkatona.webp', './notas/nuez.webp', './notas/ocimeno.webp', './notas/olivo.webp', './notas/opoponax.webp', './notas/oregano.webp', './notas/orquidea.webp', './notas/ozono.webp', './notas/nenufar.webp', './notas/palorosa.webp', './notas/papaya.webp', './notas/papiro.webp', './notas/pepino.webp', './notas/perejil.webp', './notas/petunia.webp', './notas/pimientadejamaica.webp', './notas/pina.webp', './notas/platano.webp', './notas/polvora.webp', './notas/praline.webp', './notas/pimientadesichuan.webp', './perfumistas/coty.webp', './perfumistas/beaux.webp', './perfumistas/aimeguerlain.webp', './perfumistas/parquet.webp', './perfumistas/rimmel.webp', './perfumistas/piver.webp', './perfumistas/bienaime.webp', './perfumistas/gutsatz.webp', './perfumistas/gabrielguerlain.webp', './perfumistas/pfpguerlain.webp', './perfumistas/ferdinandmulhens.webp', './perfumistas/jeanmariefarina.webp', './perfumistas/fukuhara.webp', './perfumistas/gattefosse.webp', './perfumistas/darzens.webp', './perfumistas/farina.webp', './notas/manzanaverde.webp', './notas/guayaba.webp', './notas/uvaspasas.webp', './notas/kiwi.webp', './notas/membrillo.webp', './notas/sidra.webp', './notas/manzanaroja.webp', './notas/limakaffir.webp', './notas/rosadamascena.webp', './notas/melocotonblanco.webp', './notas/mangoverde.webp', './notas/maiz.webp', './notas/tamarindo.webp', './notas/citricos.webp', './notas/arandano.webp', './notas/trufa.webp', './notas/pan.webp', './notas/pimientablanca.webp', './notas/tomate.webp', './notas/uvas.webp', './notas/azalea.webp', './notas/clematide.webp', './notas/cosmos.webp', './notas/naranjaconfitada.webp', './notas/notasacuaticas.webp', './notas/notasmarinas.webp', './notas/notasminerales.webp', './notas/palmarosa.webp', './notas/papel.webp', './notas/pintura.webp', './notas/piel.webp', './notas/piellimpia.webp', './notas/piedra.webp', './notas/piruleta.webp', './notas/plastico.webp', './notas/poleo.webp', './notas/polysantol.webp', './notas/pomelorosa.webp', './notas/primula.webp', './notas/siempreviva.webp', './notas/amyris.webp', './notas/pimientaverde.webp', './notas/chocolateblanco.webp', './notas/shiso.webp', './notas/chocolatenegro.webp', './notas/litseacubeba.webp', './notas/plumeria.webp', './notas/roble.webp', './notas/vainillina.webp', './notas/tagete.webp', './notas/alcaravea.webp', './notas/balsamodecopaiba.webp', './notas/cabreuva.webp', './notas/fenogreco.webp', './perfumistas/mcconnell.webp', './perfumistas/goetting.webp', './perfumistas/matchabelli.webp', './perfumistas/georgeschiris.webp', './perfumistas/reimer.webp', './perfumistas/tiemann.webp', './notas/dammar.webp', './notas/dammar-grande.webp', './notas/galanga.webp', './notas/galanga-grande.webp', './notas/hisopo.webp', './notas/hisopo-grande.webp', './notas/linaloe.webp', './notas/linaloe-grande.webp', './notas/wasabi.webp', './notas/wasabi-grande.webp'];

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
  // Images not precached (large note images) are stored the first time they
  // are fetched, so they download only when a note is opened.
  e.respondWith(
    caches.match(e.request).then(function(response) {
      if (response) return response;
      return fetch(e.request).then(function(net) {
        if (net && net.ok && e.request.url.indexOf('/notas/') !== -1) {
          var copy = net.clone();
          caches.open(CACHE).then(function(cache) { cache.put(e.request, copy); });
        }
        return net;
      });
    })
  );
});

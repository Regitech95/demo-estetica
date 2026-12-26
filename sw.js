// Lume Estética (demonstração) — cache para internet fraca/offline.
// Guarda só o essencial da própria página, neste aparelho.
// Para atualizar o conteúdo guardado, troque a versão abaixo.
const CACHE = "lume-estetica-demo-v2";
const ESSENCIAIS = [
  "./",
  "index.html",
  "estilo.css",
  "script.js",
  "seguranca.css",
  "seguranca.js",
  "imagens/hero-clinica.webp",
  "imagens/facial.webp",
  "imagens/sobrancelha.webp"
];

self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ESSENCIAIS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(
        nomes.filter((nome) => nome !== CACHE).map((nome) => caches.delete(nome))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (evento) => {
  const pedido = evento.request;
  if (pedido.method !== "GET") return;
  const url = new URL(pedido.url);
  if (url.origin !== self.location.origin) return; // fontes externas: rede normal

  // Navegação: tenta a rede primeiro (conteúdo fresco) e, sem conexão,
  // entrega a página guardada neste aparelho.
  if (pedido.mode === "navigate") {
    evento.respondWith(
      fetch(pedido)
        .then((resposta) => {
          const copia = resposta.clone();
          caches.open(CACHE).then((cache) => cache.put("index.html", copia));
          return resposta;
        })
        .catch(() => caches.match("index.html", { ignoreSearch: true }))
    );
    return;
  }

  // Arquivos da página: usa o guardado na hora (rápido em internet fraca)
  // e atualiza a cópia em segundo plano quando houver rede.
  evento.respondWith(
    caches.match(pedido, { ignoreSearch: true }).then((guardado) => {
      const daRede = fetch(pedido)
        .then((resposta) => {
          if (resposta && resposta.ok) {
            const copia = resposta.clone();
            caches.open(CACHE).then((cache) => cache.put(pedido, copia));
          }
          return resposta;
        })
        .catch(() => guardado);
      return guardado || daRede;
    })
  );
});

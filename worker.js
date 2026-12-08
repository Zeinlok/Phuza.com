// ============================================================
// PHUZA - Servidor de acesso por tempo (Cloudflare Worker)
// Fluxo: pedido pendente -> pagamento no PaySuite -> retorno (uso unico) -> acesso
// NAO SUBIR ESTE FICHEIRO NO GITHUB: contem a lista das cartas pagas.
// ATUALIZACAO: baralho novo (249 cartas, WebP vertical). Unica alteracao: a lista CARDS.
// ============================================================

const PLANS = {
  "1h":  { ms: 1 * 3600 * 1000,  keyVar: "RETURN_KEY_1H" },
  "12h": { ms: 12 * 3600 * 1000, keyVar: "RETURN_KEY_12H" },
  "24h": { ms: 24 * 3600 * 1000, keyVar: "RETURN_KEY_24H" },
};

const CARDS = [
  "https://phuza.site/cartas-novas/4f9f68df2a463f3b.webp",
  "https://phuza.site/cartas-novas/11347f993ad7f19b.webp",
  "https://phuza.site/cartas-novas/70c611257e9606f9.webp",
  "https://phuza.site/cartas-novas/ede757c2fb3aabf9.webp",
  "https://phuza.site/cartas-novas/d4966ad772e57e16.webp",
  "https://phuza.site/cartas-novas/19e0d7e065ed350b.webp",
  "https://phuza.site/cartas-novas/d324c720e61fba24.webp",
  "https://phuza.site/cartas-novas/54c049dfe7c0f823.webp",
  "https://phuza.site/cartas-novas/c6f90fabe602fa6e.webp",
  "https://phuza.site/cartas-novas/bafc6b96d5b798d3.webp",
  "https://phuza.site/cartas-novas/8b0710b9614b3ffb.webp",
  "https://phuza.site/cartas-novas/02785c566ded07e5.webp",
  "https://phuza.site/cartas-novas/ef0a21bbfd5b1e09.webp",
  "https://phuza.site/cartas-novas/6c6b341bb2eb702e.webp",
  "https://phuza.site/cartas-novas/10b13bf41d3293ec.webp",
  "https://phuza.site/cartas-novas/7f31063a50c0ba42.webp",
  "https://phuza.site/cartas-novas/9d447017e773c234.webp",
  "https://phuza.site/cartas-novas/86df1922d9a00b48.webp",
  "https://phuza.site/cartas-novas/8770f7df8cd2cb41.webp",
  "https://phuza.site/cartas-novas/9215f16533d76fa5.webp",
  "https://phuza.site/cartas-novas/79b78d58ed1f0c85.webp",
  "https://phuza.site/cartas-novas/04a1fdc378772346.webp",
  "https://phuza.site/cartas-novas/d28ae8ed6f31143f.webp",
  "https://phuza.site/cartas-novas/d36ad7ee40b89cbc.webp",
  "https://phuza.site/cartas-novas/fe9885321ac9a386.webp",
  "https://phuza.site/cartas-novas/d707245398bc0828.webp",
  "https://phuza.site/cartas-novas/9acb94b4a71e8961.webp",
  "https://phuza.site/cartas-novas/7151c1e04e3a5d5c.webp",
  "https://phuza.site/cartas-novas/4342933e5b2125d4.webp",
  "https://phuza.site/cartas-novas/9c0408a9cc36cda9.webp",
  "https://phuza.site/cartas-novas/da6f57bc98ca0dbb.webp",
  "https://phuza.site/cartas-novas/fe8c139cc4e0d613.webp",
  "https://phuza.site/cartas-novas/7a05a5d0500484c8.webp",
  "https://phuza.site/cartas-novas/e2713b162b4f9231.webp",
  "https://phuza.site/cartas-novas/ec3ac3eba0d2ad08.webp",
  "https://phuza.site/cartas-novas/e764f3eb37a6899a.webp",
  "https://phuza.site/cartas-novas/dfeeb40ea68d0f74.webp",
  "https://phuza.site/cartas-novas/d1c94723bf7ccaad.webp",
  "https://phuza.site/cartas-novas/3c7a8fcf142571d5.webp",
  "https://phuza.site/cartas-novas/d41513bc827647c1.webp",
  "https://phuza.site/cartas-novas/754a46f061ab384d.webp",
  "https://phuza.site/cartas-novas/eb6597d211366513.webp",
  "https://phuza.site/cartas-novas/19664a56861143b6.webp",
  "https://phuza.site/cartas-novas/a11fb68b93bbd251.webp",
  "https://phuza.site/cartas-novas/c6eb4186fecd2e63.webp",
  "https://phuza.site/cartas-novas/73930f551c607869.webp",
  "https://phuza.site/cartas-novas/03c29a2eab66f603.webp",
  "https://phuza.site/cartas-novas/f42498a777fc64bb.webp",
  "https://phuza.site/cartas-novas/429b3bd5a244f36c.webp",
  "https://phuza.site/cartas-novas/e8d2f3de6db18bbc.webp",
  "https://phuza.site/cartas-novas/38ed629f6092b224.webp",
  "https://phuza.site/cartas-novas/dfabed718689bed9.webp",
  "https://phuza.site/cartas-novas/247c4fdefe1c1d7e.webp",
  "https://phuza.site/cartas-novas/767e960cb6000822.webp",
  "https://phuza.site/cartas-novas/6e32953e1658f156.webp",
  "https://phuza.site/cartas-novas/dd9b8d026e5ac224.webp",
  "https://phuza.site/cartas-novas/9b0c5056160966fd.webp",
  "https://phuza.site/cartas-novas/470b35ca2addf539.webp",
  "https://phuza.site/cartas-novas/0921135c2d86f9a5.webp",
  "https://phuza.site/cartas-novas/90205b2508a51154.webp",
  "https://phuza.site/cartas-novas/8807ff49df80cd5a.webp",
  "https://phuza.site/cartas-novas/5de9c1142bed5a7a.webp",
  "https://phuza.site/cartas-novas/05b313ea3126ce6c.webp",
  "https://phuza.site/cartas-novas/6fb435d540419f39.webp",
  "https://phuza.site/cartas-novas/2a3a2d345ef42c3b.webp",
  "https://phuza.site/cartas-novas/5185ab99ba153e7f.webp",
  "https://phuza.site/cartas-novas/8f5895b9f9064f6e.webp",
  "https://phuza.site/cartas-novas/3643c51876713a94.webp",
  "https://phuza.site/cartas-novas/3f6b244d0ba8dcec.webp",
  "https://phuza.site/cartas-novas/95b7b4a872bf5b6f.webp",
  "https://phuza.site/cartas-novas/df2611ae79fb3d61.webp",
  "https://phuza.site/cartas-novas/4175ac0beccf0fb7.webp",
  "https://phuza.site/cartas-novas/26d57021f4618d68.webp",
  "https://phuza.site/cartas-novas/3e88c9376afbb295.webp",
  "https://phuza.site/cartas-novas/7b6a79b6480c6929.webp",
  "https://phuza.site/cartas-novas/764108774659b3f2.webp",
  "https://phuza.site/cartas-novas/44525985d0c1dda8.webp",
  "https://phuza.site/cartas-novas/1c0dc639f0874fc6.webp",
  "https://phuza.site/cartas-novas/2accf3a1d854711f.webp",
  "https://phuza.site/cartas-novas/824965b304f6e50b.webp",
  "https://phuza.site/cartas-novas/50cc33f27ad7de54.webp",
  "https://phuza.site/cartas-novas/4a312adacfe15f5b.webp",
  "https://phuza.site/cartas-novas/60af748e5168af76.webp",
  "https://phuza.site/cartas-novas/c5d3c61d604dc021.webp",
  "https://phuza.site/cartas-novas/c51c9921ef9c27ef.webp",
  "https://phuza.site/cartas-novas/132b682d83b23fc2.webp",
  "https://phuza.site/cartas-novas/b848eab129229026.webp",
  "https://phuza.site/cartas-novas/0d63f3670936c79a.webp",
  "https://phuza.site/cartas-novas/21b9c3db6f93d79e.webp",
  "https://phuza.site/cartas-novas/197b7ac8e2882a72.webp",
  "https://phuza.site/cartas-novas/4cb7e03b3ae04190.webp",
  "https://phuza.site/cartas-novas/9e926ad890be19c4.webp",
  "https://phuza.site/cartas-novas/5549b282bbd95816.webp",
  "https://phuza.site/cartas-novas/ac9df8472a45fb9a.webp",
  "https://phuza.site/cartas-novas/00b83b9b6feba2ba.webp",
  "https://phuza.site/cartas-novas/0b1bc90862980193.webp",
  "https://phuza.site/cartas-novas/4ec1e0067f3eee4a.webp",
  "https://phuza.site/cartas-novas/e34c09ac64bf8aa6.webp",
  "https://phuza.site/cartas-novas/881bb5d11fe01136.webp",
  "https://phuza.site/cartas-novas/d443dece15587aa8.webp",
  "https://phuza.site/cartas-novas/bafa828de7442b4c.webp",
  "https://phuza.site/cartas-novas/ce9d945d3f121c00.webp",
  "https://phuza.site/cartas-novas/25fc66816099c194.webp",
  "https://phuza.site/cartas-novas/b2010f5b605a4e9b.webp",
  "https://phuza.site/cartas-novas/af2b110e07e33d69.webp",
  "https://phuza.site/cartas-novas/18157bb4bd0c44fa.webp",
  "https://phuza.site/cartas-novas/e7ef3f24da773637.webp",
  "https://phuza.site/cartas-novas/72a5a90724192f44.webp",
  "https://phuza.site/cartas-novas/e112f38acd96c68d.webp",
  "https://phuza.site/cartas-novas/0a5cb69b261bc4dd.webp",
  "https://phuza.site/cartas-novas/3a0dba13049e49fb.webp",
  "https://phuza.site/cartas-novas/0e8b41afda069fa5.webp",
  "https://phuza.site/cartas-novas/48a2a1cb17861304.webp",
  "https://phuza.site/cartas-novas/eed8cc2a8d99e29f.webp",
  "https://phuza.site/cartas-novas/977b9bf09dc4c43f.webp",
  "https://phuza.site/cartas-novas/d0c86df5a4a48015.webp",
  "https://phuza.site/cartas-novas/b05fd046bff78977.webp",
  "https://phuza.site/cartas-novas/589e41655caa4eb9.webp",
  "https://phuza.site/cartas-novas/a7bb7c8e8003823f.webp",
  "https://phuza.site/cartas-novas/b9851a218aed1714.webp",
  "https://phuza.site/cartas-novas/c32d7d89a88b072f.webp",
  "https://phuza.site/cartas-novas/617d38feac6faae9.webp",
  "https://phuza.site/cartas-novas/1ade6f40599337b4.webp",
  "https://phuza.site/cartas-novas/d7c2139c98bb1872.webp",
  "https://phuza.site/cartas-novas/3fbed9caff7a4f12.webp",
  "https://phuza.site/cartas-novas/52b526775ab84598.webp",
  "https://phuza.site/cartas-novas/7147f791bc6c9b66.webp",
  "https://phuza.site/cartas-novas/6d66adf4b34ebfda.webp",
  "https://phuza.site/cartas-novas/e083feeb72cf0654.webp",
  "https://phuza.site/cartas-novas/b708a0cf9270e2e2.webp",
  "https://phuza.site/cartas-novas/cbd096defe2a30dd.webp",
  "https://phuza.site/cartas-novas/b5811fb5859820c1.webp",
  "https://phuza.site/cartas-novas/aad4bf790276dba8.webp",
  "https://phuza.site/cartas-novas/9a9ccdbb8bea3a8d.webp",
  "https://phuza.site/cartas-novas/8877f5081a46079f.webp",
  "https://phuza.site/cartas-novas/cd624673e04d8138.webp",
  "https://phuza.site/cartas-novas/fb7d96392f5260a9.webp",
  "https://phuza.site/cartas-novas/ca56882fcb04c9d1.webp",
  "https://phuza.site/cartas-novas/1d300b5cdba1a826.webp",
  "https://phuza.site/cartas-novas/1003bafb5cc6b603.webp",
  "https://phuza.site/cartas-novas/3ac428672940071a.webp",
  "https://phuza.site/cartas-novas/aed9e31bf00830ab.webp",
  "https://phuza.site/cartas-novas/58bef4d7232665d6.webp",
  "https://phuza.site/cartas-novas/d65bd8fcf5f02c08.webp",
  "https://phuza.site/cartas-novas/258223456a84a721.webp",
  "https://phuza.site/cartas-novas/5321ead306abde45.webp",
  "https://phuza.site/cartas-novas/a59ff557efc7bc3d.webp",
  "https://phuza.site/cartas-novas/a34bb9fc2a4a76db.webp",
  "https://phuza.site/cartas-novas/a054066ddabc4d88.webp",
  "https://phuza.site/cartas-novas/4fc542eb7f340fcd.webp",
  "https://phuza.site/cartas-novas/f4d8c59e1ac220b6.webp",
  "https://phuza.site/cartas-novas/47b6af7b775cfdc7.webp",
  "https://phuza.site/cartas-novas/48bc6f78e961f58d.webp",
  "https://phuza.site/cartas-novas/1482441c60167faf.webp",
  "https://phuza.site/cartas-novas/6060707ae223949b.webp",
  "https://phuza.site/cartas-novas/14901af0a32dc3e7.webp",
  "https://phuza.site/cartas-novas/139425e8454984f8.webp",
  "https://phuza.site/cartas-novas/2fcb021d988ebc3e.webp",
  "https://phuza.site/cartas-novas/2fd9307ac0f685b2.webp",
  "https://phuza.site/cartas-novas/bcf9340e182189fb.webp",
  "https://phuza.site/cartas-novas/a2b72fe05a3f84bb.webp",
  "https://phuza.site/cartas-novas/73ebbdfd2629bbb3.webp",
  "https://phuza.site/cartas-novas/bfb7c036db2acb08.webp",
  "https://phuza.site/cartas-novas/c3da7bb292cf7913.webp",
  "https://phuza.site/cartas-novas/a252280d58b2815e.webp",
  "https://phuza.site/cartas-novas/8e917c37a627cc41.webp",
  "https://phuza.site/cartas-novas/b6f3d78bd2a982d2.webp",
  "https://phuza.site/cartas-novas/6f8f8199c9ca7ead.webp",
  "https://phuza.site/cartas-novas/913c61c3c3563ab4.webp",
  "https://phuza.site/cartas-novas/0cc2df9d6f32e40d.webp",
  "https://phuza.site/cartas-novas/3425b955ef44c4b7.webp",
  "https://phuza.site/cartas-novas/116e3635bbc842cd.webp",
  "https://phuza.site/cartas-novas/3ab8b80870e981f4.webp",
  "https://phuza.site/cartas-novas/336dea7cb263ca24.webp",
  "https://phuza.site/cartas-novas/b03701d2bd3728cb.webp",
  "https://phuza.site/cartas-novas/cee4137bd349091a.webp",
  "https://phuza.site/cartas-novas/9fd799e624cfc23c.webp",
  "https://phuza.site/cartas-novas/9ebd60059b593979.webp",
  "https://phuza.site/cartas-novas/18ff4c395be961de.webp",
  "https://phuza.site/cartas-novas/bcf964178864adff.webp",
  "https://phuza.site/cartas-novas/d5521b5ea9df5b2f.webp",
  "https://phuza.site/cartas-novas/9cb6daad06766967.webp",
  "https://phuza.site/cartas-novas/dcb3b6cf4c085122.webp",
  "https://phuza.site/cartas-novas/f4abd430c32bc6e2.webp",
  "https://phuza.site/cartas-novas/832e7c841a38110a.webp",
  "https://phuza.site/cartas-novas/4569971d407abf56.webp",
  "https://phuza.site/cartas-novas/5d6566534f302ecb.webp",
  "https://phuza.site/cartas-novas/a434cbe36ad9e4c3.webp",
  "https://phuza.site/cartas-novas/2662abcfa4c22000.webp",
  "https://phuza.site/cartas-novas/1f6246ea752a2971.webp",
  "https://phuza.site/cartas-novas/f0ce2e0fc076f992.webp",
  "https://phuza.site/cartas-novas/b352b3d78757d8b7.webp",
  "https://phuza.site/cartas-novas/6b8de2011da27cb8.webp",
  "https://phuza.site/cartas-novas/7cbf4eb64e630d55.webp",
  "https://phuza.site/cartas-novas/cb70a48badfde555.webp",
  "https://phuza.site/cartas-novas/b1d723dccfa11450.webp",
  "https://phuza.site/cartas-novas/8d52c4c07e7567dc.webp",
  "https://phuza.site/cartas-novas/197c087ef67e6980.webp",
  "https://phuza.site/cartas-novas/d54d67767646f15a.webp",
  "https://phuza.site/cartas-novas/cd752b5412f7c4c8.webp",
  "https://phuza.site/cartas-novas/c2a159190b1f31f2.webp",
  "https://phuza.site/cartas-novas/c0c5095e9578bca5.webp",
  "https://phuza.site/cartas-novas/f4688143e8d3fbb5.webp",
  "https://phuza.site/cartas-novas/78633bdf3e1f4d4b.webp",
  "https://phuza.site/cartas-novas/d10da8ea161152fa.webp",
  "https://phuza.site/cartas-novas/97530a06a9d0ba75.webp",
  "https://phuza.site/cartas-novas/4a697c28a3790930.webp",
  "https://phuza.site/cartas-novas/6c848d7e5ea39663.webp",
  "https://phuza.site/cartas-novas/c8a9cf52b2fb82e0.webp",
  "https://phuza.site/cartas-novas/d98a20907f3a88c6.webp",
  "https://phuza.site/cartas-novas/264400a22c887466.webp",
  "https://phuza.site/cartas-novas/326b2519e7abd814.webp",
  "https://phuza.site/cartas-novas/e6eb996d2732455d.webp",
  "https://phuza.site/cartas-novas/5ab9dae6faaba227.webp",
  "https://phuza.site/cartas-novas/26a8a84c724c8e83.webp",
  "https://phuza.site/cartas-novas/b614420ae530e239.webp",
  "https://phuza.site/cartas-novas/212340017bc9ff86.webp",
  "https://phuza.site/cartas-novas/8615eacda7c99d88.webp",
  "https://phuza.site/cartas-novas/3501faab1871f00b.webp",
  "https://phuza.site/cartas-novas/29a05f9bd73847d5.webp",
  "https://phuza.site/cartas-novas/0132b30577f5984f.webp",
  "https://phuza.site/cartas-novas/2e3d3f6981e8e9f6.webp",
  "https://phuza.site/cartas-novas/32da54cbbe56a46a.webp",
  "https://phuza.site/cartas-novas/a6260903b170479c.webp",
  "https://phuza.site/cartas-novas/db654b55e36a43dd.webp",
  "https://phuza.site/cartas-novas/5240f48197f57560.webp",
  "https://phuza.site/cartas-novas/50d8701e2a3c9f62.webp",
  "https://phuza.site/cartas-novas/52a7dee494c7ddf6.webp",
  "https://phuza.site/cartas-novas/fe0a0c5923ed0b3e.webp",
  "https://phuza.site/cartas-novas/855611f8e88f197b.webp",
  "https://phuza.site/cartas-novas/ad58026ed98c854e.webp",
  "https://phuza.site/cartas-novas/0dac84451a71d5ec.webp",
  "https://phuza.site/cartas-novas/40d5c9d6341cbcde.webp",
  "https://phuza.site/cartas-novas/a6f84762031c366d.webp",
  "https://phuza.site/cartas-novas/14146cc55cf878ad.webp",
  "https://phuza.site/cartas-novas/04856719197692ea.webp",
  "https://phuza.site/cartas-novas/8f634d79c7c5cb71.webp",
  "https://phuza.site/cartas-novas/64c5986719af4075.webp",
  "https://phuza.site/cartas-novas/ef057b1a85c5b2dd.webp",
  "https://phuza.site/cartas-novas/4321b7fd63957db8.webp",
  "https://phuza.site/cartas-novas/f323a0b6fcba3819.webp",
  "https://phuza.site/cartas-novas/4703a4a456dc0d0c.webp",
  "https://phuza.site/cartas-novas/a25879b0e5e1c35f.webp",
  "https://phuza.site/cartas-novas/ecc08d3010fdff12.webp",
  "https://phuza.site/cartas-novas/52940df987d3dc10.webp",
  "https://phuza.site/cartas-novas/b4383e68b6bb1930.webp",
  "https://phuza.site/cartas-novas/e375b1444045fd5a.webp",
  "https://phuza.site/cartas-novas/be949af63c931cd2.webp",
  "https://phuza.site/cartas-novas/70280fac8d87813f.webp"
];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = corsHeaders(request, env);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    try {
      const m = url.pathname.match(/^\/r\/(1h|12h|24h)\/([A-Za-z0-9]+)$/);
      if (m && request.method === "GET") return await returnFromPayment(request, env, url, m[1], m[2]);
      if (url.pathname === "/api/start" && request.method === "POST") return await start(request, env, cors);
      if (url.pathname === "/api/claim" && request.method === "POST") return await claim(request, env, cors);
      if (url.pathname === "/api/cards" && request.method === "GET") return await cards(request, env, cors);
      if (url.pathname === "/api/stats" && request.method === "GET") return await stats(env, url, cors);
      if (url.pathname === "/api/grant" && request.method === "GET") return await grant(env, url, cors);
      return json({ error: "nao encontrado" }, 404, cors);
    } catch (e) {
      console.log("ERRO", e && e.message);
      return json({ error: "erro interno" }, 500, cors);
    }
  },
};

// ---------- 1) O cliente escolhe o plano: nasce um PEDIDO PENDENTE ----------
async function start(request, env, cors) {
  const b = await request.json().catch(() => ({}));
  if (!PLANS[b.plan] || !validDevice(b.device)) return json({ error: "pedido invalido" }, 400, cors);

  const ip = request.headers.get("CF-Connecting-IP") || "x";
  if (!(await underLimit(env, "rl:start:" + ip + ":" + hourBucket(), parseInt(env.MAX_START_PER_HOUR || "20", 10)))) {
    return json({ error: "demasiados pedidos" }, 429, cors);
  }

  const id = "O" + randomAlnum(20);
  await put(env, "order:" + id, { id, plan: b.plan, device: b.device, status: "pending", createdAt: Date.now() }, 2 * 24 * 3600);
  return json({ order: id }, 200, cors);
}

// ---------- 2) O PaySuite devolve o cliente aqui. Gera um "bilhete" de uso unico ----------
async function returnFromPayment(request, env, url, planId, key) {
  const plan = PLANS[planId];
  const bad = (motivo) => {
    console.log("RETORNO RECUSADO:", planId, motivo);
    return redirect(env.SITE_URL + "/verificacao.html?erro=retorno");
  };
  if (!env[plan.keyVar] || !safeEqual(key, env[plan.keyVar])) return bad("chave errada");
  if (env.STRICT !== "false" && !cameFromAnotherSite(request)) return bad("nao veio de outro site");
  if (!(await underLimit(env, "rl:ret:" + planId + ":" + hourBucket(), parseInt(env.MAX_PER_HOUR || "60", 10)))) return bad("limite por hora");

  let referrer = "";
  try { referrer = new URL(request.headers.get("Referer") || "").hostname; } catch {}
  const nonce = "N" + randomAlnum(20);
  await put(env, "nonce:" + nonce, { plan: planId, t: Date.now(), query: url.search.slice(0, 300), referrer: referrer.slice(0, 80) }, 900);
  return redirect(env.SITE_URL + "/verificacao.html?ret=" + nonce);
}

// ---------- 3) verificacao.html pede o acesso: compara bilhete + pedido pendente ----------
async function claim(request, env, cors) {
  const b = await request.json().catch(() => ({}));
  if (!validDevice(b.device)) return json({ error: "pedido invalido" }, 400, cors);

  const nonce = await get(env, "nonce:" + String(b.nonce || ""));
  if (!nonce) return json({ error: "nonce" }, 400, cors);

  // Nota: se algo falhar abaixo, o bilhete NAO e gasto (o cliente pode tentar de novo ou pedir ajuda)
  const order = await get(env, "order:" + String(b.order || ""));
  if (!order || order.device !== b.device) return json({ error: "no_order" }, 400, cors);
  if (order.status !== "pending") return json({ error: "used" }, 409, cors);
  if (order.plan !== nonce.plan) return json({ error: "plan" }, 400, cors);
  const windowMs = parseInt(env.ORDER_WINDOW_MIN || "30", 10) * 60000;
  if (Date.now() - order.createdAt > windowMs) return json({ error: "order_expired" }, 400, cors);

  await env.ORDERS.delete("nonce:" + b.nonce); // bilhete gasto: so serve uma vez
  const now = Date.now();
  const user = "PZ-" + randomCode(6);
  const exp = now + PLANS[order.plan].ms;
  order.status = "claimed"; order.claimedAt = now; order.user = user; order.exp = exp;
  await put(env, "order:" + order.id, order, 30 * 24 * 3600);
  await logEntry(env, now, { plan: order.plan, user, o: order.id.slice(0, 8), q: nonce.query, r: nonce.referrer });

  const token = await signToken(env, { jti: order.id, u: user, exp, plan: order.plan });
  return json({ ok: true, token, exp, user, plan: order.plan }, 200, cors);
}

// ---------- 4) Entregar as cartas (so com token valido e no mesmo aparelho) ----------
async function cards(request, env, cors) {
  const auth = request.headers.get("Authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  const device = request.headers.get("X-Device") || "";
  const p = await verifyToken(env, token);
  if (!p || p.exp <= Date.now() || !validDevice(device)) return json({ error: "sem acesso" }, 401, cors);

  const ck = "claim:" + p.jti;
  const owner = await env.ORDERS.get(ck);
  if (!owner) await env.ORDERS.put(ck, device, { expirationTtl: 26 * 3600 });
  else if (owner !== device) return json({ error: "outro aparelho" }, 403, cors);
  return json({ cards: CARDS, expiresAt: p.exp, plan: p.plan, user: p.u }, 200, cors);
}

// ---------- 5) Estatisticas (so tu): /api/stats?key=ADMIN_KEY ----------
async function stats(env, url, cors) {
  if (!isAdmin(env, url)) return json({ error: "nao" }, 401, cors);
  const l = await env.ORDERS.list({ prefix: "log:", limit: 1000 });
  const entries = l.keys.map((k) => ({ t: parseInt(k.name.split(":")[1], 10), ...(k.metadata || {}) }));
  const porDia = {};
  for (const e of entries) {
    const d = new Date(e.t).toISOString().slice(0, 10);
    porDia[d] = porDia[d] || { "1h": 0, "12h": 0, "24h": 0 };
    if (porDia[d][e.plan] !== undefined) porDia[d][e.plan]++;
  }
  const ultimos = entries.slice(-30).reverse().map((e) => ({
    quando: new Date(e.t).toISOString().replace("T", " ").slice(0, 19) + " UTC",
    plano: e.plan, utilizador: e.user, pedido: e.o, query_do_retorno: e.q, referrer: e.r,
  }));
  return json({ acessos_por_dia: porDia, ultimos_30: ultimos }, 200, cors);
}

// ---------- 6) Recuperacao manual (so tu): /api/grant?key=ADMIN_KEY&plan=1h[&nonce=...] ----------
async function grant(env, url, cors) {
  if (!isAdmin(env, url)) return json({ error: "nao" }, 401, cors);
  const planId = url.searchParams.get("plan");
  if (!PLANS[planId]) return json({ error: "plano invalido" }, 400, cors);
  const nonceId = url.searchParams.get("nonce");
  if (nonceId) {
    const n = await get(env, "nonce:" + nonceId);
    if (!n || n.plan !== planId) return json({ error: "codigo de retorno invalido ou de outro plano" }, 400, cors);
    await env.ORDERS.delete("nonce:" + nonceId);
  }
  const now = Date.now();
  const user = "PZ-" + randomCode(6);
  const token = await signToken(env, { jti: "G" + randomAlnum(20), u: user, exp: now + PLANS[planId].ms, plan: planId });
  await logEntry(env, now, { plan: planId, user, o: "manual", q: nonceId ? "grant+nonce" : "grant", r: "" });
  return json({ url: env.SITE_URL + "/pago.html#t=" + token, user }, 200, cors);
}

// ---------- Auxiliares ----------
function cameFromAnotherSite(request) {
  const site = request.headers.get("Sec-Fetch-Site");
  const mode = request.headers.get("Sec-Fetch-Mode");
  if (site) return site === "cross-site" && (!mode || mode === "navigate");
  const ref = request.headers.get("Referer") || ""; // navegadores muito antigos
  try { return new URL(ref).hostname.endsWith("paysuite.tech"); } catch { return false; }
}
function isAdmin(env, url) { return !!env.ADMIN_KEY && safeEqual(url.searchParams.get("key") || "", env.ADMIN_KEY); }
function validDevice(d) { return typeof d === "string" && /^[a-f0-9]{32}$/.test(d); }
function hourBucket() { return Math.floor(Date.now() / 3600000); }
async function underLimit(env, key, max) {
  const n = parseInt((await env.ORDERS.get(key)) || "0", 10);
  if (n >= max) return false;
  await env.ORDERS.put(key, String(n + 1), { expirationTtl: 7200 });
  return true;
}
async function get(env, k) { const v = await env.ORDERS.get(k); return v ? JSON.parse(v) : null; }
async function put(env, k, o, ttl) { await env.ORDERS.put(k, JSON.stringify(o), { expirationTtl: ttl }); }
async function logEntry(env, t, meta) {
  await env.ORDERS.put("log:" + String(t).padStart(13, "0") + ":" + randomAlnum(6), "1", { expirationTtl: 90 * 24 * 3600, metadata: meta });
}
function redirect(to) {
  return new Response(null, { status: 302, headers: { Location: to, "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" } });
}
function randomAlnum(n) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const bytes = crypto.getRandomValues(new Uint8Array(n));
  let s = ""; for (const b of bytes) s += chars[b % chars.length]; return s;
}
function randomCode(n) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // sem letras/numeros confusos
  const bytes = crypto.getRandomValues(new Uint8Array(n));
  let s = ""; for (const b of bytes) s += chars[b % chars.length]; return s;
}
async function hmacHex(secret, data) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(data));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function safeEqual(a, b) {
  a = String(a); b = String(b);
  if (a.length !== b.length) return false;
  let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
function b64url(s) { return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
function unb64url(s) { return atob(s.replace(/-/g, "+").replace(/_/g, "/")); }
async function signToken(env, payload) {
  const p = b64url(JSON.stringify(payload));
  return p + "." + (await hmacHex(env.TOKEN_SECRET, p));
}
async function verifyToken(env, token) {
  const [p, sig] = String(token).split(".");
  if (!p || !sig) return null;
  if (!safeEqual(await hmacHex(env.TOKEN_SECRET, p), sig)) return null;
  try { return JSON.parse(unb64url(p)); } catch { return null; }
}
function allowedOrigins(env) {
  // aceita ALLOWED_ORIGIN (pode ter varios, separados por virgula) e tambem a origem do SITE_URL
  const out = [];
  for (const v of [env.ALLOWED_ORIGIN, env.SITE_URL]) {
    for (const part of String(v || "").split(",")) {
      try { if (part.trim()) out.push(new URL(part.trim()).origin); } catch {}
    }
  }
  return out;
}
function corsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const h = { "Access-Control-Allow-Methods": "GET, POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Device", Vary: "Origin" };
  if (origin && allowedOrigins(env).includes(origin)) h["Access-Control-Allow-Origin"] = origin;
  return h;
}
function json(obj, status, cors) {
  return new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...cors } });
}

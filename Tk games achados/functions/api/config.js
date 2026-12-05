const DEFAULT_CONFIG = {
  gaId: "",
  bannerUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80",
  cta: {
    visible: true,
    title: "VISITAR MINHA LOJA\nCLIQUE AQUI",
    subtitle: "Confira todos os nossos produtos e ofertas.",
    url: "https://www.amazon.com.br"
  },
  featuredTitle: "Produtos em destaque",
  products: [
    {
      id: "prod-1",
      slug: "mouse-logitech-g",
      name: "Mouse Logitech G",
      image: "https://m.media-amazon.com/images/I/61mpMH5TzkL._AC_SL1500_.jpg",
      url: "https://www.amazon.com.br",
      visibleOnHome: true,
      active: true
    },
    {
      id: "prod-2",
      slug: "teclado-redragon",
      name: "Teclado Redragon",
      image: "https://m.media-amazon.com/images/I/71cngLX2xuL._AC_SL1500_.jpg",
      url: "https://www.amazon.com.br",
      visibleOnHome: true,
      active: true
    },
    {
      id: "prod-3",
      slug: "headset-jbl",
      name: "Headset JBL",
      image: "https://m.media-amazon.com/images/I/61kFL7ywsZS._AC_SL1500_.jpg",
      url: "https://www.amazon.com.br",
      visibleOnHome: true,
      active: true
    },
    {
      id: "prod-4",
      slug: "monitor-lg-ultragear",
      name: "Monitor LG UltraGear",
      image: "https://m.media-amazon.com/images/I/81dAe2wXIqL._AC_SL1500_.jpg",
      url: "https://www.amazon.com.br",
      visibleOnHome: true,
      active: true
    }
  ],
  extraButtonsTitle: "Outras Plataformas e Ofertas",
  extraButtons: [
    {
      id: "btn-1",
      label: "Ofertas Exclusivas Hotmart",
      url: "https://hotmart.com",
      active: true
    },
    {
      id: "btn-2",
      label: "Achados Kiwify",
      url: "https://kiwify.com.br",
      active: true
    }
  ],
  footerText: "Publicidade — Link de afiliado.\nComo associado da Amazon, eu ganho com compras qualificadas."
};

export async function onRequestGet({ env }) {
  try {
    let data = null;
    if (env.TK_STORE) {
      data = await env.TK_STORE.get("site_config", { type: "json" });
    }
    return new Response(JSON.stringify(data || DEFAULT_CONFIG), {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=15, s-maxage=30"
      }
    });
  } catch (err) {
    return new Response(JSON.stringify(DEFAULT_CONFIG), {
      headers: { "Content-Type": "application/json" }
    });
  }
}

export async function onRequestPost({ request, env }) {
  try {
    if (!env.TK_STORE) {
      return new Response(JSON.stringify({ error: "KV TK_STORE não vinculado no Cloudflare." }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }
    const body = await request.json();
    await env.TK_STORE.put("site_config", JSON.stringify(body));
    return new Response(JSON.stringify({ ok: true }), {
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
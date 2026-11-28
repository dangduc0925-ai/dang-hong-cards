(() => {
  const cfg = window.SHOP_CONFIG || {};
  let cards = Array.isArray(window.CARDS) ? window.CARDS : [];
  const cfg = window.SHOP_CONFIG || {};
  const ready = cfg.supabaseUrl && cfg.supabaseAnonKey && !cfg.supabaseUrl.includes("YOUR_SUPABASE") && !cfg.supabaseAnonKey.includes("YOUR_SUPABASE");
  const db = ready && window.supabase ? window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey) : null;
  const $ = (id) => document.getElementById(id);
  const grid = $("product-grid"), empty = $("empty-state");
  const cart = new Map();
  const statusText = { available: "CÒN HÀNG", reserved: "ĐANG GIỮ", sold: "ĐÃ BÁN" };
  const money = (value) => new Intl.NumberFormat(cfg.locale || "cs-CZ", { style: "currency", currency: cfg.currency || "CZK", maximumFractionDigits: 0 }).format(value || 0);
  const safe = (value) => String(value ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));

  async function loadLiveCards() {
    if (!db) return;
    try {
      const {data,error} = await db.from("cards").select("*").order("created_at",{ascending:false});
      if (error) throw error;
      cards = (data||[]).map(c=>({id:c.code||c.id,dbId:c.id,name:c.name,subtitle:c.subtitle||"",category:c.category||"TRADING CARD",price:Number(c.price||0),status:c.status||"available",condition:c.condition||"",image:c.image_url||"",featured:!!c.featured}));
      renderProducts(); renderCart();
    } catch(e) { console.error("Supabase inventory:",e); }
  }
  function renderProducts() {
    const term = $("search").value.trim().toLocaleLowerCase();
    const status = $("status-filter").value;
    const sort = $("sort").value;
    let list = cards.filter(c => {
      const matches = [c.name, c.subtitle, c.category, c.id].join(" ").toLocaleLowerCase().includes(term);
      return matches && (status === "all" || c.status === status);
    });
    if (sort === "price-asc") list.sort((a,b) => a.price-b.price);
    if (sort === "price-desc") list.sort((a,b) => b.price-a.price);
    if (sort === "name") list.sort((a,b) => a.name.localeCompare(b.name, "vi"));
    if (sort === "featured") list.sort((a,b) => Number(!!b.featured)-Number(!!a.featured));
    $("result-count").textContent = `${list.length} SẢN PHẨM`;
    empty.hidden = list.length !== 0;
    grid.innerHTML = list.map(c => `
      <article class="product-card">
        <div class="product-image">
          ${c.image ? `<img src="${safe(c.image)}" alt="${safe(c.name)}" loading="lazy">` : `<div class="image-placeholder"><span class="placeholder-brand">DH / FOOTBALL CARDS</span><span class="placeholder-player">${safe(c.name)}</span><span class="placeholder-num">${safe(c.id.replace(/\D/g,"") || "01")}</span></div>`}
          <span class="status-pill ${safe(c.status)}">${statusText[c.status] || "LIÊN HỆ"}</span>
        </div>
        <div class="product-info">
          <div class="product-category">${safe(c.category || "TRADING CARD")} · ${safe(c.condition || "Condition N/A")}</div>
          <h3 class="product-title" title="${safe(c.name)}">${safe(c.name)}</h3>
          <div class="product-subtitle">${safe(c.subtitle || "")}</div>
          <div class="product-bottom"><span class="product-price">${money(c.price)}</span><button class="add-btn" data-add="${safe(c.id)}" ${c.status !== "available" ? "disabled" : ""}>${c.status === "available" ? "＋ THÊM" : statusText[c.status]}</button></div>
        </div>
      </article>`).join("");
  }
  function renderCart() {
    const items = [...cart.entries()].map(([id, qty]) => ({ card: cards.find(c => c.id === id), qty })).filter(x => x.card);
    $("cart-count").textContent = items.reduce((n,x) => n+x.qty, 0);
    $("cart-total").textContent = money(items.reduce((n,x) => n+x.card.price*x.qty, 0));
    $("cart-items").innerHTML = items.length ? items.map(({card,qty}) => `<div class="cart-row"><div class="cart-thumb">${safe(card.id)}</div><div><strong>${safe(card.name)}</strong><small>${money(card.price)} × ${qty}</small></div><button class="remove-item" data-remove="${safe(card.id)}" aria-label="Xóa ${safe(card.name)}">✕</button></div>`).join("") : '<p class="cart-empty">Giỏ hàng đang trống.</p>';
  }
  function openCart() { $("cart-drawer").classList.add("open"); $("drawer-backdrop").classList.add("open"); $("cart-drawer").setAttribute("aria-hidden","false"); }
  function closeCart() { $("cart-drawer").classList.remove("open"); $("drawer-backdrop").classList.remove("open"); $("cart-drawer").setAttribute("aria-hidden","true"); }

  grid.addEventListener("click", e => {
    const btn = e.target.closest("[data-add]"); if (!btn) return;
    const id = btn.dataset.add; cart.set(id, (cart.get(id)||0)+1); renderCart(); openCart();
  });
  $("cart-items").addEventListener("click", e => { const btn=e.target.closest("[data-remove]"); if(!btn)return; cart.delete(btn.dataset.remove); renderCart(); });
  ["search","status-filter","sort"].forEach(id => $(id).addEventListener(id==="search"?"input":"change",renderProducts));
  $("open-cart").addEventListener("click",openCart); $("close-cart").addEventListener("click",closeCart); $("drawer-backdrop").addEventListener("click",closeCart);
  $("checkout-button").addEventListener("click", () => {
    if (!cart.size) return;
    $("checkout-dialog").showModal();
  });
  $("close-checkout").addEventListener("click",()=>$("checkout-dialog").close());
  $("checkout-form").addEventListener("submit", e => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const items = [...cart.entries()].map(([id,qty]) => { const c=cards.find(x=>x.id===id); return c ? `- ${c.name} (${id}) × ${qty}: ${money(c.price*qty)}` : ""; }).filter(Boolean);
    const total = [...cart.entries()].reduce((sum,[id,qty]) => sum+(cards.find(c=>c.id===id)?.price||0)*qty,0);
    const body = [
      `YÊU CẦU ĐẶT HÀNG — ${cfg.shopName || "Football Cards"}`, "",
      ...items, "", `Tạm tính: ${money(total)}`, "",
      `Người nhận: ${data.get("name")}`, `Liên hệ: ${data.get("contact")}`,
      `Địa chỉ: ${data.get("address")}`, `Ghi chú: ${data.get("note") || "Không có"}`, "",
      "Vui lòng xác nhận tình trạng sản phẩm, phí vận chuyển và phương thức thanh toán."
    ].join("\n");
    const page = cfg.messengerPage || "";
    if (!page || page.includes("YOUR_FACEBOOK_PAGE")) {
      alert("Bạn cần điền username hoặc Page ID Facebook trong messengerPage ở file config.js trước khi nhận đơn.");
      return;
    }
    // Messenger m.me links cannot guarantee a prefilled message on every device.
    // Copy order details first, then open the shop's Messenger conversation.
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(body).catch(() => {});
      }
    } catch (_) {}
    window.open(`https://m.me/${encodeURIComponent(page)}`, "_blank", "noopener,noreferrer");
    alert("Đã mở Messenger của shop. Nếu nội dung đơn chưa được tự điền, hãy dán nội dung đơn vào cuộc trò chuyện. Sau khi gửi, shop sẽ xác nhận lại đơn hàng.");

  });
  const contact = $("contact-link");
  if (cfg.messengerPage && !cfg.messengerPage.includes("YOUR_FACEBOOK_PAGE")) {
    contact.href = `https://m.me/${encodeURIComponent(cfg.messengerPage)}`;
    contact.target = "_blank";
    contact.rel = "noopener noreferrer";
  }
  renderProducts(); renderCart();
  loadLiveCards();
})();
(() => {
  const CART_KEY = 'eisuian-cart';
  const yen = (n) => `${n.toLocaleString('ja-JP')}`;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ---------- メニュー ---------- */

  const menuBtn = $('.menu-btn');
  const nav = $('#gnav');
  if (menuBtn && nav) {
    const setOpen = (open) => {
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
      nav.classList.toggle('is-open', open);
    };
    menuBtn.addEventListener('click', () => setOpen(menuBtn.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); menuBtn.focus(); }
    });
  }

  /* 最初はLINEだけで注文を受けるため、カートと決済は止めている。再開するときは次の行を消す */
  return;

  /* ---------- 商品データ ---------- */

  let catalog = null;
  const catalogReady = fetch((document.querySelector('script[src$="assets/shop.js"]').src.replace(/assets\/shop\.js.*$/, '')) + 'catalog.json')
    .then((r) => r.json())
    .then((data) => { catalog = data; return data; })
    .catch(() => null);

  const workPrice = (id) => catalog?.works?.[id]?.price;
  const meimeiPrice = (style) => catalog?.meimei?.styles?.[style]?.price;
  const priceText = (n) => (typeof n === 'number' ? yen(n) : '[価格]');

  catalogReady.then(() => {
    $$('[data-price-work]').forEach((el) => { el.textContent = priceText(workPrice(el.dataset.priceWork)); });
    $$('[data-price-meimei]').forEach((el) => { el.textContent = priceText(meimeiPrice(el.dataset.priceMeimei)); });
    renderCart();
    updateMeimeiTotal();
  });

  /* ---------- 在庫（一点物） ---------- */

  const stockIds = [...new Set($$('[data-stock], [data-add-work]').map((el) => el.dataset.stock || el.dataset.addWork))];
  if (stockIds.length) {
    fetch(`/shop/api/stock?ids=${encodeURIComponent(stockIds.join(','))}`)
      .then((r) => (r.ok ? r.json() : {}))
      .then((stock) => {
        for (const [id, state] of Object.entries(stock)) {
          if (state === 'available') continue;
          const label = state === 'sold' ? '売約済み' : 'ご購入手続き中';
          $$(`[data-stock="${id}"]`).forEach((el) => { el.textContent = label; el.hidden = false; });
          $$(`[data-add-work="${id}"]`).forEach((btn) => { btn.disabled = true; btn.textContent = label; });
        }
      })
      .catch(() => {});
  }

  /* ---------- カート ---------- */

  const loadCart = () => {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; }
  };
  const saveCart = (items) => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    renderCart();
  };
  const itemPrice = (item) => (item.kind === 'work' ? workPrice(item.id) : meimeiPrice(item.style));

  const drawer = document.createElement('dialog');
  drawer.className = 'cart';
  drawer.setAttribute('aria-labelledby', 'cart-title');
  drawer.innerHTML = `
    <div class="cart__head">
      <h2 id="cart-title" class="cart__title">カート</h2>
      <button class="icon-btn cart__close" type="button" aria-label="カートを閉じる">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.6"/></svg>
      </button>
    </div>
    <ul class="cart__list"></ul>
    <p class="cart__empty">カートは、まだ空いています。<br>心に響く言葉を、ゆっくりお選びください。</p>
    <div class="cart__foot">
      <p class="cart__total"><span>合計（税込・送料込）</span><strong><span class="cart__sum"></span><small>円</small></strong></p>
      <p class="cart__msg" role="status" aria-live="polite"></p>
      <button class="btn btn--shu cart__checkout" type="button">ご購入手続きへ</button>
      <p class="cart__note">お支払いは、Stripe の安全な決済画面で承ります。</p>
    </div>`;
  document.body.append(drawer);

  const list = $('.cart__list', drawer);
  const msg = $('.cart__msg', drawer);
  const checkoutBtn = $('.cart__checkout', drawer);

  function renderCart() {
    const items = loadCart();
    $$('.cart-count').forEach((el) => { el.textContent = items.length; el.hidden = items.length === 0; });
    $$('.cart-btn').forEach((btn) => btn.setAttribute('aria-label', items.length ? `カート（${items.length}点）` : 'カート'));

    drawer.classList.toggle('is-empty', items.length === 0);
    list.innerHTML = '';
    let sum = 0;
    let unpriced = false;
    items.forEach((item, i) => {
      const price = itemPrice(item);
      if (typeof price === 'number') sum += price; else unpriced = true;
      const li = document.createElement('li');
      li.className = 'cart__item';
      li.innerHTML = `
        <div>
          <p class="cart__name"></p>
          <p class="cart__detail"></p>
          <p class="cart__price"><span></span><small>円</small></p>
        </div>
        <button class="cart__remove" type="button">削除</button>`;
      $('.cart__name', li).textContent = item.name;
      $('.cart__detail', li).textContent = item.detail || '';
      $('.cart__price span', li).textContent = priceText(price);
      const remove = $('.cart__remove', li);
      remove.setAttribute('aria-label', `${item.name}をカートから削除`);
      remove.addEventListener('click', () => {
        const next = loadCart();
        next.splice(i, 1);
        saveCart(next);
      });
      list.append(li);
    });
    $('.cart__sum', drawer).textContent = unpriced ? '[価格]' : yen(sum);
  }

  const openCart = () => {
    msg.textContent = '';
    renderCart();
    if (!drawer.open) drawer.showModal();
  };
  const closeCart = () => drawer.close();

  $$('.cart-btn').forEach((btn) => btn.addEventListener('click', openCart));
  $('.cart__close', drawer).addEventListener('click', closeCart);
  drawer.addEventListener('click', (e) => { if (e.target === drawer) closeCart(); });

  checkoutBtn.addEventListener('click', async () => {
    const items = loadCart();
    if (!items.length) return;
    checkoutBtn.disabled = true;
    msg.textContent = 'お支払い画面を準備しています…';
    try {
      const res = await fetch((document.querySelector('script[src$="assets/shop.js"]').src.replace(/assets\/shop\.js.*$/, '')) + 'api/checkout', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ items: items.map(({ kind, id, style, fields, gift }) => ({ kind, id, style, fields, gift })) }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.url) { location.href = data.url; return; }
      msg.textContent = data.error || '通信が混み合っています。少し時間をおいて、もう一度お試しください。';
    } catch {
      msg.textContent = '通信が混み合っています。少し時間をおいて、もう一度お試しください。';
    }
    checkoutBtn.disabled = false;
  });

  const addToCart = (item) => {
    const items = loadCart();
    if (item.kind === 'work' && items.some((x) => x.kind === 'work' && x.id === item.id)) {
      openCart();
      msg.textContent = 'この作品は、すでにカートに入っています。';
      return;
    }
    items.push(item);
    saveCart(items);
    openCart();
    msg.textContent = `${item.name}をカートに入れました。`;
  };

  renderCart();
  if (new URLSearchParams(location.search).get('cart') === 'open') openCart();

  /* ---------- 作品詳細：写真の切り替え ---------- */

  const mainPhoto = $('.gallery__main');
  $$('.gallery__thumb').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const img = $('.ph__img', thumb);
      if (!mainPhoto || !img) return;
      mainPhoto.replaceChildren(img.cloneNode(true));
      $$('.gallery__thumb').forEach((t) => t.setAttribute('aria-pressed', String(t === thumb)));
    });
  });

  /* ---------- 作品詳細：ギフトと購入 ---------- */

  $$('[data-gift]').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('aria-pressed') !== 'true'));
    });
  });

  $$('[data-add-work]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await catalogReady;
      const id = btn.dataset.addWork;
      const work = catalog?.works?.[id];
      if (!work) return;
      const gift = {};
      const labels = [];
      $$('[data-gift]').forEach((g) => {
        const on = g.getAttribute('aria-pressed') === 'true';
        gift[g.dataset.gift] = on;
        if (on) labels.push(g.dataset.giftLabel);
      });
      addToCart({
        kind: 'work',
        id,
        gift,
        name: `${work.name}${work.format ? `（${work.format}）` : ''}`,
        detail: labels.length ? `ギフト：${labels.join('・')}` : '',
      });
    });
  });

  /* ---------- 命名書 ---------- */

  const meimeiForm = $('#meimei-form');

  function updateMeimeiTotal() {
    if (!meimeiForm) return;
    const style = meimeiForm.elements.style.value;
    const label = catalog?.meimei?.styles?.[style]?.label || '';
    $('[data-meimei-label]').textContent = `${label}・送料込み`;
    $('[data-meimei-total]').textContent = priceText(meimeiPrice(style));
  }

  if (meimeiForm) {
    meimeiForm.addEventListener('change', (e) => { if (e.target.name === 'style') updateMeimeiTotal(); });
    meimeiForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!meimeiForm.reportValidity()) return;
      await catalogReady;
      const f = meimeiForm.elements;
      const style = f.style.value;
      addToCart({
        kind: 'meimei',
        style,
        fields: {
          name: f.name.value, kana: f.kana.value, birth: f.birth.value,
          parents: f.parents.value, request: f.request.value,
        },
        gift: { noshi: f.gift.checked },
        name: `命名書（${catalog.meimei.styles[style].label}）`,
        detail: `${f.name.value}（${f.kana.value}）${f.gift.checked ? '／のし・ギフト包装' : ''}`,
      });
    });
    updateMeimeiTotal();
  }

  /* ---------- 購入完了 ---------- */

  if (document.body.dataset.page === 'thanks') {
    localStorage.removeItem(CART_KEY);
    renderCart();
  }
})();

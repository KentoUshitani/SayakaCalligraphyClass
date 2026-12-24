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
          if (state === 'available' || !/^[\w-]+$/.test(id)) continue;
          const label = state === 'sold' ? '売約済み' : 'ご購入手続き中';
          $$(`[data-stock="${id}"]`).forEach((el) => { el.textContent = label; el.hidden = false; });
          $$(`[data-add-work="${id}"]`).forEach((btn) => { btn.disabled = true; btn.textContent = label; });
        }
      })
      .catch(() => {});
  }

  /* ---------- カート ---------- */

  const loadCart = () => {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY));
      if (!Array.isArray(raw)) return [];
      return raw.filter((item) => item && (item.kind === 'work' || item.kind === 'meimei')).slice(0, 20).map((item) => ({
        kind: item.kind,
        id: typeof item.id === 'string' ? item.id.slice(0, 40) : '',
        style: typeof item.style === 'string' ? item.style.slice(0, 40) : '',
        fields: item.fields && typeof item.fields === 'object' ? item.fields : {},
        gift: item.gift && typeof item.gift === 'object' ? item.gift : {},
        name: String(item.name || '').slice(0, 80),
        detail: String(item.detail || '').slice(0, 160),
      }));
    } catch { return []; }
  };
  const saveCart = (items) => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    renderCart();
  };
  const itemPrice = (item) => (item.kind === 'work' ? workPrice(item.id) : meimeiPrice(item.style));

  const drawer = document.createElement('dialog');
  drawer.className = 'cart';
  drawer.setAttribute('aria-labelledby', 'cart-title');
  const head = document.createElement('div');
  head.className = 'cart__head';
  const title = document.createElement('h2');
  title.id = 'cart-title';
  title.className = 'cart__title';
  title.textContent = 'カート';
  const closeBtn = document.createElement('button');
  closeBtn.className = 'icon-btn cart__close';
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', 'カートを閉じる');
  const closeIcon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  closeIcon.setAttribute('viewBox', '0 0 24 24');
  closeIcon.setAttribute('width', '20');
  closeIcon.setAttribute('height', '20');
  closeIcon.setAttribute('aria-hidden', 'true');
  const closePath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  closePath.setAttribute('d', 'M6 6l12 12M18 6 6 18');
  closePath.setAttribute('stroke', 'currentColor');
  closePath.setAttribute('stroke-width', '1.6');
  closeIcon.append(closePath);
  closeBtn.append(closeIcon);
  head.append(title, closeBtn);
  const listEl = document.createElement('ul');
  listEl.className = 'cart__list';
  const empty = document.createElement('p');
  empty.className = 'cart__empty';
  empty.append('カートは、まだ空いています。', document.createElement('br'), '心に響く言葉を、ゆっくりお選びください。');
  const foot = document.createElement('div');
  foot.className = 'cart__foot';
  const total = document.createElement('p');
  total.className = 'cart__total';
  const totalLabel = document.createElement('span');
  totalLabel.textContent = '合計（税込・送料込）';
  const totalStrong = document.createElement('strong');
  const sumEl = document.createElement('span');
  sumEl.className = 'cart__sum';
  const yenSmall = document.createElement('small');
  yenSmall.textContent = '円';
  totalStrong.append(sumEl, yenSmall);
  total.append(totalLabel, totalStrong);
  const msgEl = document.createElement('p');
  msgEl.className = 'cart__msg';
  msgEl.setAttribute('role', 'status');
  msgEl.setAttribute('aria-live', 'polite');
  const checkout = document.createElement('button');
  checkout.className = 'btn btn--shu cart__checkout';
  checkout.type = 'button';
  checkout.textContent = 'ご購入手続きへ';
  const note = document.createElement('p');
  note.className = 'cart__note';
  note.textContent = 'お支払いは、Stripe の安全な決済画面で承ります。';
  foot.append(total, msgEl, checkout, note);
  drawer.append(head, listEl, empty, foot);
  document.body.append(drawer);

  const list = $('.cart__list', drawer);
  const msg = $('.cart__msg', drawer);
  const checkoutBtn = $('.cart__checkout', drawer);

  function renderCart() {
    const items = loadCart();
    $$('.cart-count').forEach((el) => { el.textContent = items.length; el.hidden = items.length === 0; });
    $$('.cart-btn').forEach((btn) => btn.setAttribute('aria-label', items.length ? `カート（${items.length}点）` : 'カート'));

    drawer.classList.toggle('is-empty', items.length === 0);
    list.replaceChildren();
    let sum = 0;
    let unpriced = false;
    items.forEach((item, i) => {
      const price = itemPrice(item);
      if (typeof price === 'number') sum += price; else unpriced = true;
      const li = document.createElement('li');
      li.className = 'cart__item';
      const box = document.createElement('div');
      const nameEl = document.createElement('p');
      nameEl.className = 'cart__name';
      nameEl.textContent = item.name;
      const detailEl = document.createElement('p');
      detailEl.className = 'cart__detail';
      detailEl.textContent = item.detail || '';
      const priceEl = document.createElement('p');
      priceEl.className = 'cart__price';
      const priceSpan = document.createElement('span');
      priceSpan.textContent = priceText(price);
      const priceYen = document.createElement('small');
      priceYen.textContent = '円';
      priceEl.append(priceSpan, priceYen);
      box.append(nameEl, detailEl, priceEl);
      const remove = document.createElement('button');
      remove.className = 'cart__remove';
      remove.type = 'button';
      remove.textContent = '削除';
      remove.setAttribute('aria-label', `${item.name}をカートから削除`);
      remove.addEventListener('click', () => {
        const next = loadCart();
        next.splice(i, 1);
        saveCart(next);
      });
      li.append(box, remove);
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
      if (res.ok && typeof data.url === 'string' && data.url.startsWith('https://checkout.stripe.com/')) { location.href = data.url; return; }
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

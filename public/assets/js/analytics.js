/* Googleアナリティクス（GA4）
   使い始めるとき：下の ID に「G-」で始まる測定IDを入れる。
   ID が空のあいだと、公式ドメイン以外（確認用の画面など）では何も送らない。 */
(function () {
  var ID = '';
  var HOSTS = ['sayaka-calligraphy-class.com', 'www.sayaka-calligraphy-class.com'];
  if (!ID || HOSTS.indexOf(location.hostname) < 0) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);

  // お客さまが入力した内容（お名前など）は送らない
  window.sayakaTrack = function (name, params) { gtag('event', name, params || {}); };

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    // 入力した言葉が文字に入るボタンは、決まった名前で数える
    var label = a.hasAttribute('data-line-text') ? '入力内容で相談する' : (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40);
    if (a.hostname === 'lin.ee') window.sayakaTrack('line_click', { button_text: label });
    else if (/(^|\.)instagram\.com$/.test(a.hostname)) window.sayakaTrack('instagram_click', { button_text: label });
  });
})();

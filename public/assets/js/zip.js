/* 郵便番号から住所を出す。一覧は assets/zip/ にあり、番号の頭2けたの分だけ読む（外のサービスには送らない）
   元データ：日本郵便の郵便番号データ（2026年12月1日時点） */
window.sayakaZip = (function () {
  var base = document.currentScript.src.replace(/js\/zip\.js.*$/, 'zip/'), wait = {}, got = {};
  function data(k, cities, rows) {
    var c = cities.split('|'), m = got[k] = {};
    rows.split('|').forEach(function (r) { var x = r.split(','); m[x[0]] = c[x[1]] + x[2]; });
  }
  function find(zip, done) {
    var k = zip.slice(0, 2), end = function () { done(got[k] ? got[k][zip.slice(2)] || '' : ''); };
    if (got[k]) return end();
    if (wait[k]) return wait[k].push(end);
    wait[k] = [end];
    var s = document.createElement('script'); s.src = base + k + '.js';
    s.onload = s.onerror = function () { var w = wait[k]; delete wait[k]; s.remove(); w.forEach(function (f) { f(); }); };
    document.head.appendChild(s);
  }
  function digits(v) { return v.replace(/[０-９]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xFEE0); }).replace(/\D/g, ''); }

  // zip：郵便番号の欄　addr：住所の欄　note：住所の下の案内　must：番地まで必須にする
  function bind(zip, addr, note, must) {
    var auto = '', last = '', msg = '';
    function show() {
      var v = addr.value.trim(), only = !!auto && v === auto;
      if (must) addr.setCustomValidity(only ? '続けて、番地を書いてください' : '');
      note.textContent = only ? '続けて、番地と建物名を書いてください' : msg;
    }
    zip.addEventListener('input', function () {
      var z = digits(zip.value); if (z === last) return; last = z; msg = '';
      if (z.length !== 7) { show(); return; }
      find(z, function (a) {
        if (digits(zip.value) !== z) return; // 読んでいる間に番号が変わった
        var v = addr.value.trim();
        if (!a) { if (v && v === auto) addr.value = ''; auto = ''; msg = addr.value.trim() ? '' : '住所が見つかりませんでした。番号を確かめるか、ここに書いてください'; }
        else if (!v || v === auto) { auto = a; addr.value = a; }
        else if (v.replace(/\s/g, '').indexOf(a) !== 0) msg = 'この郵便番号は「' + a + '」です。ご住所と合っているか、お確かめください';
        show(); addr.dispatchEvent(new Event('input', { bubbles: true }));
      });
    });
    // 先に住所の欄を調べてから、ページ側の入力チェックが動くようにする
    addr.addEventListener('input', function () { if (msg && !addr.value.trim()) msg = ''; show(); });
  }
  return { data: data, bind: bind };
})();

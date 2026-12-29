// 2026-12-29 Chrome(집 PC) 브런치 채우기 도우미. /write 페이지에서 eval 후 await bfill2(jsonUrl, {src, by})
window.bfill2 = async function (url, photo) {
  const d = await (await fetch(url, { cache: 'no-store' })).json();
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const setTxt = (el, t) => { el.focus(); el.innerText = t; el.dispatchEvent(new InputEvent('input', { bubbles: true })); el.dispatchEvent(new Event('keyup', { bubbles: true })); };
  setTxt(document.querySelector('.cover_title'), d.title);
  setTxt(document.querySelector('.cover_sub_title'), d.subtitle || '');
  const imgs = []; let html = '';
  for (const b of d.blocks) {
    if (b.t === 'p') html += `<p class="wrap_item item_type_text">${esc(b.text)}</p>`;
    else if (b.t === 'h2' || b.t === 'h3') html += `<${b.t} class="wrap_item item_type_text">${esc(b.text)}</${b.t}>`;
    else if (b.t === 'img') { imgs.push(b.src); html += `<p class="wrap_item item_type_text">[그림: ${imgs.length}]</p>`; }
    else if (b.t === 'photo' && photo) { imgs.push(photo.src); html += `<p class="wrap_item item_type_text">[그림: ${imgs.length}]</p><p class="wrap_item item_type_text">표지 사진: ${esc(photo.by)} / Pexels</p>`; }
  }
  const body = document.querySelector('.wrap_body');
  body.innerHTML = html;
  body.dispatchEvent(new InputEvent('input', { bubbles: true }));
  const res = [];
  const ph = [...body.children].filter(c => /^\[그림: \d+\]$/.test(c.textContent.trim()));
  for (let i = 0; i < ph.length; i++) {
    const p = ph[i];
    const blob = await (await fetch(imgs[i])).blob();
    const f = new File([blob], 'img' + i + (blob.type.includes('png') ? '.png' : '.jpg'), { type: blob.type || 'image/jpeg' });
    body.focus();
    const rg = document.createRange(); rg.selectNodeContents(p); rg.collapse(false);
    getSelection().removeAllRanges(); getSelection().addRange(rg);
    const n0 = body.querySelectorAll('.item_type_img').length;
    const inp = document.querySelectorAll('input[type=file]')[1];
    const dt = new DataTransfer(); dt.items.add(f); inp.files = dt.files;
    inp.dispatchEvent(new Event('change', { bubbles: true }));
    let ok = false;
    for (let k = 0; k < 40; k++) { await new Promise(r => setTimeout(r, 500)); if (body.querySelectorAll('.item_type_img').length > n0) { ok = true; break; } }
    if (ok) p.remove();
    res.push(ok);
  }
  for (let i = 0; i < 60 && body.querySelector('.item_type_preview'); i++) await new Promise(r => setTimeout(r, 500));
  return { title: d.title, imgs: res, n: body.children.length };
};

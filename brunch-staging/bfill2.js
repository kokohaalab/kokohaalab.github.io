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
    let blob = await (await fetch(imgs[i])).blob();
    if (!/jpeg|png/.test(blob.type)) { const bm = await createImageBitmap(blob); const c = document.createElement('canvas'); c.width = bm.width; c.height = bm.height; c.getContext('2d').drawImage(bm, 0, 0); blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.92)); }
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
window.blast=()=>{const b=document.querySelector('.wrap_body'); const t=[...b.querySelectorAll('.item_type_text')].pop(); t.scrollIntoView({block:'center'}); const r=t.getBoundingClientRect(); const k=1568/innerWidth; return [Math.round((r.x+40)*k), Math.round((r.y+r.height/2)*k)];};
window.bsched=async function(y,m,d,h,go){const W=ms=>new Promise(r=>setTimeout(r,ms)); const tg=document.querySelector('#isReserved'); if(!tg) return 'no panel'; if(!tg.checked){tg.closest('button').click(); await W(600);} if(!tg.checked) return 'toggle fail'; const ri=()=>[...document.querySelectorAll('.reserve_input')]; ri()[0].click(); await W(500); const head=()=>[...document.querySelectorAll('*')].find(e=>e.children.length===0&&/^\d{4}년 \d{1,2}월$/.test(e.innerText?.trim()||'')); for(let i=0;i<3;i++){const [yy,mm]=head().innerText.trim().match(/\d+/g).map(Number); if(yy===y&&mm===m)break; const btns=[...head().parentElement.querySelectorAll('button')]; btns[btns.length-1].click(); await W(400);} let cal=head(); while(cal&&!cal.querySelector('td')) cal=cal.parentElement; const day=[...cal.querySelectorAll('td button')].find(b=>b.innerText.trim()===String(d)&&!b.disabled); if(!day) return 'no day '+head().innerText; day.click(); await W(500); ri()[1].click(); await W(400); const hb=[...document.querySelectorAll('button.item_box')].filter(e=>e.innerText.trim()===String(h).padStart(2,'0')+'시'); hb[hb.length-1].click(); await W(500); const st=ri().map(e=>e.innerText.trim()); const n=st[0].match(/\d+/g).map(Number); if(n[0]!==y||n[1]!==m||n[2]!==d||st[1]!==String(h).padStart(2,'0')+'시') return {mismatch:st}; if(!go) return {ok:st}; [...document.querySelectorAll('button')].find(b=>b.innerText.trim()==='완료').click(); for(let i=0;i<20;i++){await W(500); if(document.body.innerText.includes('발행을 예약했습니다')) return {done:st};} return {nodialog:st};};
window.bopen=async()=>{const b=document.querySelector('.be_header_button_publish'); const r=b.getBoundingClientRect(); const o={bubbles:true,cancelable:true,clientX:r.x+30,clientY:r.y+15,view:window}; for(let k=0;k<3&&!document.querySelector('#isReserved');k++){for(const t of ['pointerdown','mousedown','pointerup','mouseup','click']) b.dispatchEvent(new (t.startsWith('pointer')?PointerEvent:MouseEvent)(t,o)); await new Promise(r=>setTimeout(r,3000));} return !!document.querySelector('#isReserved');};

/* =========================================================
   THÔNG TIN CƠ SỞ: CHỈ CẦN SỬA Ở ĐÂY
   - price: giá mỗi sản phẩm (đồng). Để 0 thì hiện priceText.
   - weight / size / serves: trọng lượng, kích thước, số người ăn.
   - reviews: dán phản hồi thật của khách theo mẫu bên dưới.
   ========================================================= */
const SHOP = {
  phone:    "0362245708",
  phoneText:"0362.245.708",
  zalo:     "0362245708",
  address:  "JQV5+PPH, Quốc lộ 3, Vô Tranh, Thái Nguyên",
  mapLink:  "https://maps.app.goo.gl/gj6NJbxrLBc27ouY8",
  shipping: "Giao tận nơi tại Thái Nguyên, gửi xe khách đi các tỉnh",
  products: [
    { id:"nho", name:"Bánh chưng cỡ nhỏ", price:50000, tag:"Bán chạy",
      weight:"~0,6 kg", size:"12 × 12 cm", serves:"2–3 người",
      desc:"Vừa cho bữa sáng, bữa cơm gia đình hay mang đi đường.", img:"images/banh-nho-cat.png", fb:"images/banh-nho-cat.PNG,images/banh-nho-cat.jpg,images/banh-nho-cat.JPG,images/banh-nho-cat.jpeg,images/7137db94.png,images/IMG_8678.JPG", tone:true },
    { id:"vua", name:"Bánh chưng cỡ vừa", price:60000, tag:"",
      weight:"~0,9 kg", size:"15 × 15 cm", serves:"4–5 người",
      desc:"Chiếc bánh quen thuộc cho mâm cỗ, ngày giỗ và ngày Tết.", img:"images/banh-vua-cat.png", fb:"images/banh-vua-cat.PNG,images/banh-vua-cat.jpg,images/banh-vua-cat.JPG,images/banh-vua-cat.jpeg,images/62e4a1b5.png,images/IMG_8677.JPG", tone:true },
    { id:"to", name:"Bánh chưng đặc biệt", price:70000, tag:"Ngày Tết",
      weight:"~1,2 kg", size:"18 × 18 cm", serves:"6–8 người",
      desc:"Nhân đầy đặn, gói kỹ, hợp bày mâm Tết và làm quà biếu.", img:"images/IMG_8674.JPG" },
    { id:"combo5", name:"Combo biếu Tết 5 bánh", price:0, priceText:"Liên hệ báo giá", tag:"Quà biếu", combo:true,
      weight:"5 bánh", size:"Kèm hộp quà", serves:"Biếu 1 gia đình",
      desc:"Bánh đóng hộp chỉn chu, sẵn sàng mang đi biếu Tết.",
      img:"images/combo-5-banh.png", fb:"images/combo-5-banh.PNG,images/combo-5-banh.jpg,images/combo-5-banh.JPG,images/combo-5-banh.jpeg,images/8a1dea8e.png,images/IMG_8679.JPG" },
    { id:"combo10", name:"Combo biếu Tết 10 bánh", price:0, priceText:"Liên hệ báo giá", tag:"Quà biếu", combo:true,
      weight:"10 bánh", size:"Kèm hộp quà", serves:"Biếu đối tác, cơ quan",
      desc:"Dành cho đơn biếu số lượng, đóng hộp đồng bộ.",
      img:"images/combo-10-banh.png", fb:"images/combo-10-banh.PNG,images/combo-10-banh.jpg,images/combo-10-banh.JPG,images/combo-10-banh.jpeg,images/1b939686.png,images/IMG_8674.JPG" }
  ],
  // Mẫu: { name:"Chị Lan", place:"TP Thái Nguyên", stars:5, text:"Bánh dẻo, thơm, nhân nhiều." },
  reviews: [],

  // Tết và hạn chót đặt bánh (hiện ở dải chữ chạy và đồng hồ đếm ngược đầu trang)
  tetDate:  "2027-02-06",   // mùng 1 Tết Đinh Mùi
  deadline: "Đặt trước 15 tháng Chạp để chắc chắn nhận trước 28 Tết",

  // UY TÍN: CHỈ ĐIỀN SỐ LIỆU THẬT. Ô nào để trống ("") sẽ tự ẩn.
  // Trang chỉ hiện tối đa 3 ô đầu tiên có số.
  trust: [
    { value:"",     label:"năm làm nghề" },            // ví dụ "25+"
    { value:"",     label:"bánh bán Tết năm ngoái" },   // ví dụ "3.000+"
    { value:"",     label:"sao đánh giá" },            // ví dụ "4,9★"
    { value:"1960", label:"nghề làng Bờ Đậu có từ" },
    { value:"10–12h", label:"luộc củi liên tục" },
    { value:"100%", label:"gói tay, không khuôn" }
  ],
  // Chứng nhận thật (OCOP, an toàn thực phẩm...): { name:"OCOP 3 sao", img:"images/ocop.png" }
  certs: []
};
/* ========================================================= */

document.documentElement.classList.add("js");
const $ = id => document.getElementById(id);
const fmt = n => n.toLocaleString("vi-VN") + "đ";
const priceLabel = p => p.price ? fmt(p.price) : (p.priceText || "Liên hệ");
const telHref = "tel:" + SHOP.phone, zaloHref = "https://zalo.me/" + SHOP.zalo;
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

// Thông tin liên hệ
const minPrice = Math.min(...SHOP.products.filter(p => p.price).map(p => p.price));
$("fromPrice").textContent = fmt(minPrice);
const addrLink = '<a href="'+SHOP.mapLink+'" target="_blank" rel="noopener">📍 '+esc(SHOP.address)+'</a>';
$("cPhone").textContent = SHOP.phoneText; $("cPhone").href = telHref;
$("cZalo").textContent = SHOP.phoneText;  $("cZalo").href = zaloHref;
$("cAddr").innerHTML = addrLink;
$("cShip").textContent = SHOP.shipping;
$("mapLink").href = SHOP.mapLink;
$("footPhone").innerHTML = '<a href="'+telHref+'">☎ '+SHOP.phoneText+'</a>';
$("footAddr").innerHTML = addrLink;
$("floatPhone").href = telHref; $("floatZalo").href = zaloHref;
document.querySelectorAll("[data-zalo]").forEach(a => a.href = zaloHref);
document.querySelectorAll("[data-map]").forEach(a => a.href = SHOP.mapLink);
$("yr").textContent = new Date().getFullYear();

// Sản phẩm và ô số lượng
const grid = $("productGrid"), qtyRows = $("qtyRows");
SHOP.products.forEach(p => {
  grid.insertAdjacentHTML("beforeend", `
    <article class="prod">
      <div class="pic"><img${p.tone ? ` class="tone"` : ""} src="${p.img}" alt="${esc(p.name)}" loading="lazy"${p.fb || p.demo ? ` data-fallback="${p.fb || "images/IMG_8679.JPG"}"` : ""}>${p.demo ? `<span class="demo">Ảnh minh họa</span>` : ""}${p.tag ? `<span class="tag${p.combo ? " green" : ""}">${p.tag}</span>` : ""}</div>
      <div class="body">
        <h3>${esc(p.name)}</h3>
        <div class="specs"><span>⚖ ${p.weight}</span><span>▢ ${p.size}</span><span>👥 ${p.serves}</span></div>
        <p>${esc(p.desc)}</p>
        <div class="price"><b class="${p.price ? "" : "ph"}">${priceLabel(p)}</b>${p.price ? "" : `<span class="ask"><a class="ask-zalo" href="${zaloHref}" target="_blank" rel="noopener" aria-label="Hỏi giá qua Zalo">Zalo</a><a class="ask-call" href="${telHref}" aria-label="Gọi hỏi giá ${SHOP.phoneText}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg></a></span>`}<button class="btn btn-red" type="button" data-add="${p.id}">Thêm</button></div>
      </div>
    </article>`);
  qtyRows.insertAdjacentHTML("beforeend", `
    <div class="qty">
      <div class="qn"><b>${esc(p.name)}</b><small>${priceLabel(p)}</small></div>
      <div class="stepper">
        <button type="button" data-step="-1" data-id="${p.id}" aria-label="Bớt ${esc(p.name)}">−</button>
        <input type="number" inputmode="numeric" min="0" value="0" data-q="${p.id}" aria-label="Số lượng ${esc(p.name)}">
        <button type="button" data-step="1" data-id="${p.id}" aria-label="Thêm ${esc(p.name)}">+</button>
      </div>
    </div>`);
});
const qInput = id => document.querySelector('[data-q="'+id+'"]');
const getQty = i => Math.max(0, parseInt(i.value) || 0);

function calc(){
  let count = 0, total = 0, quote = false;
  document.querySelectorAll("[data-q]").forEach(i => {
    const n = getQty(i), p = SHOP.products.find(x => x.id === i.dataset.q);
    count += n; total += n * p.price; if(n && !p.price) quote = true;
  });
  const el = $("totalPrice");
  el.classList.toggle("muted", !count || (!total && quote));
  el.textContent = !count ? "Chọn số lượng"
    : total ? fmt(total) + (quote ? " + combo báo giá sau" : "")
    : "Cơ sở báo giá combo";
  // Nút "Phiếu đặt" nổi: hiện khi khách đã chọn bánh
  const pill = $("cartPill");
  if(pill){
    pill.hidden = !count;
    $("cartCount").textContent = count;
    $("cartTotal").textContent = total ? " · " + fmt(total) : "";
    try{ syncFloat(); }catch(_){} // lúc trang mới tải, phần nút nổi chưa sẵn sàng
  }
}
qtyRows.addEventListener("click", e => {
  const b = e.target.closest("[data-step]"); if(!b) return;
  const i = qInput(b.dataset.id);
  i.value = Math.max(0, getQty(i) + parseInt(b.dataset.step)); calc();
});
qtyRows.addEventListener("input", calc); calc();

grid.addEventListener("click", e => {
  const b = e.target.closest("[data-add]"); if(!b) return;
  const i = qInput(b.dataset.add); i.value = getQty(i) + 1; calc();
  toast("Đã thêm 1 " + SHOP.products.find(x => x.id === b.dataset.add).name + " vào phiếu đặt");
});

// Đến lấy tại cơ sở thì ẩn ô địa chỉ
const shipSel = $("fShip"), addrField = $("addrField");
const isPickup = () => shipSel.value === "Đến lấy tại cơ sở";
shipSel.addEventListener("change", () => { addrField.hidden = isPickup(); });

function buildOrder(){
  const name = $("fName").value.trim(), phone = $("fPhone").value.trim();
  if(!name || !phone){ toast("Vui lòng nhập họ tên và số điện thoại"); (name ? $("fPhone") : $("fName")).focus(); return null; }
  const items = [...document.querySelectorAll("[data-q]")].filter(i => getQty(i) > 0)
    .map(i => "- " + SHOP.products.find(x => x.id === i.dataset.q).name + ": " + getQty(i));
  if(!items.length){ toast("Vui lòng chọn số lượng bánh"); return null; }
  return [
    "ĐẶT BÁNH CHƯNG MẠNH NINH",
    "Họ tên: " + name, "SĐT: " + phone, ...items,
    "Ngày nhận: " + ($("fDate").value || "chưa chọn"),
    "Hình thức: " + shipSel.value,
    isPickup() ? "" : "Địa chỉ: " + ($("fAddr").value.trim() || "chưa ghi"),
    $("fNote").value.trim() ? "Ghi chú: " + $("fNote").value.trim() : "",
    "Tạm tính: " + $("totalPrice").textContent
  ].filter(Boolean).join("\n");
}
async function copyText(t){
  try{ await navigator.clipboard.writeText(t); return true; }
  catch(e){
    const ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); let ok = false; try{ ok = document.execCommand("copy"); }catch(_){}
    ta.remove(); return ok;
  }
}
$("btnCopy").onclick = async () => { const t = buildOrder(); if(t) toast(await copyText(t) ? "Đã sao chép đơn hàng" : "Không sao chép được, hãy gửi qua Zalo"); };
$("btnZalo").onclick = async () => {
  const t = buildOrder(); if(!t) return;
  await copyText(t); toast("Đã sao chép đơn, dán vào Zalo để gửi");
  setTimeout(() => window.open(zaloHref, "_blank"), 700);
};
$("btnSms").onclick = () => {
  const t = buildOrder(); if(!t) return;
  const sep = /iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent) ? "&" : "?";
  location.href = "sms:" + SHOP.phone + sep + "body=" + encodeURIComponent(t);
};

function toast(msg){ const el = $("toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("show"), 2600); }

// Phản hồi khách hàng
const rv = $("reviewList");
if(SHOP.reviews.length){
  SHOP.reviews.forEach(r => rv.insertAdjacentHTML("beforeend", `
    <figure class="review"><div class="stars" aria-label="${r.stars||5} sao">${"★".repeat(r.stars||5)}</div>
    <p>“${esc(r.text)}”</p><b>${esc(r.name)}</b>${r.place ? `<small>${esc(r.place)}</small>` : ""}</figure>`));
}else{
  rv.innerHTML = `<div class="review-empty"><p>Mạnh Ninh đang tổng hợp cảm nhận của khách đã ăn bánh. Bạn đã từng thưởng thức? Gửi vài dòng cho chúng tôi nhé.</p>
    <div class="btns"><a class="btn btn-green" href="${zaloHref}" target="_blank" rel="noopener">Gửi cảm nhận qua Zalo</a>
    <a class="btn btn-outline" href="${SHOP.mapLink}" target="_blank" rel="noopener">Xem đánh giá trên Google Maps</a></div></div>`;
}

// Menu thu gọn
const menuBtn = $("menuToggle"), menu = $("menu");
menuBtn.addEventListener("click", () => menuBtn.setAttribute("aria-expanded", menu.classList.toggle("open")));
const closeMenu = () => { menu.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); };
menu.addEventListener("click", e => { if(e.target.tagName === "A") closeMenu(); });
document.addEventListener("click", e => { if(menu.classList.contains("open") && !menu.contains(e.target) && !menuBtn.contains(e.target)) closeMenu(); });
document.addEventListener("keydown", e => { if(e.key === "Escape") closeMenu(); });

// Hiệu ứng cuộn: chỉ dịch nhẹ, không làm ẩn nội dung
const reveals = document.querySelectorAll(".reveal");
if("IntersectionObserver" in window){
  const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } }), {rootMargin:"0px 0px -5% 0px"});
  reveals.forEach(el => io.observe(el));
}else reveals.forEach(el => el.classList.add("in"));

// Nút nổi: ẩn khi đang cuộn và khi ở phần đặt hàng / chân trang
const fc = $("floatCall"); let idle;
const inView = id => { const r = $(id).getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
const blocked = () => inView("dat-hang") || inView("footer");
function syncFloat(){ const b = blocked(); fc.classList.toggle("hide", b); const pill = $("cartPill"); if(pill) pill.classList.toggle("hide", b); }
addEventListener("scroll", () => {
  fc.classList.add("hide"); $("cartPill").classList.add("hide"); clearTimeout(idle);
  idle = setTimeout(syncFloat, 700);
}, {passive:true});
syncFloat();

// Video gói bánh: tự phát không tiếng khi cuộn tới, chạm để bật tiếng / tạm dừng
(function(){
  const v = $("wrapVideo"); if(!v) return;
  const frame = $("videoFrame"), play = $("vfPlay"), snd = $("vfSound"), bar = $("vfBar"), steps = document.querySelectorAll(".vf-steps li");
  let failed = false;
  // Chưa có video thì giữ ảnh bìa, ẩn nút phát, không hiện thông báo kỹ thuật cho khách
  const markFail = () => { failed = true; frame.classList.add("no-video"); play.hidden = true; snd.hidden = true; };
  const sources = v.querySelectorAll("source");
  if(sources.length) sources[sources.length - 1].addEventListener("error", markFail);
  v.addEventListener("error", markFail);
  v.addEventListener("loadedmetadata", () => {
    if(!v.videoWidth) return;
    frame.style.setProperty("--ar", v.videoWidth + "/" + v.videoHeight);
    frame.classList.toggle("landscape", v.videoWidth > v.videoHeight);
  });
  const sync = () => frame.classList.toggle("playing", !v.paused);
  v.addEventListener("play", sync); v.addEventListener("pause", sync);
  const toggle = () => { if(failed) return; v.paused ? v.play().catch(()=>{}) : v.pause(); };
  play.addEventListener("click", toggle);
  v.addEventListener("click", toggle);
  snd.addEventListener("click", e => {
    e.stopPropagation(); v.muted = !v.muted;
    snd.textContent = v.muted ? "🔇" : "🔊"; snd.setAttribute("aria-label", v.muted ? "Bật tiếng" : "Tắt tiếng");
    if(v.paused) v.play().catch(()=>{});
  });
  v.addEventListener("timeupdate", () => {
    if(!v.duration) return;
    const r = v.currentTime / v.duration; bar.style.width = (r * 100) + "%";
    steps.forEach((li, i) => {
      const next = steps[i + 1] ? parseFloat(steps[i + 1].dataset.t) : 1.01;
      li.classList.toggle("on", r >= parseFloat(li.dataset.t) && r < next);
    });
  });
  steps.forEach(li => li.addEventListener("click", () => {
    if(failed || !v.duration) return;
    v.currentTime = parseFloat(li.dataset.t) * v.duration; v.play().catch(()=>{});
  }));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if("IntersectionObserver" in window && !reduce){
    new IntersectionObserver(es => es.forEach(e => {
      if(failed) return;
      if(e.isIntersecting) v.play().catch(()=>{}); else v.pause();
    }), {threshold:.5}).observe(frame);
  }
})();

// Hoa đào rơi: rất ít, nằm phía sau nội dung
if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
  const layer = document.createElement("div"); layer.className = "petals"; document.body.prepend(layer);
  const PET = "M0 0 C -9 -5 -10 -17 -4 -21 L 0 -17.5 L 4 -21 C 10 -17 9 -5 0 0 Z";
  const flower = () => { let s = ""; for(let k=0;k<5;k++) s += `<path d="${PET}" transform="rotate(${k*72})" fill="#F7B9CB" stroke="#E48AA5" stroke-width=".6"/>`;
    return `<svg viewBox="-24 -24 48 48">${s}<circle r="3.4" fill="#D14B72"/></svg>`; };
  const petal = () => `<svg viewBox="-12 -23 24 25"><path d="${PET}" fill="#F9C9D6" stroke="#E48AA5" stroke-width=".6"/></svg>`;
  const N = innerWidth < 700 ? 3 : 6, list = [];
  for(let i=0;i<N;i++){
    const el = document.createElement("span"), isF = i % 3 === 0, s = isF ? 18 + Math.random()*6 : 10 + Math.random()*5;
    el.className = "petal"; el.style.width = el.style.height = s + "px";
    el.style.setProperty("--f", (5 + Math.random()*4).toFixed(1) + "s");
    el.innerHTML = isF ? flower() : petal(); layer.appendChild(el);
    list.push({el, x:Math.random()*innerWidth, y:-Math.random()*innerHeight, vy:.4 + Math.random()*.5, ph:Math.random()*6.28, amp:20 + Math.random()*24});
  }
  (function tick(){
    for(const p of list){
      p.ph += .012; p.y += p.vy;
      if(p.y > innerHeight + 30){ p.y = -30; p.x = Math.random()*innerWidth; }
      p.el.style.transform = `translate3d(${(p.x + Math.sin(p.ph)*p.amp).toFixed(1)}px,${p.y.toFixed(1)}px,0)`;
    }
    requestAnimationFrame(tick);
  })();
}

// Ảnh dự phòng: thử lần lượt các tên file khác, cuối cùng hiện logo thay vì biểu tượng ảnh lỗi
document.querySelectorAll("img[data-fallback]").forEach(img => {
  const list = img.dataset.fallback.split(",").map(s => s.trim()).filter(Boolean);
  const fail = () => {
    const next = list.shift();
    if(next){ img.src = next; return; }
    img.removeEventListener("error", fail);
    img.src = "logo.svg"; img.classList.add("img-missing");
  };
  img.addEventListener("error", fail);
  if(img.complete && img.naturalWidth === 0 && img.currentSrc) fail();
});

// Đếm ngược Tết Đinh Mùi và hạn chót đặt bánh trên dải chữ chạy đầu trang
(function(){
  const tet = new Date(SHOP.tetDate + "T00:00:00+07:00");
  document.querySelectorAll("#stripTrack .dl").forEach(s => s.textContent = SHOP.deadline);
  if(tet - new Date() <= 0){
    // Sau Tết: dải chữ quay về lời mời chung
    document.querySelectorAll("#stripTrack > span").forEach(s => s.innerHTML = "🌸 Nhận đặt bánh chưng Mạnh Ninh quanh năm · <b>Đặt ngay →</b>");
  }
  // Nhân đôi dải chữ để chạy liền mạch trên màn hình rộng
  const tr = $("stripTrack"); [...tr.children].forEach(c => tr.appendChild(c.cloneNode(true)));
  if(tet - new Date() <= 0) return;

  let timer;
  function tick(){
    const ms = tet - new Date();
    if(ms <= 0){ clearInterval(timer); location.reload(); return; }
    const d = Math.floor(ms / 86400000);
    document.querySelectorAll("#stripTrack .sd").forEach(b => b.textContent = d);
  }
  tick(); timer = setInterval(tick, 60000);
})();

// Video nền đầu trang: chỉ hiện khi có file images/hero.mp4
(function(){
  const v = $("heroVideo"); if(!v) return;
  if(matchMedia("(prefers-reduced-motion: reduce)").matches || (navigator.connection && navigator.connection.saveData)){ v.remove(); return; }
  v.addEventListener("loadeddata", () => { v.hidden = false; $("heroMedia").classList.add("has-video"); v.play().catch(()=>{}); });
  const src = v.querySelector("source"); if(src) src.addEventListener("error", () => v.remove());
  v.load();
})();

// Bấm ảnh trong mục Hình ảnh để xem lớn, vuốt hoặc bấm mũi tên để chuyển ảnh
(function(){
  const lb = $("lightbox"); if(!lb || typeof lb.showModal !== "function") return;
  const figs = [...document.querySelectorAll(".gallery figure")], img = $("lbImg"), cap = $("lbCap");
  let cur = 0;
  const show = i => { cur = (i + figs.length) % figs.length; const s = figs[cur].querySelector("img");
    img.src = s.currentSrc || s.src; img.alt = s.alt; cap.textContent = figs[cur].querySelector("figcaption").textContent; };
  figs.forEach((f, i) => { f.tabIndex = 0; f.setAttribute("role", "button");
    const open = () => { show(i); lb.showModal(); document.documentElement.style.overflow = "hidden"; };
    f.addEventListener("click", open);
    f.addEventListener("keydown", e => { if(e.key === "Enter" || e.key === " "){ e.preventDefault(); open(); } });
  });
  lb.querySelector(".lb-prev").onclick = () => show(cur - 1);
  lb.querySelector(".lb-next").onclick = () => show(cur + 1);
  lb.querySelector(".lb-close").onclick = () => lb.close();
  lb.addEventListener("click", e => { if(e.target === lb) lb.close(); });
  lb.addEventListener("keydown", e => { if(e.key === "ArrowLeft") show(cur - 1); if(e.key === "ArrowRight") show(cur + 1); });
  lb.addEventListener("close", () => { document.documentElement.style.overflow = ""; });
  let x0 = null;
  lb.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, {passive:true});
  lb.addEventListener("touchend", e => { if(x0 === null) return; const dx = e.changedTouches[0].clientX - x0;
    if(Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); x0 = null; });
})();

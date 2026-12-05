/* =========================================================
   THÔNG TIN CƠ SỞ: CHỈ CẦN SỬA Ở ĐÂY
   - price: giá mỗi sản phẩm (đồng). Để 0 thì hiện priceText.
   - weight / size / serves: trọng lượng, kích thước, số người ăn.
   - reviews: dán phản hồi thật của khách theo mẫu bên dưới.
   - en: chữ hiển thị trên trang tiếng Anh (en.html). Sửa tiếng Việt thì sửa luôn phần en cho khớp.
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
      desc:"Vừa cho bữa sáng, bữa cơm gia đình hay mang đi đường.", img:"images/banh-nho-cat.jpg", tone:true,
      en:{ name:"Small bánh chưng", tag:"Best seller", weight:"~0.6 kg", serves:"Serves 2–3",
           desc:"Just right for breakfast, a family meal or to take on the road." } },
    { id:"vua", name:"Bánh chưng cỡ vừa", price:60000, tag:"",
      weight:"~0,9 kg", size:"15 × 15 cm", serves:"4–5 người",
      desc:"Chiếc bánh quen thuộc cho mâm cỗ, ngày giỗ và ngày Tết.", img:"images/banh-vua-cat.jpg", tone:true,
      en:{ name:"Medium bánh chưng", weight:"~0.9 kg", serves:"Serves 4–5",
           desc:"The classic size for family feasts, memorial days and Tết." } },
    { id:"to", name:"Bánh chưng cỡ lớn (đặc biệt)", price:70000, tag:"Ngày Tết",
      weight:"~1,2 kg", size:"18 × 18 cm", serves:"6–8 người",
      desc:"Nhân đầy đặn, gói kỹ, hợp bày mâm Tết và làm quà biếu.", img:"images/IMG_8674.JPG",
      en:{ name:"Large (special) bánh chưng", tag:"For Tết", weight:"~1.2 kg", serves:"Serves 6–8",
           desc:"Generously filled and carefully wrapped, made for the Tết table or as a gift." } },
    { id:"combo5", name:"Combo biếu Tết 5 bánh", price:0, priceText:"Liên hệ báo giá", tag:"Quà biếu", combo:true,
      weight:"5 bánh", size:"Kèm hộp quà", serves:"Biếu 1 gia đình",
      desc:"Bánh đóng hộp chỉn chu, sẵn sàng mang đi biếu Tết.",
      img:"images/combo-5-banh.jpg",
      en:{ name:"Tết gift set · 5 cakes", priceText:"Contact for a quote", tag:"Gift", weight:"5 cakes",
           size:"Gift box included", serves:"A gift for one family",
           desc:"Neatly boxed and ready to give as a Tết present." } },
    { id:"combo10", name:"Combo biếu Tết 10 bánh", price:0, priceText:"Liên hệ báo giá", tag:"Quà biếu", combo:true,
      weight:"10 bánh", size:"Kèm hộp quà", serves:"Biếu đối tác, cơ quan",
      desc:"Dành cho đơn biếu số lượng, đóng hộp đồng bộ.",
      img:"images/combo-10-banh.jpg",
      en:{ name:"Tết gift set · 10 cakes", priceText:"Contact for a quote", tag:"Gift", weight:"10 cakes",
           size:"Gift box included", serves:"For partners and offices",
           desc:"For larger gift orders, packed in matching boxes." } }
  ],
  // Mẫu: { name:"Chị Lan", place:"TP Thái Nguyên", stars:5, text:"Bánh dẻo, thơm, nhân nhiều." },
  reviews: [],

  // Tết và hạn chót đặt bánh (hiện ở dải chữ chạy đầu trang và mục Hỏi đáp)
  // Mỗi năm chỉ cần sửa tetDate và deadline (cả vi và en)
  tetDate:  "2027-02-06",   // mùng 1 Tết Đinh Mùi
  deadline: "Đặt trước 15 tháng Chạp (22/1/2027) để chắc chắn nhận trước 28 Tết",
  en:{ phone:"+84362245708", phoneText:"+84 362 245 708", address:"JQV5+PPH, Quốc lộ 3, Vô Tranh, Thái Nguyên, Vietnam",
       shipping:"Home delivery in Thái Nguyên; coach or courier to other provinces",
       deadline:"Order by 22 January 2027 (15th of the last lunar month) to receive your cakes before 4 February" }
};
/* ========================================================= */

// Mốc ngày nhận tính tự động từ tetDate (dạng yyyy-mm-dd):
// khách chọn ngày sau 28 Tết (tetDate − 2) đến hết mùng 7 (tetDate + 6) thì nhắc gọi xác nhận trước, vẫn cho gửi đơn
const addDays = (iso, n) => { const d = new Date(iso + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
SHOP.lastDelivery = addDays(SHOP.tetDate, -2); // 28 Tết
SHOP.tetBreakEnd  = addDays(SHOP.tetDate, 6);  // mùng 7 Tết

// Trang tiếng Anh dùng chung file này: lấy chữ trong "en" đè lên chữ tiếng Việt
const EN = document.documentElement.lang === "en";
if(EN){
  SHOP.products = SHOP.products.map(p => ({...p, ...p.en, vi:p.name}));
  Object.assign(SHOP, SHOP.en);
}
const T = EN ? {
  contact:"Contact", quoteLater:" + gift sets quoted separately", quoteOnly:"Gift sets quoted by the shop", pickQty:"Choose quantities",
  add:"Add", less:"Remove one", more:"Add one", qty:"Quantity", askZalo:"Ask for a price on Zalo", askCall:"Call for a price",
  added:n => "Added 1 × " + n + " to your order", needName:"Please enter your name and phone number",
  badPhone:"That phone number doesn't look right, please check it", needQty:"Please choose how many cakes you'd like",
  pastDate:"That delivery date has already passed, please choose another day",
  lateDate:"Your date is after " + new Date(SHOP.lastDelivery + "T00:00:00Z").toLocaleDateString("en-GB", {day:"numeric", month:"long", timeZone:"UTC"}) + " (28 Tết), when we may be closed for the holiday. Please call +84 362 245 708 to confirm first.",
  copied:"Order copied", copyFail:"Couldn't copy, please send it via Zalo",
  zaloOk:"Order copied. Zalo is opening, paste it into the chat", zaloFail:"Zalo is opening, please type your order there",
  stars:n => n + " stars", soundOn:"Turn sound on", soundOff:"Turn sound off",
  afterTet:"🌸 Mạnh Ninh bánh chưng, made to order all year round · <b>Order now →</b>",
  reviewsEmpty:`<p>We're gathering words from customers who have tasted our cakes. Tried them already? We'd love to hear from you.</p>
    <div class="btns"><a class="btn btn-green" href="ZALO" target="_blank" rel="noopener">Share your thoughts on Zalo</a>
    <a class="btn btn-outline" href="MAP" target="_blank" rel="noopener">See reviews on Google Maps</a></div>`
} : {
  contact:"Liên hệ", quoteLater:" + combo báo giá sau", quoteOnly:"Cơ sở báo giá combo", pickQty:"Chọn số lượng",
  add:"Thêm", less:"Bớt", more:"Thêm", qty:"Số lượng", askZalo:"Hỏi giá qua Zalo", askCall:"Gọi hỏi giá",
  added:n => "Đã thêm 1 " + n + " vào phiếu đặt", needName:"Vui lòng nhập họ tên và số điện thoại",
  badPhone:"Số điện thoại chưa đúng, vui lòng kiểm tra lại", needQty:"Vui lòng chọn số lượng bánh",
  pastDate:"Ngày nhận đã qua, vui lòng chọn ngày khác",
  lateDate:"Ngày nhận sau 28 Tết, cơ sở có thể nghỉ Tết. Vui lòng gọi 0362.245.708 để xác nhận trước.",
  copied:"Đã sao chép đơn hàng", copyFail:"Không sao chép được, hãy gửi qua Zalo",
  zaloOk:"Đã sao chép đơn, mở Zalo rồi dán vào ô chat", zaloFail:"Mở Zalo, bạn gõ lại đơn giúp nhé",
  stars:n => n + " sao", soundOn:"Bật tiếng", soundOff:"Tắt tiếng",
  afterTet:"🌸 Nhận đặt bánh chưng Mạnh Ninh quanh năm · <b>Đặt ngay →</b>",
  reviewsEmpty:`<p>Mạnh Ninh đang tổng hợp cảm nhận của khách đã ăn bánh. Bạn đã từng thưởng thức? Gửi vài dòng cho chúng tôi nhé.</p>
    <div class="btns"><a class="btn btn-green" href="ZALO" target="_blank" rel="noopener">Gửi cảm nhận qua Zalo</a>
    <a class="btn btn-outline" href="MAP" target="_blank" rel="noopener">Xem đánh giá trên Google Maps</a></div>`
};

document.documentElement.classList.add("js");
const REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = id => document.getElementById(id);
const fmt = n => EN ? n.toLocaleString("en-US") + " VND" : n.toLocaleString("vi-VN") + "đ";
// Bản tiếng Anh: kèm giá USD gần đúng theo tỷ giá trong ngày (khách vẫn trả bằng VND)
let usdRate = 0;
const usd = n => usdRate ? "≈ US$" + (n / usdRate).toFixed(2) : "";
const priceHTML = n => fmt(n) + (usdRate ? ` <small class="usd">${usd(n)}</small>` : "");
const priceLabel = p => p.price ? fmt(p.price) : (p.priceText || T.contact);
const telHref = "tel:" + SHOP.phone, zaloHref = "https://zalo.me/" + SHOP.zalo;
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

// Thông tin liên hệ
const minPrice = Math.min(...SHOP.products.filter(p => p.price).map(p => p.price));
$("fromPrice").textContent = fmt(minPrice); $("fromPrice").dataset.vnd = minPrice;
const addrLink = '<a href="'+SHOP.mapLink+'" target="_blank" rel="noopener">📍 '+esc(SHOP.address)+'</a>';
$("cPhone").textContent = SHOP.phoneText; $("cPhone").href = telHref;
$("cZalo").textContent = SHOP.phoneText;  $("cZalo").href = zaloHref;
$("cAddr").innerHTML = addrLink;
$("cShip").textContent = SHOP.shipping;
$("mapLink").href = SHOP.mapLink;
$("footPhone").innerHTML = '<a href="'+telHref+'">☎ '+SHOP.phoneText+'</a>';
$("footAddr").innerHTML = addrLink;
$("floatPhone").href = telHref; $("floatZalo").href = zaloHref;
$("yr").textContent = new Date().getFullYear();

// Sản phẩm và ô số lượng
const grid = $("productGrid"), qtyRows = $("qtyRows");
SHOP.products.forEach(p => {
  grid.insertAdjacentHTML("beforeend", `
    <article class="prod">
      <div class="pic"><img${p.tone ? ` class="tone"` : ""} src="${p.img}" alt="${esc(p.name)}" loading="lazy">${p.tag ? `<span class="tag${p.combo ? " green" : ""}">${esc(p.tag)}</span>` : ""}</div>
      <div class="body">
        <h3>${esc(p.name)}</h3>
        <div class="specs"><span>${esc(p.weight)}</span><span>${esc(p.size)}</span><span>${esc(p.serves)}</span></div>
        <p>${esc(p.desc)}</p>
        <div class="price"><b${p.price ? ` data-vnd="${p.price}"` : ` class="ph"`}>${priceLabel(p)}</b>${p.price ? "" : `<span class="ask"><a class="ask-zalo" href="${zaloHref}" target="_blank" rel="noopener" aria-label="${T.askZalo}">Zalo</a><a class="ask-call" href="${telHref}" aria-label="${T.askCall} ${SHOP.phoneText}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg></a></span>`}<button class="btn btn-red" type="button" data-add="${p.id}">${T.add}</button></div>
      </div>
    </article>`);
  qtyRows.insertAdjacentHTML("beforeend", `
    <div class="qty">
      <div class="qn"><b>${esc(p.name)}</b><small${p.price ? ` data-vnd="${p.price}"` : ""}>${priceLabel(p)}</small></div>
      <div class="stepper">
        <button type="button" data-step="-1" data-id="${p.id}" aria-label="${T.less} ${esc(p.name)}">−</button>
        <input type="number" inputmode="numeric" min="0" value="0" data-q="${p.id}" aria-label="${T.qty} ${esc(p.name)}">
        <button type="button" data-step="1" data-id="${p.id}" aria-label="${T.more} ${esc(p.name)}">+</button>
      </div>
    </div>`);
});
// Nút nổi (Zalo/Gọi và "Phiếu đặt"): ẩn khi ở phần đặt hàng / chân trang
const fc = $("floatCall"), pill = $("cartPill");
const inView = id => { const r = $(id).getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
function syncFloat(){ const b = inView("dat-hang") || inView("footer"); fc.classList.toggle("hide", b); pill.classList.toggle("hide", b); }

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
  el.textContent = !count ? T.pickQty
    : total ? fmt(total) + (usdRate ? " (" + usd(total) + ")" : "") + (quote ? T.quoteLater : "")
    : T.quoteOnly;
  // Nút "Phiếu đặt" nổi: hiện khi khách đã chọn bánh
  pill.hidden = !count;
  $("cartCount").textContent = count;
  // Trang tiếng Anh: kèm giá USD; màn hẹp dùng dạng rút gọn "600,000₫ · ≈$23" để nút không tràn chữ
  $("cartTotal").innerHTML = !total ? ""
    : usdRate ? `<span class="cp-full"> · ${fmt(total)} (${usd(total)})</span><span class="cp-short"> · ${total.toLocaleString("en-US")}₫ · ≈$${Math.round(total / usdRate)}</span>`
    : " · " + fmt(total);
  syncFloat();
}
qtyRows.addEventListener("click", e => {
  const b = e.target.closest("[data-step]"); if(!b) return;
  const i = qInput(b.dataset.id);
  i.value = Math.max(0, getQty(i) + parseInt(b.dataset.step)); calc();
});
qtyRows.addEventListener("input", calc);
// Khách gõ số âm / số lẻ: trả ô về số nguyên hợp lệ khi rời ô
qtyRows.addEventListener("change", e => { if(e.target.matches("[data-q]")){ e.target.value = getQty(e.target); calc(); } });
calc();

// Tỷ giá USD/VND (chỉ trang tiếng Anh): lấy mới mỗi 12 giờ, lưu tạm trong trình duyệt.
// Không lấy được tỷ giá thì chỉ hiện giá VND như bình thường.
if(EN){
  const KEY = "mn-usd-vnd", now = Date.now(), day = d => new Date(d).toLocaleDateString("en-GB", {day:"numeric", month:"short", year:"numeric"});
  let cache = null; try{ cache = JSON.parse(localStorage.getItem(KEY)); }catch(_){}
  const use = x => {
    if(!x || !(x.r > 1000 && x.r < 1000000)) return false;
    usdRate = x.r;
    document.querySelectorAll("[data-vnd]").forEach(el => el.innerHTML = priceHTML(+el.dataset.vnd));
    calc();
    const n = $("usdNote");
    if(n){ n.textContent = "US$ prices are approximate, at 1 USD ≈ " + Math.round(x.r).toLocaleString("en-US") + " VND (rate of " + day(x.d) + "). You pay in VND."; n.hidden = false; }
    return true;
  };
  const get = (url, pick) => fetch(url).then(r => r.ok ? r.json() : Promise.reject()).then(pick);
  if(cache && now - cache.t < 12 * 3600e3) use(cache);
  else get("https://open.er-api.com/v6/latest/USD", j => ({r:j.rates.VND, d:j.time_last_update_unix * 1000}))
    .catch(() => get("https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json", j => ({r:j.usd.vnd, d:j.date})))
    .then(x => { if(use(x)) try{ localStorage.setItem(KEY, JSON.stringify({...x, t:now})); }catch(_){} })
    .catch(() => { if(cache && now - cache.t < 7 * 86400e3) use(cache); });
}

grid.addEventListener("click", e => {
  const b = e.target.closest("[data-add]"); if(!b) return;
  const i = qInput(b.dataset.add); i.value = getQty(i) + 1; calc();
  toast(T.added(SHOP.products.find(x => x.id === b.dataset.add).name));
});

// Đến lấy tại cơ sở thì ẩn ô địa chỉ
const shipSel = $("fShip"), addrField = $("addrField");
const isPickup = () => shipSel.selectedOptions[0].hasAttribute("data-pickup");
const syncAddr = () => { addrField.hidden = isPickup(); };
shipSel.addEventListener("change", syncAddr);
syncAddr(); // trình duyệt có thể nhớ lựa chọn cũ khi tải lại trang

// Không cho chọn ngày nhận đã qua
$("fDate").min = new Date().toLocaleDateString("sv-SE");

let orderWarn = ""; // lời nhắc buildOrder() để lại, ghép vào thông báo sau khi gửi
const withWarn = msg => orderWarn ? orderWarn + " " + msg : msg;
function buildOrder(){
  const name = $("fName").value.trim(), phone = $("fPhone").value.trim();
  if(!name || !phone){ toast(T.needName); (name ? $("fPhone") : $("fName")).focus(); return null; }
  if(!(EN ? /^\+?\d{8,15}$/ : /^(0|\+84)\d{9}$/).test(phone.replace(/[\s.()-]/g, ""))){ toast(T.badPhone); $("fPhone").focus(); return null; }
  // Đơn luôn có tiếng Việt cho cơ sở đọc; trang tiếng Anh ghi thêm nhãn tiếng Anh cho khách
  const L = (vi, en) => EN ? vi + " / " + en + ": " : vi + ": ";
  const items = [...document.querySelectorAll("[data-q]")].filter(i => getQty(i) > 0)
    .map(i => { const p = SHOP.products.find(x => x.id === i.dataset.q); return "- " + (p.vi || p.name) + ": " + getQty(i); });
  if(!items.length){ toast(T.needQty); return null; }
  // Ngày nhận: không nhận ngày đã qua; sau 28 Tết thì nhắc gọi xác nhận (vẫn cho gửi)
  const date = $("fDate").value; // dạng yyyy-mm-dd, so sánh chuỗi được
  if(date && date < new Date().toLocaleDateString("sv-SE")){ toast(T.pastDate); $("fDate").focus(); return null; }
  orderWarn = date > SHOP.lastDelivery && date <= SHOP.tetBreakEnd ? T.lateDate : "";
  return [
    "ĐẶT BÁNH CHƯNG MẠNH NINH" + (EN ? " (khách đặt từ trang tiếng Anh / English order)" : ""),
    L("Họ tên", "Name") + name, L("SĐT", "Phone") + phone, ...items,
    L("Ngày nhận", "Date") + ($("fDate").value ? $("fDate").value.split("-").reverse().join("/") : (EN ? "chưa chọn / not set" : "chưa chọn")),
    L("Hình thức", "Delivery") + shipSel.value,
    isPickup() ? "" : L("Địa chỉ", "Address") + ($("fAddr").value.trim() || (EN ? "chưa ghi / not given" : "chưa ghi")),
    $("fNote").value.trim() ? L("Ghi chú", "Note") + $("fNote").value.trim() : "",
    L("Tạm tính", "Subtotal") + $("totalPrice").textContent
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
$("btnCopy").onclick = async () => { const t = buildOrder(); if(t) toast(withWarn(await copyText(t) ? T.copied : T.copyFail)); };
$("btnZalo").onclick = async () => {
  const t = buildOrder(); if(!t) return;
  // Gọi sao chép trước (chưa chờ) khi trang còn được focus, rồi mở Zalo ở tab mới ngay trong lúc bấm
  // để trình duyệt không chặn popup; khách không mất phiếu đặt
  const copying = copyText(t);
  const w = window.open(zaloHref, "_blank"); if(w) w.opener = null;
  const ok = await copying;
  toast(withWarn(ok ? T.zaloOk : T.zaloFail));
  // Trình duyệt chặn popup thì giữ cách cũ: chuyển trang sang Zalo sau khi khách kịp đọc thông báo
  if(!w) setTimeout(() => { location.href = zaloHref; }, orderWarn ? 3000 : 900);
};
$("btnSms").onclick = () => {
  const t = buildOrder(); if(!t) return;
  if(orderWarn) toast(orderWarn);
  const sep = /iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent) ? "&" : "?";
  location.href = "sms:" + SHOP.phone + sep + "body=" + encodeURIComponent(t);
};

function toast(msg){ const el = $("toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("show"), msg.length > 80 ? 6000 : 2600); }

// Phản hồi khách hàng
const rv = $("reviewList");
if(SHOP.reviews.length){
  SHOP.reviews.forEach(r => rv.insertAdjacentHTML("beforeend", `
    <figure class="review"><div class="stars" aria-label="${T.stars(r.stars||5)}">${"★".repeat(r.stars||5)}</div>
    <p>“${esc(r.text)}”</p><b>${esc(r.name)}</b>${r.place ? `<small>${esc(r.place)}</small>` : ""}</figure>`));
}else{
  rv.innerHTML = `<div class="review-empty">${T.reviewsEmpty.replace("ZALO", zaloHref).replace("MAP", SHOP.mapLink)}</div>`;
}

let closeLang = () => {};
// Chọn ngôn ngữ: mở/đóng bảng chọn, giữ nguyên mục đang xem khi chuyển trang
(function(){
  const btn = $("langBtn"), list = $("langMenu"); if(!btn) return;
  const set = open => { list.hidden = !open; btn.setAttribute("aria-expanded", open); };
  btn.addEventListener("click", e => { e.stopPropagation(); set(list.hidden); });
  closeLang = t => { if(!list.hidden && !(t && list.contains(t))) set(false); };
  document.querySelectorAll("a[hreflang]").forEach(a => a.addEventListener("click", () => {
    if(location.hash) a.href = a.getAttribute("href").split("#")[0] + location.hash;
  }));
})();

// Menu thu gọn
const menuBtn = $("menuToggle"), menu = $("menu");
menuBtn.addEventListener("click", () => menuBtn.setAttribute("aria-expanded", menu.classList.toggle("open")));
const closeMenu = () => { menu.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); };
menu.addEventListener("click", e => { if(e.target.tagName === "A") closeMenu(); });
// Một trình nghe chung: bấm ra ngoài hoặc nhấn Escape thì đóng menu và bảng chọn ngôn ngữ
document.addEventListener("click", e => {
  closeLang(e.target);
  if(menu.classList.contains("open") && !menu.contains(e.target) && !menuBtn.contains(e.target)) closeMenu();
});
document.addEventListener("keydown", e => { if(e.key === "Escape"){ closeLang(); closeMenu(); } });

// Hiệu ứng cuộn: chỉ dịch nhẹ, không làm ẩn nội dung
const reveals = document.querySelectorAll(".reveal");
if("IntersectionObserver" in window){
  const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } }), {rootMargin:"0px 0px -5% 0px"});
  reveals.forEach(el => io.observe(el));
}else reveals.forEach(el => el.classList.add("in"));

// Nút nổi: ẩn tạm khi đang cuộn, cuộn xong thì hiện lại
let idle;
addEventListener("scroll", () => {
  fc.classList.add("hide"); pill.classList.add("hide"); clearTimeout(idle);
  idle = setTimeout(syncFloat, 700);
}, {passive:true});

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
    snd.textContent = v.muted ? "🔇" : "🔊"; snd.setAttribute("aria-label", v.muted ? T.soundOn : T.soundOff);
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
  if("IntersectionObserver" in window && !REDUCE){
    new IntersectionObserver(es => es.forEach(e => {
      if(failed) return;
      if(e.isIntersecting) v.play().catch(()=>{}); else v.pause();
    }), {threshold:.5}).observe(frame);
  }
})();

// Hoa đào rơi: rất ít, nằm phía sau nội dung
if(!REDUCE){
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

// Đếm ngược Tết Đinh Mùi và hạn chót đặt bánh trên dải chữ chạy đầu trang
(function(){
  const tet = new Date(SHOP.tetDate + "T00:00:00+07:00");
  document.querySelectorAll(".dl").forEach(s => s.textContent = SHOP.deadline); // dải chữ chạy + câu hỏi đáp
  if(tet - new Date() <= 0){
    // Sau Tết: dải chữ quay về lời mời chung
    document.querySelectorAll("#stripTrack > span").forEach(s => s.innerHTML = T.afterTet);
  }
  // Nhân bản dải chữ theo cặp tới khi nửa dải dài hơn màn hình, để chạy liền mạch kể cả trên màn 1920px trở lên
  const tr = $("stripTrack"), base = [...tr.children];
  let guard = 0;
  while(tr.scrollWidth / 2 < screen.width + 200 && guard++ < 10) base.forEach(c => tr.appendChild(c.cloneNode(true)));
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

// Tiêu đề mục: ưu tiên 1 dòng, thu nhỏ chữ vừa khung (tối thiểu 22px điện thoại, 28px máy tính)
(function(){
  const hs = [...document.querySelectorAll(".sec-head h2, .story-text h2, .video-text h2")];
  // Thu nhỏ chữ nếu vẫn đủ lớn; nếu phải nhỏ hơn mức tối thiểu thì cho xuống 2 dòng cân đối
  const fit = () => hs.forEach(h => {
    h.style.fontSize = ""; h.classList.remove("h-wrap");
    const room = h.parentElement.clientWidth, need = h.scrollWidth;
    if(need > room){
      const size = parseFloat(getComputedStyle(h).fontSize) * room / need;
      const min = innerWidth < 641 ? 22 : 28;
      if(size >= min) h.style.fontSize = Math.floor(size * 10) / 10 + "px";
      else h.classList.add("h-wrap");
    }
  });
  fit();
  if(document.fonts) document.fonts.ready.then(fit);
  let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(fit, 120); });
})();

const $ = (s, el=document) => el.querySelector(s)
const $$ = (s, el=document) => [...el.querySelectorAll(s)]
const content = $('#content'), modal = $('#modal'), query = $('#query')
const menu = $('#submenu'), suggestions = $('#suggestions')
const esc = s => String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const money = n => '₹'+n.toLocaleString('en-IN')
const storageKey='medora-demo-v1'
function defaults(){ return {pin:'201310',cart:{},favs:[],orders:[],coupon:''} }
let state = defaults()
try { Object.assign(state,JSON.parse(localStorage.getItem(storageKey) || '{}')) } catch {}
let rxFile=null, slide=0, sortMode='popular', toastTimer, currentPanel='', returnPanel=''
const locationName=()=>cities[state.pin] || state.pin
const locationFull=()=>cities[state.pin] ? cities[state.pin]+' · '+state.pin : 'PIN '+state.pin
const inCart=()=>products.filter(p=>state.cart[p.id]>0)
const cartCount=()=>Object.values(state.cart).reduce((n,q)=>n+q,0)
const hasRx=()=>inCart().some(p=>p.rx)
function save(){
  try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{}
  $('#place').textContent=locationName()
  const n=cartCount()
  $('#count').textContent=n
  $('#count').hidden=!n
  $('#cart').setAttribute('aria-label','Cart, '+n+' items')
}
function toast(text){
  clearTimeout(toastTimer)
  const n=$('#notice')
  n.textContent=text
  n.hidden=false
  toastTimer=setTimeout(()=>n.hidden=true,2600)
}
function btn(action,id,label,cls='',aria=''){
  return `<button type="button" class="${cls}" data-act="${action}" data-id="${id}" ${aria?'aria-label="'+esc(aria)+'"':''}>${label}</button>`
}
function photo(p){
  return `<img class="product-photo" alt="" loading="lazy" src="assets/product-${p.id}.webp">`
}
function favorite(p){
  let selected=state.favs.includes(p.id)
  return `<button data-act="favorite" data-id="${p.id}" class="favorite ${selected?'selected':''}" aria-pressed="${selected}" aria-label="${selected?'Unsave':'Save'} ${esc(p.name)}">${icon('heart')}</button>`
}
function controls(p){
  const qty=state.cart[p.id]||0
  return `<div class="stepper" data-qty="${p.id}">${qty?
    btn('minus',p.id,icon('minus',17),'','Remove one '+p.name)+'<b>'+qty+'</b>'+(qty===10?'<button disabled aria-label="Maximum of 10 per item">'+icon('plus',17)+'</button>':btn('add',p.id,icon('plus',17),'','Add one '+p.name)):
    btn('add',p.id,'Add '+icon('plus',16),'add','Add '+p.name+' to cart')}</div>`
}
function card(p){
  return `<article class="product">
    <span class="discount">${p.discount}% OFF</span>${favorite(p)}
    <button class="product-link" data-act="product" data-id="${p.id}">
      ${photo(p)}<strong>${esc(p.name)}</strong><small>${p.pack}${p.rx?' · Rx':''}</small>
    </button>
    <div class="line"><div class="price">${money(p.price)} <del>${money(p.mrp)}</del></div>${controls(p)}</div>
  </article>`
}
function hero(){
  const s = slides[slide]
  return `<div class="banner ${s.image}">
    <div class="photo"><img src="assets/${s.image}.webp" fetchpriority="high" alt="${s.alt}"></div>
    <span class="cross x1"></span><span class="cross x2"></span><span class="cross x3"></span>
    <div class="copy">
      <div class="tag">${icon(s.symbol,18)}${s.tag}</div>
      <h1>${s.first}<br><em>${s.second}</em></h1>
      <p>${s.description}</p>
      <a class="primary" href="#${s.route}">${s.action}</a>
    </div>
    <div class="dots">${slides.map((s,i)=>`<button aria-label="Show promotion ${i+1}" aria-pressed="${i===slide}" data-act="slide" data-id="${i}"><span></span></button>`).join('')}</div>
    <div class="slide-controls">${btn('slide',(slide+2)%3,icon('left'),'round','Previous promotion')}${btn('slide',(slide+1)%3,icon('right'),'round','Next promotion')}</div>
  </div>`
}
function sectionTitle(text,href){
  return `<div class="section-title"><h2>${text}</h2><a class="link" href="#${href}">View all${icon('right',18)}</a></div>`
}
function labCard(l){
  return `<article class="test"><div class="test-icon">${icon('flask',25)}</div><h3>${l.name}</h3><p>${l.info} · ${l.sample}</p>
    <div class="line"><strong>${money(l.price)}</strong>${btn('book',l.id,'Book test','outline')}</div></article>`
}
function home(){
  return `<section aria-label="Promotions" class="stage" aria-roledescription="carousel">${hero()}</section>
  <section class="home-section">${sectionTitle('Shop by category','shop')}
    <div class="categories">${categories.map(([name,bg],i)=>`
      <a href="#category/${i}"><div style="--pastel:${bg}"><img src="assets/category-${i}.webp" alt=""></div>${name}</a>`).join('')}
    </div>
  </section>
  <section class="home-section popular">${sectionTitle('Bestsellers','shop')}
    <div class="grid home-grid">${[0,1,2,3,12,6].map(i=>card(products[i])).join('')}</div>
  </section>
  <section class="rxbar"><div class="rxicon">${icon('file',36)}</div><div><h2>Order with a prescription</h2><p>Attach a prescription for pharmacist review.</p></div>${btn('rx','',icon('upload')+'Upload prescription','primary')}</section>
  <section class="home-section">${sectionTitle('Lab tests at home','labs')}
    <div class="tests">${labs.slice(0,3).map(labCard).join('')}</div>
  </section>`
}
function normalize(x){return x.toLowerCase().replace(/[^a-z0-9₹]+/g,' ').trim()}
function matches(p,q){
  const hay=normalize([p.name,p.tags,p.pack,p.info,p.cat!=null?categories[p.cat][0]+' healthcare products':'lab tests diagnostics'].join(' '))
  const terms=normalize(q).split(' ')
  return terms[0] && terms.every(t=>hay.includes(t)|| (t.length>3 && t.endsWith('s') && hay.includes(t.slice(0,-1))))
}
function empty(symbol,title,description,action='shop',label='Browse all products'){
  return `<div class="empty">${icon(symbol,40)}<h3>${title}</h3><p>${description}</p><a class="primary" href="#${action}">${label}</a></div>`
}
function browse(title,items,active,labItems=[]){
  let sorted = [...items]
  if(sortMode==='asc') sorted.sort((a,b)=>a.price-b.price)
  if(sortMode==='desc') sorted.sort((a,b)=>b.price-a.price)
  if(sortMode==='off') sorted.sort((a,b)=>b.discount-a.discount)
  const search=active==='search'
  return `<div class="crumbs"><a href="#home">Home</a>${icon('right',15)}${search?'Search':active==='labs'?'Lab tests':'Healthcare'}</div>
  <div class="section-title list-title"><h1>${esc(title)}</h1>
    ${sorted.length?`<label class="sort">Sort by<select id="sort">${[['popular','Popularity'],['asc','Price, low to high'],['desc','Price, high to low'],['off','Best discount']].map(([val,t])=>`<option value="${val}" ${sortMode===val?'selected':''}>${t}</option>`).join('')}</select>${icon('down',16)}</label>`:''}</div>
  ${active==='labs'?'<p class="sub">Schedule a sample collection at your home in '+locationName()+'.</p>':`<div class="filters"><a class="${active==='shop'?'active':''}" href="#shop">All products</a>${categories.map(([name],i)=>`<a class="${active===i?'active':''}" href="#category/${i}">${name}</a>`).join('')}</div>`}
  ${sorted.length?`<div class="grid">${sorted.map(card).join('')}</div>`:''}
  ${labItems.length?`${search?'<h2 class="lab-heading">Lab tests</h2>':''}<div class="tests">${labItems.map(labCard).join('')}</div>`:''}
  ${!sorted.length&&!labItems.length?empty('search','No matches found','Try a brand name, product type or test name.'):''}`
}
function render(reset=false){
  const [page,arg]=location.hash.slice(1).split('/')
  let q=''
  if(page==='category' && categories[Number(arg)]){
    const cat=Number(arg)
    content.innerHTML=browse(categories[cat][0],products.filter(p=>p.cat===cat),cat)
  }else if(page==='shop'){
    content.innerHTML=browse('All products',products,'shop')
  }else if(page==='labs'){
    content.innerHTML=browse('Lab tests at home',[],'labs',labs)
  }else if(page==='search' && arg){
    try{q=decodeURIComponent(arg).slice(0,100)}catch{}
    content.innerHTML=browse('Results for “'+q+'”',products.filter(p=>matches(p,q)),'search',labs.filter(l=>matches(l,q)))
  }else{
    content.innerHTML=home()
  }
  query.value=q
  $('#clear').hidden=!q
  if(reset)window.scrollTo({top:0,left:0})
}
function closeFloats(){
  menu.hidden=suggestions.hidden=true
  $$('[data-act="menu"]').forEach(el=>el.setAttribute('aria-expanded',false))
}
function toggleMenu(button){
  const wasOpen=button.getAttribute('aria-expanded')==='true'
  closeFloats()
  if(wasOpen)return
  button.setAttribute('aria-expanded',true)
  const meds=button.dataset.id==='meds'
  const entries=meds?[['category/0','All medicines'],['search/paracetamol','Paracetamol'],['search/cold','Cold care'],['search/digestion','Digestive care'],['search/first%20aid','First aid']]:[['shop','All products'],...categories.slice(1).map(([name],idx)=>['category/'+(idx+1),name])]
  menu.innerHTML=entries.map(([to,name])=>`<a href="#${to}">${name}</a>`).join('')+(meds?btn('rx','',icon('upload',17)+'Upload prescription','link'):'')
  menu.style.left=Math.max(0,Math.min(button.getBoundingClientRect().left-$('.float-anchor').getBoundingClientRect().left-14,$('.float-anchor').clientWidth-255))+'px'
  menu.hidden=false
}
function suggest(){
  closeFloats()
  const q=query.value.trim()
  $('#clear').hidden=!q
  const found=q?products.filter(p=>matches(p,q)).slice(0,5):[]
  const tests=q?labs.filter(l=>matches(l,q)).slice(0,3):[]
  const quick=['Paracetamol','Cetaphil','Vitamin C','Diabetes care','CBC']
  suggestions.innerHTML=q?
    found.map(p=>btn('product',p.id,photo(p)+esc(p.name)+'<b>'+money(p.price)+'</b>','result')).join('')+
    tests.map(l=>btn('book',l.id,icon('flask')+l.name+'<b>'+money(l.price)+'</b>','result')).join('')+
    (found.length+tests.length?btn('search','', 'See all results for “'+esc(q)+'”','link'):'<p>No matches. Try a different name or category.</p>'):
    '<strong>Popular searches</strong><div class="chips">'+quick.map(t=>`<a href="#search/${encodeURIComponent(t)}">${t}</a>`).join('')+'</div>'
  suggestions.hidden=false
}
function doSearch(){
  const q=query.value.trim()
  if(!q){query.focus();suggest();return}
  closeFloats()
  query.blur()
  location.hash='search/'+encodeURIComponent(q)
}
query.addEventListener('focus',suggest)
query.addEventListener('input',suggest)
query.addEventListener('click',suggest)
$('#lookup').addEventListener('submit',e=>{e.preventDefault();doSearch()})
$('#lookup').addEventListener('keydown',e=>{
  if(!['ArrowDown','ArrowUp'].includes(e.key))return
  e.preventDefault()
  if(suggestions.hidden)suggest()
  const items=[query,...$$('a,button',suggestions)]
  items[(items.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1)+items.length)%items.length].focus()
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')closeFloats()
})
document.addEventListener('focusin',e=>{
  if(!e.target.closest('#lookup'))suggestions.hidden=true
  if(!e.target.closest('nav,#lookup')) closeFloats()
})
content.addEventListener('change',e=>{if(e.target.id==='sort'){sortMode=e.target.value;render();$('#sort').focus()}})
window.addEventListener('hashchange',()=>{closeFloats();modal.close();sortMode='popular';render(true)})


function panel(name,title,body,mode=''){
  closeFloats()
  currentPanel=name
  modal.className=mode
  modal.innerHTML=`<div class="panel-head"><h2 id="modal-title" tabindex="-1">${title}</h2>${btn('close','',icon('close'),'round','Close')}</div>
    <div class="panel-body">${body}</div>`
  if(!modal.open)modal.showModal()
  $('#modal-title').focus({preventScroll:true})
  modal.scrollTop=0
}
modal.addEventListener('close',()=>{if(!modal.open){currentPanel='';returnPanel='';modal.innerHTML=''}})
const info = (sym,title,desc='') => `<div class="info">${icon(sym,21)}<div><b>${title}</b>${desc?'<p>'+desc+'</p>':''}</div></div>`
const option=(act,id,symbol,label)=>btn(act,id,icon(symbol,21)+label+icon('right',18),'row-link')
function productPanel(id){
  const p=products[id]
  panel('product','Product details',`
    <div class="detail">
      <div class="detail-photo">${photo(p)}</div>
      <div class="detail-copy">
        <div class="line"><a class="link" href="#category/${p.cat}">${categories[p.cat][0]}</a>${favorite(p)}</div>
        <h2>${esc(p.name)}</h2><p class="muted">${p.pack}</p>
        <div class="detail-price">${money(p.price)} <del>MRP ${money(p.mrp)}</del> <span class="discount">${p.discount}% OFF</span></div>
        ${p.rx?info('file','Prescription needed','Attach a sample before demo checkout.'):''}
        <div class="buy">${controls(p)}${btn('cart','',icon('cart')+'View cart','primary')}</div>
      </div>
    </div>
    ${info('truck','Delivery to '+locationFull(),'Free on orders above ₹499. Otherwise ₹39.')}
    <p class="muted">Demo listing. Pack artwork, price and availability are illustrative. Check the actual product label with your pharmacist.</p>`,'wide')
}
function updateQuantity(id,diff){
  const qty=(state.cart[id] || 0)+diff
  if(qty>10)return
  if(qty<=0) delete state.cart[id];else state.cart[id]=qty
  save()
  $$('[data-qty="'+id+'"]').forEach(el=>el.outerHTML=controls(products[id]))
  if(currentPanel==='cart'){
    const scroll=modal.scrollTop
    cartPanel()
    modal.scrollTop=scroll
  }else if(!modal.open && qty===1 && diff===1)toast('Added to cart')
}
function toggleFavorite(id){
  const changing=state.favs.includes(id)
  state.favs=changing?state.favs.filter(i=>i!==id):[id,...state.favs]
  save()
  $$('.favorite[data-id="'+id+'"]').forEach(el=>el.outerHTML=favorite(products[id]))
  if(currentPanel==='saved')savedPanel()
  if(!modal.open)toast(changing?'Removed from saved items':'Saved to your account')
}
function bill(){
  const items=inCart()
  const subtotal=items.reduce((n,p)=>n+state.cart[p.id]*p.price,0)
  const mrp=items.reduce((n,p)=>n+state.cart[p.id]*p.mrp,0)
  const fee=subtotal>499 || !subtotal ? 0 : 39
  const code=state.coupon
  const promo=coupons[code]
  const used=state.orders.some(o=>o.type==='Order')
  const eligible=promo && !(code==='FIRST20' && used) && subtotal>=promo.min
  const discount=eligible ? Math.min(promo.cap,Math.round(subtotal*promo.pct/100)):0
  return {subtotal,mrp,fee,discount,total:subtotal+fee-discount,used}
}
function summary(){
  const b=bill()
  return `<div class="summary">
    <h3>Bill details</h3>
    <div class="line"><span>Total MRP</span><span>${money(b.mrp)}</span></div>
    <div class="line"><span>Product discount</span><span class="positive">−${money(b.mrp-b.subtotal)}</span></div>
    ${b.discount?`<div class="line"><span>Coupon · ${state.coupon}</span><span class="positive">−${money(b.discount)}</span></div>`:''}
    <div class="line"><span>Delivery</span><span>${b.fee?money(b.fee):'Free'}</span></div>
    <div class="line total"><strong>To pay</strong><strong>${money(b.total)}</strong></div>
  </div>`
}
function miniItem(p,editable=false){
  const q=state.cart[p.id]||0
  return `<div class="mini">${photo(p)}
    <div class="mini-copy"><strong>${esc(p.name)}</strong><small>${p.pack}${p.rx?' · Rx':''}</small>
      <b>${money(p.price*(editable?q:1))}</b></div>
    <div>${controls(p)}${editable?btn('remove',p.id,'Remove','remove'):favorite(p)}</div>
  </div>`
}
function cartPanel(){
  const b=bill(), n=cartCount()
  const code=state.coupon
  const couponText=code?(b.discount?code+' applied':'Add '+money(Math.max(0,coupons[code].min-b.subtotal))+' for '+code):'Apply coupon'
  if(!n){panel('cart','Your cart',empty('cart','Your cart is empty','Browse products and add your essentials.'),'drawer');return}
  panel('cart',`Your cart (${n})`,`
    <div class="line"><span>${icon('pin',18)} ${locationFull()}</span>${btn('location','','Change','link')}</div>
    ${info('truck',b.fee?'Add '+money(500-b.subtotal)+' for free delivery':'You have free delivery')}
    <div>${inCart().map(p=>miniItem(p,true)).join('')}</div>
    ${hasRx()||rxFile?option('rx','','file',rxFile?'Prescription attached':'Attach prescription'):''}
    ${option('offers','','discount',couponText)}
    ${summary()}
    <div class="sticky-action">${btn('checkout','',hasRx()&&!rxFile?'Upload prescription':'Checkout · '+money(b.total),'primary full')}</div>
  `,'drawer')
}
function offersPanel(){
  const b=bill()
  panel('offers','Offers & coupons',`
    <p class="muted">Choose one offer for this cart. Savings apply when you reach the minimum product total.</p>
    ${Object.entries(coupons).map(([code,c])=>{
      const active=code===state.coupon
      const unavailable=code==='FIRST20'&&b.used
      return `<div class="offer ${active?'chosen':''}">
        <div class="line"><strong>${icon('discount')} ${code}</strong>
        ${unavailable?'<small>First order only</small>':btn('coupon',code,active?'Remove':b.subtotal>=c.min?'Apply':'Save offer','link')}</div>
        <h3>${c.title}</h3>
        <div class="muted">Min. order ${money(c.min)} · Save up to ${money(c.cap)}</div>
      </div>`
    }).join('')}
    ${returnPanel==='cart'?btn('cart','','Back to cart','outline full'):''}
  `)
}
function coupon(code){
  state.coupon=state.coupon===code?'':code
  save()
  if(returnPanel==='cart')cartPanel()
  else{
    modal.close()
    toast(state.coupon?code+(bill().discount?' applied':' saved for your cart'):'Offer removed')
  }
}
function locationPanel(){
  panel('location','Choose delivery location',`
    <p>Enter a six-digit PIN code or select a city to preview delivery.</p>
    <form id="postcode" class="inline-form">
      <input aria-label="PIN code" name="pin" inputmode="numeric" maxlength="6" pattern="[1-9][0-9]{5}" title="Enter a six-digit PIN code starting with 1–9" required placeholder="Enter PIN code" autocomplete="off">
      <button class="primary">Apply</button>
    </form>
    ${info('pin','Delivering to '+locationFull())}
    <h3>Popular cities</h3><div class="chips cities">${Object.entries(cities).map(([pin,name])=>btn('city',pin,name)).join('')}</div>
    <p class="muted">The demo accepts any six-digit PIN code. Live serviceability checks are disabled.</p>`)
}
function setPin(pin){
  if(!/^[1-9]\d{5}$/.test(pin))return
  state.pin=pin
  save()
  if(location.hash==='#labs')render()
  if(returnPanel==='cart')cartPanel()
  else if(returnPanel==='checkout')checkoutPanel()
  else if(returnPanel.startsWith('book-'))bookPanel(Number(returnPanel.split('-')[1]))
  else{modal.close();toast('Delivery location updated')}
}
function prescription(error=''){
  const cart=returnPanel==='cart'
  panel('rx','Upload prescription',`
    ${info('shield','Use a sample file only','This demo keeps the attachment in this tab and clears it on refresh. Avoid real medical documents.')}
    ${!rxFile?`<label class="drop" id="drop" for="file">
      ${icon('upload',32)}<strong>Select a file or drop it here</strong><span>PDF, JPG or PNG up to 5 MB</span>
      <input type="file" id="file" accept="application/pdf,image/jpeg,image/png">
    </label>
    ${error?'<p class="error" role="alert">'+error+'</p>':''}
    ${btn('sample','','Use a sample prescription','outline full')}`:
    `<div class="attached">${icon('file',28)}<div><b>${esc(rxFile.name)}</b><p class="muted">Attached for this session</p></div>${btn('detach','','Remove','link')}</div>
      ${cart?btn('cart','','Return to cart','primary full'):btn('request','','Request demo review','primary full')}
      ${!cart?(cartCount()?btn('cart','','Attach to cart','outline full'):'<a href="#category/0" class="outline full">Shop medicines</a>'):''}`}
    <p class="muted">In a live pharmacy, a pharmacist would check the prescription and confirm the order before dispatch.</p>
    ${cart&&!rxFile?btn('cart','','Back to cart','link'):''}`)
}
function acceptFile(f){
  if(!f)return
  if(!['application/pdf','image/jpeg','image/png'].includes(f.type) || !f.size || f.size>5242880){
    prescription('Please select a non-empty PDF, JPG or PNG up to 5 MB.')
    return
  }
  rxFile=f
  prescription()
}
modal.addEventListener('change',e=>{if(e.target.id==='file')acceptFile(e.target.files[0])})
for(const event of ['dragover','drop','dragleave']){
  modal.addEventListener(event,e=>{
    const drop=e.target.closest('#drop')
    if(!drop)return
    e.preventDefault()
    drop.classList.toggle('over',event==='dragover')
    if(event==='drop')acceptFile(e.dataTransfer.files[0])
  })
}


function addressBlock(){
  return `<div class="section-line"><div class="line"><h3>Sample address</h3>${btn('location','','Change PIN','link')}</div>
    <p>12, Garden Apartments<br>${locationFull()}</p></div>`
}
function checkoutPanel(){
  if(!cartCount())return cartPanel()
  if(hasRx()&&!rxFile){returnPanel='cart';prescription();return}
  panel('checkout','Checkout',`
    ${info('info','Demo checkout','Uses a sample address. No payment or delivery will take place.')}
    ${addressBlock()}
    <div class="section-line">
      <div class="line"><h3>Items (${cartCount()})</h3>${btn('cart','','Edit cart','link')}</div>
      ${inCart().map(p=>`<div class="line"><span>${esc(p.name)} × ${state.cart[p.id]}</span><b>${money(p.price*state.cart[p.id])}</b></div>`).join('')}
    </div>
    ${rxFile?info('file','Prescription attached','Pending demo pharmacist review.'):''}
    <div class="section-line"><h3>Payment method</h3><p>Cash on delivery</p></div>
    ${summary()}
    <div class="sticky-action">${btn('place','','Place demo order · '+money(bill().total),'primary full')}</div>
  `,'drawer')
}
function bookPanel(id){
  const l=labs[id]
  const dates=[1,2,3].map(n=>day(n))
  const slots=['7–9 am','9–11 am','11 am–1 pm']
  const radios=(name,values)=>values.map((value,i)=>`<label><input type="radio" name="${name}" value="${value}" ${i===0?'checked':''}><span>${value}</span></label>`).join('')
  panel('book-'+id,'Book a lab test',`
    ${info('flask',l.name,l.info+' · '+l.sample)}
    ${addressBlock()}
    <form id="booking" data-id="${id}">
      <fieldset><legend>Collection date</legend>${radios('date',dates)}</fieldset>
      <fieldset><legend>Time slot (IST)</legend>${radios('slot',slots)}</fieldset>
      <p class="muted">This is a demo booking. No appointment or payment is made.</p>
      <button class="primary full">Book demo test · ${money(l.price)}</button>
    </form>`)
}
function day(offset=0){
  const date=new Date(Date.now()+offset*86400000)
  return date.toLocaleDateString('en-IN',{day:'numeric',month:'short',weekday:'short',timeZone:'Asia/Kolkata'})
}
function finish(type,detail,amount,desc){
  const order={type,detail,amount,number:1001+state.orders.length,when:day(),place:locationFull()}
  state.orders.unshift(order)
  if(type==='Order'){state.cart={};state.coupon=''}
  if(type!=='Lab test')rxFile=null
  save()
  render()
  panel('success','Confirmation',`
    <div class="success"><div class="circle">${icon('check',32)}</div>
    <h2>${type==='Order'?'Demo order placed':type==='Lab test'?'Demo test booked':'Demo review requested'}</h2>
    <p>MD${order.number} · ${esc(order.place)}</p><p>${esc(desc)}</p></div>
    ${btn('orders','','View my orders','primary full')}
    <a class="outline full" href="#home">Continue shopping</a>`)
}
function placeOrder(){
  if(!cartCount() || (hasRx()&&!rxFile))return checkoutPanel()
  const detail=inCart().map(p=>p.name+' × '+state.cart[p.id]).join(', ')
  finish('Order',detail+(rxFile?' · Demo review pending':''),bill().total,'This order is saved in your browser. No payment or delivery has been initiated.')
}
function savedPanel(){
  panel('saved','Saved items',state.favs.length?
    '<div>'+state.favs.map(i=>miniItem(products[i])).join('')+'</div>'+btn('cart','','View cart','primary full'):
    empty('heart','Your saved list is empty','Tap the heart on a product to find it here.'),'drawer')
}
function accountPanel(){
  panel('account','My account',`
    ${info('user','Guest profile','Your demo activity is saved in this browser.')}
    <div>${option('orders','','box','My orders & bookings')}${option('saved','','heart','Saved items ('+state.favs.length+')')}
    ${option('offers','','discount','Offers & coupons')}${option('location','','pin',locationFull())}${option('rx','','file','My prescription')}${option('privacy','','shield','Privacy & demo data')}</div>`)
}
function ordersPanel(){
  panel('orders','My orders & bookings',state.orders.length?state.orders.map(o=>`
    <div class="order">
      <div class="line"><b>${esc(o.type)} · MD${o.number}</b><strong>${o.amount?money(o.amount):''}</strong></div>
      <p>${esc(o.detail)}</p><div class="muted">${esc(o.when)} · ${esc(o.place)}</div>
      <span class="discount">Demo only</span>
    </div>`).join(''):empty('box','No orders yet','Your demo orders, bookings and prescription requests will appear here.'),'drawer')
}
const helpPages={
  help:['Common questions',[
    ['How can I find a product?','Search by name or browse a category. Select a product to see the pack size, price and any prescription step.'],
    ['How do I use a coupon?','Open Offers. Save one coupon or apply it directly from your cart. The discount is calculated on the product subtotal after item discounts.'],
    ['How do I test a prescription order?','Choose Upload Prescription, then Use a sample prescription. The demo can attach it to your cart or simulate a request for review.'],
    ['Can I place a real order?','This storefront is a demonstration. Orders, prescription requests and lab bookings stay in the browser.']
  ]],
  delivery:['Delivery & returns',[
    ['Delivery fee','The demo adds ₹39 to orders of ₹499 or less. Orders above ₹499 qualify for free delivery before coupons.'],
    ['Locations','Change your location from the header or the cart. The demo uses a sample street address for your selected PIN code.'],
    ['Returns','No items are dispatched and no payments are taken. Use Privacy & demo data to clear demo orders.']
  ]],
  privacy:['Privacy & demo data',[
    ['Stored in this browser','The cart, saved items, selected PIN code, coupon and demo history are kept in local storage on this device. Anyone using the same browser can see them.'],
    ['Prescription files','Use sample documents only. File selections stay in memory in this tab and are cleared on refresh, removal or completion. No file is sent to a pharmacy.']
  ]]
}
function helpPanel(key){
  const [title,parts]=helpPages[key]
  panel(key,title,parts.map(([label,body])=>`<div class="section-line"><h3>${label}</h3><p>${body}</p></div>`).join('')+
    (key==='privacy'?btn('reset','','Clear demo data','outline full'):''))
}
modal.addEventListener('submit',e=>{
  e.preventDefault()
  const data=new FormData(e.target)
  if(e.target.id==='postcode')setPin(data.get('pin'))
  if(e.target.id==='booking'){
    const l=labs[e.target.dataset.id]
    const when=data.get('date')+', '+data.get('slot')+' IST'
    finish('Lab test',l.name+' · '+when,l.price,l.name+' · '+when+'. No real appointment was made.')
  }
})
document.addEventListener('click',e=>{
  const link=e.target.closest('a')
  const button=e.target.closest('[data-act]')
  if(e.target===modal){
    const rect=modal.getBoundingClientRect()
    if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)modal.close()
    return
  }
  if(link){
    closeFloats()
    if(modal.open)modal.close()
    if(link.classList.contains('skip')){
      e.preventDefault();content.focus();return
    }
    if(link.hash==='#home')slide=0
    if(location.hash===link.hash){render(true)}
    return
  }
  if(!button){if(!e.target.closest('#lookup')) closeFloats();return}
  const {act,id}=button.dataset
  if(act==='menu'){toggleMenu(button);return}
  if(act!=='clear')closeFloats()
  if(['location','offers','rx'].includes(act))returnPanel=modal.open?currentPanel:''
  const buttonIndex=act==='slide'?$$('.stage button').indexOf(button):-1
  const actions={
    close:()=>modal.close(), account:accountPanel, orders:ordersPanel, saved:savedPanel,
    location:locationPanel, city:()=>setPin(id), cart:cartPanel, checkout:checkoutPanel, place:placeOrder,
    offers:offersPanel,coupon:()=>coupon(id), product:()=>productPanel(+id),
    add:()=>updateQuantity(+id,1), minus:()=>updateQuantity(+id,-1),remove:()=>updateQuantity(+id,-state.cart[id]),
    favorite:()=>toggleFavorite(+id),rx:()=>prescription(),sample:()=>{rxFile={name:'Sample prescription.pdf'};prescription()},
    detach:()=>{rxFile=null;prescription()},
    request:()=>{if(rxFile)finish('Prescription','Demo pharmacist review requested',0,'Your request was simulated. No file has been sent.')},
    book:()=>bookPanel(+id),search:doSearch,clear:()=>{query.value='';query.focus();suggest()},
    slide:()=>{slide=+id;$('.stage').innerHTML=hero();if(e.detail===0)$$('.stage button')[buttonIndex]?.focus({preventScroll:true})},
    help:()=>helpPanel('help'), delivery:()=>helpPanel('delivery'),privacy:()=>helpPanel('privacy'),
    reset:()=>panel('reset','Clear demo data?',`<p>This removes your cart, saved items, location, demo orders, coupon and any attachment from this browser.</p>${btn('close','','Cancel','outline full')}${btn('confirmReset','','Clear demo data','primary full')}`),
    confirmReset:()=>{state=defaults();rxFile=null;modal.close();save();render();toast('Demo data cleared')}
  }
  actions[act]?.()
})
let startX=0
content.addEventListener('touchstart',e=>{if(e.target.closest('.stage'))startX=e.touches[0].clientX},{passive:true})
content.addEventListener('touchend',e=>{
  const distance=startX-e.changedTouches[0].clientX
  if(startX && e.target.closest('.stage') && Math.abs(distance)>50){
    slide=(slide+(distance>0?1:2))%3
    $('.stage').innerHTML=hero()
  }
  startX=0
},{passive:true})


const shortScreen=matchMedia('(max-width: 540px), (min-width:781px) and (max-width:1110px)')
function updateSearchHint(){
  query.placeholder=shortScreen.matches?'Search medicines & products':'Search for medicines, health products and more'
}
shortScreen.addEventListener('change',updateSearchHint)
updateSearchHint()
save()
render()

const assert=require('node:assert/strict'), fs=require('node:fs'),vm=require('node:vm')
const sandbox={assert, console, fs, location:{hash:''}, window:{scrollTo(){},addEventListener(){}}, document:{
  querySelectorAll:()=>[],querySelector:()=>({dataset:{},setAttribute(){},addEventListener(){},close(){},showModal(){},focus(){}}),
  addEventListener(){}}, matchMedia(){return {addEventListener(){}}},setTimeout(){},clearTimeout(){}}
vm.runInNewContext(['icons','catalog','app'].map(name=>fs.readFileSync('dist/'+name+'.js','utf-8')).join('\n;\n')+`
assert.equal(products.length,32)
assert.equal(labs.length,6)
products.forEach(p=>{
 assert(fs.existsSync('dist/assets/product-'+p.id+'.webp'))
 assert(p.price>0&&p.price<p.mrp&&p.discount>0)
 assert(matches(p,p.name))
 assert(matches(p,categories[p.cat][0]))
 assert(!card(p).includes("undefined"))
 productPanel(p.id)
})
for(let i=0;i<slides.length;i++){
 slide=i
 assert(hero().includes(slides[i].image+'.webp'))
 assert(fs.existsSync('dist/assets/'+slides[i].image+'.webp'))
}
categories.forEach(([cat],idx)=>{
 assert(fs.existsSync('dist/assets/category-'+idx+'.webp'))
 location.hash='#category/'+idx
 render()
 assert(content.innerHTML.includes(cat))
})
location.hash='#shop'
render()
assert.equal(content.innerHTML.match(/<article class="product">/g).length,32)
location.hash='#search/'+encodeURIComponent('<script>alert(1)</script>')
render()
assert(!content.innerHTML.includes('<script>'))
state.cart={4:1}
checkoutPanel()
assert.equal(currentPanel,'rx')
assert.equal(bill().total,63)
acceptFile({size:6000000,type:'image/jpeg'})
assert(!rxFile)
acceptFile({size:1234,type:'application/pdf',name:'<test>.pdf'})
assert(rxFile)
state.cart[1]=1
state.coupon='FIRST20'
assert.equal(bill().fee,0)
assert.equal(bill().discount,150)
assert.equal(bill().total,753)
checkoutPanel()
assert.equal(currentPanel,'checkout')
placeOrder()
assert.equal(state.orders[0].amount,753)
assert.equal(cartCount(),0)
assert(!rxFile)
state.cart={1:1}
state.coupon='FIRST20'
assert.equal(bill().discount,0)
state.coupon='CARE10'
assert.equal(bill().discount,88)
state.coupon='SAVE15'
assert.equal(bill().discount,0)
state.cart[1]=2
assert.equal(bill().discount,250)
state=defaults()
for(const l of labs)bookPanel(l.id)
finish('Lab test','CBC · 7-9 am',299,'Demo')
assert.equal(state.orders[0].type,'Lab test')
ordersPanel()
assert(modal.innerHTML.includes("CBC"))
assert(!modal.innerHTML.includes('undefined'))
console.log('Passed asset, category, search, markup, cart, Rx, pricing, offers, order and booking checks')
`,sandbox)

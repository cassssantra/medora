// Illustrative product data and image IDs for the storefront demo.
const categories = [
  ['Medicines','#e1f6ef'], ['Vitamins','#fff1d8'], ['Skin Care','#ffe7e9'], ['Diabetes Care','#e4f0ff'],
  ['Baby Care','#ffefdE'], ['Ayurveda','#e9f6d9'], ['Health Devices','#eeebff'], ['Nutrition','#fae8e4']
]
const products = [
  ['Fast&Up Vitamin C Orange',1,'20 effervescent tablets',300,240,'supplements immunity'],
  ['Cetaphil Gentle Skin Cleanser',2,'500 ml pump bottle',1099,879,'face wash skincare'],
  ['Accu-Chek Active Test Strips',3,'50 test strips',1149,975,'glucose sugar diabetic'],
  ['Dabur Chyawanprash',5,'1 kg jar',450,369,'herbal'],
  ['Dolo 650 Tablet',0,'Strip of 10 tablets',32,24,'paracetamol fever pain',true],
  ['Crocin 650 Tablet',0,'Box of 20 tablets',60,51,'paracetamol fever pain',true],
  ['Vicks VapoRub',0,'50 ml jar',180,153,'cold balm'],
  ['Digene Mint Chewable Tablets',0,'Box of 20 tablets',70,56,'antacid digestion'],
  ["Johnson’s Baby Lotion",4,'500 ml bottle',495,421,'moisturiser baby cream'],
  ['Omron Automatic BP Monitor',6,'HEM-7120 • 1 unit',2990,2392,'blood pressure machine'],
  ['MuscleBlaze Whey Protein',7,'Chocolate • 1 kg tub',2899,2299,'gym sports powder'],
  ['Himalaya Ashvagandha',5,'60 tablets',260,221,'ashwagandha herbs'],
  ['Ensure Vanilla Nutrition Powder',7,'400 g tin',845,718,'protein nutrition drink'],
  ['Minimalist SPF 50 Sunscreen',2,'50 g tube',399,339,'sun protection skin care'],
  ['Supradyn Multivitamin',1,'60 tablets',490,392,'vitamins supplements'],
  ['Himalaya Gentle Baby Shampoo',4,'200 ml bottle',220,176,'hair care'],
  ['Electral Orange ORS',0,'21.8 g sachet',24,20,'hydration salts electrolytes'],
  ['Accu-Chek Active Glucometer',3,'1 meter kit',1699,1359,'sugar glucose monitor diabetic'],
  ['Prega News Test Kit',6,'1 pregnancy test',60,48,'pregnancy'],
  ['Aveeno Baby Daily Moisture Lotion',4,'354 ml pump bottle',1199,1019,'skin care'],
  ['Dr Trust Fingertip Pulse Oximeter',6,'1 device',1499,1199,'oxygen spo2'],
  ['Omron Digital Thermometer',6,'1 thermometer',320,256,'temperature'],
  ['TrueBasics Omega 3 Fish Oil',1,'60 softgel capsules',799,639,'supplement omega3'],
  ['Zandu Balm',5,'25 g jar',140,119,'balm herbal'],
  ['Himalaya Purifying Neem Face Wash',2,'150 ml tube',225,180,'cleanser herbal skincare'],
  ['Dettol Antiseptic Liquid',0,'500 ml bottle',225,191,'first aid'],
  ['Volini Spray',0,'50 g spray',195,156,'pain spray'],
  ['Protinex Original Protein Powder',7,'400 g jar',670,536,'nutrition drink'],
  ['OneTouch Blood Glucose Test Strips',3,'50 test strips',1299,1104,'diabetic sugar'],
  ['Dabur Honey',5,'500 g bottle',240,192,'natural honey'],
  ['Limcee Vitamin C 500 mg',1,'15 chewable tablets',30,24,'supplements orange'],
  ['Pampers Baby Wipes',4,'72 wipes',199,159,'wipes'],
].map(([name,cat,pack,mrp,price,tags,rx=false],id)=>({id,name,cat,pack,mrp,price,tags,rx,discount:Math.round(100*(1-price/mrp))}))

const labs = [
  ['Complete Blood Count',299,'CBC','Blood sample'],
  ['Thyroid Profile',499,'T3, T4, TSH','Blood sample'],
  ['Vitamin D Test',699,'25-OH vitamin D','Blood sample'],
  ['HbA1c Test',399,'Glycated haemoglobin','Blood sample'],
  ['Lipid Profile',549,'Cholesterol and triglycerides','Blood sample'],
  ['Vitamin B12 Test',599,'Cobalamin','Blood sample']
].map(([name,price,info,sample],id)=>({id,name,price,info,sample}))

const coupons = {
  FIRST20:{title:'20% off your first order',min:499,pct:20,cap:150},
  CARE10:{title:'10% off any order',min:299,pct:10,cap:100},
  SAVE15:{title:'15% off a bigger basket',min:999,pct:15,cap:250}
}
const cities = {
  '201310':'Greater Noida','201301':'Noida','110001':'New Delhi','400001':'Mumbai',
  '560001':'Bengaluru','411001':'Pune','500001':'Hyderabad','700001':'Kolkata'
}
const slides = [
  {image:'hero',tag:'Free delivery on orders above ₹499',symbol:'truck',first:'Your pharmacy,',second:'at your doorstep.',description:'Get <b>up to 25% off</b> on medicines<span class="long-copy"> and healthcare essentials</span>.',action:'Shop medicines',route:'category/0',alt:'Smiling pharmacist holding a bag of medicines'},
  {image:'lab',tag:'Home sample collection',symbol:'flask',first:'Book lab tests,',second:'right from home.',description:'Choose a test and a time that works for you.',action:'Explore lab tests',route:'labs',alt:'Lab technician holding sample tubes'},
  {image:'care',tag:'Daily skin care',symbol:'heart',first:'Your skin,',second:'your routine.',description:'Explore cleansers, sunscreen and everyday skin care.',action:'Shop skin care',route:'category/2',alt:'Skin care bottles on a peach background'}
]

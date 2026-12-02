var PHONE="923001234567",EMAIL="info@makefashiontoday.com";
var P=[
{id:1,name:"Midnight Blue Straight Fit Jeans",short:"Deep indigo, straight cut",price:2500,img:"images/jeans-1.jpg",color:"Midnight Blue",wash:"Dark wash with light whiskering",fit:"Straight / slim",rise:"Mid rise",
desc:"A deep indigo pair that works with a white shirt at the office and a tee on the weekend. The dark wash looks sharp, and the straight leg gives a clean line without feeling tight.",
feats:["Soft stretch denim that moves with you","Light whiskering and fading on the front","Five-pocket design with zip fly and metal button","Reinforced stitching on pockets and seams","Straight leg, easy to pair with formal or casual shoes"],
fabric:"Cotton-rich stretch denim"},
{id:2,name:"Stone Wash Light Blue Jeans",short:"Faded light blue, relaxed straight",price:3000,img:"images/jeans-2.jpg",color:"Light Stone Blue",wash:"Stone wash with natural fading",fit:"Regular straight",rise:"Mid rise",
desc:"A lighter, lived-in wash with natural fading across the thighs and knees. It looks good with leather shoes and a belt, and stays comfortable through a full day.",
feats:["Stone wash finish with soft hand-feel","Natural creasing and fade details","Comfortable regular straight fit","Strong double-stitched seams","Pairs well with white and pale shirts"],
fabric:"Cotton blend stretch denim"},
{id:3,name:"Classic Vintage Blue Premium Jeans",short:"Our premium pair, vintage wash",price:5000,img:"images/jeans-3.jpg",color:"Vintage Blue",wash:"Premium vintage wash with heavy fade detail",fit:"Straight, tailored",rise:"Mid rise",
desc:"Our top-of-the-range pair. A vintage wash with deliberate fade lines, a tailored straight leg and a heavier, more durable fabric. Built to last years and look better with wear.",
feats:["Premium heavyweight stretch denim","Hand-finished vintage wash with fade lines","Tailored straight fit through the leg","Branded hardware and reinforced stress points","Best choice for dinners, events and everyday wear"],
fabric:"Premium cotton stretch denim"}
];
var SIZES=[28,30,32,34,36,38];
var rs=function(n){return "Rs "+n.toLocaleString("en-PK")};
var app=document.getElementById("app");

function card(p){return '<a class="card" href="#product-'+p.id+'"><img src="'+p.img+'" alt="'+p.name+'" loading="lazy"><div class="b"><h3>'+p.name+'</h3><div class="m">'+p.short+'</div><div class="p">'+rs(p.price)+'</div></div></a>'}

var pages={
home:function(){return '<section class="hero"><div><h1>Jeans that fit your day.</h1><p>Three carefully chosen pairs of men’s denim, from everyday dark blue to our premium vintage wash. Prices start at Rs 2,500, delivered to your door.</p><a class="btn" href="#shop">Shop jeans</a> <a class="btn alt" href="#size">Find your size</a></div><div class="imgs"><img src="'+P[2].img+'" alt="Vintage blue jeans"><img src="'+P[0].img+'" alt="Midnight blue jeans"><img src="'+P[1].img+'" alt="Stone wash jeans"></div></section>'+
'<section class="sec"><h2>Our jeans</h2><p class="sub">Pick a pair to see sizes, fabric, care and delivery details.</p><div class="grid">'+P.map(card).join("")+'</div></section>'+
'<section class="sec"><div class="feats"><div><h3>Stretch comfort</h3><p>Every pair uses stretch denim, so you can sit, walk and travel without feeling restricted.</p></div><div><h3>Cash on delivery</h3><p>Pay when your parcel arrives. No card needed.</p></div><div><h3>7-day exchange</h3><p>Wrong size? Exchange it within 7 days of delivery.</p></div><div><h3>Order by WhatsApp</h3><p>Choose your size and send your order in one tap.</p></div></div></section>'+
'<section class="band"><div class="wrap"><h2>Not sure about your size?</h2><a class="btn" style="background:var(--denim-ink);color:var(--denim)" href="#size">Open the size guide</a></div></section>'},

shop:function(){return '<section class="sec"><h2>Shop all jeans</h2><p class="sub">3 styles · Waist sizes 28 to 38 · Cash on delivery</p><div class="grid">'+P.map(card).join("")+'</div></section>'},

product:function(id){var p=P.filter(function(x){return x.id==id})[0];if(!p)return pages.shop();
var others=P.filter(function(x){return x.id!=id});
return '<div class="crumb"><a href="#home">Home</a> / <a href="#shop">Shop</a> / '+p.name+'</div><section class="pd"><div class="main"><img src="'+p.img+'" alt="'+p.name+'"></div><div>'+
'<span class="tag">Men’s jeans</span><span class="tag">In stock</span><h1>'+p.name+'</h1><div class="price">'+rs(p.price)+'</div><p>'+p.desc+'</p>'+
'<div class="opt"><b>Waist size: <span id="szl">choose a size</span></b><div class="sizes" id="sizes">'+SIZES.map(function(s){return '<button aria-pressed="false" data-s="'+s+'">'+s+'</button>'}).join("")+'</div><a class="note" href="#size">Size guide</a></div>'+
'<div class="opt"><b>Quantity</b><div class="qty"><button id="mn" aria-label="Decrease">−</button><span id="q">1</span><button id="pl" aria-label="Increase">+</button></div></div>'+
'<div class="cta"><button class="btn wa" id="ord">Order on WhatsApp</button><a class="btn alt" id="mail" href="#">Order by email</a></div>'+
'<p class="note">Cash on delivery · 7-day exchange · Delivery in 3 to 5 working days</p>'+
'<div style="margin-top:22px"><details open><summary>Product details</summary><ul><li>Colour: '+p.color+'</li><li>Wash: '+p.wash+'</li><li>Fit: '+p.fit+'</li><li>Rise: '+p.rise+'</li><li>Fabric: '+p.fabric+'</li><li>Closure: zip fly with metal button</li><li>Pockets: five-pocket design</li></ul></details>'+
'<details><summary>Features</summary><ul>'+p.feats.map(function(f){return '<li>'+f+'</li>'}).join("")+'</ul></details>'+
'<details><summary>Care instructions</summary><ul><li>Wash inside out in cold water</li><li>Wash with similar colours</li><li>Do not bleach</li><li>Dry in shade, iron on medium heat</li></ul></details>'+
'<details><summary>Delivery &amp; exchange</summary><p>Delivery takes 3 to 5 working days across Pakistan. Charges are Rs 250, and free on orders above Rs 5,000. Unworn jeans with tags can be exchanged within 7 days. <a href="#shipping">Read full policy</a>.</p></details></div>'+
'</div></section><section class="sec" style="padding-top:0"><h2>You may also like</h2><p class="sub"></p><div class="grid">'+others.map(card).join("")+'</div></section>'},

size:function(){return '<section class="sec"><h2>Size guide</h2><p class="sub">Measure your waist at the navel with a soft tape, then pick the closest size. If you are between sizes, choose the larger one.</p><div class="tbl"><table><tr><th>Waist size</th><th>Waist (inches)</th><th>Waist (cm)</th><th>Length (inches)</th></tr>'+
[[28,"28","71","40"],[30,"30","76","41"],[32,"32","81","41"],[34,"34","86","42"],[36,"36","91","42"],[38,"38","97","42"]].map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td>'+r[3]+'</td></tr>'}).join("")+
'</table></div><p class="note" style="margin-top:14px">Measurements are approximate. Message us on WhatsApp if you need help choosing.</p></section>'},

shipping:function(){return '<section class="sec prose"><h2>Delivery &amp; returns</h2><h3>Delivery</h3><p>We deliver across Pakistan in 3 to 5 working days. Delivery costs Rs 250, and is free on orders above Rs 5,000. You will get a call or WhatsApp message to confirm your order before dispatch.</p><h3>Payment</h3><p>Pay cash on delivery, or by bank transfer, Easypaisa or JazzCash. We confirm payment details on WhatsApp.</p><h3>Exchange</h3><p>If the size does not fit, exchange it within 7 days of delivery. Jeans must be unworn, unwashed and have tags attached. Contact us first so we can arrange pickup.</p><h3>Damaged or wrong item</h3><p>If your parcel arrives damaged or incorrect, send us photos within 48 hours and we will replace it at no cost.</p></section>'},

about:function(){return '<section class="sec two"><div class="prose"><h2>About Make Fashion Today</h2><p>We started with a simple idea: good jeans should not be hard to find or hard to afford. We pick a small number of styles, check the fabric and stitching ourselves, and sell them at fair prices.</p><p>Each pair is chosen for comfort, fit and how well it holds up after many washes. Whether you need a smart pair for work or a relaxed pair for the weekend, we aim to help you look good today and keep looking good.</p><h3>What we stand for</h3><p>Honest prices, clear product details and quick support when you need it.</p></div><div class="grid" style="grid-template-columns:1fr 1fr"><img src="'+P[0].img+'" alt="" style="border-radius:10px;aspect-ratio:1;object-fit:cover"><img src="'+P[2].img+'" alt="" style="border-radius:10px;aspect-ratio:1;object-fit:cover"></div></section>'},

contact:function(){return '<section class="sec two"><div><h2>Contact us</h2><p class="sub">Questions about sizes, orders or delivery? We reply within a few hours, 10am to 9pm, Monday to Saturday.</p><div class="ci"><div><b>Name</b>Ahmed Raza, Store Manager</div><div><b>Phone / WhatsApp</b><a href="tel:+923001234567">+92 300 1234567</a></div><div><b>Email</b><a href="mailto:info@makefashiontoday.com">info@makefashiontoday.com</a></div><div><b>Address</b>Gulberg III, Lahore, Pakistan</div></div></div>'+
'<form id="cf"><label>Your name<input name="n" required></label><label>Phone number<input name="p" type="tel" required></label><label>Message<textarea name="m" rows="5" required></textarea></label><button class="btn wa" type="submit">Send on WhatsApp</button></form></section>'}
};

function toast(t){var e=document.getElementById("toast");e.textContent=t;e.style.display="block";setTimeout(function(){e.style.display="none"},2600)}

function wire(id){
 var size=null,q=1;var p=P.filter(function(x){return x.id==id})[0];
 var sz=document.getElementById("sizes");if(!sz||!p)return;
 sz.onclick=function(e){var b=e.target.closest("button");if(!b)return;size=b.dataset.s;
  [].forEach.call(sz.children,function(x){x.setAttribute("aria-pressed",x===b)});document.getElementById("szl").textContent=size;upd()};
 document.getElementById("mn").onclick=function(){q=Math.max(1,q-1);document.getElementById("q").textContent=q;upd()};
 document.getElementById("pl").onclick=function(){q=Math.min(10,q+1);document.getElementById("q").textContent=q;upd()};
 function msg(){return "Hello Make Fashion Today, I want to order:\n"+p.name+"\nSize: "+size+"\nQuantity: "+q+"\nTotal: "+rs(p.price*q)+"\nPlease confirm my order."}
 function upd(){document.getElementById("mail").href="mailto:"+EMAIL+"?subject="+encodeURIComponent("Order: "+p.name)+"&body="+encodeURIComponent(size?msg():"")}
 document.getElementById("ord").onclick=function(){if(!size){toast("Please choose a waist size first");return}
  window.open("https://wa.me/"+PHONE+"?text="+encodeURIComponent(msg()),"_blank")};
 document.getElementById("mail").onclick=function(e){if(!size){e.preventDefault();toast("Please choose a waist size first")}};
 upd();
}

function route(){
 var h=(location.hash||"#home").slice(1),m=h.match(/^product-(\d+)$/),page=m?"product":h;
 if(!pages[page]){page="home"}
 app.innerHTML=pages[page](m?m[1]:null);
 document.title=(m?P.filter(function(x){return x.id==m[1]})[0].name+" – ":"")+"Make Fashion Today";
 [].forEach.call(document.querySelectorAll("#links a"),function(a){a.classList.toggle("on",a.dataset.p===(m?"shop":page))});
 document.getElementById("links").classList.remove("open");
 window.scrollTo(0,0);
 if(m)wire(m[1]);
 var cf=document.getElementById("cf");
 if(cf)cf.onsubmit=function(e){e.preventDefault();var f=new FormData(cf);
  window.open("https://wa.me/"+PHONE+"?text="+encodeURIComponent("Hello, I am "+f.get("n")+" ("+f.get("p")+").\n"+f.get("m")),"_blank")};
}
document.getElementById("menu").onclick=function(){var l=document.getElementById("links"),o=l.classList.toggle("open");this.setAttribute("aria-expanded",o)};
window.addEventListener("hashchange",route);route();

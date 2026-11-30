module.exports = {
easy: [
{ t: "Պիտակներ մեկ տողում", x: "Ստեղծիր պիտակներ, որոնք կանգնած են կողք կողքի (`inline-block`)։",
  css: `.tag { display: inline-block; margin: 4px; padding: 8px 14px; color: white; background-color: #ff9933; border-radius: 16px; }`,
  html: `<div class="tag">#HTML</div>
<div class="tag">#CSS</div>
<div class="tag">#JS</div>
<div class="tag">#React</div>` },
{ t: "Լրացրու display-ը", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ քառակուսիները կանգնեն կողք կողքի, իսկ գաղտնի տուփը չերևա։",
  code: `.sq { display: ___; width: 80px; height: 80px; margin: 6px; background-color: #3399ff; }
.secret { display: ___; }`,
  css: `.sq { display: inline-block; width: 80px; height: 80px; margin: 6px; background-color: #3399ff; }
.secret { display: none; }`,
  html: `<div class="sq"></div><div class="sq"></div><div class="sq"></div>
<div class="secret">Գաղտնի տեքստ</div>` },
{ t: "Հղումները դարձրու կոճակ", x: "Հղումները դարձրու `inline-block` կոճակներ՝ padding-ով և hover-ով։",
  css: `.link { display: inline-block; margin: 6px; padding: 12px 20px; color: white; background-color: #43a047; border-radius: 10px; transition: background-color 0.3s; }
.link:hover { background-color: #2e7d32; }`,
  html: `<a class="link" href="https://www.google.com">Որոնում</a>
<a class="link" href="https://www.youtube.com">Տեսանյութեր</a>` },
{ t: "Քանի՞ տուփ կերևա", kind: "Գուշակիր արդյունքը", x: "Առանց բացելու ասա՝ քանի տուփ կերևա, և որոնք կլինեն նույն տողում։",
  code: `.a { display: inline-block; width: 50px; height: 50px; background: red; }
.b { display: block; width: 50px; height: 50px; background: blue; }
.c { display: none; }
<div class="a"></div><div class="a"></div><div class="b"></div><div class="c"></div><div class="a"></div>` }
],
medium: [
{ t: "Ֆոտոալբոմ", x: "Ստեղծիր ֆոտոալբոմ՝ նկարների քարտեր `inline-block`-ով։ Hover-ի ժամանակ քարտը մգանում է (`opacity`)։",
  css: `.photo { display: inline-block; width: 160px; margin: 8px; padding: 8px; text-align: center; background-color: white; border: 1px solid #dddddd; border-radius: 10px; transition: opacity 0.3s; }
.photo:hover { opacity: 0.6; }
.pic { width: 140px; }`,
  html: `<div class="photo"><img class="pic" src="@/mountain.svg" alt="Լեռ"><div>Արագած</div></div>
<div class="photo"><img class="pic" src="@/sea.svg" alt="Լիճ"><div>Սևան</div></div>
<div class="photo"><img class="pic" src="@/forest.svg" alt="Անտառ"><div>Դիլիջան</div></div>
<div class="photo"><img class="pic" src="@/city.svg" alt="Քաղաք"><div>Երևան</div></div>` },
{ t: "Ուղղիր մենյուն", kind: "Գտիր սխալը", x: "Մենյուի կետերը պետք է կողք կողքի լինեն, իսկ գովազդը՝ թաքնված։ Գտիր 4 սխալը։",
  code: `.item { display: inline block; padding: 10px; background-color: #333333; color: white; }
.item:hover { background-color: #ff9933 }
.ad { display: hidden; }
.items { margin: 4px; }`,
  css: `.item { display: inline-block; margin: 4px; padding: 10px 16px; background-color: #333333; color: white; }
.item:hover { background-color: #ff9933; }
.ad { display: none; }`,
  html: `<div class="item">Գլխավոր</div><div class="item">Խաղեր</div><div class="item">Կապ</div>
<div class="ad">ԳՈՎԱԶԴ</div>` }
],
extra: [
{ kind: "Պիքսել արտ", t: "Պիքսելային սունկ", x: "`inline-block` քառակուսիներից ստեղծիր սունկ (կարմիր գլխարկ սպիտակ կետերով և բաց ոտք)։ Ամեն տողը առանձին `div`։",
  css: `.row { height: 30px; }
.r { display: inline-block; width: 30px; height: 30px; background-color: #e53935; }
.w { display: inline-block; width: 30px; height: 30px; background-color: white; }
.s { display: inline-block; width: 30px; height: 30px; background-color: #ffe0b2; }
.e { display: inline-block; width: 30px; height: 30px; }`,
  html: `<div class="row"><div class="e"></div><div class="r"></div><div class="r"></div><div class="r"></div><div class="r"></div><div class="e"></div></div>
<div class="row"><div class="r"></div><div class="w"></div><div class="r"></div><div class="r"></div><div class="w"></div><div class="r"></div></div>
<div class="row"><div class="r"></div><div class="r"></div><div class="r"></div><div class="r"></div><div class="r"></div><div class="r"></div></div>
<div class="row"><div class="e"></div><div class="e"></div><div class="s"></div><div class="s"></div><div class="e"></div><div class="e"></div></div>
<div class="row"><div class="e"></div><div class="e"></div><div class="s"></div><div class="s"></div><div class="e"></div><div class="e"></div></div>` }
]};

module.exports = {
easy: [
{ t: "Լուսացույցի գույներ", x: "Ստեղծիր 3 տուփ՝ կարմիր, դեղին, կանաչ։ Ամեն մեկը 100×100։",
  css: `.red { width: 100px; height: 100px; background-color: red; }
.yellow { width: 100px; height: 100px; background-color: gold; }
.green { width: 100px; height: 100px; background-color: green; }`,
  html: `<div class="red"></div>
<div class="yellow"></div>
<div class="green"></div>` },
{ t: "Լրացրու CSS-ը", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ վերնագիրը լինի կապույտ և կենտրոնում, իսկ տուփը՝ նարնջագույն։",
  code: `.title { ___: blue; text-align: ___; }
.box { width: 200px; ___: 80px; background-color: ___; }`,
  css: `.title { color: blue; text-align: center; }
.box { width: 200px; height: 80px; background-color: orange; }`,
  html: `<h1 class="title">Բարև CSS</h1>
<div class="box"></div>` },
{ t: "id և class", x: "Վերնագիրը ոճավորիր `#main` id-ով, իսկ պարբերությունները՝ `.text` class-ով։",
  css: `#main { color: white; background-color: #3399ff; text-align: center; }
.text { color: #ff9933; font-size: 22px; }`,
  html: `<h1 id="main">Իմ կայքը</h1>
<p class="text">Սա առաջին պարբերությունն է։</p>
<p class="text">Սա երկրորդն է։</p>` },
{ t: "Ո՞ր գույնը կլինի", kind: "Գուշակիր արդյունքը", x: "Առանց բացելու ասա՝ ինչ գույնի և չափի կլինեն 3 պարբերությունները։",
  code: `<style>
.big { font-size: 40px; }
.red { color: red; }
#me { color: green; }
</style>
<p class="big">Ա</p>
<p class="red">Բ</p>
<p id="me" class="big">Գ</p>` }
],
medium: [
{ t: "Ֆրանսիայի և Իտալիայի դրոշ", x: "Ստեղծիր երկու դրոշ՝ ամեն գոտին առանձին `div` (դրոշները իրար տակ, գոտիները իրար տակ)։",
  css: `.title { text-align: center; color: #333333; }
.blue { width: 300px; height: 40px; background-color: #0055a4; }
.white { width: 300px; height: 40px; background-color: #eeeeee; }
.red { width: 300px; height: 40px; background-color: #ef4135; }
.green { width: 300px; height: 40px; background-color: #009246; }`,
  html: `<h2 class="title">Ֆրանսիա</h2>
<div class="blue"></div>
<div class="white"></div>
<div class="red"></div>
<h2 class="title">Իտալիա</h2>
<div class="green"></div>
<div class="white"></div>
<div class="red"></div>` },
{ t: "Ձևափոխիր գույները", kind: "Ձևափոխիր", x: "Այս կոդի CSS-ը փոխիր այնպես, որ էջը նմանվի ներքևի օրինակին։",
  code: `.head { color: black; }
.box { width: 100px; height: 100px; background-color: gray; }
.note { font-size: 12px; }`,
  css: `.head { color: white; background-color: #ff9933; text-align: center; font-size: 40px; }
.box { width: 400px; height: 60px; background-color: #3399ff; }
.note { font-size: 24px; color: #3399ff; text-align: right; }`,
  html: `<h1 class="head">Ամառային ճամբար</h1>
<div class="box"></div>
<p class="note">Սկսվում է հունիսի 1-ին</p>` }
],
extra: [
{ kind: "Պիքսել արտ", t: "Աստիճաններ", x: "Ստեղծիր գունավոր աստիճաններ՝ 5 տուփ, ամեն հաջորդը 60px-ով ավելի լայն։ Հետո ստեղծիր քո ծիածանը։",
  css: `.s1 { width: 60px; height: 40px; background-color: #e53935; }
.s2 { width: 120px; height: 40px; background-color: #fb8c00; }
.s3 { width: 180px; height: 40px; background-color: #fdd835; }
.s4 { width: 240px; height: 40px; background-color: #43a047; }
.s5 { width: 300px; height: 40px; background-color: #1e88e5; }`,
  html: `<div class="s1"></div>
<div class="s2"></div>
<div class="s3"></div>
<div class="s4"></div>
<div class="s5"></div>` }
]};

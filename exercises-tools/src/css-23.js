module.exports = {
easy: [
{ t: "Overflow քարտ", x: "Քարտ 120px բարձրությամբ, որի երկար տեքստը ոլորվում է։",
  css: `.card { width: 260px; height: 120px; padding: 12px; background-color: #f3e5f5; border-radius: 12px; overflow: auto; }`,
  html: `<div class="card">Սա շատ երկար պատմություն է մի փոքրիկ կատվի մասին, որը ամեն օր գնում էր դպրոց և սովորում ծրագրավորում։ Մի օր նա գրեց իր առաջին կայքը և բոլորը զարմացան։ Վերջ։</div>` },
{ t: "Media գույն", x: "600px-ից նեղ էկրանում էջի տուփը դառնում է կանաչ։",
  css: `.box { padding: 30px; color: white; text-align: center; background-color: #1e88e5; }
@media (max-width: 600px) { .box { background-color: #43a047; } }`,
  html: `<div class="box">Փոխիր պատուհանի չափը</div>` },
{ t: "Fixed կոճակ", x: "Էջի ներքևի աջ անկյունում ամրացված կլոր «↑» կոճակ։",
  css: `.up { position: fixed; bottom: 16px; right: 16px; width: 50px; height: 50px; color: white; font-size: 24px; background-color: #ff9933; border-radius: 25px; display: flex; justify-content: center; align-items: center; }`,
  html: `<h2>Երկար էջ</h2>
<div class="up">↑</div>` },
{ t: "Տոկոսային քայլերով անիմացիա", x: "Տուփը շարժվում է քառակուսու շուրջը՝ 4 քայլով (`0%`, `25%`, `50%`, `75%`, `100%`)։",
  css: `.area { position: relative; width: 260px; height: 200px; background-color: #eeeeee; }
.box { position: absolute; top: 0px; left: 0px; width: 40px; height: 40px; background-color: #e53935; animation: around 4s infinite; }
@keyframes around { 0% { transform: translate(0px, 0px); } 25% { transform: translate(220px, 0px); } 50% { transform: translate(220px, 160px); } 75% { transform: translate(0px, 160px); } 100% { transform: translate(0px, 0px); } }`,
  html: `<div class="area"><div class="box"></div></div>` },
{ t: "Մեկ տողում տեքստ", x: "Երկար վերնագիրը մնում է մեկ տողում (`nowrap`), իսկ կտրվածը թաքնվում է (`overflow: hidden`)։",
  css: `.title { width: 220px; padding: 8px; background-color: #fff3e0; white-space: nowrap; overflow: hidden; }`,
  html: `<div class="title">Շատ շատ շատ երկար վերնագիր, որը չի տեղավորվում</div>` },
{ t: "Հարմարվող տառաչափ", x: "Լայն էկրանում վերնագիրը 50px է, 800px-ից նեղում՝ 34px, 500px-ից նեղում՝ 22px։",
  css: `.title { font-size: 50px; color: #6a1b9a; }
@media (max-width: 800px) { .title { font-size: 34px; } }
@media (max-width: 500px) { .title { font-size: 22px; } }`,
  html: `<h1 class="title">Ես փոխվում եմ</h1>` }
],
medium: [
{ t: "Լրիվ կայք", x: "Վերնամաս, անիմացիոն գլխավոր մաս, քարտեր և ներքնամաս։ Հեռախոսում քարտերը սյունով, մենյուն թաքնված։",
  css: `html { scroll-behavior: smooth; }
.head { padding: 14px; color: white; background-color: #00796b; display: flex; justify-content: space-between; align-items: center; }
.menu { display: flex; }
.item { margin-left: 14px; }
.hero { padding: 30px; text-align: center; background-color: #e0f2f1; }
.pic { width: 110px; animation: sway 2s infinite alternate; }
.cards { padding: 16px; display: flex; justify-content: space-around; }
.card { width: 170px; padding: 14px; text-align: center; background-color: white; border: 2px solid #b2dfdb; border-radius: 14px; box-sizing: border-box; transition: transform 0.3s; }
.card:hover { transform: translateY(-6px); }
.foot { padding: 12px; color: white; text-align: center; background-color: #004d40; }
@keyframes sway { from { transform: rotate(-6deg); } to { transform: rotate(6deg); } }
@media (max-width: 650px) { .menu { display: none; } .cards { flex-direction: column; align-items: center; } .card { margin-bottom: 10px; } }`,
  html: `<div class="head"><h2>🌲 Անտառ</h2><div class="menu"><div class="item">Կենդանիներ</div><div class="item">Ծառեր</div></div></div>
<div class="hero"><img class="pic" src="@/tree.svg" alt=""><h1>Բարի գալուստ անտառ</h1></div>
<div class="cards">
  <div class="card"><h4>🦊 Աղվես</h4></div>
  <div class="card"><h4>🦉 Բու</h4></div>
  <div class="card"><h4>🐻 Արջ</h4></div>
</div>
<div class="foot">© Անտառի ընկերներ</div>` },
{ t: "Լրացրու վերջնական կոդը", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները։",
  code: `___ { scroll-behavior: smooth; }
.box { overflow: ___; animation: pulse 1s ___ alternate; }
@keyframes pulse { from { transform: scale(1); } to { transform: ___(1.1); } }
@media (___: 600px) { .box { display: ___; } }`,
  css: `html { scroll-behavior: smooth; }
.box { width: 200px; height: 80px; margin: 20px; background-color: #ff9933; border-radius: 12px; overflow: hidden; animation: pulse 1s infinite alternate; }
@keyframes pulse { from { transform: scale(1); } to { transform: scale(1.1); } }
@media (max-width: 600px) { .box { display: none; } }`,
  html: `<div class="box"></div>` },
{ t: "Ի՞նչ կերևա հեռախոսում", kind: "Գուշակիր արդյունքը", x: "Էկրանը 400px է։ Նկարագրիր՝ ինչ կերևա և ինչպես կդասավորվի։",
  code: `.row { display: flex; }
.side { width: 200px; }
@media (max-width: 500px) {
  .row { flex-direction: column-reverse; }
  .side { display: none; }
}
<div class="row"><div class="main">Ա</div><div class="side">Բ</div><div class="main">Գ</div></div>` }
],
extra: [
{ kind: "Արագության մրցույթ", minutes: 15, t: "CSS-ի վերջնական մրցույթ", x: "Ո՞վ կստեղծի ամենաարագը։ Մի էջ, որտեղ կան՝ flex, position, transform, transition, animation, overflow և @media։ Ներքևում օրինակ է։",
  css: `.wrap { position: relative; height: 180px; padding: 16px; background-color: #ede7f6; display: flex; justify-content: space-around; align-items: center; overflow: hidden; }
.spin { width: 80px; animation: s 3s infinite linear; }
.grow { width: 80px; height: 80px; background-color: #7e57c2; border-radius: 16px; transition: transform 0.3s; }
.grow:hover { transform: scale(1.3); }
.tag { position: absolute; top: 8px; right: 8px; padding: 4px 8px; color: white; background-color: #e53935; border-radius: 8px; }
@keyframes s { to { transform: rotate(360deg); } }
@media (max-width: 600px) { .wrap { flex-direction: column; height: 280px; } }`,
  html: `<div class="wrap"><div class="tag">CSS</div><img class="spin" src="@/star.svg" alt=""><div class="grow"></div></div>` },
{ kind: "Ազատ թեմա", t: "Իմ CSS պորտֆոլիոն", x: "Ստեղծիր քո պորտֆոլիո կայքը, որտեղ ցույց ես տալիս քո լավագույն CSS աշխատանքները։ Պետք է լավ երևա և՛ համակարգչում, և՛ հեռախոսում։" }
]};

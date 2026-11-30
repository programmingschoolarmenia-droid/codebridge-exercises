const f = require("./_final.js");
const polish = `.card { transition: transform 0.3s, box-shadow 0.3s; }
.card:hover { transform: translate(0, -8px); box-shadow: 0 12px 26px gray; }
.hero-title { animation: come 1s; }
.hero-btn { transition: transform 0.3s; }
.hero-btn:hover { transform: scale(1.1); }
.up { position: fixed; right: 20px; bottom: 20px; width: 54px; height: 54px; color: white; background-color: #3399ff; border-radius: 27px; box-shadow: 0 4px 12px gray; text-decoration: none; display: flex; justify-content: center; align-items: center; z-index: 6; }
@keyframes come {
  from { opacity: 0; transform: translate(-60px, 0); }
  to { opacity: 1; transform: translate(0, 0); }
}`;
const phone = `@media (max-width: 600px) {
  .head { flex-direction: column; }
  .link { margin: 6px 10px 0; }
  .hero { height: 300px; }
  .hero-pic { top: -40px; width: 620px; }
  .hero-text { top: 24px; left: 20px; }
  .hero-title { font-size: 36px; }
  .field { width: 280px; }
  .send { width: 280px; }
}`;
module.exports = {
easy: [
{ t: "Քայլ 11. Կենդանի քարտեր", x: "Մկնիկի տակ քարտը բարձրանում է, ստվերը մեծանում է։",
  css: `${f.places}
.card { transition: transform 0.3s, box-shadow 0.3s; }
.card:hover { transform: translate(0, -8px); box-shadow: 0 12px 26px gray; }`,
  html: f.placesHtml },
{ t: "Քայլ 12. Վերնագրի անիմացիա", x: "Էջը բացելիս վերնագիրը սահում է ձախից։ Թարմացրու էջը և տես։",
  css: `${f.hero}
.hero-title { animation: come 1s; }
@keyframes come {
  from { opacity: 0; transform: translate(-60px, 0); }
  to { opacity: 1; transform: translate(0, 0); }
}`,
  html: f.heroHtml },
{ t: "Քայլ 13. Վերև կոճակ", x: "Ստեղծիր ֆիքսված կոճակ։ Սեղմելիս էջը սահուն գնում է վերև։",
  scrollH: 340,
  css: `html { scroll-behavior: smooth; }
.top { height: 120px; padding: 20px; font-size: 26px; background-color: #d7ecff; }
.long { height: 900px; padding: 20px; font-size: 26px; background-color: #eeeeee; }
.up { position: fixed; right: 20px; bottom: 20px; width: 54px; height: 54px; color: white; background-color: #3399ff; border-radius: 27px; box-shadow: 0 4px 12px gray; text-decoration: none; display: flex; justify-content: center; align-items: center; }`,
  html: `<div class="top" id="start">Սկիզբ</div>
<div class="long">Ոլորիր ներքև և սեղմիր կոճակը</div>
<a class="up" href="#start">↑</a>` },
{ t: "Քայլ 14. Պտտվող լոգո", x: "Ավելացրու փոքր լոգո։ Մկնիկը տանելիս այն պտտվում է ամբողջ շրջան։",
  css: `.head { padding: 14px 28px; background-color: white; box-shadow: 0 2px 10px lightgray; font-family: Arial, sans-serif; display: flex; align-items: center; }
.pic { width: 54px; margin-right: 12px; border-radius: 12px; transition: transform 0.8s; }
.pic:hover { transform: rotate(360deg); }
.logo { font-size: 24px; font-weight: bold; color: #3399ff; }`,
  html: `<div class="head">
  <img class="pic" src="@/sun.svg" alt="Լոգո">
  <div class="logo">Արկածների ակումբ</div>
</div>` }
],
medium: [
{ t: "Քայլ 15. Վերջնական կայքը", x: "Միացրու բոլոր մասերը։ Պատրաստ է քո առաջին ամբողջական կայքը։ Ստուգիր և՛ համակարգչում, և՛ հեռախոսում։",
  scrollH: 560,
  css: `html { scroll-behavior: smooth; }
${f.head}
${f.hero}
${f.places}
${f.team}
${f.contact}
${f.foot}
${polish}
${phone}`,
  html: `<div id="start"></div>
${f.headHtml}
${f.heroHtml}
${f.placesHtml}
${f.teamHtml}
${f.contactHtml}
${f.footHtml}
<a class="up" href="#start">↑</a>` },
{ t: "Քո գույներով", x: "Փոխիր վերջնական կայքի գույները, նկարները և տեքստերը։ Դարձրու այն քո կայքը։ Այստեղ օրինակ է՝ մուգ տարբերակով։",
  css: `.head { padding: 14px 28px; color: white; background-color: #1b1f25; font-family: Arial, sans-serif; display: flex; justify-content: space-between; align-items: center; }
.logo { font-size: 24px; font-weight: bold; color: #ff9933; }
.hero { padding: 50px 20px; color: white; background-color: #26305c; font-family: Arial, sans-serif; text-align: center; animation: come 1s; }
.cards { padding: 20px; background-color: #1b1f25; display: flex; flex-wrap: wrap; justify-content: center; }
.card { width: 240px; margin: 10px; padding: 16px; color: white; background-color: #26305c; border-radius: 14px; box-sizing: border-box; font-family: Arial, sans-serif; text-align: center; transition: transform 0.3s; }
.card:hover { transform: scale(1.06); }
.pic { width: 110px; border-radius: 12px; }
@keyframes come {
  from { opacity: 0; }
  to { opacity: 1; }
}`,
  html: `<div class="head"><div class="logo">Տիեզերական ակումբ</div><div>Մուտք</div></div>
<div class="hero"><h1>Գնանք աստղերի մոտ</h1></div>
<div class="cards">
  <div class="card"><img class="pic" src="@/planet.svg" alt="Մոլորակ"><h3>Մոլորակներ</h3></div>
  <div class="card"><img class="pic" src="@/rocket.svg" alt="Հրթիռ"><h3>Հրթիռներ</h3></div>
  <div class="card"><img class="pic" src="@/moon.svg" alt="Լուսին"><h3>Լուսին</h3></div>
</div>` }
],
extra: [
{ kind: "Ազատ թեմա", t: "Իմ վերջնական կայքը", x: "Ստեղծիր քո սեփական կայքը քո թեմայով։ Պետք է լինի՝ վերնամաս, գլխավոր նկար, քարտեր, հովեր, անիմացիա, ձև և հեռախոսի տարբերակ։ Ներկայացրու այն դասարանին։" }
]};

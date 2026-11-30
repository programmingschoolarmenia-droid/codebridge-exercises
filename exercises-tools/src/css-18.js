const f = require("./_final.js");
module.exports = {
easy: [
{ t: "Քայլ 4. Վայրեր", x: "Ստեղծիր վայրերի բաժինը։ Քարտերի նկարները չեն դուրս գալիս կլոր անկյուններից։",
  css: f.places, html: f.placesHtml },
{ t: "Քայլ 5. Թիմ", x: "Ստեղծիր թիմի բաժինը՝ կլոր նկարներով։",
  css: `.section-title { margin: 0 0 22px; font-size: 34px; color: #3399ff; }
${f.team}`, html: f.teamHtml },
{ t: "Քայլ 6. Կապ", x: "Ստեղծիր կապի բաժինը։ Բոլոր դաշտերը նույն լայնությունն ունեն։",
  css: `.section-title { margin: 0 0 22px; font-size: 34px; color: #3399ff; }
${f.contact}`, html: f.contactHtml },
{ t: "Քայլ 7. Ներքնամաս", x: "Ստեղծիր կայքի ներքնամասը՝ հղումներով։",
  css: `.foot { padding: 26px; color: white; background-color: #1b1f25; font-family: Arial, sans-serif; text-align: center; }
.links { margin-bottom: 10px; }
.link { margin: 0 10px; color: #ff9933; text-decoration: none; }
.link:hover { text-decoration: underline; }`,
  html: `<div class="foot">
  <div class="links">
    <a class="link" href="https://www.google.com">Վայրեր</a>
    <a class="link" href="https://www.google.com">Թիմ</a>
    <a class="link" href="https://www.google.com">Կապ</a>
  </div>
  Արկածների ակումբ, Երևան
</div>` }
],
medium: [
{ t: "Թվեր", x: "Ստեղծիր թվերի այս բաժինը։ Ավելացրու այն կայքին՝ գլխավոր նկարից հետո։",
  css: `.numbers { padding: 26px; color: white; background-color: #3399ff; font-family: Arial, sans-serif; display: flex; flex-wrap: wrap; justify-content: space-around; }
.item { margin: 10px; display: flex; flex-direction: column; align-items: center; }
.num { font-size: 44px; font-weight: bold; }`,
  html: `<div class="numbers">
  <div class="item"><div class="num">25</div><div>Արկած</div></div>
  <div class="item"><div class="num">300</div><div>Ընկեր</div></div>
  <div class="item"><div class="num">12</div><div>Վայր</div></div>
</div>` },
{ t: "Քայլ 8. Ամբողջ կայքը", x: "Միացրու բոլոր մասերը մեկ կայքում։ Հղումները պետք է սահուն տանեն իրենց բաժինները։",
  scrollH: 560,
  css: `html { scroll-behavior: smooth; }
${f.head}
${f.hero}
${f.places}
${f.team}
${f.contact}
${f.foot}`,
  html: `${f.headHtml}
${f.heroHtml}
${f.placesHtml}
${f.teamHtml}
${f.contactHtml}
${f.footHtml}` }
],
extra: [
{ kind: "Ազատ թեմա", t: "Իմ կայքի պլանը", x: "Ընտրիր քո վերջնական կայքի թեման։ Ստեղծիր վերնամաս, գլխավոր նկար և 3 քարտ քո թեմայով։" }
]};

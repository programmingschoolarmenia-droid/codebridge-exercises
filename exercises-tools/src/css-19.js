const f = require("./_final.js");
const site = `html { scroll-behavior: smooth; }
${f.head}
${f.hero}
${f.places}
${f.team}
${f.contact}
${f.foot}
@media (max-width: 600px) {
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
{ t: "Փոխվող գույն", x: "Փոքր էկրանին ֆոնը փոխվում է։ Սեղմիր «Հեռախոս» կոճակը և տես։ Օգտագործիր `@media`։",
  css: `.box { height: 240px; color: white; font-size: 34px; text-align: center; background-color: #3399ff; }
@media (max-width: 600px) {
  .box { background-color: #ff9933; }
}`,
  html: `<div class="box">Իմ գույնը փոխվում է</div>` },
{ t: "Փոքրացող վերնագիր", x: "Հեռախոսում վերնագիրը պետք է փոքր լինի։",
  css: `.title { color: #3399ff; font-size: 70px; text-align: center; }
@media (max-width: 600px) {
  .title { font-size: 34px; }
}`,
  html: `<h1 class="title">Բարի գալուստ</h1>` },
{ t: "Տողից սյուն", x: "Համակարգչում տուփերը կողք կողքի են, հեռախոսում՝ իրար տակ։",
  css: `.row { display: flex; justify-content: center; }
.box { width: 170px; height: 130px; margin: 8px; background-color: #ff9933; border-radius: 12px; }
@media (max-width: 600px) {
  .row { flex-direction: column; align-items: center; }
}`,
  html: `<div class="row">
  <div class="box"></div>
  <div class="box"></div>
  <div class="box"></div>
</div>` },
{ t: "Թաքնվող մաս", x: "Հեռախոսում կողային տուփը թաքնվում է։ Օգտագործիր `display: none`։",
  css: `.page { display: flex; }
.main { width: 340px; margin: 8px; padding: 30px; background-color: #d7ecff; border-radius: 10px; box-sizing: border-box; }
.side { width: 240px; margin: 8px; padding: 30px; background-color: #ffe9d1; border-radius: 10px; box-sizing: border-box; }
@media (max-width: 600px) {
  .side { display: none; }
}`,
  html: `<div class="page">
  <div class="main">Գլխավոր տեքստ</div>
  <div class="side">Գովազդ</div>
</div>` }
],
medium: [
{ t: "Քայլ 9. Հարմարեցված վերնամաս", x: "Հեռախոսում վերնամասի մասերը իրար տակ են, իսկ գլխավոր նկարի վերնագիրը՝ փոքր։",
  css: `${f.head}
${f.hero}
@media (max-width: 600px) {
  .head { flex-direction: column; }
  .link { margin: 6px 10px 0; }
  .hero { height: 300px; }
  .hero-pic { top: -40px; width: 620px; }
  .hero-text { top: 24px; left: 20px; }
  .hero-title { font-size: 36px; }
}`,
  html: `${f.headHtml}
${f.heroHtml}` },
{ t: "Քայլ 10. Ամբողջ կայքը հեռախոսում", x: "Հարմարեցրու ամբողջ կայքը հեռախոսի համար։ Ոչինչ չպետք է դուրս գա էկրանից։",
  scrollH: 560,
  css: site,
  html: `${f.headHtml}
${f.heroHtml}
${f.placesHtml}
${f.teamHtml}
${f.contactHtml}
${f.footHtml}` }
],
extra: [
{ kind: "Արագության մրցույթ", minutes: 5, t: "3 չափս", x: "Ո՞վ կստեղծի ամենաարագը։ Տուփի գույնը փոխվում է 2 էկրանի չափսերում՝ 800-ից և 500-ից փոքր։",
  css: `.box { height: 200px; color: white; font-size: 30px; text-align: center; background-color: #3399ff; }
@media (max-width: 800px) {
  .box { background-color: #ff9933; }
}
@media (max-width: 500px) {
  .box { background-color: #e0405a; }
}`,
  html: `<div class="box">Փոխիր չափսը</div>` }
]};

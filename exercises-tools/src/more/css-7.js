module.exports = {
easy: [
{ t: "Զառի հինգը", x: "Ստեղծիր զառի նիստ, որի մեջտեղում մեկ կետ է՝ `justify-content` և `align-items` center։",
  css: `.dice { width: 160px; height: 160px; background-color: white; border: 3px solid #333333; border-radius: 24px; display: flex; justify-content: center; align-items: center; }
.dot { width: 36px; height: 36px; background-color: #e53935; border-radius: 18px; }`,
  html: `<div class="dice"><div class="dot"></div></div>` },
{ t: "Լրացրու flex-ը", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ լոգոն լինի ձախում, կոճակը՝ աջում, երկուսն էլ ուղղահայաց կենտրոնում։",
  code: `.bar { padding: 14px; background-color: #3399ff; display: ___; justify-content: ___; ___: center; }`,
  css: `.bar { padding: 14px; color: white; background-color: #3399ff; display: flex; justify-content: space-between; align-items: center; }
.logo { font-size: 26px; }
.btn { padding: 8px 16px; color: #3399ff; background-color: white; border-radius: 8px; }`,
  html: `<div class="bar"><div class="logo">🚀 Կոդ</div><div class="btn">Մուտք</div></div>` },
{ t: "Հավասար տարածություն", x: "Ստեղծիր 4 կենդանիների նկար՝ `space-evenly`-ով։",
  css: `.row { padding: 16px; background-color: #e8f5e9; border-radius: 16px; display: flex; justify-content: space-evenly; align-items: center; }
.pic { width: 90px; }`,
  html: `<div class="row">
  <img class="pic" src="@/cat.svg" alt="Կատու">
  <img class="pic" src="@/dog.svg" alt="Շուն">
  <img class="pic" src="@/rabbit.svg" alt="Նապաստակ">
  <img class="pic" src="@/bird.svg" alt="Թռչուն">
</div>` },
{ t: "Ո՞ւր կգնան տուփերը", kind: "Գուշակիր արդյունքը", x: "Առանց բացելու նկարիր թղթի վրա՝ որտեղ կլինեն 3 տուփերը։",
  code: `.row { display: flex; justify-content: flex-end; align-items: flex-end; height: 200px; }
.box { width: 50px; height: 50px; }` }
],
medium: [
{ t: "Խաղի վահանակ", x: "Ստեղծիր խաղի վերևի վահանակ՝ ձախում կյանքեր, մեջտեղում հաշիվ, աջում դադարի կոճակ։",
  css: `.hud { padding: 12px 20px; color: white; background-color: #1b1f25; border-radius: 14px; display: flex; justify-content: space-between; align-items: center; }
.lives { font-size: 26px; }
.score { font-size: 32px; color: gold; }
.pause { width: 44px; height: 44px; background-color: #ff9933; border-radius: 22px; display: flex; justify-content: center; align-items: center; }`,
  html: `<div class="hud">
  <div class="lives">❤️❤️❤️</div>
  <div class="score">1250</div>
  <div class="pause">⏸</div>
</div>` },
{ t: "Ձևափոխիր վերնամասը", kind: "Ձևափոխիր", x: "Այս վերնամասի CSS-ը փոխիր flex-ով, որ ստացվի ներքևի օրինակը։",
  code: `.header { background-color: gray; }
.links { }`,
  css: `.header { padding: 16px 24px; color: white; background-color: #6a1b9a; display: flex; justify-content: space-between; align-items: center; }
.links { width: 300px; display: flex; justify-content: space-around; }`,
  html: `<div class="header">
  <h2>Իմ բլոգը</h2>
  <div class="links"><div>Գլխավոր</div><div>Գրառումներ</div><div>Կապ</div></div>
</div>` }
],
extra: [
{ kind: "Արագության մրցույթ", minutes: 5, t: "Վարկանիշ", x: "Ո՞վ կստեղծի ամենաարագը։ 5 աստղ մեկ տողում՝ կենտրոնում, տակը «4.8 / 5» կենտրոնում։",
  css: `.rating { padding: 20px; background-color: #fff8e1; border-radius: 16px; display: flex; justify-content: center; align-items: center; font-size: 40px; }
.score { padding: 10px; font-size: 24px; text-align: center; }`,
  html: `<div class="rating">⭐⭐⭐⭐⭐</div>
<div class="score">4.8 / 5</div>` }
]};

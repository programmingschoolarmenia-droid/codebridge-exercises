module.exports = {
easy: [
{ t: "Գրքի կազմ", x: "Ստեղծիր գրքի կազմ՝ վերնագիր, հեղինակ և ներքևում գիծ։",
  css: `.book { width: 240px; height: 320px; padding: 24px; color: white; background-color: #6a1b9a; border-radius: 6px 16px 16px 6px; box-shadow: 4px 6px 12px gray; }
.name { margin-top: 60px; font-size: 32px; text-align: center; }
.author { margin-top: 20px; padding-bottom: 10px; text-align: center; border-bottom: 2px solid gold; }`,
  html: `<div class="book">
  <div class="name">Կախարդական անտառ</div>
  <div class="author">Աննա Սարգսյան</div>
</div>` },
{ t: "Լրացրու հայտարարությունը", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ ստացվի ներքևի հայտարարությունը։",
  code: `.ad { width: 320px; ___: 20px; ___: 4px dashed red; ___: 14px; text-align: center; }
.big { font-size: ___; color: red; }`,
  css: `.ad { width: 320px; padding: 20px; border: 4px dashed red; border-radius: 14px; text-align: center; }
.big { font-size: 40px; color: red; }`,
  html: `<div class="ad">
  <div class="big">-50%</div>
  Բոլոր խաղալիքների վրա
</div>` },
{ t: "Կոճակների շարք", x: "Ստեղծիր 3 կոճակ իրար տակ՝ տարբեր գույներով, նույն չափերով։",
  css: `.ok { width: 200px; padding: 12px; margin-bottom: 10px; color: white; text-align: center; background-color: #43a047; border-radius: 10px; }
.warn { width: 200px; padding: 12px; margin-bottom: 10px; color: white; text-align: center; background-color: #ff9933; border-radius: 10px; }
.bad { width: 200px; padding: 12px; color: white; text-align: center; background-color: #e53935; border-radius: 10px; }`,
  html: `<div class="ok">Պահել</div>
<div class="warn">Խմբագրել</div>
<div class="bad">Ջնջել</div>` },
{ t: "Ո՞րն է ավելի բարձր", kind: "Գուշակիր արդյունքը", x: "Առանց բացելու ասա՝ որ տուփը ավելի բարձր կերևա էկրանին և քանի պիքսելով։",
  code: `.a { height: 100px; padding: 10px; border: 5px solid black; }
.b { height: 80px; padding: 20px; border: 10px solid black; }` }
],
medium: [
{ t: "Եղանակի քարտ", x: "Ստեղծիր եղանակի այս քարտը՝ նկար, ջերմաստիճան, քաղաք։",
  css: `.weather { width: 260px; padding: 20px; text-align: center; background-color: #e3f2fd; border-radius: 20px; box-shadow: 0 6px 14px lightgray; }
.icon { width: 100px; }
.temp { font-size: 56px; color: #1e88e5; }
.city { padding-top: 6px; font-size: 22px; color: #555555; border-top: 2px solid #90caf9; }`,
  html: `<div class="weather">
  <img class="icon" src="@/sun.svg" alt="Արև">
  <div class="temp">31°</div>
  <div class="city">Երևան</div>
</div>` },
{ t: "Ձևափոխիր ապրանքը", kind: "Ձևափոխիր", x: "Այս անգեղ քարտը դարձրու ներքևի օրինակի նման։",
  code: `.item { width: 300px; }
.pic { width: 300px; }
.price { color: black; }`,
  css: `.item { width: 220px; padding: 16px; text-align: center; background-color: white; border: 2px solid #eeeeee; border-radius: 16px; box-shadow: 0 4px 10px lightgray; }
.pic { width: 120px; }
.price { margin-top: 10px; padding: 8px; color: white; font-size: 22px; background-color: #ff9933; border-radius: 10px; }`,
  html: `<div class="item">
  <img class="pic" src="@/guitar.svg" alt="Կիթառ">
  <div>Կիթառ</div>
  <div class="price">15000 դրամ</div>
</div>` }
],
extra: [
{ kind: "Արագության մրցույթ", minutes: 6, t: "Վկայական", x: "Ո՞վ կստեղծի ամենաարագը։ Վկայական՝ կրկնակի շրջանակ, վերնագիր, անուն և ստորագրության գիծ։",
  css: `.cert { width: 460px; padding: 10px; border: 4px solid #b8860b; }
.inner { padding: 30px; text-align: center; border: 2px solid #b8860b; }
.title { font-size: 34px; color: #b8860b; }
.name { margin-top: 20px; font-size: 28px; }
.sign { width: 160px; margin-top: 30px; margin-left: 120px; padding-top: 6px; border-top: 2px solid #333333; }`,
  html: `<div class="cert">
  <div class="inner">
    <div class="title">Վկայական</div>
    <div class="name">Արամ Պետրոսյան</div>
    <div>CSS դասընթացը ավարտելու համար</div>
    <div class="sign">Ուսուցիչ</div>
  </div>
</div>` }
]};

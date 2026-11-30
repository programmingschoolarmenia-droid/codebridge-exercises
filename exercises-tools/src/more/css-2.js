module.exports = {
easy: [
{ t: "Կլոր կոճակներ", x: "Ստեղծիր 3 կլոր տուփ (`border-radius`) տարբեր գույներով, իրարից 20px հեռու։",
  css: `.a { width: 90px; height: 90px; margin-bottom: 20px; background-color: #3399ff; border-radius: 45px; }
.b { width: 90px; height: 90px; margin-bottom: 20px; background-color: #ff9933; border-radius: 45px; }
.c { width: 90px; height: 90px; background-color: #43a047; border-radius: 45px; }`,
  html: `<div class="a"></div>
<div class="b"></div>
<div class="c"></div>` },
{ t: "Լրացրու ստվերը", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ քարտը ունենա կլոր անկյուններ, ստվեր և վերևից 30px հեռավորություն։",
  code: `.card { width: 260px; height: 140px; background-color: white;
  ___: 16px;
  ___: 0 6px 16px gray;
  ___: 30px; }`,
  css: `.card { width: 260px; height: 140px; background-color: white; border-radius: 16px; box-shadow: 0 6px 16px gray; margin-top: 30px; margin-left: 30px; }`,
  html: `<div class="card"></div>` },
{ t: "Պատուհան", x: "Ստեղծիր պատուհան՝ մեծ տուփի մեջ 2 կապույտ ապակի։",
  css: `.frame { width: 260px; height: 260px; background-color: #8d6e63; border-radius: 10px; }
.glass { width: 220px; height: 100px; margin-left: 20px; margin-top: 20px; background-color: #81d4fa; border-radius: 6px; }`,
  html: `<div class="frame">
  <div class="glass"></div>
  <div class="glass"></div>
</div>` },
{ t: "Margin թե ոչ", kind: "Գուշակիր արդյունքը", x: "Առանց բացելու ասա՝ երկու տուփերի միջև քանի պիքսել տարածություն կլինի։",
  code: `.one { height: 50px; background: red; margin-bottom: 30px; }
.two { height: 50px; background: blue; margin-top: 10px; }` }
],
medium: [
{ t: "Հեռախոս", x: "Ստեղծիր հեռախոս՝ սև կլոր մարմին, ներսում կապույտ էկրան և ներքևում կլոր կոճակ։",
  css: `.phone { width: 200px; height: 380px; background-color: #222222; border-radius: 30px; box-shadow: 0 10px 20px gray; }
.screen { width: 170px; height: 290px; margin-left: 15px; margin-top: 30px; background-color: #3399ff; border-radius: 10px; }
.home { width: 36px; height: 36px; margin-left: 82px; margin-top: 10px; background-color: #555555; border-radius: 18px; }`,
  html: `<div class="phone">
  <div class="screen"></div>
  <div class="home"></div>
</div>` },
{ t: "Ձևափոխիր քարտը", kind: "Ձևափոխիր", x: "Այս քարտը փոխիր, որ նմանվի ներքևի օրինակին՝ կլոր անկյուններ, ստվեր, ներսի տուփը՝ հեռացված։",
  code: `.card { width: 300px; height: 200px; background-color: lightgray; }
.inner { width: 300px; height: 60px; background-color: gray; }`,
  css: `.card { width: 300px; height: 200px; margin-left: 20px; margin-top: 20px; background-color: white; border-radius: 20px; box-shadow: 0 8px 20px gray; }
.inner { width: 260px; height: 60px; margin-left: 20px; margin-top: 20px; background-color: #ff9933; border-radius: 12px; }`,
  html: `<div class="card">
  <div class="inner"></div>
</div>` }
],
extra: [
{ kind: "Արագության մրցույթ", minutes: 5, t: "Ձնեմարդու մարմին", x: "Ո՞վ կստեղծի ամենաարագը։ 3 կլոր սպիտակ տուփ իրար տակ՝ ստվերով, ներքևինը ամենամեծը։",
  css: `.head { width: 80px; height: 80px; margin-left: 60px; background-color: white; border-radius: 40px; box-shadow: 0 2px 8px gray; }
.body { width: 130px; height: 130px; margin-left: 35px; background-color: white; border-radius: 65px; box-shadow: 0 2px 8px gray; }
.legs { width: 200px; height: 200px; background-color: white; border-radius: 100px; box-shadow: 0 2px 8px gray; }`,
  html: `<div class="head"></div>
<div class="body"></div>
<div class="legs"></div>` }
]};

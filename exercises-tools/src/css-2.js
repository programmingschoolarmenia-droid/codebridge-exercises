module.exports = {
easy: [
{ t: "Հեռու հեռու", x: "Ստեղծիր այս տուփերը։ Նրանց միջև տարածությունը `margin` է։",
  css: `.box { width: 300px; height: 70px; margin: 16px; background-color: #3399ff; }
.box2 { width: 300px; height: 70px; margin: 16px; background-color: #ff9933; }`,
  html: `<div class="box"></div>
<div class="box2"></div>
<div class="box"></div>` },
{ t: "Կլոր անկյուններ", x: "Ստեղծիր այս 4 պատկերները։ Տարբերությունը միայն `border-radius`-ն է։",
  css: `.a { width: 160px; height: 100px; margin: 10px; background-color: #3399ff; }
.b { width: 160px; height: 100px; margin: 10px; background-color: #3399ff; border-radius: 12px; }
.c { width: 160px; height: 100px; margin: 10px; background-color: #3399ff; border-radius: 40px; }
.d { width: 100px; height: 100px; margin: 10px; background-color: #ff9933; border-radius: 50px; }`,
  html: `<div class="a"></div>
<div class="b"></div>
<div class="c"></div>
<div class="d"></div>` },
{ t: "Ստվեր", x: "Ստեղծիր այս քարտը ստվերով։",
  css: `.card { width: 360px; height: 150px; margin: 40px; background-color: white; border-radius: 16px; box-shadow: 0 8px 24px gray; font-size: 28px; text-align: center; }`,
  html: `<div class="card">Իմ առաջին քարտը</div>` },
{ t: "Տուփ տուփի մեջ", x: "Դիր փոքր `div`-ը մեծ `div`-ի մեջ։ Փոքրը ձախից հեռու է 40։",
  css: `.big { width: 460px; height: 220px; background-color: #eeeeee; border-radius: 16px; font-size: 22px; }
.small { width: 300px; height: 120px; margin-left: 40px; background-color: #3399ff; color: white; font-size: 22px; border-radius: 12px; }`,
  html: `<div class="big">
  Մեծ տուփ
  <div class="small">Փոքր տուփ</div>
</div>` }
],
medium: [
{ t: "Հեռուստացույց", x: "Ստեղծիր այս հեռուստացույցը `div`-երով։ Էկրանը և կոճակը գտնվում են մեծ `div`-ի մեջ։",
  css: `.tv { width: 460px; height: 300px; margin: 20px; background-color: #333333; border-radius: 22px; box-shadow: 0 10px 30px gray; }
.gap { height: 20px; }
.screen { width: 420px; height: 210px; margin-left: 20px; background-color: #3399ff; color: white; font-size: 34px; text-align: center; border-radius: 10px; }
.button { width: 40px; height: 40px; margin-left: 210px; margin-top: 10px; background-color: #ff9933; border-radius: 20px; }`,
  html: `<div class="tv">
  <div class="gap"></div>
  <div class="screen">Ֆիլմ</div>
  <div class="button"></div>
</div>` },
{ t: "Իմ քարտերը", x: "Ստեղծիր այս քարտերը։ Ամեն քարտի մեջ կա վերնագիր և տեքստ։",
  css: `.page { height: 470px; background-color: #eeeeee; }
.gap { height: 16px; }
.card { width: 520px; height: 130px; margin-left: 30px; margin-bottom: 16px; background-color: white; border-radius: 14px; box-shadow: 0 4px 14px gray; }
.name { margin-left: 20px; margin-bottom: 0; color: #3399ff; }
.text { margin-left: 20px; }`,
  html: `<div class="page">
  <div class="gap"></div>
  <div class="card">
    <div class="gap"></div>
    <h2 class="name">Շախմատ</h2>
    <p class="text">Մտածիր 3 քայլ առաջ։</p>
  </div>
  <div class="card">
    <div class="gap"></div>
    <h2 class="name">Ֆուտբոլ</h2>
    <p class="text">Վազիր և խփիր գոլ։</p>
  </div>
  <div class="card">
    <div class="gap"></div>
    <h2 class="name">Ծրագրավորում</h2>
    <p class="text">Ստեղծիր քո խաղը։</p>
  </div>
</div>` }
],
extra: [
{ kind: "Գտիր սխալը", t: "5 սխալ", x: "Այս CSS-ում կա 5 սխալ։ Գրիր այն քո մոտ և ուղղիր բոլորը։",
  code: `box {
  width: 200;
  height: 100px
  background-color: blue;
  border-radius: 10 px;
}

.card
  margin: 20px;
  box-shadow: 0 4px 10px gray;
}` }
]};

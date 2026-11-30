module.exports = {
easy: [
{ t: "Պիտակ քարտի վրա", x: "Պիտակը կպած է քարտի անկյունին։ Ծնողին տուր `relative`, պիտակին՝ `absolute`։",
  css: `.card { position: relative; width: 300px; height: 180px; margin: 30px; background-color: #eeeeee; border-radius: 14px; font-size: 26px; text-align: center; }
.tag { position: absolute; top: -12px; right: -12px; padding: 8px 14px; color: white; background-color: #e0405a; border-radius: 16px; font-size: 16px; }`,
  html: `<div class="card">
  Նոր խաղ
  <div class="tag">Նոր</div>
</div>` },
{ t: "4 անկյուն ծնողի մեջ", x: "Դիր փոքր տուփերը մեծի 4 անկյուններում։ Օգտագործիր `top`, `left`, `right`, `bottom`։",
  css: `.big { position: relative; width: 420px; height: 280px; background-color: #eeeeee; border-radius: 10px; }
.tl { position: absolute; top: 10px; left: 10px; width: 70px; height: 70px; background-color: #3399ff; }
.tr { position: absolute; top: 10px; right: 10px; width: 70px; height: 70px; background-color: #ff9933; }
.bl { position: absolute; bottom: 10px; left: 10px; width: 70px; height: 70px; background-color: green; }
.br { position: absolute; bottom: 10px; right: 10px; width: 70px; height: 70px; background-color: red; }`,
  html: `<div class="big">
  <div class="tl"></div>
  <div class="tr"></div>
  <div class="bl"></div>
  <div class="br"></div>
</div>` },
{ t: "Ով է վերևում", x: "Թղթե քարտերը իրար վրա են։ `z-index`-ով դիր կապույտը ամենավերևում։",
  css: `.area { position: relative; height: 320px; }
.a { position: absolute; top: 20px; left: 40px; width: 200px; height: 200px; background-color: #3399ff; border-radius: 16px; z-index: 3; }
.b { position: absolute; top: 60px; left: 130px; width: 200px; height: 200px; background-color: #ff9933; border-radius: 16px; z-index: 2; }
.c { position: absolute; top: 100px; left: 220px; width: 200px; height: 200px; background-color: #333333; border-radius: 16px; z-index: 1; }`,
  html: `<div class="area">
  <div class="a"></div>
  <div class="b"></div>
  <div class="c"></div>
</div>` },
{ t: "Կպած վերնամաս", x: "Ոլորիր էջը։ Վերնամասը մնում է վերևում։ Օգտագործիր `position: sticky`։",
  scrollH: 340,
  css: `.head { position: sticky; top: 0; padding: 18px; color: white; background-color: #3399ff; font-size: 24px; text-align: center; }
.box { margin: 16px; padding: 60px; background-color: #eeeeee; border-radius: 12px; font-size: 22px; text-align: center; }`,
  html: `<div class="head">Ես չեմ շարժվում</div>
<div class="box">Առաջին բաժին</div>
<div class="box">Երկրորդ բաժին</div>
<div class="box">Երրորդ բաժին</div>
<div class="box">Չորրորդ բաժին</div>` }
],
medium: [
{ t: "Ծանուցման կոճակ", x: "Ստեղծիր այս մենյուն։ Թվերը կպած են պատկերակների վրա։ Ներքևի կոճակը ֆիքսված է։",
  scrollH: 420,
  css: `.bar { padding: 22px; background-color: #333333; display: flex; justify-content: center; }
.icon { position: relative; width: 70px; height: 70px; margin: 0 16px; border-radius: 14px; }
.pic { width: 70px; height: 70px; border-radius: 14px; }
.count { position: absolute; top: -8px; right: -8px; width: 28px; height: 28px; color: white; background-color: #e0405a; border-radius: 14px; display: flex; justify-content: center; align-items: center; }
.text { margin: 20px; padding: 120px 20px; background-color: #eeeeee; border-radius: 12px; font-size: 22px; text-align: center; }
.help { position: fixed; right: 20px; bottom: 20px; padding: 14px 22px; color: white; background-color: #ff9933; border-radius: 26px; box-shadow: 0 4px 12px gray; z-index: 5; }`,
  html: `<div class="bar">
  <div class="icon"><img class="pic" src="@/game.svg" alt="Խաղ"><div class="count">3</div></div>
  <div class="icon"><img class="pic" src="@/music.svg" alt="Երգ"><div class="count">5</div></div>
  <div class="icon"><img class="pic" src="@/heart.svg" alt="Սիրտ"><div class="count">9</div></div>
</div>
<div class="text">Ոլորիր ներքև</div>
<div class="text">Կոճակը մնում է նույն տեղում</div>
<div class="help">Օգնություն</div>` },
{ t: "Տիեզերքի կայք", x: "Ստեղծիր այս գլխավոր նկարը։ Տեքստը նկարի վրա է, ներքևում կա կոճակ։",
  css: `.hero { position: relative; width: 760px; height: 400px; }
.pic { position: absolute; top: 0; left: 0; width: 760px; height: 400px; border-radius: 16px; z-index: 1; }
.title { position: absolute; top: 60px; left: 40px; margin: 0; color: white; font-size: 52px; z-index: 2; }
.text { position: absolute; top: 140px; left: 42px; color: white; font-size: 22px; z-index: 2; }
.go { position: absolute; bottom: 30px; right: 30px; padding: 14px 28px; color: white; background-color: #ff9933; border-radius: 26px; z-index: 2; cursor: pointer; transition: opacity 0.3s; }
.go:hover { opacity: 0.7; }`,
  html: `<div class="hero">
  <img class="pic" src="@/space.svg" alt="Տիեզերք">
  <h1 class="title">Թռիր աստղերի մոտ</h1>
  <div class="text">Տոմսերը արդեն վաճառքում են</div>
  <div class="go">Գնել տոմս</div>
</div>` }
],
extra: [
{ kind: "Գուշակիր արդյունքը", t: "Ո՞ր տուփն է երևում", x: "Առանց աշխատեցնելու ասա՝ ո՞ր գույնի տուփն է ամենավերևում։ Հետո փոխիր `z-index`-ները և դիր կանաչը վերև։",
  code: `.red {
  position: absolute;
  top: 0;
  left: 0;
  width: 200px;
  height: 200px;
  background-color: red;
  z-index: 10;
}
.blue {
  position: absolute;
  top: 50px;
  left: 50px;
  width: 200px;
  height: 200px;
  background-color: blue;
  z-index: 5;
}
.green {
  position: absolute;
  top: 100px;
  left: 100px;
  width: 200px;
  height: 200px;
  background-color: green;
}` }
]};

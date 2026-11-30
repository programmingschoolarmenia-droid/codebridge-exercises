module.exports = {
easy: [
{ t: "Գույն փոխող տուփ", x: "Տուփի գույնը անընդհատ փոխվում է։ Ստեղծիր `@keyframes` և միացրու `animation`-ով։",
  css: `.box { width: 220px; height: 220px; margin: 20px; border-radius: 20px; animation: colors 2s infinite alternate; }
@keyframes colors {
  from { background-color: #3399ff; }
  to { background-color: #ff9933; }
}`,
  html: `<div class="box"></div>` },
{ t: "Գնա և արի", x: "Տուփը գնում է աջ և հետ գալիս։ Օգտագործիր `transform: translate`։",
  css: `.box { width: 110px; height: 110px; margin: 20px; background-color: #3399ff; border-radius: 16px; animation: move 2s infinite alternate; }
@keyframes move {
  from { transform: translate(0, 0); }
  to { transform: translate(500px, 0); }
}`,
  html: `<div class="box"></div>` },
{ t: "Բաբախող սիրտ", x: "Սիրտը մեծանում է և փոքրանում։ Օգտագործիր 0%, 50% և 100%։",
  css: `.pic { width: 200px; margin: 50px; animation: beat 1s infinite; }
@keyframes beat {
  0% { transform: scale(1); }
  50% { transform: scale(1.3); }
  100% { transform: scale(1); }
}`,
  html: `<img class="pic" src="@/heart.svg" alt="Սիրտ">` },
{ t: "Պտտվող աստղ", x: "Աստղը պտտվում է առանց կանգնելու։ Օգտագործիր `linear` և `infinite`։",
  css: `.pic { width: 200px; margin: 40px; animation: spin 3s linear infinite; }
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}`,
  html: `<img class="pic" src="@/star.svg" alt="Աստղ">` }
],
medium: [
{ t: "Բեռնում", x: "Ստեղծիր բեռնման անիմացիա։ Կետերը սկսում են հերթով՝ մի փոքր ուշացումով։",
  css: `.load { padding: 50px; background-color: #1b1f25; border-radius: 16px; display: flex; justify-content: center; }
.a { width: 40px; height: 40px; margin: 10px; background-color: #3399ff; border-radius: 20px; animation: jump 0.9s infinite; }
.b { width: 40px; height: 40px; margin: 10px; background-color: #ff9933; border-radius: 20px; animation: jump 0.9s infinite 0.2s; }
.c { width: 40px; height: 40px; margin: 10px; background-color: white; border-radius: 20px; animation: jump 0.9s infinite 0.4s; }
@keyframes jump {
  0% { transform: translate(0, 0); }
  50% { transform: translate(0, -30px); }
  100% { transform: translate(0, 0); }
}`,
  html: `<div class="load">
  <div class="a"></div>
  <div class="b"></div>
  <div class="c"></div>
</div>` },
{ t: "Թռչող գնդակ", x: "Գնդակը ցատկում է գետնից։ Վերևում դանդաղում է՝ `ease-in-out`։ Ստվերը փոքրանում է։",
  css: `.area { position: relative; width: 900px; height: 380px; background-color: #d7ecff; border-radius: 12px; }
.ground { position: absolute; bottom: 0; left: 0; width: 900px; height: 50px; background-color: #4ca34f; }
.pic { position: absolute; bottom: 50px; left: 300px; width: 100px; border-radius: 50px; animation: up 1.2s infinite alternate ease-in-out; }
.shadow { position: absolute; bottom: 28px; left: 310px; width: 80px; height: 14px; background-color: #2e7d32; border-radius: 7px; animation: small 1.2s infinite alternate ease-in-out; }
@keyframes up {
  from { transform: translate(0, 0); }
  to { transform: translate(0, -230px); }
}
@keyframes small {
  from { transform: scale(1); }
  to { transform: scale(0.4); }
}`,
  html: `<div class="area">
  <div class="ground"></div>
  <div class="shadow"></div>
  <img class="pic" src="@/ball.svg" alt="Գնդակ">
</div>` }
],
extra: [
{ kind: "Անիմացիոն տեսարան", t: "Արևածագ", x: "Ստեղծիր արևածագ։ Արևը բարձրանում է, երկինքը գունավորվում է։",
  css: `.sky { position: relative; width: 900px; height: 380px; border-radius: 12px; animation: light 5s infinite alternate; }
.sun { position: absolute; left: 300px; top: 240px; width: 120px; height: 120px; background-color: #ff9933; border-radius: 60px; animation: rise 5s infinite alternate; }
.hill { position: absolute; bottom: 0; left: 0; width: 900px; height: 110px; background-color: #2e7d32; }
@keyframes light {
  from { background-color: #1c2340; }
  to { background-color: #8cc8ff; }
}
@keyframes rise {
  from { transform: translate(0, 0); }
  to { transform: translate(0, -210px); }
}`,
  html: `<div class="sky">
  <div class="sun"></div>
  <div class="hill"></div>
</div>` }
]};

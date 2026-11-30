module.exports = {
easy: [
{ t: "Մեքենան ճանապարհին", x: "Մեքենան գնում է ճանապարհով՝ ձախից աջ, և նորից սկսում։",
  css: `.road { position: relative; width: 900px; height: 240px; background-color: #d7ecff; }
.line { position: absolute; bottom: 0; left: 0; width: 900px; height: 80px; background-color: #444444; }
.pic { position: absolute; bottom: 40px; left: 0; width: 140px; animation: drive 4s infinite linear; }
@keyframes drive {
  from { transform: translate(0, 0); }
  to { transform: translate(700px, 0); }
}`,
  html: `<div class="road">
  <div class="line"></div>
  <img class="pic" src="@/car.svg" alt="Մեքենա">
</div>` },
{ t: "Աշխատող լուսացույց", x: "Լույսերը վառվում են հերթով։ Մեկ անիմացիայում օգտագործիր `opacity` և տարբեր ուշացումներ։",
  css: `.light { width: 130px; padding: 16px 0; background-color: #333333; border-radius: 22px; display: flex; flex-direction: column; align-items: center; }
.red { width: 80px; height: 80px; margin: 8px; border-radius: 40px; background-color: #e53935; animation: glow 3s infinite; }
.yellow { width: 80px; height: 80px; margin: 8px; border-radius: 40px; background-color: #fdd835; opacity: 0.2; animation: glow 3s infinite 1s; }
.green { width: 80px; height: 80px; margin: 8px; border-radius: 40px; background-color: #43a047; opacity: 0.2; animation: glow 3s infinite 2s; }
@keyframes glow {
  0% { opacity: 1; }
  30% { opacity: 1; }
  34% { opacity: 0.2; }
  100% { opacity: 0.2; }
}`,
  html: `<div class="light">
  <div class="red"></div>
  <div class="yellow"></div>
  <div class="green"></div>
</div>` },
{ t: "Թարթող աստղեր", x: "Գիշերային երկնքում աստղերը թարթում են տարբեր արագությամբ։",
  css: `.sky { position: relative; height: 320px; background-color: #1c2340; border-radius: 12px; }
.a { position: absolute; top: 40px; left: 80px; width: 26px; height: 26px; background-color: white; border-radius: 13px; animation: twinkle 1s infinite alternate; }
.b { position: absolute; top: 120px; left: 300px; width: 18px; height: 18px; background-color: white; border-radius: 9px; animation: twinkle 2s infinite alternate; }
.c { position: absolute; top: 220px; left: 180px; width: 22px; height: 22px; background-color: #f4e7a3; border-radius: 11px; animation: twinkle 1.5s infinite alternate; }
.d { position: absolute; top: 70px; left: 560px; width: 30px; height: 30px; background-color: #f4e7a3; border-radius: 15px; animation: twinkle 2.5s infinite alternate; }
.e { position: absolute; top: 240px; left: 680px; width: 20px; height: 20px; background-color: white; border-radius: 10px; animation: twinkle 0.8s infinite alternate; }
@keyframes twinkle {
  from { opacity: 1; }
  to { opacity: 0.1; }
}`,
  html: `<div class="sky">
  <div class="a"></div>
  <div class="b"></div>
  <div class="c"></div>
  <div class="d"></div>
  <div class="e"></div>
</div>` },
{ t: "Ուշադրություն", x: "Կոճակը անընդհատ շարժվում է։ 4 քայլով օրորվում է աջ ու ձախ։",
  css: `.btn { width: 240px; margin: 40px; padding: 18px; font-size: 22px; color: white; background-color: #e0405a; border-radius: 14px; text-align: center; animation: shake 1.2s infinite; }
@keyframes shake {
  0% { transform: rotate(0deg); }
  25% { transform: rotate(6deg); }
  75% { transform: rotate(-6deg); }
  100% { transform: rotate(0deg); }
}`,
  html: `<div class="btn">Սեղմիր ինձ</div>` }
],
medium: [
{ t: "Արեգակնային համակարգ", x: "Մոլորակները պտտվում են արևի շուրջ։ Պտտվում է ուղեծիրը, իսկ մոլորակը ուղեծրի մեջ է։",
  css: `.space { position: relative; width: 520px; height: 520px; background-color: #141a33; border-radius: 16px; }
.sun { position: absolute; top: 225px; left: 225px; width: 70px; height: 70px; background-color: #ff9933; border-radius: 35px; }
.orbit1 { position: absolute; top: 160px; left: 160px; width: 200px; height: 200px; border: 1px solid gray; border-radius: 100px; animation: spin 4s linear infinite; }
.orbit2 { position: absolute; top: 80px; left: 80px; width: 360px; height: 360px; border: 1px solid gray; border-radius: 180px; animation: spin 9s linear infinite; }
.planet1 { position: absolute; top: -12px; left: 88px; width: 24px; height: 24px; background-color: #8cc8ff; border-radius: 12px; }
.planet2 { position: absolute; top: -18px; left: 162px; width: 36px; height: 36px; background-color: #e0405a; border-radius: 18px; }
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}`,
  html: `<div class="space">
  <div class="sun"></div>
  <div class="orbit1"><div class="planet1"></div></div>
  <div class="orbit2"><div class="planet2"></div></div>
</div>` },
{ t: "Օր և գիշեր", x: "Երկինքը մթնում է, արևը իջնում է, լուսինն ու աստղերը հայտնվում են։ Ամեն ինչ նույն ժամանակում։",
  css: `.sky { position: relative; width: 900px; height: 400px; border-radius: 14px; animation: sky 6s infinite alternate; }
.sun { position: absolute; top: 40px; left: 140px; width: 100px; height: 100px; background-color: #ff9933; border-radius: 50px; animation: down 6s infinite alternate; }
.moon { position: absolute; top: 300px; left: 640px; width: 90px; height: 90px; background-color: #f4e7a3; border-radius: 45px; animation: up 6s infinite alternate; }
.star { position: absolute; top: 70px; left: 420px; width: 18px; height: 18px; background-color: white; border-radius: 9px; animation: show 6s infinite alternate; }
.hill { position: absolute; bottom: 0; left: 0; width: 900px; height: 110px; background-color: #2e7d32; z-index: 2; }
@keyframes sky {
  from { background-color: #8cc8ff; }
  to { background-color: #141a33; }
}
@keyframes down {
  from { transform: translate(0, 0); }
  to { transform: translate(0, 220px); }
}
@keyframes up {
  from { transform: translate(0, 0); }
  to { transform: translate(0, -260px); }
}
@keyframes show {
  from { opacity: 0; }
  to { opacity: 1; }
}`,
  html: `<div class="sky">
  <div class="sun"></div>
  <div class="moon"></div>
  <div class="star"></div>
  <div class="hill"></div>
</div>` }
],
extra: [
{ kind: "Անիմացիոն տեսարան", t: "Ակվարիում", x: "Ստեղծիր ակվարիում։ Ձկները լողում են տարբեր արագությամբ, պղպջակները բարձրանում են։ Հետո ավելացրու քո կենդանիները։",
  css: `.water { position: relative; height: 380px; background-color: #2f8fe0; border: 8px solid #1b1f25; border-radius: 16px; }
.fish1 { position: absolute; top: 50px; left: 30px; width: 110px; border-radius: 16px; animation: swim 5s infinite alternate ease-in-out; }
.fish2 { position: absolute; top: 200px; left: 30px; width: 80px; border-radius: 12px; animation: swim 3s infinite alternate ease-in-out; }
.bubble { position: absolute; bottom: 0; left: 400px; width: 22px; height: 22px; background-color: white; opacity: 0.6; border-radius: 11px; animation: rise 3s infinite linear; }
.bubble2 { position: absolute; bottom: 0; left: 560px; width: 14px; height: 14px; background-color: white; opacity: 0.6; border-radius: 7px; animation: rise 2s infinite linear 1s; }
@keyframes swim {
  from { transform: translate(0, 0); }
  to { transform: translate(600px, 30px); }
}
@keyframes rise {
  from { transform: translate(0, 0); }
  to { transform: translate(0, -340px); }
}`,
  html: `<div class="water">
  <img class="fish1" src="@/fish.svg" alt="Ձուկ">
  <img class="fish2" src="@/fish.svg" alt="Ձուկ">
  <div class="bubble"></div>
  <div class="bubble2"></div>
</div>` }
]};

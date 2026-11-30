module.exports = {
easy: [
{ t: "Պտտվող տուփեր", x: "Ստեղծիր այս տուփերը։ Ամեն մեկը պտտված է տարբեր անկյունով։",
  css: `.a { width: 110px; height: 110px; margin: 30px; background-color: #3399ff; transform: rotate(0deg); }
.b { width: 110px; height: 110px; margin: 30px; background-color: #3399ff; transform: rotate(20deg); }
.c { width: 110px; height: 110px; margin: 30px; background-color: #ff9933; transform: rotate(45deg); }`,
  html: `<div class="a"></div>
<div class="b"></div>
<div class="c"></div>` },
{ t: "Մեծացիր", x: "Մկնիկը նկարի վրա տանելիս նկարը մեծանում է։ Օգտագործիր `scale`։",
  css: `.pic { width: 180px; margin: 50px; transition: transform 0.4s; }
.pic:hover { transform: scale(1.4); }`,
  html: `<img class="pic" src="@/planet.svg" alt="Մոլորակ">` },
{ t: "Բարձրացող կոճակ", x: "Մկնիկը կոճակի վրա տանելիս այն բարձրանում է վերև։ Օգտագործիր `translate`։",
  css: `.btn { width: 240px; margin: 40px; padding: 16px; font-size: 22px; color: white; background-color: #ff9933; border-radius: 12px; text-align: center; cursor: pointer; box-shadow: 0 4px 10px gray; transition: transform 0.3s; }
.btn:hover { transform: translate(0, -14px); }`,
  html: `<div class="btn">Սկսել խաղը</div>` },
{ t: "Պտույտ հովերով", x: "Մկնիկը տանելիս աստղը պտտվում է 180 աստիճան։",
  css: `.pic { width: 200px; margin: 30px; transition: transform 0.8s; }
.pic:hover { transform: rotate(180deg); }`,
  html: `<img class="pic" src="@/star.svg" alt="Աստղ">` }
],
medium: [
{ t: "Խաղային քարտեր", x: "Քարտերը մի փոքր թեք են։ Մկնիկի տակ ուղղվում են և մեծանում։",
  css: `.row { padding: 40px; background-color: #eeeeee; display: flex; justify-content: center; }
.a { width: 180px; padding: 18px; margin: 10px; background-color: white; border-radius: 14px; text-align: center; box-shadow: 0 4px 14px gray; transform: rotate(-8deg); transition: transform 0.4s; }
.a:hover { transform: rotate(0deg) scale(1.15); }
.b { width: 180px; padding: 18px; margin: 10px; background-color: white; border-radius: 14px; text-align: center; box-shadow: 0 4px 14px gray; transform: rotate(6deg); transition: transform 0.4s; }
.b:hover { transform: rotate(0deg) scale(1.15); }
.pic { width: 110px; }`,
  html: `<div class="row">
  <div class="a"><img class="pic" src="@/cat.svg" alt="Կատու"><h3>Կատու</h3></div>
  <div class="b"><img class="pic" src="@/dog.svg" alt="Շուն"><h3>Շուն</h3></div>
  <div class="a"><img class="pic" src="@/bird.svg" alt="Թռչուն"><h3>Թռչուն</h3></div>
</div>` },
{ t: "Ժամացույց", x: "Ստեղծիր ժամացույց։ Սլաքները `absolute` են, պտտված են `rotate`-ով։ Ժամը 3:00 է։",
  css: `.clock { position: relative; width: 300px; height: 300px; margin: 10px; background-color: white; border: 10px solid #333333; border-radius: 160px; }
.hour { position: absolute; top: 145px; left: 150px; width: 80px; height: 10px; background-color: #333333; }
.minute { position: absolute; top: 95px; left: 95px; width: 110px; height: 8px; background-color: #3399ff; transform: rotate(90deg); }
.dot { position: absolute; top: 138px; left: 138px; width: 24px; height: 24px; background-color: #ff9933; border-radius: 12px; }
.n12 { position: absolute; top: 8px; left: 134px; font-size: 26px; }
.n3 { position: absolute; top: 134px; left: 266px; font-size: 26px; }
.n6 { position: absolute; bottom: 8px; left: 142px; font-size: 26px; }
.n9 { position: absolute; top: 134px; left: 14px; font-size: 26px; }`,
  html: `<div class="clock">
  <div class="n12">12</div>
  <div class="n3">3</div>
  <div class="n6">6</div>
  <div class="n9">9</div>
  <div class="hour"></div>
  <div class="minute"></div>
  <div class="dot"></div>
</div>` }
],
extra: [
{ kind: "Պիքսել արտ", t: "Ադամանդներ", x: "Պտտված քառակուսիներով (`rotate(45deg)`) ստեղծիր այս ադամանդների շարքը։ Մկնիկի տակ մեծանում են։",
  css: `.row { padding: 50px; display: flex; justify-content: center; }
.a { width: 80px; height: 80px; margin: 24px; background-color: #3399ff; transform: rotate(45deg); transition: transform 0.3s; }
.a:hover { transform: rotate(45deg) scale(1.3); }
.b { width: 80px; height: 80px; margin: 24px; background-color: #ff9933; transform: rotate(45deg); transition: transform 0.3s; }
.b:hover { transform: rotate(45deg) scale(1.3); }`,
  html: `<div class="row">
  <div class="a"></div>
  <div class="b"></div>
  <div class="a"></div>
  <div class="b"></div>
</div>` }
]};

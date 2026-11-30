module.exports = {
easy: [
{ t: "Տեքստային հատկություններ", x: "Վերնագիր monospace, հաստ, տառերի միջև հեռավորություն և առանց գծի հղում։",
  css: `.title { font-family: monospace; font-weight: bold; letter-spacing: 6px; }
.link { color: #1e88e5; text-decoration: none; }`,
  html: `<h1 class="title">CODE</h1>
<a class="link" href="https://www.google.com">Սկսել դասը →</a>` },
{ t: "Flex սյուն", x: "3 կոճակ իրար տակ, աջ եզրին կպած (`column` + `flex-end`)։",
  css: `.col { width: 300px; padding: 10px; background-color: #eeeeee; display: flex; flex-direction: column; align-items: flex-end; }
.btn { margin: 4px; padding: 8px 14px; color: white; background-color: #43a047; border-radius: 8px; }`,
  html: `<div class="col"><div class="btn">Մեկ</div><div class="btn">Երկու</div><div class="btn">Երեք</div></div>` },
{ t: "Պտտված և մեծացած", x: "3 տուփ՝ մեկը պտտված, մեկը մեծացած, մեկը տեղաշարժված (`transform`)։",
  css: `.a { display: inline-block; width: 70px; height: 70px; margin: 30px; background-color: #e53935; transform: rotate(30deg); }
.b { display: inline-block; width: 70px; height: 70px; margin: 30px; background-color: #43a047; transform: scale(1.4); }
.c { display: inline-block; width: 70px; height: 70px; margin: 30px; background-color: #1e88e5; transform: translateY(20px); }`,
  html: `<div class="a"></div><div class="b"></div><div class="c"></div>` },
{ t: "Box-sizing", x: "Երկու տուփ՝ նույն `width`-ով, բայց մեկը `border-box`։ Տես տարբերությունը։",
  css: `.a { width: 240px; padding: 20px; margin-bottom: 10px; border: 6px solid #ff9933; }
.b { width: 240px; padding: 20px; border: 6px solid #3399ff; box-sizing: border-box; }`,
  html: `<div class="a">content-box</div>
<div class="b">border-box</div>` },
{ t: "Անվերջ պտույտ", x: "Աստղ, որը անվերջ պտտվում է։",
  css: `.star { width: 100px; margin: 20px; animation: spin 3s infinite linear; }
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`,
  html: `<img class="star" src="@/star.svg" alt="">` },
{ t: "z-index", x: "3 քարտ իրար վրա՝ մեջտեղինը ամենավերևում։",
  css: `.c1 { position: absolute; top: 20px; left: 20px; width: 140px; height: 100px; background-color: #ef9a9a; z-index: 1; }
.c2 { position: absolute; top: 50px; left: 70px; width: 140px; height: 100px; background-color: #a5d6a7; z-index: 3; }
.c3 { position: absolute; top: 80px; left: 120px; width: 140px; height: 100px; background-color: #90caf9; z-index: 2; }`,
  html: `<div class="c1"></div><div class="c2"></div><div class="c3"></div>` }
],
medium: [
{ t: "Մուլտֆիլմի քարտեր", x: "Քարտեր, որոնք hover-ի ժամանակ պտտվում են ու մեծանում, իսկ նշանը absolute-ով անկյունում է։",
  css: `.row { display: flex; justify-content: space-around; padding: 20px; }
.card { position: relative; width: 150px; padding: 16px; text-align: center; background-color: #fff8e1; border-radius: 16px; transition: transform 0.4s; }
.card:hover { transform: rotate(-4deg) scale(1.08); }
.tag { position: absolute; top: -10px; right: -10px; padding: 4px 8px; color: white; background-color: #e53935; border-radius: 10px; }
.pic { width: 90px; }`,
  html: `<div class="row">
  <div class="card"><div class="tag">HIT</div><img class="pic" src="@/robot.svg" alt=""><h4>Ռոբոտներ</h4></div>
  <div class="card"><div class="tag">NEW</div><img class="pic" src="@/rocket.svg" alt=""><h4>Տիեզերք</h4></div>
  <div class="card"><div class="tag">TOP</div><img class="pic" src="@/fish.svg" alt=""><h4>Ծով</h4></div>
</div>` },
{ t: "Ձևափոխիր ամբողջը", kind: "Ձևափոխիր", x: "Այս պարզ էջը դարձրու ներքևի օրինակի նման՝ flex, անիմացիա, hover։",
  code: `.page { }
.logo { }
.menu { }`,
  css: `.page { padding: 16px; color: white; background-color: #1b1f25; display: flex; justify-content: space-between; align-items: center; }
.logo { width: 60px; animation: bob 1s infinite alternate; }
.menu { padding: 10px 16px; background-color: #ff9933; border-radius: 10px; transition: opacity 0.3s; }
.menu:hover { opacity: 0.7; }
@keyframes bob { from { transform: translateY(0px); } to { transform: translateY(-8px); } }`,
  html: `<div class="page"><img class="logo" src="@/rocket.svg" alt=""><h2>Տիեզերք</h2><div class="menu">Մենյու</div></div>` },
{ t: "Ուղղիր անիմացիան և դիրքը", kind: "Գտիր սխալը", x: "5 սխալ կա։ Գտիր բոլորը։",
  code: `.wrap { position: relativ; }
.badge { position: absolute; top: 0; rigth: 0; }
.ball { animation: jump 1s infinite }
@keyframes jumps { from { transform: translateY(0); } to { transform: translateY(-50px) } }`,
  css: `.wrap { position: relative; width: 200px; height: 160px; background-color: #e3f2fd; }
.badge { position: absolute; top: 0px; right: 0px; padding: 6px; color: white; background-color: #e53935; }
.ball { width: 60px; margin-top: 80px; margin-left: 60px; animation: jump 1s infinite alternate; }
@keyframes jump { from { transform: translateY(0px); } to { transform: translateY(-50px); } }`,
  html: `<div class="wrap"><div class="badge">1</div><img class="ball" src="@/ball.svg" alt=""></div>` }
],
extra: [
{ kind: "Անիմացիոն տեսարան", t: "Ֆուտբոլային գոլ", x: "Գնդակը թռչում է դեպի դարպաս և պտտվում, իսկ «ԳՈԼ» տեքստը թարթում է։",
  css: `.field { position: relative; width: 460px; height: 220px; background-color: #43a047; border-radius: 12px; }
.goal { position: absolute; top: 60px; left: 380px; width: 60px; height: 100px; border: 6px solid white; }
.ball { position: absolute; top: 140px; left: 20px; width: 50px; animation: shot 2s infinite; }
.text { position: absolute; top: 20px; left: 170px; color: white; font-size: 36px; font-weight: bold; animation: blink 0.5s infinite alternate; }
@keyframes shot { from { transform: translateX(0px) rotate(0deg); } to { transform: translateX(350px) rotate(720deg); } }
@keyframes blink { from { opacity: 1; } to { opacity: 0.2; } }`,
  html: `<div class="field"><div class="goal"></div><img class="ball" src="@/ball.svg" alt=""><div class="text">ԳՈԼ!</div></div>` },
{ kind: "Գուշակիր արդյունքը", t: "Ո՞րն է ճիշտ", x: "Առանց բացելու ասա՝ վերջում ինչ գույն, ինչ չափ և որտեղ կլինի տուփը։",
  code: `.box { width: 100px; background: red; }
.box { width: 150px; }
#b { background: green; }
.box:hover { width: 200px; }
<div class="box" id="b"></div>` }
]};

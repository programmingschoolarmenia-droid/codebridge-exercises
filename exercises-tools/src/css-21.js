module.exports = {
easy: [
{ t: "Գույն և չափ", x: "Վերնագիր կենտրոնում կապույտ ֆոնով, տակը 300×60 նարնջագույն տուփ։",
  css: `.title { color: white; text-align: center; background-color: #3399ff; }
.box { width: 300px; height: 60px; background-color: #ff9933; }`,
  html: `<h1 class="title">Կրկնություն</h1>
<div class="box"></div>` },
{ t: "Margin, padding, border", x: "Քարտ՝ padding 20px, կլոր եզրագիծ, ստվեր և ներքևում 30px margin։",
  css: `.card { width: 260px; margin-bottom: 30px; padding: 20px; border: 3px solid #43a047; border-radius: 16px; box-shadow: 0 6px 12px lightgray; }`,
  html: `<div class="card">Ես լավ ձևավորված քարտ եմ ✨</div>
<div class="card">Ես էլ</div>` },
{ t: "Hover և transition", x: "Կոճակ, որը hover-ի ժամանակ սահուն փոխում է գույնը և թափանցիկությունը։",
  css: `.btn { width: 180px; padding: 14px; color: white; text-align: center; background-color: #6a1b9a; border-radius: 12px; cursor: pointer; transition: background-color 0.4s, opacity 0.4s; }
.btn:hover { background-color: #ab47bc; opacity: 0.8; }`,
  html: `<div class="btn">Սեղմիր</div>` },
{ t: "Inline-block պիտակներ", x: "4 պիտակ կողք կողքի, մեկը թաքնված (`display: none`)։",
  css: `.tag { display: inline-block; margin: 4px; padding: 8px 14px; color: white; background-color: #1e88e5; border-radius: 14px; }
.hidden { display: none; }`,
  html: `<div class="tag">Ա</div><div class="tag">Բ</div><div class="hidden">Գաղտնի</div><div class="tag">Գ</div>` },
{ t: "Flex կենտրոն", x: "Մեծ տուփի ճիշտ կենտրոնում փոքր կլոր տուփ։",
  css: `.big { height: 200px; background-color: #eeeeee; display: flex; justify-content: center; align-items: center; }
.dot { width: 60px; height: 60px; background-color: #e53935; border-radius: 30px; }`,
  html: `<div class="big"><div class="dot"></div></div>` },
{ t: "Absolute նշան", x: "Նկարի վերևի ձախ անկյունում դիր «⭐ Լավագույն» նշանը։",
  css: `.wrap { position: relative; width: 200px; }
.pic { width: 200px; }
.star { position: absolute; top: 6px; left: 6px; padding: 4px 8px; color: white; background-color: #ff9933; border-radius: 8px; }`,
  html: `<div class="wrap"><img class="pic" src="@/trophy.svg" alt=""><div class="star">⭐ Լավագույն</div></div>` }
],
medium: [
{ t: "Կենդանիների կայք", x: "Վերնամաս flex-ով, քարտեր flex-wrap-ով, hover-ով բարձրացող (`transform`)։",
  css: `.head { padding: 14px; color: white; background-color: #43a047; display: flex; justify-content: space-between; align-items: center; }
.list { padding: 10px; display: flex; flex-wrap: wrap; justify-content: center; }
.card { width: 140px; margin: 8px; padding: 10px; text-align: center; background-color: white; border-radius: 12px; box-shadow: 0 4px 10px lightgray; transition: transform 0.3s; }
.card:hover { transform: translateY(-8px); }
.pic { width: 90px; }`,
  html: `<div class="head"><h2>🐾 Կենդանիներ</h2><div>Մենյու</div></div>
<div class="list">
  <div class="card"><img class="pic" src="@/cat.svg" alt=""><div>Կատու</div></div>
  <div class="card"><img class="pic" src="@/dog.svg" alt=""><div>Շուն</div></div>
  <div class="card"><img class="pic" src="@/rabbit.svg" alt=""><div>Նապաստակ</div></div>
  <div class="card"><img class="pic" src="@/fish.svg" alt=""><div>Ձուկ</div></div>
</div>` },
{ t: "Ուղղիր 6 սխալը", kind: "Գտիր սխալը", x: "Այս CSS-ում 6 սխալ կա տարբեր թեմաներից։",
  code: `.box { widht: 200px; background-color: blue }
.box:hover { tranform: scale(1.2); }
.row { display: flex; justify-content: centre; }
#title { font-size: 30; }
.circle { border-radius: 50 %; }`,
  css: `.box { width: 200px; height: 60px; background-color: blue; transition: transform 0.3s; }
.box:hover { transform: scale(1.2); }
.row { display: flex; justify-content: center; }
#title { font-size: 30px; }
.circle { width: 60px; height: 60px; background-color: red; border-radius: 30px; }`,
  html: `<h2 id="title">Վերնագիր</h2>
<div class="row"><div class="box"></div><div class="circle"></div></div>` },
{ t: "Լրացրու բոլորը", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ ստացվի ներքևի օրինակը։",
  code: `.nav { display: ___; ___: space-around; background-color: #222; }
.link { color: white; ___: 12px; }
.link:___ { color: orange; }`,
  css: `.nav { display: flex; justify-content: space-around; background-color: #222222; }
.link { color: white; padding: 12px; }
.link:hover { color: orange; }`,
  html: `<div class="nav"><div class="link">Գլխավոր</div><div class="link">Խաղեր</div><div class="link">Կապ</div></div>` }
],
extra: [
{ kind: "Արագության մրցույթ", minutes: 8, t: "Պրոֆիլի էջ", x: "Ո՞վ կստեղծի ամենաարագը։ Պրոֆիլ՝ կլոր նկար, անուն, 3 հմտություն flex-ով և hover-ով կոճակ։",
  css: `.profile { width: 300px; padding: 20px; text-align: center; background-color: #e3f2fd; border-radius: 20px; }
.face { width: 110px; border-radius: 55px; }
.skills { display: flex; justify-content: space-around; }
.skill { padding: 6px 10px; color: white; background-color: #1e88e5; border-radius: 10px; }
.btn { margin-top: 14px; padding: 10px; color: white; background-color: #ff9933; border-radius: 10px; transition: transform 0.3s; }
.btn:hover { transform: scale(1.05); }`,
  html: `<div class="profile">
  <img class="face" src="@/avatar-c.svg" alt="">
  <h2>Դավիթ</h2>
  <div class="skills"><div class="skill">HTML</div><div class="skill">CSS</div><div class="skill">JS</div></div>
  <div class="btn">Հետևել</div>
</div>` },
{ kind: "Պիքսել արտ", t: "Պիքսելային ռոբոտ", x: "`inline-block` քառակուսիներից ստեղծիր ռոբոտի գլուխ (5×5)։ Հետո ավելացրու մարմին։",
  css: `.row { height: 36px; }
.g { display: inline-block; width: 36px; height: 36px; background-color: #90a4ae; }
.e { display: inline-block; width: 36px; height: 36px; background-color: #1e88e5; }
.m { display: inline-block; width: 36px; height: 36px; background-color: #e53935; }
.n { display: inline-block; width: 36px; height: 36px; }`,
  html: `<div class="row"><div class="n"></div><div class="n"></div><div class="m"></div><div class="n"></div><div class="n"></div></div>
<div class="row"><div class="g"></div><div class="g"></div><div class="g"></div><div class="g"></div><div class="g"></div></div>
<div class="row"><div class="g"></div><div class="e"></div><div class="g"></div><div class="e"></div><div class="g"></div></div>
<div class="row"><div class="g"></div><div class="g"></div><div class="g"></div><div class="g"></div><div class="g"></div></div>
<div class="row"><div class="g"></div><div class="m"></div><div class="m"></div><div class="m"></div><div class="g"></div></div>` }
]};

module.exports = {
easy: [
{ t: "Ուղղահայաց լուսացույց", x: "Դիր շրջանները իրար տակ։ Օգտագործիր `flex-direction: column`։",
  css: `.light { width: 130px; height: 340px; background-color: #333333; border-radius: 22px; display: flex; flex-direction: column; justify-content: space-around; align-items: center; }
.red { width: 80px; height: 80px; border-radius: 40px; background-color: #e53935; }
.yellow { width: 80px; height: 80px; border-radius: 40px; background-color: #fdd835; }
.green { width: 80px; height: 80px; border-radius: 40px; background-color: #43a047; }`,
  html: `<div class="light">
  <div class="red"></div>
  <div class="yellow"></div>
  <div class="green"></div>
</div>` },
{ t: "Կողային մենյու", x: "Ստեղծիր ուղղահայաց այս մենյուն։ Հղումները իրար տակ են։",
  css: `.menu { width: 240px; padding: 16px; background-color: #333333; border-radius: 14px; display: flex; flex-direction: column; }
.item { margin: 6px 0; padding: 12px 16px; color: white; background-color: #3399ff; border-radius: 8px; cursor: pointer; transition: background-color 0.3s; }
.item:hover { background-color: #ff9933; }`,
  html: `<div class="menu">
  <div class="item">Գլխավոր</div>
  <div class="item">Իմ խաղերը</div>
  <div class="item">Ընկերներ</div>
  <div class="item">Կարգավորումներ</div>
</div>` },
{ t: "Քարտը կենտրոնում", x: "Քարտի մասերը իրար տակ են և հորիզոնական կենտրոնում։",
  css: `.card { width: 280px; height: 340px; background-color: white; border-radius: 16px; box-shadow: 0 6px 20px lightgray; display: flex; flex-direction: column; justify-content: center; align-items: center; }
.pic { width: 140px; height: 140px; border-radius: 70px; }
.name { margin: 12px 0 4px; }
.btn { margin-top: 14px; padding: 10px 26px; color: white; background-color: #ff9933; border-radius: 22px; }`,
  html: `<div class="card">
  <img class="pic" src="@/robot.svg" alt="Ռոբոտ">
  <h2 class="name">Ռոբի</h2>
  <div>Սիրում է կոդ գրել</div>
  <div class="btn">Ծանոթանալ</div>
</div>` },
{ t: "Տող, թե սյուն", x: "Ստեղծիր 2 բլոկ՝ մեկը `row`, մյուսը `column`։",
  css: `.row { margin-bottom: 20px; padding: 12px; background-color: #eeeeee; display: flex; flex-direction: row; }
.col { padding: 12px; background-color: #eeeeee; display: flex; flex-direction: column; }
.a { width: 80px; height: 60px; margin: 6px; background-color: #3399ff; border-radius: 8px; }
.b { width: 80px; height: 60px; margin: 6px; background-color: #ff9933; border-radius: 8px; }`,
  html: `<div class="row">
  <div class="a"></div>
  <div class="a"></div>
  <div class="a"></div>
</div>
<div class="col">
  <div class="b"></div>
  <div class="b"></div>
  <div class="b"></div>
</div>` }
],
medium: [
{ t: "Կառավարման վահանակ", x: "Ստեղծիր այս էջը։ Ձախից մենյու է, աջից՝ քարտեր։ `flex`-ը `flex`-ի մեջ է։",
  css: `.page { display: flex; flex-direction: row; background-color: #eeeeee; }
.side { width: 200px; padding: 20px; background-color: #333333; color: white; display: flex; flex-direction: column; }
.logo { margin-bottom: 20px; font-size: 24px; color: #ff9933; }
.link { margin-bottom: 14px; cursor: pointer; transition: opacity 0.3s; }
.link:hover { opacity: 0.5; }
.main { padding: 20px; display: flex; flex-direction: column; }
.top { width: 640px; margin-bottom: 16px; padding: 20px; background-color: #3399ff; color: white; font-size: 26px; border-radius: 12px; }
.row { width: 680px; display: flex; flex-direction: row; justify-content: space-between; }
.stat { width: 180px; padding: 16px; background-color: white; border-radius: 12px; box-shadow: 0 3px 10px lightgray; display: flex; flex-direction: column; align-items: center; }
.num { font-size: 40px; color: #ff9933; }`,
  html: `<div class="page">
  <div class="side">
    <div class="logo">Իմ դասերը</div>
    <div class="link">Գլխավոր</div>
    <div class="link">Տնային</div>
    <div class="link">Գնահատական</div>
  </div>
  <div class="main">
    <div class="top">Բարև, Անի</div>
    <div class="row">
      <div class="stat"><div class="num">12</div><div>Դաս</div></div>
      <div class="stat"><div class="num">9</div><div>Տնային</div></div>
      <div class="stat"><div class="num">3</div><div>Մրցանակ</div></div>
    </div>
  </div>
</div>` },
{ t: "Հեռախոսի հավելված", x: "Ստեղծիր այս հեռախոսի էկրանը։ Վերևը և ներքևը տող են, ամբողջ հեռախոսը՝ սյուն։",
  css: `.phone { width: 320px; height: 520px; margin: 10px; background-color: #eeeeee; border: 8px solid #333333; border-radius: 34px; display: flex; flex-direction: column; justify-content: space-between; }
.bar { padding: 18px; background-color: #3399ff; color: white; font-size: 20px; border-radius: 24px; display: flex; justify-content: space-between; align-items: center; }
.list { display: flex; flex-direction: column; }
.song { margin: 6px 12px; padding: 12px; background-color: white; border-radius: 10px; display: flex; justify-content: space-between; align-items: center; }
.icon { width: 42px; height: 42px; border-radius: 10px; }
.nav { padding: 16px; background-color: white; border-radius: 24px; display: flex; justify-content: space-around; }`,
  html: `<div class="phone">
  <div class="bar"><div>Երաժշտություն</div><div>3</div></div>
  <div class="list">
    <div class="song"><img class="icon" src="@/music.svg" alt="Երգ"><div>Առաջին երգ</div><div>3:10</div></div>
    <div class="song"><img class="icon" src="@/guitar.svg" alt="Երգ"><div>Կիթառ</div><div>2:45</div></div>
    <div class="song"><img class="icon" src="@/star.svg" alt="Երգ"><div>Աստղեր</div><div>4:02</div></div>
  </div>
  <div class="nav"><div>Երգեր</div><div>Որոնում</div><div>Ես</div></div>
</div>` }
],
extra: [
{ kind: "Արագության մրցույթ", minutes: 6, t: "Զառի նիստեր", x: "Ո՞վ կստեղծի ամենաարագը։ Ստեղծիր զառի 3 նիստը `flex`-ով։",
  css: `.row { display: flex; }
.die { width: 150px; height: 150px; margin: 10px; padding: 18px; background-color: white; border: 3px solid #333333; border-radius: 22px; display: flex; flex-direction: column; justify-content: center; align-items: center; }
.two { width: 150px; height: 150px; margin: 10px; padding: 18px; background-color: white; border: 3px solid #333333; border-radius: 22px; display: flex; flex-direction: column; justify-content: space-between; align-items: center; }
.line { width: 150px; display: flex; justify-content: space-between; }
.dot { width: 34px; height: 34px; background-color: #e0405a; border-radius: 17px; }`,
  html: `<div class="row">
  <div class="die"><div class="dot"></div></div>
  <div class="two"><div class="dot"></div><div class="dot"></div></div>
  <div class="two">
    <div class="line"><div class="dot"></div><div class="dot"></div></div>
    <div class="line"><div class="dot"></div><div class="dot"></div></div>
  </div>
</div>` }
]};

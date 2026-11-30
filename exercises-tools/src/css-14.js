module.exports = {
easy: [
{ t: "Նույն լայնությամբ", x: "Երկու տուփին էլ տրված է 300 լայնություն։ Երկրորդին տուր `box-sizing: border-box` և տես տարբերությունը։",
  css: `.a { width: 300px; margin-bottom: 16px; padding: 30px; background-color: #3399ff; color: white; border: 8px solid #333333; }
.b { width: 300px; padding: 30px; background-color: #ff9933; color: white; border: 8px solid #333333; box-sizing: border-box; }`,
  html: `<div class="a">Ավելի լայն է</div>
<div class="b">Ուղիղ 300 է</div>` },
{ t: "Հավասար դաշտեր", x: "Դաշտերն ու կոճակը ճիշտ նույն լայնությունն ունեն։ Օգտագործիր `box-sizing`։",
  css: `.box { width: 360px; margin: 16px; padding: 22px; background-color: #eeeeee; border-radius: 14px; box-sizing: border-box; }
.field { display: block; width: 316px; margin-bottom: 12px; padding: 14px; font-size: 16px; border: 2px solid #3399ff; border-radius: 8px; box-sizing: border-box; }
.send { width: 316px; padding: 14px; font-size: 18px; color: white; background-color: #ff9933; border: 0; border-radius: 8px; box-sizing: border-box; cursor: pointer; }`,
  html: `<div class="box">
  <input class="field" type="text" placeholder="Անուն">
  <input class="field" type="email" placeholder="Էլ. փոստ">
  <button class="send">Գրանցվել</button>
</div>` },
{ t: "3 հավասար քարտ", x: "3 քարտը ճիշտ տեղավորվում են 900 լայնությամբ տողում։",
  css: `.row { width: 900px; display: flex; }
.card { width: 300px; padding: 24px; background-color: white; border: 2px solid #3399ff; box-sizing: border-box; text-align: center; font-family: Arial, sans-serif; }`,
  html: `<div class="row">
  <div class="card"><h3>Մեկ</h3><p>Առաջին քարտը</p></div>
  <div class="card"><h3>Երկու</h3><p>Երկրորդ քարտը</p></div>
  <div class="card"><h3>Երեք</h3><p>Երրորդ քարտը</p></div>
</div>` },
{ t: "Գնացուցակի քարտ", x: "Ստեղծիր այս գնացուցակի քարտը։",
  css: `.price { width: 320px; margin: 20px; padding: 28px; background-color: white; border-radius: 18px; box-shadow: 0 8px 24px lightgray; box-sizing: border-box; text-align: center; font-family: Arial, sans-serif; }
.name { color: #3399ff; font-size: 20px; font-weight: bold; letter-spacing: 3px; }
.sum { margin: 14px 0; font-size: 50px; font-weight: bold; }
.line { padding: 8px; border-bottom: 1px solid #eeeeee; }
.buy { margin-top: 18px; padding: 14px; color: white; background-color: #ff9933; border-radius: 10px; cursor: pointer; transition: transform 0.3s; }
.buy:hover { transform: scale(1.05); }`,
  html: `<div class="price">
  <div class="name">ԽՄԲԱԿ</div>
  <div class="sum">5000</div>
  <div class="line">8 դաս ամսական</div>
  <div class="line">Սեփական կայք</div>
  <div class="buy">Ընտրել</div>
</div>` }
],
medium: [
{ t: "Խաղի գլխավոր էջ", x: "Ստեղծիր այս գլխավոր էջը։ Սա կրկնություն է՝ `flex`, `position`, `transform`, տառատեսակներ։",
  css: `.head { padding: 16px 28px; color: white; background-color: #1b1f25; font-family: Arial, sans-serif; display: flex; justify-content: space-between; align-items: center; }
.logo { font-size: 24px; font-weight: bold; color: #ff9933; }
.link { margin-left: 18px; color: white; text-decoration: none; }
.link:hover { text-decoration: underline; }
.hero { position: relative; height: 340px; color: white; background-color: #26305c; font-family: Arial, sans-serif; display: flex; flex-direction: column; justify-content: center; align-items: center; }
.big { margin: 0; font-size: 50px; }
.pic { position: absolute; top: 30px; right: 40px; width: 110px; border-radius: 16px; transform: rotate(10deg); }
.play { margin-top: 20px; padding: 14px 36px; font-size: 20px; color: white; background-color: #3399ff; border-radius: 28px; cursor: pointer; transition: transform 0.3s; }
.play:hover { transform: scale(1.1); }`,
  html: `<div class="head">
  <div class="logo">Տիեզերք</div>
  <div>
    <a class="link" href="https://www.google.com">Խաղ</a>
    <a class="link" href="https://www.google.com">Հերոսներ</a>
  </div>
</div>
<div class="hero">
  <img class="pic" src="@/rocket.svg" alt="Հրթիռ">
  <h1 class="big">Թռիր մինչև Մարս</h1>
  <p>Քո հրթիռը սպասում է քեզ</p>
  <div class="play">Խաղալ</div>
</div>` },
{ t: "Գնացուցակ", x: "Ստեղծիր 3 փաթեթով այս գնացուցակը։ Մեջտեղինը մեծ է և ունի պիտակ։",
  css: `.page { padding: 40px 16px; background-color: #eeeeee; font-family: Arial, sans-serif; display: flex; justify-content: center; align-items: center; }
.plan { width: 250px; margin: 10px; padding: 24px; background-color: white; border-radius: 16px; box-sizing: border-box; text-align: center; }
.best { position: relative; width: 250px; margin: 10px; padding: 24px; color: white; background-color: #3399ff; border-radius: 16px; box-sizing: border-box; text-align: center; transform: scale(1.1); box-shadow: 0 10px 26px gray; }
.tag { position: absolute; top: -12px; right: 14px; padding: 4px 12px; font-size: 13px; background-color: #ff9933; border-radius: 12px; }
.sum { margin: 10px; font-size: 40px; font-weight: bold; }`,
  html: `<div class="page">
  <div class="plan"><h3>Փոքր</h3><div class="sum">2000</div><div>4 դաս</div></div>
  <div class="best"><div class="tag">Լավագույն</div><h3>Միջին</h3><div class="sum">5000</div><div>12 դաս</div></div>
  <div class="plan"><h3>Մեծ</h3><div class="sum">8000</div><div>24 դաս</div></div>
</div>` }
],
extra: [
{ kind: "Արագության մրցույթ", minutes: 7, t: "Սոցիալական գրառում", x: "Ո՞վ կստեղծի ամենաարագը։ Ստեղծիր այս գրառումը։",
  css: `.post { width: 420px; margin: 10px; padding: 16px; background-color: white; border: 1px solid lightgray; border-radius: 14px; box-sizing: border-box; font-family: Arial, sans-serif; }
.top { display: flex; align-items: center; }
.face { width: 50px; height: 50px; margin-right: 12px; border-radius: 25px; }
.name { font-weight: bold; }
.pic { width: 386px; margin: 12px 0; border-radius: 10px; }
.acts { display: flex; justify-content: space-around; }`,
  html: `<div class="post">
  <div class="top">
    <img class="face" src="@/avatar-b.svg" alt="Անի">
    <div class="name">Անի</div>
  </div>
  <img class="pic" src="@/sea.svg" alt="Ծով">
  <div class="acts"><div>Հավանել</div><div>Գրել</div><div>Ուղարկել</div></div>
</div>` }
]};

module.exports = {
easy: [
{ t: "Կողք կողքի", x: "Դիր 3 տուփը կողք կողքի։ Օգտագործիր `display: inline-block`։",
  css: `.box { display: inline-block; width: 150px; height: 150px; margin: 8px; background-color: #3399ff; border-radius: 12px; }`,
  html: `<div class="box"></div>
<div class="box"></div>
<div class="box"></div>` },
{ t: "Մենյու", x: "Ստեղծիր այս մենյուն։ Հղումները կանգնած են կողք կողքի։",
  css: `.bar { padding: 18px; background-color: #333333; text-align: center; }
.link { display: inline-block; padding: 8px 20px; margin: 0 6px; color: white; background-color: #3399ff; border-radius: 8px; }`,
  html: `<div class="bar">
  <a class="link" href="https://www.google.com">Գլխավոր</a>
  <a class="link" href="https://www.google.com">Խաղեր</a>
  <a class="link" href="https://www.google.com">Կապ</a>
</div>` },
{ t: "Տուփ դարձած հղում", x: "`a`-ն դարձրու `block`, որ ամբողջ տողը սեղմվող լինի։",
  css: `.row { display: block; margin: 10px; padding: 16px; font-size: 20px; background-color: #eeeeee; border-radius: 10px; }`,
  html: `<a class="row" href="https://www.google.com">Լուրեր</a>
<a class="row" href="https://www.google.com">Եղանակ</a>
<a class="row" href="https://www.google.com">Խաղեր</a>` },
{ t: "Թաքնված տուփ", x: "Այստեղ 4 տուփ կա, բայց երևում է 3-ը։ 3-րդը թաքցրու `display: none`-ով։",
  css: `.box { display: inline-block; width: 130px; padding: 30px 0; margin: 6px; color: white; font-size: 28px; text-align: center; background-color: #ff9933; border-radius: 12px; }
.hide { display: none; }`,
  html: `<div class="box">1</div>
<div class="box">2</div>
<div class="hide">3</div>
<div class="box">4</div>` }
],
medium: [
{ t: "Խանութի դարակ", x: "Ստեղծիր այս խանութը։ Քարտերը կանգնած են կողք կողքի։ Հովեր կա։",
  css: `.title { padding: 16px; margin: 0; color: white; background-color: #3399ff; text-align: center; }
.shop { padding: 16px; text-align: center; background-color: #eeeeee; }
.card { display: inline-block; width: 200px; margin: 10px; padding: 16px; background-color: white; border-radius: 14px; box-shadow: 0 3px 10px lightgray; cursor: pointer; transition: box-shadow 0.3s; }
.card:hover { box-shadow: 0 10px 24px gray; }
.pic { width: 110px; }
.price { color: #ff9933; font-size: 22px; }`,
  html: `<h1 class="title">Մրգեր և ուտեստ</h1>
<div class="shop">
  <div class="card">
    <img class="pic" src="@/apple.svg" alt="Խնձոր">
    <h3>Խնձոր</h3>
    <div class="price">400 դրամ</div>
  </div>
  <div class="card">
    <img class="pic" src="@/banana.svg" alt="Բանան">
    <h3>Բանան</h3>
    <div class="price">700 դրամ</div>
  </div>
  <div class="card">
    <img class="pic" src="@/pizza.svg" alt="Պիցցա">
    <h3>Պիցցա</h3>
    <div class="price">2000 դրամ</div>
  </div>
</div>` },
{ t: "Պիքսելներով սիրտ", x: "Ստեղծիր այս սիրտը փոքր քառակուսիներից։ Ամեն տողը առանձին `div` է։",
  css: `.row { height: 40px; }
.red { display: inline-block; width: 40px; height: 40px; background-color: #e0405a; }
.white { display: inline-block; width: 40px; height: 40px; background-color: white; }`,
  tags: ["display: inline-block", "width", "height", "background-color"],
  html: `<div class="row"><div class="white"></div><div class="red"></div><div class="red"></div><div class="white"></div><div class="red"></div><div class="red"></div><div class="white"></div></div>
<div class="row"><div class="red"></div><div class="red"></div><div class="red"></div><div class="red"></div><div class="red"></div><div class="red"></div><div class="red"></div></div>
<div class="row"><div class="red"></div><div class="red"></div><div class="red"></div><div class="red"></div><div class="red"></div><div class="red"></div><div class="red"></div></div>
<div class="row"><div class="white"></div><div class="red"></div><div class="red"></div><div class="red"></div><div class="red"></div><div class="red"></div><div class="white"></div></div>
<div class="row"><div class="white"></div><div class="white"></div><div class="red"></div><div class="red"></div><div class="red"></div><div class="white"></div><div class="white"></div></div>
<div class="row"><div class="white"></div><div class="white"></div><div class="white"></div><div class="red"></div><div class="white"></div><div class="white"></div><div class="white"></div></div>` }
],
extra: [
{ kind: "Պիքսել արտ", t: "Քո պիքսել նկարը", x: "Նույն ձևով՝ քառակուսիներով, նկարիր այս սունկը։ Հետո ստեղծիր քո պիքսել նկարը։",
  css: `.row { height: 34px; }
.r { display: inline-block; width: 34px; height: 34px; background-color: #d6453d; }
.w { display: inline-block; width: 34px; height: 34px; background-color: white; }
.y { display: inline-block; width: 34px; height: 34px; background-color: #f4dfa5; }
.b { display: inline-block; width: 34px; height: 34px; background-color: #1b1f25; }`,
  tags: ["display: inline-block", "width", "height", "background-color"],
  html: `<div class="row"><div class="w"></div><div class="w"></div><div class="b"></div><div class="b"></div><div class="b"></div><div class="b"></div><div class="w"></div><div class="w"></div></div>
<div class="row"><div class="w"></div><div class="b"></div><div class="r"></div><div class="w"></div><div class="w"></div><div class="r"></div><div class="b"></div><div class="w"></div></div>
<div class="row"><div class="b"></div><div class="r"></div><div class="r"></div><div class="r"></div><div class="r"></div><div class="r"></div><div class="r"></div><div class="b"></div></div>
<div class="row"><div class="b"></div><div class="w"></div><div class="r"></div><div class="r"></div><div class="r"></div><div class="r"></div><div class="w"></div><div class="b"></div></div>
<div class="row"><div class="w"></div><div class="b"></div><div class="b"></div><div class="b"></div><div class="b"></div><div class="b"></div><div class="b"></div><div class="w"></div></div>
<div class="row"><div class="w"></div><div class="w"></div><div class="b"></div><div class="y"></div><div class="y"></div><div class="b"></div><div class="w"></div><div class="w"></div></div>
<div class="row"><div class="w"></div><div class="w"></div><div class="b"></div><div class="b"></div><div class="b"></div><div class="b"></div><div class="w"></div><div class="w"></div></div>` }
]};

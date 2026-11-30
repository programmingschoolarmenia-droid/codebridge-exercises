module.exports = {
easy: [
{ t: "Նույն չափի input-ներ", x: "Ստեղծիր 2 դաշտ և կոճակ՝ բոլորը ճիշտ 280px լայն, թեև padding և border ունեն (`box-sizing: border-box`)։",
  css: `.field { width: 280px; margin-bottom: 10px; padding: 12px; border: 2px solid #3399ff; border-radius: 8px; box-sizing: border-box; display: block; }
.btn { width: 280px; padding: 12px; color: white; background-color: #3399ff; border-radius: 8px; box-sizing: border-box; text-align: center; }`,
  html: `<input class="field" type="text" placeholder="Անուն">
<input class="field" type="password" placeholder="Գաղտնաբառ">
<div class="btn">Մուտք</div>` },
{ t: "Լրացրու box-sizing-ը", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ը, որ երկու տուփն էլ լինեն ճիշտ 200px լայն։",
  code: `.a { width: 200px; padding: 30px; border: 10px solid red; ___: ___; }
.b { width: 200px; height: 40px; background: blue; }`,
  css: `.a { width: 200px; padding: 30px; margin-bottom: 10px; border: 10px solid #e53935; box-sizing: border-box; }
.b { width: 200px; height: 40px; background-color: #1e88e5; }`,
  html: `<div class="a">Ա</div>
<div class="b"></div>` },
{ t: "Երկու սյուն", x: "Ստեղծիր 2 հավասար սյուն 500px ծնողի մեջ՝ ամեն մեկը 250px padding-ով և border-ով։",
  css: `.row { width: 500px; display: flex; }
.col { width: 250px; padding: 20px; border: 3px solid #ff9933; box-sizing: border-box; }`,
  html: `<div class="row">
  <div class="col">Ձախ սյուն</div>
  <div class="col">Աջ սյուն</div>
</div>` },
{ t: "Քանի՞ պիքսել", kind: "Գուշակիր արդյունքը", x: "Առանց բացելու հաշվիր՝ երկու տուփերից յուրաքանչյուրը քանի պիքսել լայն կլինի։",
  code: `.a { width: 300px; padding: 20px; border: 5px solid; }
.b { width: 300px; padding: 20px; border: 5px solid; box-sizing: border-box; }` }
],
medium: [
{ t: "Բաժանորդագրության ձև", x: "Ստեղծիր այս ձևը՝ input և կոճակ մեկ տողում, միասին ճիշտ 420px։",
  css: `.box { width: 420px; padding: 20px; background-color: #e8f5e9; border-radius: 16px; box-sizing: border-box; }
.row { display: flex; }
.mail { width: 270px; padding: 12px; border: 2px solid #43a047; border-radius: 8px; box-sizing: border-box; }
.go { width: 110px; padding: 12px; color: white; text-align: center; background-color: #43a047; border-radius: 8px; box-sizing: border-box; }`,
  html: `<div class="box">
  <h3>Ստացիր նոր դասերը 📬</h3>
  <div class="row"><input class="mail" type="email" placeholder="email"><div class="go">OK</div></div>
</div>` },
{ t: "Ուղղիր քարտերը", kind: "Գտիր սխալը", x: "3 քարտը պետք է տեղավորվեն մեկ տողում, բայց չեն տեղավորվում։ Գտիր 3 սխալը։",
  code: `.row { width: 600px; display: flex; }
.card { width: 200px; padding: 20px; border: 2px solid gray; box-sizing: borderbox }
.cards { box-sizing: border-box; }`,
  css: `.row { width: 600px; display: flex; }
.card { width: 200px; padding: 20px; border: 2px solid gray; box-sizing: border-box; }`,
  html: `<div class="row"><div class="card">1</div><div class="card">2</div><div class="card">3</div></div>` }
],
extra: [
{ kind: "Ազատ թեմա", t: "Իմ ֆորման", x: "Ստեղծիր գրանցման ձև քո խաղի կամ ակումբի համար։ Բոլոր դաշտերն ու կոճակները պետք է ունենան նույն լայնությունը (`box-sizing`)։ Ավելացրու hover և ստվերներ։" }
]};

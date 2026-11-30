module.exports = {
easy: [
{ t: "Հեռախոսում թաքնվող նկար", x: "Մեծ էկրանում նկարը երևում է, իսկ 600px-ից նեղ էկրանում թաքնվում է (`@media`)։",
  css: `.hero { padding: 20px; background-color: #e8f5e9; display: flex; align-items: center; }
.pic { width: 200px; }
@media (max-width: 600px) { .pic { display: none; } }`,
  html: `<div class="hero"><h2>Բարի գալուստ անտառ 🌲</h2><img class="pic" src="@/forest.svg" alt=""></div>` },
{ t: "Լրացրու media-ն", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ 700px-ից նեղ էկրանում տեքստը փոքրանա, իսկ ֆոնը դառնա նարնջագույն։",
  code: `.title { font-size: 48px; background-color: #3399ff; }
___ (___: 700px) { .title { font-size: ___; background-color: orange; } }`,
  css: `.title { padding: 16px; font-size: 48px; color: white; background-color: #3399ff; }
@media (max-width: 700px) { .title { font-size: 26px; background-color: orange; } }`,
  html: `<h1 class="title">Իմ կայքը</h1>` },
{ t: "Մենյուն սյունով", x: "Լայն էկրանում մենյուն տողով է, իսկ 600px-ից նեղում՝ սյունով։",
  css: `.menu { display: flex; justify-content: space-around; padding: 10px; background-color: #333333; }
.item { padding: 10px; color: white; text-align: center; }
@media (max-width: 600px) { .menu { flex-direction: column; } }`,
  html: `<div class="menu"><div class="item">Գլխավոր</div><div class="item">Դասեր</div><div class="item">Կապ</div></div>` },
{ t: "Ո՞ր գույնը", kind: "Գուշակիր արդյունքը", x: "Էկրանը 500px լայն է։ Ի՞նչ գույնի կլինի ֆոնը։ Իսկ 900px-ի դեպքում։",
  code: `.page { background: white; }
@media (max-width: 800px) { .page { background: yellow; } }
@media (max-width: 400px) { .page { background: red; } }` }
],
medium: [
{ t: "Հարմարվող քարտեր", x: "3 քարտ լայն էկրանում մեկ տողում են, 700px-ից նեղում՝ իրար տակ և ավելի լայն։",
  css: `.cards { display: flex; justify-content: space-around; }
.card { width: 200px; margin: 8px; padding: 16px; text-align: center; background-color: #fff3e0; border-radius: 16px; }
.pic { width: 80px; }
@media (max-width: 700px) { .cards { flex-direction: column; align-items: center; } .card { width: 320px; } }`,
  html: `<div class="cards">
  <div class="card"><img class="pic" src="@/pizza.svg" alt=""><h4>Պիցցա</h4></div>
  <div class="card"><img class="pic" src="@/burger.svg" alt=""><h4>Բուրգեր</h4></div>
  <div class="card"><img class="pic" src="@/icecream.svg" alt=""><h4>Պաղպաղակ</h4></div>
</div>` },
{ t: "Ուղղիր media-ն", kind: "Գտիր սխալը", x: "Հեռախոսում վերնագիրը պետք է փոքրանա։ Գտիր 4 սխալը։",
  code: `.title { font-size: 50px; }
@media max-width: 600px { .title { font-size: 24 px } }
@medai (max-width: 600px) { title { color: red; } }`,
  css: `.title { font-size: 50px; color: #333333; }
@media (max-width: 600px) { .title { font-size: 24px; color: red; } }`,
  html: `<h1 class="title">Ողջույն</h1>` }
],
extra: [
{ kind: "Արագության մրցույթ", minutes: 8, t: "Հարմարվող վերնամաս", x: "Ո՞վ կստեղծի ամենաարագը։ Վերնամաս՝ լոգո և 3 հղում։ Հեռախոսում հղումները թաքնվում են և երևում է ☰ նշանը։",
  css: `.head { padding: 14px 20px; color: white; background-color: #6a1b9a; display: flex; justify-content: space-between; align-items: center; }
.links { display: flex; }
.link { margin-left: 16px; }
.burger { display: none; font-size: 28px; }
@media (max-width: 600px) { .links { display: none; } .burger { display: block; } }`,
  html: `<div class="head">
  <h2>🚀 Կոդ</h2>
  <div class="links"><div class="link">Գլխավոր</div><div class="link">Դասեր</div><div class="link">Կապ</div></div>
  <div class="burger">☰</div>
</div>` }
]};

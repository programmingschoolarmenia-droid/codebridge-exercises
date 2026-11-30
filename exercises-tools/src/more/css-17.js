module.exports = {
easy: [
{ t: "Ոլորվող տուփ", x: "Երկար տեքստը տեղավորիր 150px բարձրությամբ տուփում՝ ոլորման գծով (`overflow: auto`)։",
  css: `.box { width: 300px; height: 150px; padding: 12px; background-color: #fffde7; border: 2px solid #fdd835; overflow: auto; }`,
  html: `<div class="box">
<p>Մի անգամ մի փոքրիկ ռոբոտ որոշեց գնալ ճամփորդության։</p>
<p>Նա անցավ լեռներով, անտառներով և գետերով։</p>
<p>Ճանապարհին նա հանդիպեց կատվի, շան և թռչնի։</p>
<p>Բոլորը միասին գտան գանձը։</p>
<p>Վերջ 🎉</p>
</div>` },
{ t: "Լրացրու overflow-ը", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ մեծ նկարը կտրվի տուփի եզրերով, իսկ էջը սահուն ոլորվի։",
  code: `___ { scroll-behavior: ___; }
.frame { width: 200px; height: 120px; ___: hidden; }`,
  css: `html { scroll-behavior: smooth; }
.frame { width: 200px; height: 120px; border-radius: 16px; overflow: hidden; }
.pic { width: 320px; }`,
  html: `<div class="frame"><img class="pic" src="@/mountain.svg" alt=""></div>` },
{ t: "Հորիզոնական ոլորում", x: "Քարտերը մեկ տողում են, իսկ ծնողը ոլորվում է աջ-ձախ (`overflow: auto` + `flex`)։",
  css: `.strip { width: 420px; padding: 10px; background-color: #eeeeee; display: flex; overflow: auto; }
.card { width: 140px; height: 100px; margin-right: 10px; color: white; font-size: 30px; background-color: #3399ff; border-radius: 12px; display: flex; justify-content: center; align-items: center; }
.long { width: 820px; display: flex; }`,
  html: `<div class="strip"><div class="long">
  <div class="card">1</div><div class="card">2</div><div class="card">3</div><div class="card">4</div><div class="card">5</div>
</div></div>` },
{ t: "Կերևա՞ արդյոք", kind: "Գուշակիր արդյունքը", x: "Ներսի տուփը 300px է, ծնողը՝ 150px։ Ի՞նչ կերևա `hidden`, `auto` և `visible` դեպքերում։",
  code: `.parent { width: 150px; height: 150px; overflow: hidden; }
.child { width: 300px; height: 300px; }` }
],
medium: [
{ t: "Էջի նավարկություն", x: "Ստեղծիր մենյու՝ հղումներ դեպի էջի բաժիններ (`href=\"#about\"`), սահուն ոլորումով։ Բաժինները բարձր են։",
  css: `html { scroll-behavior: smooth; }
.menu { padding: 12px; background-color: #333333; }
.link { margin-right: 16px; color: white; }
.part1 { height: 300px; padding: 20px; background-color: #e3f2fd; }
.part2 { height: 300px; padding: 20px; background-color: #fff3e0; }`,
  html: `<div class="menu"><a class="link" href="#about">Մեր մասին</a><a class="link" href="#contact">Կապ</a></div>
<div class="part1" id="about"><h2>Մեր մասին</h2></div>
<div class="part2" id="contact"><h2>Կապ</h2></div>` },
{ t: "Ուղղիր կտրված նկարը", kind: "Գտիր սխալը", x: "Նկարը պետք է կտրվի կլոր շրջանակով, իսկ էջը սահուն ոլորվի։ Գտիր 3 սխալը։",
  code: `body { scroll-behaviour: smooth; }
.round { width: 150px; height: 150px; border-radius: 75px; overflow: hiden; }`,
  css: `html { scroll-behavior: smooth; }
.round { width: 150px; height: 150px; border-radius: 75px; overflow: hidden; }
.pic { width: 220px; }`,
  html: `<div class="round"><img class="pic" src="@/forest.svg" alt=""></div>` }
],
extra: [
{ kind: "Արագության մրցույթ", minutes: 7, t: "Չաթի պատուհան", x: "Ո՞վ կստեղծի ամենաարագը։ Չաթ՝ վերնագիր, 200px բարձրությամբ ոլորվող հաղորդագրություններ և ներքևում input։",
  css: `.chat { width: 300px; border: 2px solid #3399ff; border-radius: 14px; }
.head { padding: 10px; color: white; background-color: #3399ff; }
.msgs { height: 200px; padding: 10px; overflow: auto; }
.msg { margin-bottom: 8px; padding: 8px; background-color: #eeeeee; border-radius: 10px; }
.field { width: 280px; margin: 8px; padding: 8px; box-sizing: border-box; }`,
  html: `<div class="chat">
  <div class="head">💬 Դասարան</div>
  <div class="msgs">
    <div class="msg">Բարև բոլորին</div><div class="msg">Ո՞վ արեց տնայինը</div><div class="msg">Ես 😎</div>
    <div class="msg">Ինձ օգնեք 🙏</div><div class="msg">Վաղը CSS ենք անցնում</div><div class="msg">Ուռա 🎉</div>
  </div>
  <input class="field" type="text" placeholder="Գրիր...">
</div>` }
]};

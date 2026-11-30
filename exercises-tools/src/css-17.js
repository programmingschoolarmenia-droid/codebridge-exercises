const f = require("./_final.js");
module.exports = {
easy: [
{ t: "Քայլ 1. Վերնամաս", x: "Սկսում ենք մեր վերջնական կայքը։ Ստեղծիր վերնամասը։ Այն ֆիքսված է վերևում։",
  css: f.head, html: f.headHtml },
{ t: "Քայլ 2. Գլխավոր նկար", x: "Ստեղծիր գլխավոր նկարը։ Նկարը ավելի մեծ է, քան տուփը։ Ավելորդ մասը թաքցրու `overflow: hidden`-ով։",
  css: f.hero, html: f.heroHtml },
{ t: "Կարդալու տուփ", x: "Տեքստը չի տեղավորվում։ Տուր `overflow: auto`, որ տուփի ներսում ոլորվի։",
  css: `.box { width: 420px; height: 170px; padding: 18px; overflow: auto; background-color: #eeeeee; border-radius: 12px; font-size: 20px; font-family: Arial, sans-serif; }`,
  html: `<div class="box">
  <h3>Մեր պատմությունը</h3>
  <p>Մենք սկսեցինք 5 ընկերներով։</p>
  <p>Առաջին արկածը սարերում էր։</p>
  <p>Հետո գնացինք ծովի ափ։</p>
  <p>Հիմա մենք շատ ենք։</p>
  <p>Միացիր մեզ և դու։</p>
</div>` },
{ t: "Սահուն ոլորում", x: "Սեղմիր հղումների վրա։ Էջը սահուն ոլորվում է դեպի բաժինը։ `html`-ին տուր `scroll-behavior: smooth`, իսկ բաժիններին՝ `id`։",
  scrollH: 360,
  css: `html { scroll-behavior: smooth; }
.nav { padding: 18px; background-color: #333333; font-family: Arial, sans-serif; text-align: center; }
.link { margin: 0 12px; color: white; }
.a { height: 500px; padding: 30px; font-size: 40px; background-color: #d7ecff; }
.b { height: 500px; padding: 30px; font-size: 40px; background-color: #ffe9d1; }
.c { height: 500px; padding: 30px; font-size: 40px; background-color: #dcf2de; }`,
  html: `<div class="nav">
  <a class="link" href="#one">Մեկ</a>
  <a class="link" href="#two">Երկու</a>
  <a class="link" href="#three">Երեք</a>
</div>
<div class="a" id="one">Մեկ</div>
<div class="b" id="two">Երկու</div>
<div class="c" id="three">Երեք</div>` }
],
medium: [
{ t: "Մեծացող նկար", x: "Մկնիկի տակ նկարը մեծանում է, բայց քարտից դուրս չի գալիս։ Օգտագործիր `overflow: hidden` և `scale`։",
  css: `.card { width: 340px; height: 220px; margin: 20px; overflow: hidden; border-radius: 18px; box-shadow: 0 6px 18px gray; }
.pic { width: 340px; height: 220px; transition: transform 0.6s; }
.pic:hover { transform: scale(1.4); }`,
  html: `<div class="card">
  <img class="pic" src="@/forest.svg" alt="Անտառ">
</div>` },
{ t: "Քայլ 3. Միացրու", x: "Միացրու վերնամասը և գլխավոր նկարը։ Ավելացրու սահուն ոլորում և «Վայրեր» բաժին։ Ոլորիր ու տես՝ վերնամասը մնում է վերևում։",
  scrollH: 480,
  css: `html { scroll-behavior: smooth; }
${f.head}
${f.hero}
.empty { height: 700px; padding: 30px; font-family: Arial, sans-serif; font-size: 34px; text-align: center; background-color: #eeeeee; }`,
  html: `${f.headHtml}
${f.heroHtml}
<div class="empty" id="places">Վայրեր</div>
<div class="empty" id="team">Թիմ</div>
<div class="empty" id="contact">Կապ</div>` }
],
extra: [
{ kind: "Գտիր սխալը", t: "Չաշխատող ոլորում", x: "Սեղմելիս էջը չի գնում բաժնին և չի ոլորվում սահուն։ Գտիր 3 սխալը և ուղղիր։",
  code: `<style>
  .html {
    scroll-behaviour: smooth;
  }
</style>

<a href="places">Վայրեր</a>

<div id="#places">Մեր վայրերը</div>` }
]};

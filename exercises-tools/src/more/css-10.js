module.exports = {
easy: [
{ t: "Արևը երկնքում", x: "Մեծ կապույտ երկնքի մեջ արևը դիր `position: absolute`-ով՝ վերևից 30px, ձախից 300px։",
  css: `.sky { width: 460px; height: 240px; background-color: #81d4fa; border-radius: 16px; }
.sun { position: absolute; top: 30px; left: 300px; width: 80px; }`,
  html: `<div class="sky"><img class="sun" src="@/sun.svg" alt="Արև"></div>` },
{ t: "Լրացրու դիրքը", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ աստղը լինի վերևից 50px, ձախից 120px։",
  code: `.star { ___: absolute; ___: 50px; ___: 120px; width: 60px; }`,
  css: `.space { width: 300px; height: 200px; background-color: #1a237e; }
.star { position: absolute; top: 50px; left: 120px; width: 60px; }`,
  html: `<div class="space"><img class="star" src="@/star.svg" alt="Աստղ"></div>` },
{ t: "Տան պատուհան", x: "Ստեղծիր տուն (մեծ տուփ) և երկու պատուհան absolute-ով։",
  css: `.house { width: 300px; height: 220px; background-color: #ffcc80; }
.w1 { position: absolute; top: 50px; left: 40px; width: 70px; height: 70px; background-color: #81d4fa; border: 4px solid white; }
.w2 { position: absolute; top: 50px; left: 210px; width: 70px; height: 70px; background-color: #81d4fa; border: 4px solid white; }
.door { position: absolute; top: 150px; left: 135px; width: 50px; height: 78px; background-color: #6d4c41; }`,
  html: `<div class="house">
  <div class="w1"></div>
  <div class="w2"></div>
  <div class="door"></div>
</div>` },
{ t: "Որտե՞ղ կհայտնվի", kind: "Գուշակիր արդյունքը", x: "Առանց բացելու ասա՝ երկու տուփերից որն է ավելի ձախ և որն ավելի ներքև։",
  code: `.a { position: absolute; top: 100px; left: 20px; }
.b { position: absolute; top: 20px; left: 100px; }` }
],
medium: [
{ t: "Ծովային տեսարան", x: "Ստեղծիր ծով՝ ձուկ, նավ և արև absolute դիրքերով։",
  css: `.sea { width: 520px; height: 300px; background-color: #29b6f6; border-radius: 16px; }
.sun { position: absolute; top: 20px; left: 420px; width: 70px; }
.boat { position: absolute; top: 90px; left: 60px; font-size: 60px; }
.fish1 { position: absolute; top: 210px; left: 200px; width: 70px; }
.fish2 { position: absolute; top: 240px; left: 360px; width: 50px; }`,
  html: `<div class="sea">
  <img class="sun" src="@/sun.svg" alt="">
  <div class="boat">⛵</div>
  <img class="fish1" src="@/fish.svg" alt="">
  <img class="fish2" src="@/fish.svg" alt="">
</div>` },
{ t: "Ուղղիր դեմքը", kind: "Գտիր սխալը", x: "Աչքերն ու բերանը պետք է դեմքի վրա լինեն։ Գտիր 4 սխալը։",
  code: `.face { width: 200px; height: 200px; background-color: gold; border-radius: 100px; }
.eye1 { position: absolut; top: 60px; left: 50px; }
.eye2 { position: absolute; top: 60px left: 120px; }
.mouth { position: absolute; top: 130; left: 60px; }
.eye1, .eye2 { width: 30px; height: 30px; }`,
  css: `.face { width: 200px; height: 200px; background-color: gold; border-radius: 100px; }
.eye1 { position: absolute; top: 60px; left: 50px; width: 30px; height: 30px; background-color: #333333; border-radius: 15px; }
.eye2 { position: absolute; top: 60px; left: 120px; width: 30px; height: 30px; background-color: #333333; border-radius: 15px; }
.mouth { position: absolute; top: 130px; left: 60px; width: 90px; height: 20px; background-color: #e53935; border-radius: 10px; }`,
  html: `<div class="face">
  <div class="eye1"></div>
  <div class="eye2"></div>
  <div class="mouth"></div>
</div>` }
],
extra: [
{ kind: "Պիքսել արտ", t: "Ձմեռային դաշտ", x: "Absolute դիրքերով ստեղծիր ձմեռային դաշտ՝ ձյան փաթիլներ ❄️ տարբեր տեղերում, ծառ և տուն։ Ավելացրու քո մանրամասները։",
  css: `.field { width: 500px; height: 280px; background-color: #e3f2fd; border-radius: 16px; }
.tree { position: absolute; top: 120px; left: 40px; width: 110px; }
.house { position: absolute; top: 140px; left: 320px; width: 130px; }
.f1 { position: absolute; top: 20px; left: 80px; font-size: 30px; }
.f2 { position: absolute; top: 50px; left: 250px; font-size: 22px; }
.f3 { position: absolute; top: 30px; left: 420px; font-size: 34px; }`,
  html: `<div class="field">
  <img class="tree" src="@/tree.svg" alt="">
  <img class="house" src="@/house.svg" alt="">
  <div class="f1">❄️</div><div class="f2">❄️</div><div class="f3">❄️</div>
</div>` }
]};

module.exports = {
easy: [
{ t: "Թեքված պիտակ", x: "Ստեղծիր 3 պիտակ, ամեն մեկը տարբեր անկյունով պտտված (`rotate`)։",
  css: `.a { display: inline-block; margin: 20px; padding: 10px 16px; color: white; background-color: #e53935; transform: rotate(-10deg); }
.b { display: inline-block; margin: 20px; padding: 10px 16px; color: white; background-color: #43a047; transform: rotate(5deg); }
.c { display: inline-block; margin: 20px; padding: 10px 16px; color: white; background-color: #1e88e5; transform: rotate(15deg); }`,
  html: `<div class="a">Զեղչ</div><div class="b">Նոր</div><div class="c">Հիթ</div>` },
{ t: "Լրացրու transform-ը", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ նկարը hover-ի ժամանակ մեծանա 1.3 անգամ և պտտվի 10°։",
  code: `.pic { width: 140px; transition: ___ 0.4s; }
.pic:hover { transform: ___(1.3) ___(10deg); }`,
  css: `.pic { width: 140px; margin: 40px; transition: transform 0.4s; }
.pic:hover { transform: scale(1.3) rotate(10deg); }`,
  html: `<img class="pic" src="@/rocket.svg" alt="Հրթիռ">` },
{ t: "Ադամանդ", x: "Քառակուսին պտտիր 45°, որ դառնա ադամանդ, իսկ hover-ի ժամանակ ավելի պտտվի։",
  css: `.diamond { width: 100px; height: 100px; margin: 50px; background-color: #00bcd4; transform: rotate(45deg); transition: transform 0.5s; }
.diamond:hover { transform: rotate(225deg); }`,
  html: `<div class="diamond"></div>` },
{ t: "Ո՞ւր կգնա", kind: "Գուշակիր արդյունքը", x: "Առանց բացելու ասա՝ hover-ի ժամանակ տուփը ո՞ր կողմ և քանի պիքսել կշարժվի։",
  code: `.box { transition: transform 1s; }
.box:hover { transform: translate(-40px, 20px); }` }
],
medium: [
{ t: "Խաղաքարտեր հովհարով", x: "Ստեղծիր 3 քարտ, որոնք դասավորված են հովհարով (`rotate` և `translate`), hover-ի ժամանակ քարտը բարձրանում է։",
  css: `.hand { position: relative; width: 360px; height: 260px; }
.c1 { position: absolute; top: 40px; left: 60px; width: 120px; height: 170px; font-size: 50px; background-color: white; border: 2px solid #333333; border-radius: 12px; display: flex; justify-content: center; align-items: center; transform: rotate(-15deg); transition: transform 0.3s; }
.c2 { position: absolute; top: 30px; left: 120px; width: 120px; height: 170px; font-size: 50px; background-color: white; border: 2px solid #333333; border-radius: 12px; display: flex; justify-content: center; align-items: center; transition: transform 0.3s; }
.c3 { position: absolute; top: 40px; left: 180px; width: 120px; height: 170px; font-size: 50px; background-color: white; border: 2px solid #333333; border-radius: 12px; display: flex; justify-content: center; align-items: center; transform: rotate(15deg); transition: transform 0.3s; }
.c1:hover { transform: rotate(-15deg) translateY(-30px); }
.c2:hover { transform: translateY(-30px); }
.c3:hover { transform: rotate(15deg) translateY(-30px); }`,
  html: `<div class="hand">
  <div class="c1">♠️</div>
  <div class="c2">♥️</div>
  <div class="c3">♦️</div>
</div>` },
{ t: "Ուղղիր պտույտը", kind: "Գտիր սխալը", x: "Հողմաղացը պետք է թեքված լինի և hover-ի ժամանակ պտտվի։ Գտիր 4 սխալը։",
  code: `.mill { width: 120px; height: 120px; transform: rotate(20); transition: transfrom 1s; }
.mill:hover { transform: rotate(380deg) }
.mill:hover { transform: scale(1,5); }`,
  css: `.mill { width: 120px; height: 120px; margin: 40px; font-size: 100px; transform: rotate(20deg); transition: transform 1s; }
.mill:hover { transform: rotate(380deg) scale(1.5); }`,
  html: `<div class="mill">🌀</div>` }
],
extra: [
{ kind: "Մինի խաղ", t: "Կռահիր պտույտը", x: "6 սլաք ⬆️, ամեն մեկը տարբեր անկյունով պտտված (`rotate`)։ Ընկերդ պետք է ասի, թե ամեն մեկը ո՞ր ժամի ուղղությամբ է նայում։",
  css: `.arrows { display: flex; justify-content: space-around; padding: 20px; font-size: 50px; }
.a1 { transform: rotate(0deg); }
.a2 { transform: rotate(90deg); }
.a3 { transform: rotate(180deg); }
.a4 { transform: rotate(270deg); }
.a5 { transform: rotate(45deg); }
.a6 { transform: rotate(135deg); }`,
  html: `<div class="arrows">
  <div class="a1">⬆️</div><div class="a2">⬆️</div><div class="a3">⬆️</div>
  <div class="a4">⬆️</div><div class="a5">⬆️</div><div class="a6">⬆️</div>
</div>` }
]};

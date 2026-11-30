module.exports = {
easy: [
{ t: "Մուգ կոճակ", x: "Կոճակը մկնիկը վրան տանելիս մգանում է, իսկ կուրսորը դառնում է ձեռք (`cursor: pointer`)։",
  css: `.btn { width: 180px; padding: 14px; color: white; text-align: center; background-color: #3399ff; border-radius: 10px; cursor: pointer; transition: background-color 0.3s; }
.btn:hover { background-color: #1269c0; }`,
  html: `<div class="btn">Սեղմիր ինձ</div>` },
{ t: "Լրացրու hover-ը", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ քարտը hover-ի ժամանակ սահուն թափանցիկ դառնա։",
  code: `.card { width: 200px; height: 120px; background-color: #ff9933; ___: opacity 0.5s; }
.card___ { ___: 0.3; }`,
  css: `.card { width: 200px; height: 120px; background-color: #ff9933; border-radius: 12px; transition: opacity 0.5s; }
.card:hover { opacity: 0.3; }`,
  html: `<div class="card"></div>` },
{ t: "Տառերի միջև", x: "Ստեղծիր 3 վերնագիր տարբեր `letter-spacing`-ով, իսկ վերջինը՝ hover-ի ժամանակ ընդլայնվող։",
  css: `.a { letter-spacing: 1px; }
.b { letter-spacing: 6px; }
.c { letter-spacing: 1px; color: #ff9933; transition: letter-spacing 0.4s; cursor: pointer; }
.c:hover { letter-spacing: 12px; }`,
  html: `<h2 class="a">CODEBRIDGE</h2>
<h2 class="b">CODEBRIDGE</h2>
<h2 class="c">CODEBRIDGE</h2>` },
{ t: "Ի՞նչ կլինի hover-ին", kind: "Գուշակիր արդյունքը", x: "Առանց բացելու ասա՝ ինչ կփոխվի և որքան արագ, երբ մկնիկը տանես տուփի վրա։",
  code: `.box { width: 100px; height: 100px; background: red; transition: width 2s; }
.box:hover { width: 300px; background: blue; }` }
],
medium: [
{ t: "Ընտրացանկ hover-ով", x: "Ստեղծիր ուղղահայաց մենյու։ Hover-ի ժամանակ կետը գունավորվում է և տեքստը հեռանում է ձախից (`padding-left`)։",
  css: `.menu { width: 240px; background-color: #222222; border-radius: 12px; padding: 10px; }
.item { padding: 12px; color: white; border-radius: 8px; cursor: pointer; transition: padding-left 0.3s, background-color 0.3s; }
.item:hover { padding-left: 30px; background-color: #ff9933; }`,
  html: `<div class="menu">
  <div class="item">Գլխավոր</div>
  <div class="item">Խաղեր</div>
  <div class="item">Նկարներ</div>
  <div class="item">Կապ</div>
</div>` },
{ t: "Ուղղիր hover-ը", kind: "Գտիր սխալը", x: "Hover-ը չի աշխատում և անցումը կտրուկ է։ Այս CSS-ում 4 սխալ կա։",
  code: `.btn { padding: 12px; background-color: green; transition: 0.3; }
.btn : hover { background-color: darkgreen; }
.btn:hovr { cursor: pointer }
.btn:hover { opacity 0.8; }`,
  css: `.btn { width: 160px; padding: 12px; color: white; text-align: center; background-color: green; border-radius: 8px; transition: 0.3s; }
.btn:hover { background-color: darkgreen; cursor: pointer; opacity: 0.8; }`,
  html: `<div class="btn">Պահել</div>` }
],
extra: [
{ kind: "Մինի խաղ", t: "Գտիր ճիշտ կոճակը", x: "6 նույն տեսքի տուփ։ Միայն մեկը hover-ի ժամանակ կանաչում է 🎉, մյուսները՝ կարմրում։ Ընկերդ թող գտնի ճիշտը։",
  css: `.no { width: 90px; height: 90px; margin: 8px; background-color: #3399ff; border-radius: 12px; cursor: pointer; transition: background-color 0.3s; }
.no:hover { background-color: #e53935; }
.yes { width: 90px; height: 90px; margin: 8px; background-color: #3399ff; border-radius: 12px; cursor: pointer; transition: background-color 0.3s; }
.yes:hover { background-color: #43a047; }`,
  html: `<div class="no"></div>
<div class="no"></div>
<div class="no"></div>
<div class="yes"></div>
<div class="no"></div>
<div class="no"></div>` }
]};

module.exports = {
easy: [
{ t: "Գունավոր տեքստ", x: "Ստեղծիր այս տողերը։ Ամեն մեկին տուր իր `class`-ը և գույնը։",
  css: `.red { color: red; }
.green { color: green; }
.orange { color: orange; }
.blue { color: blue; }`,
  html: `<p class="red">Կարմիր խնձոր</p>
<p class="green">Կանաչ տանձ</p>
<p class="orange">Նարնջագույն նարինջ</p>
<p class="blue">Կապույտ երկինք</p>` },
{ t: "Մեծ և փոքր", x: "Ստեղծիր տարբեր չափսի այս տեքստերը։",
  css: `.big { font-size: 60px; }
.middle { font-size: 36px; }
.small { font-size: 18px; }`,
  html: `<p class="big">Փիղ</p>
<p class="middle">Շուն</p>
<p class="small">Մուկ</p>` },
{ t: "Հայաստանի դրոշը", x: "Ստեղծիր դրոշը 3 `div`-ով։ Ամեն շերտը 400 լայն է, 70 բարձր։",
  css: `.red { width: 400px; height: 70px; background-color: #d90012; }
.blue { width: 400px; height: 70px; background-color: #0033a0; }
.orange { width: 400px; height: 70px; background-color: #f2a800; }`,
  html: `<div class="red"></div>
<div class="blue"></div>
<div class="orange"></div>` },
{ t: "Վերնագիր կենտրոնում", x: "Ստեղծիր այս գունավոր բլոկը։ Տեքստը կենտրոնում է։",
  css: `.box { height: 120px; background-color: #3399ff; color: white; font-size: 44px; text-align: center; }`,
  html: `<div class="box">Բարի գալուստ</div>` }
],
medium: [
{ t: "Իմ էջը", x: "Ստեղծիր այս էջը։ Ամեն մաս իր գույնն ու չափսն ունի։",
  css: `.head { height: 90px; background-color: #3399ff; color: white; font-size: 40px; text-align: center; }
.text { height: 120px; background-color: #eeeeee; font-size: 24px; text-align: center; }
.offer { height: 80px; background-color: #ff9933; color: white; font-size: 30px; text-align: center; }
.foot { height: 50px; background-color: #333333; color: white; font-size: 16px; text-align: center; }`,
  html: `<div class="head">Իմ կայքը</div>
<div class="text">Այստեղ ես գրում եմ իմ մասին։</div>
<div class="offer">Սա կարևոր է</div>
<div class="foot">Ստեղծել է Անին</div>` },
{ t: "Կենդանիների էջ", x: "Ստեղծիր այս էջը։ `class` կարող ես տալ նաև նկարին և `h1`-ին։",
  css: `.title { color: #ff9933; font-size: 50px; text-align: center; background-color: #eeeeee; }
.photo { width: 180px; height: 180px; }
.note { color: #3399ff; font-size: 26px; text-align: center; }`,
  html: `<h1 class="title">Կենդանիներ</h1>
<img class="photo" src="@/fish.svg" alt="Ձուկ">
<img class="photo" src="@/bird.svg" alt="Թռչուն">
<img class="photo" src="@/rabbit.svg" alt="Նապաստակ">
<p class="note">Ո՞րն է քո սիրածը</p>` }
],
extra: [
{ kind: "Արագության մրցույթ", minutes: 5, t: "3 դրոշ", x: "Ո՞վ կստեղծի ամենաարագը։ Ստեղծիր այս 3 դրոշը՝ իրար տակ։",
  css: `.white { width: 300px; height: 40px; background-color: #f4f4f4; }
.blue { width: 300px; height: 40px; background-color: #0039a6; }
.red { width: 300px; height: 40px; background-color: #d52b1e; }
.black { width: 300px; height: 40px; background-color: #000000; }
.yellow { width: 300px; height: 40px; background-color: #ffcc00; }
.empty { height: 24px; }
.red2 { width: 300px; height: 40px; background-color: #dd0000; }
.green { width: 300px; height: 60px; background-color: #009a44; }
.gold { width: 300px; height: 60px; background-color: #fcd116; }`,
  html: `<div class="white"></div>
<div class="blue"></div>
<div class="red"></div>
<div class="empty"></div>
<div class="black"></div>
<div class="red2"></div>
<div class="yellow"></div>
<div class="empty"></div>
<div class="gold"></div>
<div class="green"></div>` }
]};

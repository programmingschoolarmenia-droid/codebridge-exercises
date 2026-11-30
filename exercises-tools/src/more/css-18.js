module.exports = {
easy: [
{ t: "Գնային քարտ", x: "Ստեղծիր սակագնային քարտ՝ վերնագիր, մեծ գին, ցուցակ և կոճակ, hover-ով բարձրացող։",
  css: `.plan { width: 240px; padding: 24px; text-align: center; background-color: white; border: 2px solid #3399ff; border-radius: 18px; transition: transform 0.3s; }
.plan:hover { transform: translateY(-10px); }
.price { font-size: 44px; font-weight: bold; color: #3399ff; }
.btn { margin-top: 14px; padding: 10px; color: white; background-color: #3399ff; border-radius: 10px; }`,
  html: `<div class="plan">
  <h3>Սկսնակ</h3>
  <div class="price">0 ֏</div>
  <ul><li>5 դաս</li><li>Վարժություններ</li></ul>
  <div class="btn">Ընտրել</div>
</div>` },
{ t: "Լրացրու կայքի ներքնամասը", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ ներքնամասը լինի մուգ, երեք սյունով, հավասար բաշխված։",
  code: `.footer { padding: 24px; color: white; background-color: ___; display: ___; justify-content: ___; }`,
  css: `.footer { padding: 24px; color: white; background-color: #1b1f25; display: flex; justify-content: space-around; }
.col { width: 140px; }`,
  html: `<div class="footer">
  <div class="col"><h4>Մենք</h4><p>CodeBridge</p></div>
  <div class="col"><h4>Դասեր</h4><p>HTML · CSS</p></div>
  <div class="col"><h4>Կապ</h4><p>📞 010 00 00 00</p></div>
</div>` },
{ t: "Թիմի անդամ", x: "Ստեղծիր թիմի անդամի քարտ՝ կլոր նկար, անուն, դեր և սոց. կոճակներ։",
  css: `.member { width: 220px; padding: 20px; text-align: center; background-color: #f3e5f5; border-radius: 20px; }
.face { width: 100px; border-radius: 50px; border: 4px solid #ab47bc; }
.role { color: #8e24aa; }
.icons { display: flex; justify-content: center; }
.icon { width: 36px; height: 36px; margin: 4px; background-color: white; border-radius: 18px; display: flex; justify-content: center; align-items: center; }`,
  html: `<div class="member">
  <img class="face" src="@/avatar-orange.svg" alt="">
  <h3>Մարի</h3>
  <div class="role">Դիզայներ</div>
  <div class="icons"><div class="icon">📷</div><div class="icon">✉️</div></div>
</div>` },
{ t: "Ի՞նչ սխալ կա դասավորության մեջ", kind: "Գուշակիր արդյունքը", x: "Այս 3 քարտը պետք է մեկ տողում լինեին, բայց չեն։ Գուշակիր՝ ինչու։",
  code: `.row { width: 600px; display: flex; flex-wrap: wrap; }
.card { width: 200px; padding: 10px; border: 1px solid gray; }` }
],
medium: [
{ t: "Ծառայություններ", x: "Ստեղծիր «Ծառայություններ» բաժին՝ 3 քարտ նկարով, hover-ի ժամանակ գույնը փոխվում է։",
  css: `.services { padding: 20px; background-color: #f5f5f5; display: flex; justify-content: space-around; }
.service { width: 180px; padding: 18px; text-align: center; background-color: white; border-radius: 16px; transition: background-color 0.3s, color 0.3s; }
.service:hover { color: white; background-color: #ff9933; }
.pic { width: 70px; }`,
  html: `<div class="services">
  <div class="service"><img class="pic" src="@/camera.svg" alt=""><h4>Լուսանկար</h4></div>
  <div class="service"><img class="pic" src="@/music.svg" alt=""><h4>Երաժշտություն</h4></div>
  <div class="service"><img class="pic" src="@/game.svg" alt=""><h4>Խաղեր</h4></div>
</div>` },
{ t: "Ձևափոխիր բաժինը", kind: "Ձևափոխիր", x: "Այս «Կապ» բաժինը անհարմար է։ Փոխիր CSS-ը, որ ստացվի ներքևի օրինակը։",
  code: `.contact { background: white; }
.field { width: 100px; }
.send { color: black; }`,
  css: `.contact { width: 360px; padding: 24px; background-color: #e3f2fd; border-radius: 18px; display: flex; flex-direction: column; }
.field { margin-bottom: 10px; padding: 12px; border: 2px solid #90caf9; border-radius: 10px; box-sizing: border-box; }
.send { padding: 12px; color: white; text-align: center; background-color: #1e88e5; border-radius: 10px; }`,
  html: `<div class="contact">
  <h3>Գրիր մեզ</h3>
  <input class="field" type="text" placeholder="Անուն">
  <textarea class="field" placeholder="Հաղորդագրություն"></textarea>
  <div class="send">Ուղարկել</div>
</div>` }
],
extra: [
{ kind: "Ազատ թեմա", t: "Իմ բաժինը", x: "Քո վերջնական կայքի համար ստեղծիր ևս մեկ բաժին (օր.՝ «Կարծիքներ» կամ «Հաճախ տրվող հարցեր»)՝ flex, hover, transform և ստվերներ։" }
]};

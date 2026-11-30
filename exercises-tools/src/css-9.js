module.exports = {
easy: [
{ t: "Պատկերասրահ", x: "Շատ նկարներ են։ Թող տեղ չունենալիս իջնեն նոր տող։ Օգտագործիր `flex-wrap: wrap`։",
  css: `.gallery { width: 620px; padding: 10px; background-color: #eeeeee; display: flex; flex-wrap: wrap; justify-content: center; }
.pic { width: 180px; height: 180px; margin: 8px; border-radius: 12px; }`,
  html: `<div class="gallery">
  <img class="pic" src="@/cat.svg" alt="Կատու">
  <img class="pic" src="@/dog.svg" alt="Շուն">
  <img class="pic" src="@/rabbit.svg" alt="Նապաստակ">
  <img class="pic" src="@/fish.svg" alt="Ձուկ">
  <img class="pic" src="@/bird.svg" alt="Թռչուն">
  <img class="pic" src="@/tree.svg" alt="Ծառ">
</div>` },
{ t: "Հետաքրքրություններ", x: "Ստեղծիր փոքր պիտակների այս խումբը։ Տող չհերիքելիս իջնում են ներքև։",
  css: `.tags { width: 460px; padding: 14px; border: 2px solid #3399ff; border-radius: 14px; display: flex; flex-wrap: wrap; }
.tag { margin: 5px; padding: 8px 16px; color: white; background-color: #ff9933; border-radius: 20px; }`,
  html: `<div class="tags">
  <div class="tag">Ֆուտբոլ</div>
  <div class="tag">Շախմատ</div>
  <div class="tag">Նկարչություն</div>
  <div class="tag">Երաժշտություն</div>
  <div class="tag">Ծրագրավորում</div>
  <div class="tag">Լող</div>
  <div class="tag">Գրքեր</div>
  <div class="tag">Խաղեր</div>
</div>` },
{ t: "Առանց wrap, wrap-ով", x: "Ստեղծիր 2 բլոկ՝ նույն տուփերով։ Վերևինը `nowrap` է, ներքևինը՝ `wrap`։ Տես տարբերությունը։",
  css: `.no { width: 500px; margin-bottom: 20px; padding: 8px; background-color: #eeeeee; display: flex; flex-wrap: nowrap; }
.yes { width: 500px; padding: 8px; background-color: #eeeeee; display: flex; flex-wrap: wrap; }
.box { width: 140px; height: 60px; margin: 5px; background-color: #3399ff; border-radius: 8px; }`,
  html: `<div class="no">
  <div class="box"></div><div class="box"></div><div class="box"></div><div class="box"></div><div class="box"></div>
</div>
<div class="yes">
  <div class="box"></div><div class="box"></div><div class="box"></div><div class="box"></div><div class="box"></div>
</div>` },
{ t: "Հաշվիչի կոճակներ", x: "Ստեղծիր հաշվիչի կոճակները `flex-wrap`-ով։",
  css: `.calc { width: 300px; padding: 14px; background-color: #333333; border-radius: 16px; display: flex; flex-wrap: wrap; justify-content: center; }
.screen { width: 256px; margin: 6px; padding: 12px; font-size: 30px; color: white; text-align: right; background-color: #1b1f25; border-radius: 8px; }
.key { width: 60px; height: 60px; margin: 6px; font-size: 24px; background-color: #eeeeee; border-radius: 12px; display: flex; justify-content: center; align-items: center; }
.op { width: 60px; height: 60px; margin: 6px; font-size: 24px; color: white; background-color: #ff9933; border-radius: 12px; display: flex; justify-content: center; align-items: center; }`,
  html: `<div class="calc">
  <div class="screen">125</div>
  <div class="key">7</div><div class="key">8</div><div class="key">9</div><div class="op">+</div>
  <div class="key">4</div><div class="key">5</div><div class="key">6</div><div class="op">-</div>
  <div class="key">1</div><div class="key">2</div><div class="key">3</div><div class="op">=</div>
</div>` }
],
medium: [
{ t: "Առցանց խանութ", x: "Ստեղծիր այս խանութը։ Քարտերը տեղավորվում են մի քանի տողում։",
  css: `.head { padding: 16px 24px; color: white; background-color: #3399ff; display: flex; justify-content: space-between; align-items: center; }
.logo { font-size: 26px; }
.cart { padding: 8px 16px; color: #3399ff; background-color: white; border-radius: 8px; }
.shop { padding: 12px; background-color: #eeeeee; display: flex; flex-wrap: wrap; justify-content: center; }
.card { width: 240px; margin: 10px; padding: 14px; background-color: white; border-radius: 14px; box-shadow: 0 3px 10px lightgray; display: flex; flex-direction: column; align-items: center; transition: box-shadow 0.3s; }
.card:hover { box-shadow: 0 10px 24px gray; }
.pic { width: 110px; }
.price { margin: 8px; color: #ff9933; font-size: 20px; }`,
  html: `<div class="head"><div class="logo">Խաղալիքներ</div><div class="cart">Զամբյուղ</div></div>
<div class="shop">
  <div class="card"><img class="pic" src="@/ball.svg" alt="Գնդակ"><div class="price">3000 դրամ</div><div>Գնդակ</div></div>
  <div class="card"><img class="pic" src="@/robot.svg" alt="Ռոբոտ"><div class="price">9000 դրամ</div><div>Ռոբոտ</div></div>
  <div class="card"><img class="pic" src="@/car.svg" alt="Մեքենա"><div class="price">5000 դրամ</div><div>Մեքենա</div></div>
  <div class="card"><img class="pic" src="@/game.svg" alt="Վահանակ"><div class="price">12000 դրամ</div><div>Վահանակ</div></div>
  <div class="card"><img class="pic" src="@/guitar.svg" alt="Կիթառ"><div class="price">7000 դրամ</div><div>Կիթառ</div></div>
  <div class="card"><img class="pic" src="@/book.svg" alt="Գիրք"><div class="price">2000 դրամ</div><div>Գիրք</div></div>
</div>` },
{ t: "Իմ պորտֆոլիոն", x: "Ստեղծիր այս պորտֆոլիոն։ Սա կրկնություն է՝ բոլոր `flex` հատկություններով։",
  css: `.hero { padding: 30px; color: white; background-color: #333333; display: flex; justify-content: center; align-items: center; }
.face { width: 120px; height: 120px; margin-right: 24px; border-radius: 60px; border: 4px solid #ff9933; }
.info { display: flex; flex-direction: column; }
.name { margin: 0; font-size: 34px; }
.about { color: #ff9933; }
.works { padding: 16px; display: flex; flex-wrap: wrap; justify-content: space-around; }
.work { width: 280px; margin: 10px; padding: 16px; background-color: #eeeeee; border-radius: 12px; display: flex; align-items: center; }
.icon { width: 60px; height: 60px; margin-right: 14px; border-radius: 10px; }`,
  html: `<div class="hero">
  <img class="face" src="@/avatar-c.svg" alt="Լևոն">
  <div class="info">
    <h1 class="name">Լևոն</h1>
    <div class="about">Փոքր ծրագրավորող</div>
  </div>
</div>
<div class="works">
  <div class="work"><img class="icon" src="@/game.svg" alt="Խաղ"><div>Իմ խաղը</div></div>
  <div class="work"><img class="icon" src="@/rocket.svg" alt="Հրթիռ"><div>Տիեզերքի կայք</div></div>
  <div class="work"><img class="icon" src="@/pizza.svg" alt="Պիցցա"><div>Պիցցայի կայք</div></div>
  <div class="work"><img class="icon" src="@/camera.svg" alt="Նկար"><div>Իմ նկարները</div></div>
</div>` }
],
extra: [
{ kind: "Պիքսել արտ", t: "Շախմատի տախտակ", x: "Ստեղծիր շախմատի տախտակ 16 վանդակից՝ `flex-wrap`-ով։ Հետո փորձիր 64 վանդակով։",
  css: `.board { width: 320px; border: 6px solid #333333; display: flex; flex-wrap: wrap; }
.w { width: 80px; height: 80px; background-color: #f4dfc5; }
.b { width: 80px; height: 80px; background-color: #8a5a35; }`,
  html: `<div class="board">
  <div class="w"></div><div class="b"></div><div class="w"></div><div class="b"></div>
  <div class="b"></div><div class="w"></div><div class="b"></div><div class="w"></div>
  <div class="w"></div><div class="b"></div><div class="w"></div><div class="b"></div>
  <div class="b"></div><div class="w"></div><div class="b"></div><div class="w"></div>
</div>` }
]};

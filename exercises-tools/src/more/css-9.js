module.exports = {
easy: [
{ t: "Էմոջիների դաշտ", x: "Ստեղծիր 12 էմոջի տուփ, որոնք տեղ չունենալիս անցնում են նոր տող։",
  css: `.field { width: 400px; padding: 10px; background-color: #fff8e1; border-radius: 14px; display: flex; flex-wrap: wrap; justify-content: center; }
.e { width: 70px; height: 70px; margin: 6px; font-size: 36px; background-color: white; border-radius: 12px; display: flex; justify-content: center; align-items: center; }`,
  html: `<div class="field">
  <div class="e">😀</div><div class="e">😎</div><div class="e">🤖</div><div class="e">👽</div>
  <div class="e">🐱</div><div class="e">🐶</div><div class="e">🦊</div><div class="e">🐼</div>
  <div class="e">🍕</div><div class="e">🍩</div><div class="e">⚽</div><div class="e">🎮</div>
</div>` },
{ t: "Լրացրու wrap-ը", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ գրքերի քարտերը իջնեն նոր տող։",
  code: `.shelf { width: 420px; display: ___; ___: wrap; }`,
  css: `.shelf { width: 420px; padding: 8px; background-color: #8d6e63; display: flex; flex-wrap: wrap; }
.book { width: 120px; margin: 8px; padding: 10px; text-align: center; background-color: white; border-radius: 6px; }
.pic { width: 60px; }`,
  html: `<div class="shelf">
  <div class="book"><img class="pic" src="@/book.svg" alt="Գիրք"><div>Հեքիաթներ</div></div>
  <div class="book"><img class="pic" src="@/book.svg" alt="Գիրք"><div>Տիեզերք</div></div>
  <div class="book"><img class="pic" src="@/book.svg" alt="Գիրք"><div>Կենդանիներ</div></div>
  <div class="book"><img class="pic" src="@/book.svg" alt="Գիրք"><div>Մաթեմատիկա</div></div>
  <div class="book"><img class="pic" src="@/book.svg" alt="Գիրք"><div>Պատմություն</div></div>
</div>` },
{ t: "Գույների պալիտրա", x: "Ստեղծիր 10 գույնի պալիտրա՝ 5-ական տողով (`flex-wrap`)։",
  css: `.palette { width: 360px; display: flex; flex-wrap: wrap; }
.c1 { width: 60px; height: 60px; margin: 6px; border-radius: 30px; background-color: #e53935; }
.c2 { width: 60px; height: 60px; margin: 6px; border-radius: 30px; background-color: #fb8c00; }
.c3 { width: 60px; height: 60px; margin: 6px; border-radius: 30px; background-color: #fdd835; }
.c4 { width: 60px; height: 60px; margin: 6px; border-radius: 30px; background-color: #43a047; }
.c5 { width: 60px; height: 60px; margin: 6px; border-radius: 30px; background-color: #1e88e5; }`,
  html: `<div class="palette">
  <div class="c1"></div><div class="c2"></div><div class="c3"></div><div class="c4"></div><div class="c5"></div>
  <div class="c5"></div><div class="c4"></div><div class="c3"></div><div class="c2"></div><div class="c1"></div>
</div>` },
{ t: "Քանի՞ տող", kind: "Գուշակիր արդյունքը", x: "Ծնողը 300px է, ամեն տուփ՝ 80px + 10px margin երկու կողմից։ Քանի՞ տող կլինի 7 տուփի համար։",
  code: `.parent { width: 300px; display: flex; flex-wrap: wrap; }
.box { width: 80px; height: 80px; margin: 10px; }` }
],
medium: [
{ t: "Հավելվածների էկրան", x: "Ստեղծիր հեռախոսի էկրան՝ հավելվածների պատկերակներով, որոնք դասավորված են տողերով։",
  css: `.phone { width: 300px; padding: 20px 10px; background-color: #1b1f25; border-radius: 30px; display: flex; flex-wrap: wrap; justify-content: center; }
.app { width: 70px; margin: 8px; color: white; font-size: 13px; display: flex; flex-direction: column; align-items: center; }
.icon { width: 56px; height: 56px; background-color: white; border-radius: 14px; }`,
  html: `<div class="phone">
  <div class="app"><img class="icon" src="@/camera.svg" alt=""><div>Տեսախցիկ</div></div>
  <div class="app"><img class="icon" src="@/music.svg" alt=""><div>Երաժշտ.</div></div>
  <div class="app"><img class="icon" src="@/game.svg" alt=""><div>Խաղեր</div></div>
  <div class="app"><img class="icon" src="@/book.svg" alt=""><div>Գրքեր</div></div>
  <div class="app"><img class="icon" src="@/sun.svg" alt=""><div>Եղանակ</div></div>
  <div class="app"><img class="icon" src="@/star.svg" alt=""><div>Սիրված</div></div>
</div>` },
{ t: "Ձևափոխիր պատկերասրահը", kind: "Ձևափոխիր", x: "Այս նկարները մի տողում սեղմված են։ CSS-ը փոխիր, որ ստացվի ներքևի օրինակը։",
  code: `.gallery { width: 360px; display: flex; }
.pic { width: 150px; }`,
  css: `.gallery { width: 360px; padding: 8px; background-color: #eeeeee; border-radius: 12px; display: flex; flex-wrap: wrap; justify-content: space-around; }
.pic { width: 150px; margin: 6px; border-radius: 10px; }`,
  html: `<div class="gallery">
  <img class="pic" src="@/mountain.svg" alt="">
  <img class="pic" src="@/sea.svg" alt="">
  <img class="pic" src="@/forest.svg" alt="">
  <img class="pic" src="@/city.svg" alt="">
</div>` }
],
extra: [
{ kind: "Արագության մրցույթ", minutes: 6, t: "Ստիկերների ալբոմ", x: "Ո՞վ կստեղծի ամենաարագը։ 8 ստիկեր (նկար + անուն) `flex-wrap`-ով, hover-ի ժամանակ ստվեր։",
  css: `.album { width: 520px; display: flex; flex-wrap: wrap; }
.sticker { width: 110px; margin: 8px; padding: 8px; text-align: center; background-color: white; border: 2px dashed #ff9933; border-radius: 12px; transition: box-shadow 0.3s; }
.sticker:hover { box-shadow: 0 6px 14px gray; }
.pic { width: 70px; }`,
  html: `<div class="album">
  <div class="sticker"><img class="pic" src="@/cat.svg" alt=""><div>Կատու</div></div>
  <div class="sticker"><img class="pic" src="@/dog.svg" alt=""><div>Շուն</div></div>
  <div class="sticker"><img class="pic" src="@/fish.svg" alt=""><div>Ձուկ</div></div>
  <div class="sticker"><img class="pic" src="@/bird.svg" alt=""><div>Թռչուն</div></div>
  <div class="sticker"><img class="pic" src="@/rocket.svg" alt=""><div>Հրթիռ</div></div>
  <div class="sticker"><img class="pic" src="@/robot.svg" alt=""><div>Ռոբոտ</div></div>
  <div class="sticker"><img class="pic" src="@/trophy.svg" alt=""><div>Գավաթ</div></div>
  <div class="sticker"><img class="pic" src="@/heart.svg" alt=""><div>Սիրտ</div></div>
</div>` }
]};

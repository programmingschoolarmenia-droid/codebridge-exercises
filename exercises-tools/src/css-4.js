module.exports = {
easy: [
{ t: "Ապրանքի քարտ", x: "Ստեղծիր այս ապրանքի քարտը։",
  css: `.card { width: 280px; margin: 20px; padding: 20px; background-color: white; border-radius: 14px; box-shadow: 0 6px 18px lightgray; text-align: center; }
.pic { width: 150px; }
.price { color: #ff9933; font-size: 28px; }
.buy { padding: 10px 24px; font-size: 18px; background-color: #3399ff; color: white; border: 0; border-radius: 8px; }`,
  html: `<div class="card">
  <img class="pic" src="@/burger.svg" alt="Բուրգեր">
  <h2>Բուրգեր</h2>
  <p class="price">1500 դրամ</p>
  <button class="buy">Գնել</button>
</div>` },
{ t: "Անվանական քարտ", x: "Ստեղծիր այս գունավոր անվանական քարտը։",
  css: `.badge { width: 340px; margin: 20px; background-color: white; border: 3px solid #3399ff; border-radius: 16px; text-align: center; }
.top { padding: 12px; background-color: #3399ff; color: white; font-size: 20px; border-radius: 10px; }
.name { margin: 14px; font-size: 38px; }
.role { margin-bottom: 18px; color: #ff9933; font-size: 22px; }`,
  html: `<div class="badge">
  <div class="top">Բարև, իմ անունն է</div>
  <div class="name">Մարիամ</div>
  <div class="role">Ծրագրավորող</div>
</div>` },
{ t: "Հայտարարություն", x: "Ստեղծիր այս հայտարարությունը։",
  css: `.ad { margin: 20px; padding: 30px; background-color: #ff9933; color: white; border-radius: 18px; text-align: center; box-shadow: 0 8px 22px gray; }
.title { margin: 0; font-size: 42px; }
.text { font-size: 22px; }
.btn { padding: 14px 30px; font-size: 20px; color: #ff9933; background-color: white; border: 0; border-radius: 30px; }`,
  html: `<div class="ad">
  <h1 class="title">Շախմատի մրցույթ</h1>
  <p class="text">Շաբաթ օրը ժամը 11-ին</p>
  <button class="btn">Գրանցվել</button>
</div>` },
{ t: "Ճաշացանկ", x: "Ստեղծիր այս ճաշացանկը։ Ամեն տող առանձին գունավոր տուփ է։",
  css: `.title { color: #3399ff; text-align: center; font-size: 40px; margin: 10px; }
.item { margin: 10px 30px; padding: 14px 20px; background-color: #eeeeee; font-size: 22px; border-radius: 10px; }
.special { margin: 10px 30px; padding: 14px 20px; background-color: #ff9933; color: white; font-size: 22px; border-radius: 10px; }`,
  html: `<h1 class="title">Ճաշացանկ</h1>
<div class="item">Պիցցա — 2000 դրամ</div>
<div class="item">Բուրգեր — 1500 դրամ</div>
<div class="special">Օրվա պաղպաղակ — 500 դրամ</div>
<div class="item">Թեյ — 300 դրամ</div>` }
],
medium: [
{ t: "Սրճարանի կայք", x: "Ստեղծիր այս կայքը՝ սկզբից մինչև վերջ։",
  css: `.head { padding: 20px; background-color: #333333; color: white; font-size: 30px; text-align: center; }
.hero { padding: 40px; background-color: #ff9933; color: white; text-align: center; }
.big { margin: 0; font-size: 44px; }
.go { margin-top: 16px; padding: 12px 28px; font-size: 18px; background-color: white; color: #ff9933; border: 0; border-radius: 26px; }
.card { margin: 20px; padding: 18px; background-color: white; border-radius: 12px; box-shadow: 0 4px 14px lightgray; }
.card-title { margin: 0; color: #3399ff; }
.foot { padding: 14px; background-color: #eeeeee; text-align: center; }`,
  html: `<div class="head">Քաղցր անկյուն</div>
<div class="hero">
  <h1 class="big">Ամենահամեղ տորթերը</h1>
  <button class="go">Պատվիրել</button>
</div>
<div class="card">
  <h2 class="card-title">Շոկոլադե տորթ</h2>
  <p>Մեր ամենասիրված տորթը։</p>
</div>
<div class="card">
  <h2 class="card-title">Մրգային տորթ</h2>
  <p>Թարմ մրգերով։</p>
</div>
<div class="foot">Բաց ենք ամեն օր</div>` },
{ t: "Իմ դասարանը", x: "Ստեղծիր այս էջը։ Քարտերը տարբեր գույնի են և ունեն նկար։",
  css: `.title { padding: 18px; margin: 0; color: white; background-color: #3399ff; text-align: center; }
.blue { margin: 16px; padding: 16px; background-color: #e3f1ff; border: 2px solid #3399ff; border-radius: 14px; }
.orange { margin: 16px; padding: 16px; background-color: #fff0e0; border: 2px solid #ff9933; border-radius: 14px; }
.face { width: 80px; height: 80px; border-radius: 40px; }
.name { margin: 8px 0; font-size: 24px; }`,
  html: `<h1 class="title">Իմ դասարանը</h1>
<div class="blue">
  <img class="face" src="@/avatar-a.svg" alt="Արամ">
  <div class="name">Արամ</div>
  <div>Սիրում է մաթեմատիկա</div>
</div>
<div class="orange">
  <img class="face" src="@/avatar-b.svg" alt="Անի">
  <div class="name">Անի</div>
  <div>Սիրում է նկարել</div>
</div>
<div class="blue">
  <img class="face" src="@/avatar-c.svg" alt="Լևոն">
  <div class="name">Լևոն</div>
  <div>Սիրում է երաժշտություն</div>
</div>` }
],
extra: [
{ kind: "Ազատ թեմա", t: "Իմ քարտը", x: "Ստեղծիր քարտ քո սիրած խաղի կամ կենդանու մասին։ Օգտագործիր `padding`, `margin`, `border`, `border-radius` և `box-shadow`։" }
]};

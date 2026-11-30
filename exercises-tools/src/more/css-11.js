module.exports = {
easy: [
{ t: "Զեղչի նշան", x: "Ապրանքի քարտի աջ վերևի անկյունում դիր կարմիր «-30%» նշան (`position: relative` ծնողին, `absolute` + `top`, `right` նշանին)։",
  css: `.card { position: relative; width: 200px; padding: 20px; text-align: center; background-color: white; border: 2px solid #eeeeee; border-radius: 14px; }
.badge { position: absolute; top: -12px; right: -12px; padding: 8px; color: white; background-color: #e53935; border-radius: 20px; }
.pic { width: 110px; }`,
  html: `<div class="card">
  <div class="badge">-30%</div>
  <img class="pic" src="@/ball.svg" alt="Գնդակ">
  <div>Գնդակ</div>
</div>` },
{ t: "Լրացրու z-index-ը", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ կապույտ տուփը լինի կարմիրի վրայից։",
  code: `.red { position: absolute; top: 20px; left: 20px; ___: 1; }
.blue { position: absolute; top: 60px; left: 60px; ___: ___; }`,
  css: `.red { position: absolute; top: 20px; left: 20px; width: 120px; height: 120px; background-color: #e53935; z-index: 1; }
.blue { position: absolute; top: 60px; left: 60px; width: 120px; height: 120px; background-color: #1e88e5; z-index: 2; }`,
  html: `<div class="red"></div>
<div class="blue"></div>` },
{ t: "Ներքևի աջ անկյուն", x: "Քարտի ներքևի աջ անկյունում դիր ❤️ կոճակ (`bottom`, `right`)։",
  css: `.post { position: relative; width: 300px; height: 180px; background-color: #ede7f6; border-radius: 16px; padding: 16px; }
.like { position: absolute; bottom: 12px; right: 12px; width: 44px; height: 44px; font-size: 22px; background-color: white; border-radius: 22px; display: flex; justify-content: center; align-items: center; }`,
  html: `<div class="post">
  <h3>Այսօրվա նկարը</h3>
  <p>Արագածի գագաթին եմ 🏔️</p>
  <div class="like">❤️</div>
</div>` },
{ t: "Ո՞րն է երևում", kind: "Գուշակիր արդյունքը", x: "Առանց բացելու ասա՝ ո՞ր գույնի տուփն է ամենավերևում և ո՞րն է ամենաներքևում։",
  code: `.a { position: absolute; z-index: 3; background: red; }
.b { position: absolute; z-index: 10; background: green; }
.c { position: absolute; background: blue; }` }
],
medium: [
{ t: "Ավատար կարգավիճակով", x: "Ստեղծիր կլոր ավատար, որի ներքևի աջ անկյունում կանաչ կետ է (առցանց), իսկ վերևում՝ թագ 👑։",
  css: `.avatar { position: relative; width: 120px; height: 120px; }
.face { width: 120px; height: 120px; border-radius: 60px; }
.dot { position: absolute; bottom: 6px; right: 6px; width: 24px; height: 24px; background-color: #43a047; border: 4px solid white; border-radius: 16px; }
.crown { position: absolute; top: -30px; left: 40px; font-size: 34px; }`,
  html: `<div class="avatar">
  <img class="face" src="@/avatar-blue.svg" alt="">
  <div class="dot"></div>
  <div class="crown">👑</div>
</div>` },
{ t: "Ուղղիր նշանը", kind: "Գտիր սխալը", x: "Նշանը պետք է լինի քարտի անկյունում, բայց թռչում է էջի անկյուն։ Գտիր 3 սխալը։",
  code: `.card { width: 200px; height: 120px; background-color: #eeeeee; }
.new { position: relative; top: 8px; rigth: 8px; z-index: one; }`,
  css: `.card { position: relative; width: 200px; height: 120px; background-color: #eeeeee; border-radius: 12px; }
.new { position: absolute; top: 8px; right: 8px; padding: 4px 10px; color: white; background-color: #ff9933; border-radius: 8px; z-index: 1; }`,
  html: `<div class="card"><div class="new">ՆՈՐ</div></div>` }
],
extra: [
{ kind: "Գուշակիր արդյունքը", t: "Fixed թե absolute", x: "Էջը երկար է։ Ոլորելիս ո՞ր կոճակը կմնա տեղում, և ո՞րը կգնա էջի հետ։ Ինչո՞ւ։",
  code: `.chat { position: fixed; bottom: 20px; right: 20px; }
.top { position: absolute; bottom: 20px; left: 20px; }` }
]};

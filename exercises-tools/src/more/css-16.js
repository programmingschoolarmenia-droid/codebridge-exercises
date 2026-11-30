module.exports = {
easy: [
{ t: "Ցատկող գնդակ տոկոսներով", x: "Գնդակը ցատկում է՝ `0%`, `50%`, `100%` քայլերով `@keyframes`-ում։",
  css: `.ball { width: 70px; margin-top: 120px; animation: bounce 1s infinite; }
@keyframes bounce { 0% { transform: translateY(0px); } 50% { transform: translateY(-110px); } 100% { transform: translateY(0px); } }`,
  html: `<img class="ball" src="@/ball.svg" alt="Գնդակ">` },
{ t: "Լրացրու քայլերը", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ տուփը փոխի գույնը կարմիր → դեղին → կանաչ։",
  code: `.box { width: 120px; height: 120px; animation: lights 3s infinite; }
@keyframes lights {
  ___ { background-color: red; }
  50% { ___: yellow; }
  ___ { background-color: green; }
}`,
  css: `.box { width: 120px; height: 120px; border-radius: 20px; animation: lights 3s infinite; }
@keyframes lights { 0% { background-color: red; } 50% { background-color: yellow; } 100% { background-color: green; } }`,
  html: `<div class="box"></div>` },
{ t: "Ուշացումով կետեր", x: "3 կետ, որոնք հերթով մեծանում են (նույն անիմացիա, տարբեր ուշացում՝ `animation: pop 0.9s 0.3s infinite`)։",
  css: `.d1 { display: inline-block; width: 30px; height: 30px; margin: 8px; background-color: #3399ff; border-radius: 15px; animation: pop 0.9s infinite; }
.d2 { display: inline-block; width: 30px; height: 30px; margin: 8px; background-color: #3399ff; border-radius: 15px; animation: pop 0.9s 0.3s infinite; }
.d3 { display: inline-block; width: 30px; height: 30px; margin: 8px; background-color: #3399ff; border-radius: 15px; animation: pop 0.9s 0.6s infinite; }
@keyframes pop { 0% { transform: scale(1); } 50% { transform: scale(1.6); } 100% { transform: scale(1); } }`,
  html: `<div class="d1"></div><div class="d2"></div><div class="d3"></div>` },
{ t: "Քանի՞ վայրկյան", kind: "Գուշակիր արդյունքը", x: "Առանց բացելու ասա՝ քանի վայրկյան հետո կսկսի անիմացիան, քանի անգամ կկրկնվի և որտեղ կկանգնի։",
  code: `.car { animation: drive 2s 1s 2 forwards; }
@keyframes drive { from { transform: translateX(0px); } to { transform: translateX(300px); } }` }
],
medium: [
{ t: "Քայլող կատու", x: "Կատուն քայլում է աջ, շրջվում և վերադառնում (`0%`, `45%`, `50%`, `95%`, `100%`)։",
  css: `.road { position: relative; width: 500px; height: 120px; background-color: #c8e6c9; border-radius: 12px; }
.cat { position: absolute; top: 20px; left: 10px; width: 80px; animation: walk 6s infinite; }
@keyframes walk { 0% { transform: translateX(0px); } 45% { transform: translateX(390px); } 50% { transform: translateX(390px) scaleX(-1); } 95% { transform: translateX(0px) scaleX(-1); } 100% { transform: translateX(0px); } }`,
  html: `<div class="road"><img class="cat" src="@/cat.svg" alt="Կատու"></div>` },
{ t: "Ուղղիր բեռնիչը", kind: "Գտիր սխալը", x: "Բեռնիչը պետք է անվերջ պտտվի հավասար արագությամբ։ Գտիր 4 սխալը։",
  code: `.loader { width: 60px; height: 60px; border: 8px solid #eee; border-top: 8px solid blue; border-radius: 50px;
  animation: spin 1s infinte lineer; }
@keyframes spin { 0 { transform: rotate(0deg); } 100% { transform: rotate(360); } }`,
  css: `.loader { width: 60px; height: 60px; margin: 30px; border: 8px solid #eeeeee; border-top: 8px solid #1e88e5; border-radius: 50px; animation: spin 1s infinite linear; }
@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`,
  html: `<div class="loader"></div>` }
],
extra: [
{ kind: "Անիմացիոն տեսարան", t: "Ձյուն", x: "Ստեղծիր ձմեռային տեսարան՝ ❄️ փաթիլներ, որոնք ընկնում են տարբեր արագությամբ և ուշացումով։",
  css: `.scene { position: relative; width: 420px; height: 280px; background-color: #1a237e; border-radius: 16px; }
.f1 { position: absolute; top: 0px; left: 40px; font-size: 26px; animation: fall 4s infinite linear; }
.f2 { position: absolute; top: 0px; left: 150px; font-size: 20px; animation: fall 5s 1s infinite linear; }
.f3 { position: absolute; top: 0px; left: 260px; font-size: 30px; animation: fall 3s 0.5s infinite linear; }
.f4 { position: absolute; top: 0px; left: 360px; font-size: 22px; animation: fall 6s 2s infinite linear; }
@keyframes fall { 0% { transform: translateY(0px) rotate(0deg); } 100% { transform: translateY(240px) rotate(360deg); } }`,
  html: `<div class="scene"><div class="f1">❄️</div><div class="f2">❄️</div><div class="f3">❄️</div><div class="f4">❄️</div></div>` }
]};

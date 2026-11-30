module.exports = {
easy: [
{ t: "Պտտվող նշան", x: "Կայքի անկյունում `fixed` շրջան «NEW», որը անվերջ դանդաղ պտտվում է։",
  css: `.badge { position: fixed; bottom: 20px; right: 20px; width: 80px; height: 80px; color: white; font-weight: bold; background-color: #e53935; border-radius: 40px; display: flex; justify-content: center; align-items: center; animation: turn 4s infinite linear; }
@keyframes turn { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`,
  html: `<h2>Մեր նոր դասընթացը</h2>
<div class="badge">NEW</div>` },
{ t: "Լրացրու վերջնական կոճակը", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ կոճակը hover-ի ժամանակ մեծանա, ստվեր ստանա, իսկ հեռախոսում լինի ամբողջ լայնությամբ։",
  code: `.cta { padding: 16px 30px; transition: ___ 0.3s; }
.cta:hover { transform: ___(1.1); box-shadow: 0 8px 16px gray; }
@media (max-width: 600px) { .cta { ___: 300px; } }`,
  css: `.cta { display: inline-block; padding: 16px 30px; color: white; font-size: 22px; text-align: center; background-color: #ff9933; border-radius: 14px; transition: transform 0.3s; }
.cta:hover { transform: scale(1.1); box-shadow: 0 8px 16px gray; }
@media (max-width: 600px) { .cta { display: block; width: 300px; } }`,
  html: `<div class="cta">Միացիր հիմա</div>` },
{ t: "Հայտնվող քարտ", x: "Քարտը էջը բացելիս ներքևից բարձրանում և հայտնվում է (`opacity` + `translateY` մեկ անգամ)։",
  css: `.card { width: 280px; padding: 20px; background-color: #e3f2fd; border-radius: 16px; animation: appear 1s; }
@keyframes appear { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0px); } }`,
  html: `<div class="card"><h3>Բարև 👋</h3><p>Ես հայտնվեցի անիմացիայով։</p></div>` },
{ t: "Ի՞նչ է կատարվում", kind: "Գուշակիր արդյունքը", x: "Առանց բացելու բացատրիր, թե ինչ կանի այս կոդը մեծ էկրանում և հեռախոսում։",
  code: `.logo { animation: spin 3s infinite linear; }
@media (max-width: 600px) { .logo { animation: none; display: none; } }
@keyframes spin { to { transform: rotate(360deg); } }` }
],
medium: [
{ t: "Մեկ էջանի կայք", x: "Ստեղծիր փոքր կայք՝ վերնամաս, գլխավոր նկար անիմացիայով, 3 քարտ և ներքնամաս։ Հեռախոսում քարտերը իրար տակ։",
  css: `html { scroll-behavior: smooth; }
.top { padding: 14px; color: white; background-color: #1b1f25; display: flex; justify-content: space-between; }
.hero { padding: 30px; text-align: center; background-color: #e3f2fd; }
.rocket { width: 110px; animation: up 2s infinite alternate; }
.cards { display: flex; justify-content: space-around; padding: 20px; }
.card { width: 180px; padding: 14px; text-align: center; background-color: #fff3e0; border-radius: 14px; transition: transform 0.3s; }
.card:hover { transform: translateY(-8px); }
.foot { padding: 14px; color: white; text-align: center; background-color: #1b1f25; }
@keyframes up { from { transform: translateY(0px); } to { transform: translateY(-20px); } }
@media (max-width: 650px) { .cards { flex-direction: column; align-items: center; } .card { margin-bottom: 10px; } }`,
  html: `<div class="top"><strong>🚀 Տիեզերք</strong><div>Մենյու</div></div>
<div class="hero"><img class="rocket" src="@/rocket.svg" alt=""><h1>Թռչենք աստղերին</h1></div>
<div class="cards">
  <div class="card"><h4>🌍 Երկիր</h4></div>
  <div class="card"><h4>🌕 Լուսին</h4></div>
  <div class="card"><h4>🪐 Սատուրն</h4></div>
</div>
<div class="foot">© 2026</div>` },
{ t: "Ուղղիր կայքը", kind: "Գտիր սխալը", x: "Այս կոդում 5 սխալ կա տարբեր թեմաներից։ Գտիր բոլորը։",
  code: `.header { display: flex; justify-content: space between; }
.logo { animation: spin 2s infinite; }
@keyframes spinn { to { transform: rotate(360deg); } }
.card:hover { transform: scale(1.1) }
@media (max-width: 600px) { .header { flex-direction: colum; } }
.btn { box-sizing: border; }`,
  css: `.header { padding: 12px; background-color: #eeeeee; display: flex; justify-content: space-between; }
.logo { animation: spin 2s infinite linear; }
@keyframes spin { to { transform: rotate(360deg); } }
.card { padding: 12px; background-color: #ffe0b2; transition: transform 0.3s; }
.card:hover { transform: scale(1.1); }
.btn { padding: 10px; box-sizing: border-box; }
@media (max-width: 600px) { .header { flex-direction: column; } }`,
  html: `<div class="header"><div class="logo">🌀</div><div class="btn">Մուտք</div></div>
<div class="card">Քարտ</div>` }
],
extra: [
{ kind: "Անիմացիոն տեսարան", t: "Կայքի մասկոտ", x: "Ստեղծիր քո կայքի մասկոտ (ռոբոտ, կենդանի) անիմացիաներով՝ թափահարում, ցատկ և hover-ի ժամանակ պտույտ։ Հեռախոսում թող փոքրանա։",
  css: `.mascot { width: 160px; margin: 30px; animation: hop 1.2s infinite; transition: transform 0.6s; }
.mascot:hover { transform: rotate(360deg); }
@keyframes hop { 0% { margin-top: 30px; } 50% { margin-top: 0px; } 100% { margin-top: 30px; } }
@media (max-width: 600px) { .mascot { width: 90px; } }`,
  html: `<img class="mascot" src="@/robot.svg" alt="Ռոբոտ">` }
]};

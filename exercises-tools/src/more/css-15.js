module.exports = {
easy: [
{ t: "Լողացող ամպ", x: "Ամպը անվերջ շարժվում է աջ ու հետ (`@keyframes` + `animation`)։",
  css: `.cloud { width: 140px; animation: float 3s infinite alternate; }
@keyframes float { from { transform: translateX(0px); } to { transform: translateX(200px); } }`,
  html: `<img class="cloud" src="@/cloud.svg" alt="Ամպ">` },
{ t: "Լրացրու անիմացիան", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ տուփը 2 վայրկյանում անվերջ պտտվի։",
  code: `.box { width: 80px; height: 80px; background: orange; animation: ___ 2s ___ linear; }
___ spin { from { transform: rotate(0deg); } to { transform: ___(360deg); } }`,
  css: `.box { width: 80px; height: 80px; margin: 40px; background-color: orange; animation: spin 2s infinite linear; }
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`,
  html: `<div class="box"></div>` },
{ t: "Մեղմ թարթում", x: "Տեքստը անվերջ հայտնվում և անհետանում է (`opacity`)։",
  css: `.blink { font-size: 40px; color: #e53935; animation: fade 1s infinite alternate; }
@keyframes fade { from { opacity: 1; } to { opacity: 0.2; } }`,
  html: `<div class="blink">● ՈՒՂԻՂ ԵԹԵՐ</div>` },
{ t: "Ի՞նչ կանի", kind: "Գուշակիր արդյունքը", x: "Առանց բացելու նկարագրիր՝ ինչ կանի գնդակը, քանի անգամ և որքան արագ։",
  code: `.ball { animation: jump 0.5s 3 alternate; }
@keyframes jump { from { transform: translateY(0px); } to { transform: translateY(-100px); } }` }
],
medium: [
{ t: "Ռոբոտի բարև", x: "Ռոբոտը անվերջ թափահարում է (պտտվում է `-10deg`-ից `10deg`), իսկ ներքևի տեքստը մեծանում-փոքրանում է։",
  css: `.robot { width: 150px; margin: 20px; animation: wave 0.6s infinite alternate; }
.hi { font-size: 30px; animation: grow 1s infinite alternate; }
@keyframes wave { from { transform: rotate(-10deg); } to { transform: rotate(10deg); } }
@keyframes grow { from { transform: scale(1); } to { transform: scale(1.2); } }`,
  html: `<img class="robot" src="@/robot.svg" alt="Ռոբոտ">
<div class="hi">Բարև! 👋</div>` },
{ t: "Ուղղիր անիմացիան", kind: "Գտիր սխալը", x: "Սիրտը պետք է անվերջ բաբախի։ Գտիր 4 սխալը։",
  code: `.heart { width: 100px; animation: beat 1 infinite; }
@keyframe beat { from { transform: scale(1) } to { transform: scale(1.3); }
.heart { animation-name: beet; }`,
  css: `.heart { width: 100px; margin: 30px; animation: beat 1s infinite alternate; }
@keyframes beat { from { transform: scale(1); } to { transform: scale(1.3); } }`,
  html: `<img class="heart" src="@/heart.svg" alt="Սիրտ">` }
],
extra: [
{ kind: "Անիմացիոն տեսարան", t: "Թռչող հրթիռ", x: "Հրթիռը անվերջ բարձրանում է երկինք, իսկ աստղերը թարթում են։ Ավելացրու քո մանրամասները։",
  css: `.sky { position: relative; width: 400px; height: 300px; background-color: #0d1b3e; border-radius: 16px; }
.rocket { position: absolute; left: 160px; top: 200px; width: 80px; animation: fly 3s infinite; }
.s1 { position: absolute; top: 30px; left: 40px; width: 30px; animation: twinkle 1s infinite alternate; }
.s2 { position: absolute; top: 80px; left: 320px; width: 24px; animation: twinkle 1.4s infinite alternate; }
@keyframes fly { from { transform: translateY(0px); } to { transform: translateY(-170px); } }
@keyframes twinkle { from { opacity: 1; } to { opacity: 0.2; } }`,
  html: `<div class="sky">
  <img class="s1" src="@/star.svg" alt="">
  <img class="s2" src="@/star.svg" alt="">
  <img class="rocket" src="@/rocket.svg" alt="">
</div>` }
]};

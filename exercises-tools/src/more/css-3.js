module.exports = {
easy: [
{ t: "Կետագծով շրջանակ", x: "Ստեղծիր 3 տուփ տարբեր եզրագծերով՝ `solid`, `dashed`, `dotted`։",
  css: `.a { width: 200px; padding: 14px; margin-bottom: 12px; border: 3px solid #3399ff; }
.b { width: 200px; padding: 14px; margin-bottom: 12px; border: 3px dashed #ff9933; }
.c { width: 200px; padding: 14px; border: 3px dotted #43a047; }`,
  html: `<div class="a">solid</div>
<div class="b">dashed</div>
<div class="c">dotted</div>` },
{ t: "Լրացրու padding-ը", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ տեքստը եզրից հեռու լինի և ներքևում հաստ գիծ լինի։",
  code: `.tip { width: 300px; ___: 20px; background-color: #fff3e0; ___: 6px solid #ff9933; border-radius: 10px; }`,
  css: `.tip { width: 300px; padding: 20px; background-color: #fff3e0; border-bottom: 6px solid #ff9933; border-radius: 10px; }`,
  html: `<div class="tip">💡 Խորհուրդ՝ ամեն օր մի քիչ կոդ գրիր։</div>` },
{ t: "Մեջբերում", x: "Ստեղծիր մեջբերում՝ ձախ կողմում հաստ եզրագիծ, ներսում padding։",
  css: `.quote { width: 400px; padding: 16px 20px; font-size: 22px; color: #555555; background-color: #eeeeee; border-left: 8px solid #3399ff; }
.who { padding-top: 10px; font-size: 16px; color: #3399ff; text-align: right; }`,
  html: `<div class="quote">Գիտելիքը լույս է։
  <div class="who">— Հայկական ասացվածք</div>
</div>` },
{ t: "Որքա՞ն լայն", kind: "Գուշակիր արդյունքը", x: "Առանց բացելու հաշվիր՝ էկրանին տուփը քանի պիքսել լայն կլինի։",
  code: `.box { width: 200px; padding: 20px; border: 5px solid black; margin: 10px; }` }
],
medium: [
{ t: "Տոմս", x: "Ստեղծիր կինոյի տոմս՝ կետագծով բաժանված երկու մասով։",
  css: `.ticket { width: 360px; background-color: #ff9933; border-radius: 14px; color: white; }
.top { padding: 20px; font-size: 26px; border-bottom: 3px dashed white; }
.bottom { padding: 14px 20px; font-size: 18px; }`,
  html: `<div class="ticket">
  <div class="top">🎬 Մուլտֆիլմ</div>
  <div class="bottom">Սրահ 2 · Շարք 5 · Տեղ 7</div>
</div>` },
{ t: "Ուղղիր CSS-ը", kind: "Գտիր սխալը", x: "Այս CSS-ում 5 սխալ կա։ Ուղղիր, որ ստացվի ներքևի քարտը։",
  code: `.card { width: 280px padding: 20px; border: 2px solid; }
.title { colr: #3399ff; font-size: 26 }
card { border-radius: 12px; }
.text { padding-top 10px; }`,
  css: `.card { width: 280px; padding: 20px; border: 2px solid #3399ff; border-radius: 12px; }
.title { color: #3399ff; font-size: 26px; }
.text { padding-top: 10px; }`,
  html: `<div class="card">
  <div class="title">Իմ քարտը</div>
  <div class="text">Ես սովորում եմ CSS։</div>
</div>` }
],
extra: [
{ kind: "Պիքսել արտ", t: "Շրջանակների շրջանակ", x: "Ստեղծիր 4 տուփ իրար մեջ՝ ամեն մեկը իր գույնի եզրագծով և padding-ով, թիրախի նման։",
  css: `.r1 { width: 260px; padding: 20px; border: 10px solid #e53935; }
.r2 { padding: 20px; border: 10px solid #fb8c00; }
.r3 { padding: 20px; border: 10px solid #fdd835; }
.r4 { height: 40px; border: 10px solid #43a047; }`,
  html: `<div class="r1">
  <div class="r2">
    <div class="r3">
      <div class="r4"></div>
    </div>
  </div>
</div>` }
]};

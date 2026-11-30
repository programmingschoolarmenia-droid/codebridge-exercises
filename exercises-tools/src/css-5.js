module.exports = {
easy: [
{ t: "Գույնը փոխվում է", x: "Մկնիկը կոճակի վրա տանելիս գույնը պետք է փոխվի։ Փորձիր։",
  css: `.btn { padding: 14px 30px; font-size: 22px; background-color: #3399ff; color: white; border: 0; border-radius: 10px; cursor: pointer; }
.btn:hover { background-color: #ff9933; }`,
  html: `<button class="btn">Մկնիկը տար այստեղ</button>` },
{ t: "Սահուն անցում", x: "Նույնը, բայց գույնը փոխվում է դանդաղ։ Օգտագործիր `transition`։",
  css: `.btn { padding: 14px 30px; font-size: 22px; background-color: #3399ff; color: white; border: 0; border-radius: 10px; cursor: pointer; transition: background-color 0.6s; }
.btn:hover { background-color: #ff9933; }`,
  html: `<button class="btn">Սահուն գույն</button>` },
{ t: "Անհետացող նկար", x: "Մկնիկը նկարի վրա տանելիս այն դառնում է թափանցիկ։",
  css: `.pic { width: 240px; cursor: pointer; transition: opacity 0.5s; }
.pic:hover { opacity: 0.2; }`,
  html: `<img class="pic" src="@/planet.svg" alt="Մոլորակ">` },
{ t: "Տեքստի տեսք", x: "Ստեղծիր տեքստերը տարբեր տառերի և տողերի հեռավորությամբ։",
  css: `.wide { font-size: 30px; letter-spacing: 10px; color: #3399ff; }
.tall { width: 340px; font-size: 20px; line-height: 44px; background-color: #eeeeee; padding: 10px; }`,
  html: `<p class="wide">ԿՈԴ</p>
<div class="tall">Տողերը իրարից շատ հեռու են։ Սա կոչվում է line-height։ Կարդալը հեշտ է։</div>` }
],
medium: [
{ t: "Կենդանի քարտեր", x: "Մկնիկը քարտի վրա տանելիս փոխվում են գույնը և ստվերը։",
  css: `.card { width: 360px; margin: 18px; padding: 20px; background-color: white; border-radius: 14px; box-shadow: 0 2px 8px lightgray; cursor: pointer; transition: background-color 0.4s, box-shadow 0.4s; }
.card:hover { background-color: #ffe6cc; box-shadow: 0 10px 26px gray; }
.title { margin: 0; color: #ff9933; letter-spacing: 2px; }`,
  html: `<div class="card">
  <h2 class="title">Լող</h2>
  <p>Լողավազան ամեն օր։</p>
</div>
<div class="card">
  <h2 class="title">Շախմատ</h2>
  <p>Խաղա ընկերներիդ հետ։</p>
</div>
<div class="card">
  <h2 class="title">Կոդ</h2>
  <p>Ստեղծիր քո կայքը։</p>
</div>` },
{ t: "Մեծացող կոճակներ", x: "Մկնիկի տակ կոճակը լայնանում է, կլորանում և փոխում գույնը։",
  css: `.title { color: #3399ff; letter-spacing: 3px; }
.grow { width: 200px; padding: 16px; margin-bottom: 14px; font-size: 20px; color: white; background-color: #3399ff; cursor: pointer; transition: width 0.4s, border-radius 0.4s, background-color 0.4s; }
.grow:hover { width: 400px; border-radius: 30px; background-color: #ff9933; }`,
  tags: ["transition", "cursor", "letter-spacing", ":hover", "width", "border-radius"],
  html: `<h2 class="title">Ընտրիր</h2>
<div class="grow">Խաղալ</div>
<div class="grow">Կարգավորումներ</div>
<div class="grow">Դուրս գալ</div>` }
],
extra: [
{ kind: "Մինի խաղ", t: "Գտիր գաղտնիքը", x: "Ստեղծիր 4 տուփ։ Երեքը հովեր-ի ժամանակ դառնում են կարմիր, իսկ մեկը՝ կանաչ։ Ընկերոջդ առաջարկիր գտնել կանաչը։",
  css: `.box { width: 340px; height: 56px; margin: 8px; background-color: #3399ff; border-radius: 10px; cursor: pointer; transition: background-color 0.3s; }
.box:hover { background-color: red; }
.win { width: 340px; height: 56px; margin: 8px; background-color: #3399ff; border-radius: 10px; cursor: pointer; transition: background-color 0.3s; }
.win:hover { background-color: green; }`,
  html: `<div class="box"></div>
<div class="box"></div>
<div class="win"></div>
<div class="box"></div>` }
]};

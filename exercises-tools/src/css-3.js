module.exports = {
easy: [
{ t: "Կոճակ", x: "Ստեղծիր այս կոճակը։ Տեքստի շուրջ տարածությունը `padding` է։",
  css: `.btn { font-size: 22px; padding: 14px 28px; background-color: #3399ff; color: white; border: 0; border-radius: 10px; }`,
  html: `<button class="btn">Սկսել</button>` },
{ t: "Եզրագծեր", x: "Ստեղծիր տարբեր եզրագծերով այս տուփերը։",
  css: `.a { padding: 16px; margin: 12px; border: 2px solid #3399ff; }
.b { padding: 16px; margin: 12px; border: 5px solid #ff9933; border-radius: 12px; }
.c { padding: 16px; margin: 12px; border: 3px dashed gray; }
.d { padding: 16px; margin: 12px; border: 3px dotted green; border-radius: 30px; }`,
  html: `<div class="a">Բարակ եզրագիծ</div>
<div class="b">Հաստ և կլոր</div>
<div class="c">Գծիկներով</div>
<div class="d">Կետերով</div>` },
{ t: "Զգուշացում", x: "Ստեղծիր այս հաղորդագրությունները։ Ձախ կողմում հաստ գիծ կա։",
  css: `.ok { margin: 12px; padding: 16px; background-color: #e7f6e9; border-left: 8px solid green; font-size: 20px; }
.warn { margin: 12px; padding: 16px; background-color: #fff2e2; border-left: 8px solid #ff9933; font-size: 20px; }
.err { margin: 12px; padding: 16px; background-color: #fde8e8; border-left: 8px solid red; font-size: 20px; }`,
  html: `<div class="ok">Տնայինը ուղարկված է</div>
<div class="warn">Վաղը դաս կա</div>
<div class="err">Գաղտնաբառը սխալ է</div>` },
{ t: "Պրոֆիլի քարտ", x: "Ստեղծիր այս քարտը։ Տեքստը հեռու է եզրերից՝ `padding`-ի շնորհիվ։",
  css: `.card { width: 340px; margin: 20px; padding: 24px; background-color: white; border: 1px solid lightgray; border-radius: 16px; box-shadow: 0 6px 18px lightgray; text-align: center; }
.photo { width: 110px; height: 110px; border-radius: 55px; }
.name { margin: 10px; color: #3399ff; }`,
  html: `<div class="card">
  <img class="photo" src="@/avatar-a.svg" alt="Աշակերտ">
  <h2 class="name">Արամ</h2>
  <p>Սիրում է ֆուտբոլ և ծրագրավորում։</p>
</div>` }
],
medium: [
{ t: "Բլոգի գրառում", x: "Ստեղծիր այս բլոգի գրառումը։",
  css: `.head { padding: 26px; background-color: #3399ff; color: white; font-size: 34px; text-align: center; }
.post { margin: 24px; padding: 24px; background-color: white; border: 1px solid lightgray; border-radius: 14px; box-shadow: 0 4px 14px lightgray; }
.photo { width: 300px; border-radius: 10px; }
.title { margin-top: 12px; margin-bottom: 8px; color: #ff9933; }
.more { padding: 10px 18px; background-color: #333333; color: white; border: 0; border-radius: 8px; font-size: 16px; }
.foot { padding: 14px; background-color: #eeeeee; text-align: center; }`,
  html: `<div class="head">Անիի բլոգը</div>
<div class="post">
  <img class="photo" src="@/mountain.svg" alt="Սար">
  <h2 class="title">Իմ ճամփորդությունը</h2>
  <p>Այս շաբաթ մենք բարձրացանք սարը։ Վերևից ամեն ինչ շատ գեղեցիկ էր։</p>
  <button class="more">Կարդալ ավելին</button>
</div>
<div class="foot">Գրիր ինձ նամակ</div>` },
{ t: "Մուտքի ձև", x: "Տուր ձևին այս տեսքը։ Դաշտերն ու կոճակն ունեն մեծ `padding`։",
  css: `.box { width: 360px; margin: 30px; padding: 28px; background-color: #eeeeee; border-radius: 16px; box-shadow: 0 6px 20px gray; }
.title { margin-top: 0; text-align: center; color: #3399ff; }
.field { width: 310px; padding: 12px; margin-bottom: 14px; font-size: 16px; border: 2px solid #3399ff; border-radius: 8px; }
.send { width: 338px; padding: 12px; font-size: 18px; background-color: #ff9933; color: white; border: 0; border-radius: 8px; }`,
  html: `<div class="box">
  <h2 class="title">Մուտք</h2>
  <input class="field" type="text" placeholder="Անուն">
  <input class="field" type="password" placeholder="Գաղտնաբառ">
  <button class="send">Մտնել</button>
</div>` }
],
extra: [
{ kind: "Գուշակիր արդյունքը", t: "Որն է ավելի մեծ", x: "Առանց աշխատեցնելու ասա՝ `.a` և `.b` տուփերից որն է ավելի լայն, և քանի պիքսել է։ Հետո ստուգիր։",
  code: `.a {
  width: 200px;
  padding: 20px;
  border: 5px solid black;
}

.b {
  width: 240px;
  border: 1px solid black;
}` }
]};

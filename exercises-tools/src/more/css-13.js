module.exports = {
easy: [
{ t: "Տառատեսակների ցուցահանդես", x: "Ստեղծիր 3 տող՝ `serif`, `sans-serif` և `monospace` տառատեսակներով։",
  css: `.f1 { font-family: serif; font-size: 28px; }
.f2 { font-family: sans-serif; font-size: 28px; }
.f3 { font-family: monospace; font-size: 28px; }`,
  html: `<p class="f1">Բարև աշխարհ — serif</p>
<p class="f2">Բարև աշխարհ — sans-serif</p>
<p class="f3">Բարև աշխարհ — monospace</p>` },
{ t: "Լրացրու տեքստի ոճը", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ վերնագիրը լինի հաստ, իսկ հղումը՝ առանց գծի և hover-ի ժամանակ ընդգծված։",
  code: `.title { ___: bold; }
.link { ___: none; }
.link:hover { text-decoration: ___; }`,
  css: `.title { font-weight: bold; font-size: 30px; }
.link { color: #1e88e5; text-decoration: none; }
.link:hover { text-decoration: underline; }`,
  html: `<div class="title">Լուրեր</div>
<a class="link" href="https://www.google.com">Կարդալ ավելին</a>` },
{ t: "Չբաժանվող տող", x: "Երկար անունը չպետք է բաժանվի 2 տողի (`white-space: nowrap`)։ Կողքին համեմատիր սովորականի հետ։",
  css: `.box { width: 160px; padding: 10px; margin-bottom: 10px; background-color: #eeeeee; }
.one { width: 160px; padding: 10px; background-color: #ffe0b2; white-space: nowrap; }`,
  html: `<div class="box">Մեծ Մասիսի գագաթին</div>
<div class="one">Մեծ Մասիսի գագաթին</div>` },
{ t: "Ինչպիսի՞ն կլինի տեքստը", kind: "Գուշակիր արդյունքը", x: "Առանց բացելու նկարագրիր տեքստի տեսքը։",
  code: `.t { font-family: monospace; font-weight: 900; text-decoration: line-through; letter-spacing: 8px; }` }
],
medium: [
{ t: "Գրքի էջ", x: "Ստեղծիր գրքի էջ՝ գլխի վերնագիր, տեքստ serif-ով, առաջին բառը հաստ, էջի համարը ներքևում։",
  css: `.page { width: 420px; padding: 30px; font-family: serif; background-color: #fffaf0; border: 1px solid #e0d5c0; box-shadow: 0 6px 14px lightgray; }
.chapter { font-size: 26px; font-weight: bold; text-align: center; }
.first { font-weight: bold; font-size: 24px; }
.text { line-height: 1.7; font-size: 18px; }
.num { text-align: center; color: gray; }`,
  html: `<div class="page">
  <div class="chapter">Գլուխ 1</div>
  <p class="text"><strong class="first">Մի</strong> անգամ, շատ վաղուց, մի փոքրիկ ռոբոտ որոշեց սովորել ծրագրավորում։ Նա ամեն օր գրում էր մի քիչ կոդ…</p>
  <div class="num">— 7 —</div>
</div>` },
{ t: "Ուղղիր տեքստը", kind: "Գտիր սխալը", x: "Այս CSS-ում 4 սխալ կա։ Ուղղիր, որ ստացվի ներքևի էջը։",
  code: `.title { font-weigth: bold; font-family: Arial }
.code { font-family: mono; }
.link { text-decoration: no; }
.line { white-space: no-wrap; }`,
  css: `.title { font-weight: bold; font-family: Arial; font-size: 28px; }
.code { font-family: monospace; padding: 8px; background-color: #eeeeee; }
.link { text-decoration: none; color: #1e88e5; }
.line { white-space: nowrap; }`,
  html: `<div class="title">Իմ առաջին կոդը</div>
<p class="code">console.log("Բարև")</p>
<a class="link" href="https://www.google.com">Ավելին</a>
<p class="line">Այս տողը երբեք չի բաժանվում երկու մասի</p>` }
],
extra: [
{ kind: "Արագության մրցույթ", minutes: 6, t: "Ամսագրի շապիկ", x: "Ո՞վ կստեղծի ամենաարագը։ Ամսագրի շապիկ՝ մեծ հաստ վերնագիր, monospace ամսաթիվ, գծված հին գին և նոր գին։",
  css: `.cover { width: 320px; padding: 24px; color: white; background-color: #6a1b9a; border-radius: 8px; }
.name { font-size: 48px; font-weight: 900; letter-spacing: 4px; }
.date { font-family: monospace; }
.old { text-decoration: line-through; color: #ce93d8; }
.new { font-size: 30px; font-weight: bold; color: gold; }`,
  html: `<div class="cover">
  <div class="name">ԿՈԴ</div>
  <div class="date">2026 / 12</div>
  <p><s class="old">2000 դրամ</s> <strong class="new">990 դրամ</strong></p>
</div>` }
]};

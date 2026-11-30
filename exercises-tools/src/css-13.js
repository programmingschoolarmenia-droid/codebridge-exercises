module.exports = {
easy: [
{ t: "Տառատեսակներ", x: "Ստեղծիր այս տողերը տարբեր տառատեսակներով։ Օգտագործիր `font-family`։",
  css: `.a { font-size: 30px; font-family: Arial, sans-serif; }
.b { font-size: 30px; font-family: Georgia, serif; }
.c { font-size: 30px; font-family: monospace; }
.d { font-size: 30px; font-family: Tahoma, sans-serif; color: #3399ff; }`,
  html: `<p class="a">Սա Arial է — Hello</p>
<p class="b">Սա Georgia է — Hello</p>
<p class="c">Սա monospace է — Hello</p>
<p class="d">Սա Tahoma է — Hello</p>` },
{ t: "Հաստ և բարակ", x: "Ստեղծիր այս տեքստերը տարբեր հաստությամբ։ Օգտագործիր `font-weight`։",
  css: `.a { font-size: 28px; font-weight: 300; font-family: Arial, sans-serif; }
.b { font-size: 28px; font-weight: normal; font-family: Arial, sans-serif; }
.c { font-size: 28px; font-weight: bold; font-family: Arial, sans-serif; }
.d { font-size: 28px; font-weight: normal; font-family: Arial, sans-serif; }`,
  html: `<p class="a">Բարակ տեքստ</p>
<p class="b">Սովորական տեքստ</p>
<p class="c">Հաստ տեքստ</p>
<h2 class="d">Այս վերնագիրը հաստ չէ</h2>` },
{ t: "Հղումներ առանց գծի", x: "Հեռացրու հղման տակի գիծը։ Մկնիկը տանելիս գիծը երևում է։ Օգտագործիր `text-decoration`։",
  css: `.bar { padding: 20px; background-color: #333333; text-align: center; }
.link { margin: 0 14px; color: white; font-size: 20px; text-decoration: none; }
.link:hover { text-decoration: underline; }`,
  html: `<div class="bar">
  <a class="link" href="https://www.google.com">Գլխավոր</a>
  <a class="link" href="https://www.google.com">Խաղեր</a>
  <a class="link" href="https://www.google.com">Կապ</a>
</div>` },
{ t: "Մեկ տողում", x: "Վերևի տեքստը չի փոխում տողը։ Օգտագործիր `white-space: nowrap`։ Տես տարբերությունը։",
  css: `.one { width: 280px; margin-bottom: 18px; padding: 12px; background-color: #eeeeee; white-space: nowrap; }
.two { width: 280px; padding: 12px; background-color: #eeeeee; }`,
  html: `<div class="one">Այս տեքստը երկար է և մեկ տողում է։</div>
<div class="two">Այս տեքստը երկար է և մի քանի տողում է։</div>` }
],
medium: [
{ t: "Նորությունների էջ", x: "Ստեղծիր այս էջը։ Ուշադրություն դարձրու տառատեսակին, հաստությանը և հղումներին։",
  css: `.head { padding: 18px 24px; color: white; background-color: #3399ff; font-family: Georgia, serif; font-size: 30px; font-weight: bold; }
.post { margin: 18px; padding: 18px; border-bottom: 2px solid #eeeeee; font-family: Arial, sans-serif; }
.date { color: gray; font-size: 14px; letter-spacing: 2px; }
.title { margin: 8px 0; font-family: Georgia, serif; font-weight: normal; font-size: 30px; }
.more { color: #ff9933; font-weight: bold; text-decoration: none; }
.more:hover { text-decoration: underline; }`,
  html: `<div class="head">Դպրոցի լուրեր</div>
<div class="post">
  <div class="date">12 ՀՈՒՆԻՍ</div>
  <h2 class="title">Մենք հաղթեցինք մրցույթում</h2>
  <p>Մեր թիմը գրավեց առաջին տեղը։</p>
  <a class="more" href="https://www.google.com">Կարդալ ավելին</a>
</div>
<div class="post">
  <div class="date">9 ՀՈՒՆԻՍ</div>
  <h2 class="title">Նոր գրադարան</h2>
  <p>Դպրոցում բացվեց նոր գրադարան։</p>
  <a class="more" href="https://www.google.com">Կարդալ ավելին</a>
</div>` },
{ t: "Գեղեցիկ վերնամաս և ներքնամաս", x: "Ստեղծիր կայքի այս մասերը։ Կոճակն ունի ջնջված գին։",
  css: `.head { padding: 16px 24px; background-color: white; border-bottom: 3px solid #3399ff; display: flex; justify-content: space-between; align-items: center; }
.logo { font-family: monospace; font-size: 26px; font-weight: bold; color: #3399ff; }
.nav { display: flex; }
.link { margin-left: 20px; color: #333333; font-family: Arial, sans-serif; text-decoration: none; }
.link:hover { color: #ff9933; text-decoration: underline; }
.deal { padding: 40px; text-align: center; font-family: Arial, sans-serif; }
.old { color: gray; font-size: 26px; text-decoration: line-through; }
.new { color: #ff9933; font-size: 54px; font-weight: bold; }
.foot { padding: 16px; color: white; background-color: #333333; font-family: Arial, sans-serif; font-size: 14px; text-align: center; white-space: nowrap; }`,
  html: `<div class="head">
  <div class="logo">GameShop</div>
  <div class="nav">
    <a class="link" href="https://www.google.com">Խաղեր</a>
    <a class="link" href="https://www.google.com">Զեղչեր</a>
    <a class="link" href="https://www.google.com">Կապ</a>
  </div>
</div>
<div class="deal">
  <div class="old">10000 դրամ</div>
  <div class="new">7000 դրամ</div>
</div>
<div class="foot">Բոլոր խաղերը սիրով պատրաստված են</div>` }
],
extra: [
{ kind: "Գտիր սխալը", t: "6 սխալ", x: "Այս CSS-ում կա 6 սխալ։ Գրիր այն քո մոտ և ուղղիր բոլորը։",
  code: `.title {
  font-size: 30;
  font-famly: Arial;
  font-weight: hasd;
}

.link {
  text-decoration: no;
  color: blue
}

.text:hovr {
  white-space: nowrap;
}` }
]};

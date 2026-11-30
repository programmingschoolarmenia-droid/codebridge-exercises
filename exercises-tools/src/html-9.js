module.exports = {
easy: [
{ t: "Բանաստեղծություն br-ով", x: "Կարճ բանաստեղծություն մեկ `p`-ում, տողերը `br`-ով, վերջին տողը շեղ։",
  html: `<h3>Ձմեռ</h3>
<p>Ձյունը գալիս է կամաց,<br>Ծառերը կանգնած են լուռ,<br>Երեխաները դուրս են եկել,<br><em>Ձնագնդի են խաղում։</em></p>` },
{ t: "Մեծ նկար, փոքր նկար", x: "Նույն նկարը 3 չափով՝ 60, 120, 200 (`width`)։",
  html: `<img src="@/star.svg" alt="Աստղ" width="60">
<img src="@/star.svg" alt="Աստղ" width="120">
<img src="@/star.svg" alt="Աստղ" width="200">` },
{ t: "Հղումներ ցուցակում", x: "Համարակալված ցուցակ 3 հղումով։",
  html: `<h3>Օգտակար կայքեր</h3>
<ol>
<li><a href="https://www.google.com">Որոնում</a></li>
<li><a href="https://www.wikipedia.org">Հանրագիտարան</a></li>
<li><a href="https://www.youtube.com">Տեսանյութեր</a></li>
</ol>` },
{ t: "Checkbox-ներ", x: "Ֆորմա՝ 4 checkbox հոբբիներով և կոճակ։",
  html: `<form>
<p>Ինչ ես սիրում՝</p>
<input type="checkbox"> Կարդալ
<input type="checkbox"> Նկարել
<input type="checkbox"> Վազել
<input type="checkbox"> Խաղալ
<button>Պահել</button>
</form>` },
{ t: "Աղյուսակ նկարներով", x: "2×2 աղյուսակ, ամեն վանդակում կենդանու նկար։",
  html: `<table border="1">
<tr><td><img src="@/cat.svg" alt="" width="70"></td><td><img src="@/dog.svg" alt="" width="70"></td></tr>
<tr><td><img src="@/fish.svg" alt="" width="70"></td><td><img src="@/bird.svg" alt="" width="70"></td></tr>
</table>` },
{ t: "Երկու տեսանյութ աղյուսակում", x: "Աղյուսակ 2 սյունակով, ամեն մեկում տեսանյութ և վերնագիր։",
  html: `<table border="1">
<tr><th>Գնդակ</th><th>Հրթիռ</th></tr>
<tr><td><video src="@/video-ball.mp4" width="200" controls></video></td><td><video src="@/video-rocket.mp4" width="200" controls></video></td></tr>
</table>` }
],
medium: [
{ t: "Խաղի ձեռնարկ", x: "Ստեղծիր խաղի ձեռնարկ՝ նկար, կանոնները համարակալված ցուցակով, կառավարման աղյուսակ և տեսանյութ։",
  html: `<h1>Թռչող հրթիռ</h1>
<img src="@/rocket.svg" alt="Հրթիռ" width="120">
<h2>Կանոններ</h2>
<ol><li>Թռիր աստղերի մոտ</li><li>Հավաքիր <strong>աստղերը</strong></li><li>Մի բախվիր <em>քարերին</em></li></ol>
<h2>Կառավարում</h2>
<table border="1">
<tr><th>Ստեղն</th><th>Գործողություն</th></tr>
<tr><td>↑</td><td>Վեր</td></tr>
<tr><td>↓</td><td>Վար</td></tr>
</table>
<video src="@/video-rocket.mp4" width="260" controls></video>` },
{ t: "Լրացրու աղյուսակն ու ֆորման", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները։",
  code: `<table ___="1">
<tr><th ___="2">Գրանցում</th></tr>
<tr><td>Անուն</td><td><input ___="text"></td></tr>
<tr><td>Դասարան</td><td><___><option>5</option><option>6</option></select></td></tr>
</___>`,
  html: `<table border="1">
<tr><th colspan="2">Գրանցում</th></tr>
<tr><td>Անուն</td><td><input type="text"></td></tr>
<tr><td>Դասարան</td><td><select><option>5</option><option>6</option></select></td></tr>
</table>` },
{ t: "Ի՞նչ է սխալ այստեղ", kind: "Գուշակիր արդյունքը", x: "Այս էջը բրաուզերում «աշխատում է», բայց կոդը սխալ է։ Գտիր 3 թաքնված խնդիրը։",
  code: `<h1>Բարև<h1>
<img src="cat.svg">
<p>Տեքստ <strong>հաստ <em>և շեղ</strong></em></p>` }
],
extra: [
{ kind: "Արագության մրցույթ", minutes: 10, t: "Ընտանեկան էջ", x: "Ո՞վ կստեղծի ամենաարագը։ Ընտանիքի էջ՝ ամեն անդամի նկար, ցուցակ, թե ինչ է սիրում, աղյուսակ ծննդյան օրերով և հղում։",
  html: `<h1>Իմ ընտանիքը</h1>
<h3>Մայրիկ</h3>
<img src="@/avatar-a.svg" alt="Մայրիկ" width="80">
<ul><li>Ծաղիկներ</li><li>Երաժշտություն</li></ul>
<h3>Հայրիկ</h3>
<img src="@/avatar-b.svg" alt="Հայրիկ" width="80">
<ul><li>Ֆուտբոլ</li><li>Շախմատ</li></ul>
<table border="1">
<tr><th>Անուն</th><th>Ծննդյան օր</th></tr>
<tr><td>Մայրիկ</td><td>Մարտի 8</td></tr>
<tr><td>Հայրիկ</td><td>Հունիսի 15</td></tr>
</table>
<a href="https://www.google.com">Մեր նկարները</a>` },
{ kind: "Ազատ թեմա", t: "HTML-ի վերջնական նախագիծ", x: "Ստեղծիր 3 էջանի կայք (3 HTML ֆայլ), որոնք իրար հետ կապված են հղումներով։ Ամեն էջում օգտագործիր տարբեր թեգեր։" }
]};

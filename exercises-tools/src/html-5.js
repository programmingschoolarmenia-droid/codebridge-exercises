module.exports = {
easy: [
{ t: "Իմ ընկերները", x: "Ստեղծիր այս աղյուսակը։ Օգտագործիր `border`։",
  html: `<table border="1">
<tr><td>Անի</td><td>10</td></tr>
<tr><td>Դավիթ</td><td>11</td></tr>
<tr><td>Մարիամ</td><td>9</td></tr>
</table>` },
{ t: "Գնահատականներ", x: "Առաջին տողը վերնագիր է։ Օգտագործիր `th`։",
  html: `<h2>Գնահատականներ</h2>
<table border="1">
<tr><th>Առարկա</th><th>Գնահատական</th></tr>
<tr><td>Մաթեմատիկա</td><td>9</td></tr>
<tr><td>Հայոց լեզու</td><td>10</td></tr>
<tr><td>Երաժշտություն</td><td>8</td></tr>
</table>` },
{ t: "Խանութ", x: "Վերջին վանդակը զբաղեցնում է 2 սյունակ։ Օգտագործիր `colspan`։",
  html: `<h2>Գնումներ</h2>
<table border="1">
<tr><th>Ապրանք</th><th>Գին</th></tr>
<tr><td>Հաց</td><td>300</td></tr>
<tr><td>Կաթ</td><td>500</td></tr>
<tr><td colspan="2">Ընդամենը՝ 800 դրամ</td></tr>
</table>` },
{ t: "Կենդանիներ", x: "Առաջին վանդակը զբաղեցնում է 3 տող։ Օգտագործիր `rowspan`։",
  html: `<h2>Կենդանիներ</h2>
<table border="1">
<tr><td rowspan="3">Տանը</td><td>Կատու</td></tr>
<tr><td>Շուն</td></tr>
<tr><td>Ձուկ</td></tr>
<tr><td rowspan="2">Անտառում</td><td>Արջ</td></tr>
<tr><td>Աղվես</td></tr>
</table>` }
],
medium: [
{ t: "Դասացուցակ", x: "Ստեղծիր շաբաթվա այս դասացուցակը։ Կան և՛ `colspan`, և՛ `rowspan`։",
  html: `<h1>Դասացուցակ</h1>
<table border="1">
<tr><th>Ժամ</th><th>Երկուշաբթի</th><th>Երեքշաբթի</th><th>Չորեքշաբթի</th></tr>
<tr><td>9:00</td><td>Մաթեմատիկա</td><td>Անգլերեն</td><td rowspan="2">Էքսկուրսիա</td></tr>
<tr><td>10:00</td><td>Հայոց լեզու</td><td>Երաժշտություն</td></tr>
<tr><td>11:00</td><td colspan="3">Դասամիջոց</td></tr>
<tr><td>12:00</td><td>Ֆիզկուլտուրա</td><td>Նկարչություն</td><td>Ծրագրավորում</td></tr>
</table>` },
{ t: "Ֆուտբոլի մրցաշար", x: "Ստեղծիր մրցաշարի այս աղյուսակը։ Վանդակների մեջ կան նկարներ և հղումներ։",
  html: `<h1>Մրցաշար</h1>
<table border="1">
<tr><th colspan="2">Թիմ</th><th>Խաղ</th><th>Միավոր</th></tr>
<tr><td><img src="@/ball.svg" alt="Գնդակ" width="40"></td><td><a href="https://www.google.com">Արարատ</a></td><td>5</td><td><strong>13</strong></td></tr>
<tr><td><img src="@/star.svg" alt="Աստղ" width="40"></td><td><a href="https://www.google.com">Փյունիկ</a></td><td>5</td><td><strong>10</strong></td></tr>
<tr><td><img src="@/trophy.svg" alt="Գավաթ" width="40"></td><td><a href="https://www.google.com">Շիրակ</a></td><td>5</td><td><strong>7</strong></td></tr>
<tr><td colspan="4"><em>Հաջորդ խաղը շաբաթ օրը</em></td></tr>
</table>` }
],
extra: [
{ kind: "Մինի խաղ", t: "X-O", x: "Աղյուսակով ստեղծիր X-O խաղի տախտակը։ Հետո ընկերոջդ հետ խաղա՝ հերթով կոդում գրելով X և O։ Ով հաղթեց։",
  html: `<table border="1">
<tr><td>X</td><td>O</td><td>X</td></tr>
<tr><td>O</td><td>X</td><td>O</td></tr>
<tr><td>O</td><td>X</td><td>X</td></tr>
</table>` }
]};

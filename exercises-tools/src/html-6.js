module.exports = {
easy: [
{ t: "Իմ առաջին տեսանյութը", x: "Ավելացրու տեսանյութ կառավարման կոճակներով։ Օգտագործիր `controls`։",
  html: `<h2>Թռչող գնդակ</h2>
<video src="@/video-ball.mp4" controls width="400"></video>` },
{ t: "Ինքնուրույն տեսանյութ", x: "Տեսանյութը պետք է ինքն իրեն սկսվի՝ առանց ձայնի։ Օգտագործիր `autoplay` և `muted`։",
  html: `<h2>Հրթիռը թռչում է</h2>
<video src="@/video-rocket.mp4" autoplay muted width="400"></video>` },
{ t: "Տեսանյութ և տեքստ", x: "Ստեղծիր տեսանյութի այս էջը՝ վերնագրով և նկարագրությամբ։",
  html: `<h1>Տիեզերք</h1>
<video src="@/video-rocket.mp4" controls width="380"></video>
<p>Այս տեսանյութում հրթիռը <strong>թռչում է</strong> դեպի աստղերը։</p>
<p><a href="https://www.wikipedia.org">Իմանալ ավելին</a></p>` },
{ t: "Երկու տեսանյութ", x: "Դիր 2 տեսանյութ աղյուսակի մեջ, որ կողք կողքի լինեն։",
  html: `<h2>Իմ տեսանյութերը</h2>
<table border="1">
<tr><th>Գնդակ</th><th>Հրթիռ</th></tr>
<tr>
<td><video src="@/video-ball.mp4" controls width="300"></video></td>
<td><video src="@/video-rocket.mp4" controls width="300"></video></td>
</tr>
</table>` }
],
medium: [
{ t: "Տեսանյութերի կայք", x: "Ստեղծիր այս կայքը։ Այստեղ կան տեսանյութ, ցուցակ, հղում և ձև։",
  html: `<h1>Իմ տեսաալիքը</h1>
<video src="@/video-ball.mp4" controls width="420"></video>
<h2>Թռչող գնդակ</h2>
<p><strong>100</strong> դիտում։ <em>Այսօր</em></p>
<h3>Հաջորդ տեսանյութերը</h3>
<ol>
<li><a href="https://www.youtube.com">Հրթիռը թռչում է</a></li>
<li><a href="https://www.youtube.com">Ինչպես նկարել կատու</a></li>
</ol>
<h3>Գրիր մեկնաբանություն</h3>
<form>
<p><input type="text" placeholder="Անուն"></p>
<p><textarea placeholder="Մեկնաբանություն"></textarea></p>
<button>Ուղարկել</button>
</form>` },
{ t: "Մեծ կրկնություն", x: "Այս էջում կան բոլոր սովորած թեգերը։ Ստեղծիր այն ամբողջությամբ։",
  html: `<h1>Մեր դպրոցը</h1>
<img src="@/school.svg" alt="Դպրոց" width="320">
<p>Մեր դպրոցը <strong>շատ մեծ</strong> է։ <em>Սպասում ենք քեզ։</em></p>
<p><u>Դասերը</u> սկսվում են <s>8:00</s> 9:00-ին։</p>
<h2>Առարկաներ</h2>
<ul>
<li>Մաթեմատիկա</li>
<li>Ծրագրավորում</li>
</ul>
<h2>Դասացուցակ</h2>
<table border="1">
<tr><th>Օր</th><th>Դաս</th></tr>
<tr><td>Երկուշաբթի</td><td>Մաթեմատիկա</td></tr>
<tr><td colspan="2">Երեքշաբթի՝ էքսկուրսիա</td></tr>
</table>
<h2>Տեսանյութ</h2>
<video src="@/video-ball.mp4" controls width="320"></video>
<h2>Գրանցում</h2>
<form>
<p><label>Անուն</label> <input type="text"></p>
<p><label>Դասարան</label>
<select>
<option>4-րդ</option>
<option>5-րդ</option>
</select></p>
<button>Գրանցվել</button>
</form>
<p><a href="https://www.google.com">Մեր կայքը</a></p>` }
],
extra: [
{ kind: "Ազատ թեմա", t: "Իմ կայքը", x: "Ստեղծիր քո սեփական կայքը ցանկացած թեմայով։ Օգտագործիր վերնագիր, նկար, տեսանյութ, ցուցակ, աղյուսակ, հղում և ձև։" }
]};

module.exports = {
easy: [
{ t: "Լուռ տեսանյութ", x: "Ստեղծիր տեսանյութ, որը ինքն իրեն սկսում է (`autoplay`) և առանց ձայնի է (`muted`)։",
  html: `<h2>Հրթիռի թռիչքը</h2>
<video src="@/video-rocket.mp4" width="360" autoplay muted></video>` },
{ t: "Լրացրու վիդեոն", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ տեսանյութը ունենա կոճակներ և լինի 300 լայնությամբ։",
  code: `<h2>Գնդակ</h2>
<___ src="video-ball.mp4" ___="300" ___></video>`,
  html: `<h2>Գնդակ</h2>
<video src="@/video-ball.mp4" width="300" controls></video>` },
{ t: "Տեսանյութերի ցուցակ", x: "Ստեղծիր ցուցակ, որի ամեն կետում վերնագիր և տեսանյութ է։",
  html: `<h1>Իմ տեսանյութերը</h1>
<ol>
<li><h3>Գնդակ</h3><video src="@/video-ball.mp4" width="240" controls></video></li>
<li><h3>Հրթիռ</h3><video src="@/video-rocket.mp4" width="240" controls></video></li>
</ol>` },
{ t: "Ինչո՞ւ չի սկսում", kind: "Գուշակիր արդյունքը", x: "Այս տեսանյութը բրաուզերում ինքն իրեն չի սկսում։ Ինչո՞ւ։ Ո՞ր ատրիբուտն է պակասում։",
  code: `<video src="video-rocket.mp4" width="300" autoplay></video>` }
],
medium: [
{ t: "Տեսանյութերի աղյուսակ", x: "Ստեղծիր այս աղյուսակը՝ տեսանյութերով և նկարագրություններով։",
  html: `<table border="1">
<tr><th>Տեսանյութ</th><th>Նկարագրություն</th></tr>
<tr><td><video src="@/video-ball.mp4" width="200" controls></video></td><td>Գնդակը <strong>ցատկում</strong> է</td></tr>
<tr><td><video src="@/video-rocket.mp4" width="200" controls></video></td><td>Հրթիռը <em>թռչում</em> է տիեզերք</td></tr>
</table>` },
{ t: "Ուղղիր տեսանյութերը", kind: "Գտիր սխալը", x: "Այս կոդում 4 սխալ կա։ Ուղղիր, որ ստացվի ներքևի էջը։",
  code: `<h2>Տեսանյութեր</h2>
<vidoe src="video-ball.mp4" width="250" controls></vidoe>
<video src="video-rocket.mp4" width="250" control>
<video scr="video-ball.mp4" width="250" autoplay muted></video>`,
  html: `<h2>Տեսանյութեր</h2>
<video src="@/video-ball.mp4" width="250" controls></video>
<video src="@/video-rocket.mp4" width="250" controls></video>
<video src="@/video-ball.mp4" width="250" autoplay muted></video>` }
],
extra: [
{ kind: "Արագության մրցույթ", minutes: 6, t: "Տեսաբլոգ", x: "Ո՞վ կստեղծի ամենաարագը։ Բլոգի էջ՝ վերնագիր, տեսանյութ, նկարագրություն, հղում և մեկնաբանության ֆորմա։",
  html: `<h1>Իմ տեսաբլոգը</h1>
<video src="@/video-rocket.mp4" width="360" controls></video>
<p>Այսօր նկարեցի <strong>հրթիռի</strong> թռիչքը։ <a href="https://www.youtube.com">Ավելի շատ տեսանյութեր</a></p>
<form>
<textarea placeholder="Գրիր մեկնաբանություն"></textarea>
<button>Ուղարկել</button>
</form>` }
]};

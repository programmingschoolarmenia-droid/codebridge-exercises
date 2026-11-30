module.exports = {
easy: [
{ t: "Վերնագրեր և տեքստ", x: "Ստեղծիր էջ՝ `h1`, `h2`, `h3` և պարբերություն, որտեղ կա հաստ, շեղ և ընդգծված բառ։",
  html: `<h1>Իմ քաղաքը</h1>
<h2>Երևան</h2>
<h3>Վարդագույն քաղաք</h3>
<p>Երևանը <strong>շատ հին</strong> է, այստեղ կա <em>Կասկադ</em> և <u>Հանրապետության հրապարակ</u>։</p>` },
{ t: "Նկար և հղում", x: "Նկար `width`-ով և `alt`-ով, տակը հղում։",
  html: `<img src="@/city.svg" alt="Քաղաք" width="220">
<p><a href="https://www.wikipedia.org">Կարդալ Երևանի մասին</a></p>` },
{ t: "Ցուցակներ", x: "Կետերով ցուցակ 3 ուտելիքով և համարակալված ցուցակ 3 քայլով։",
  html: `<h3>Սիրելի ուտելիք</h3>
<ul><li>Խորոված</li><li>Դոլմա</li><li>Գաթա</li></ul>
<h3>Ինչպես հասնել դպրոց</h3>
<ol><li>Դուրս արի տանից</li><li>Նստիր ավտոբուս</li><li>Իջիր 3-րդ կանգառում</li></ol>` },
{ t: "Փոքր ֆորմա", x: "Ֆորմա՝ անուն, տարիք (number) և «Ուղարկել»։",
  html: `<form>
<label>Անուն</label> <input type="text" placeholder="Անուն">
<label>Տարիք</label> <input type="number">
<button>Ուղարկել</button>
</form>` },
{ t: "Աղյուսակ", x: "Աղյուսակ՝ 3 ընկեր և նրանց սիրելի գույնը։",
  html: `<table border="1">
<tr><th>Ընկեր</th><th>Գույն</th></tr>
<tr><td>Աննա</td><td>Կապույտ</td></tr>
<tr><td>Գոռ</td><td>Կանաչ</td></tr>
<tr><td>Մարի</td><td>Դեղին</td></tr>
</table>` },
{ t: "Տեսանյութ", x: "Տեսանյութ կոճակներով և 300 լայնությամբ, տակը `br`-ով 2 տող նկարագրություն։",
  html: `<video src="@/video-ball.mp4" width="300" controls></video>
<p>Գնդակը ցատկում է։<br>Տևողությունը՝ 5 վայրկյան։</p>` }
],
medium: [
{ t: "Իմ դպրոցի էջը", x: "Ստեղծիր դպրոցի էջ՝ վերնագիր, նկար, ցուցակ, աղյուսակ դասացուցակով և հղում։",
  html: `<h1>Դպրոց №1</h1>
<img src="@/school.svg" alt="Դպրոց" width="200">
<h2>Մեր խմբակները</h2>
<ul><li>Ծրագրավորում</li><li>Շախմատ</li><li>Պար</li></ul>
<h2>Դասացուցակ</h2>
<table border="1">
<tr><th>Օր</th><th>Դաս</th></tr>
<tr><td>Երկուշաբթի</td><td>Մաթեմատիկա</td></tr>
<tr><td>Երեքշաբթի</td><td>Ծրագրավորում</td></tr>
</table>
<p><a href="https://www.google.com">Մեր կայքը</a></p>` },
{ t: "Ուղղիր ամբողջ էջը", kind: "Գտիր սխալը", x: "Այս էջում 6 սխալ կա տարբեր թեմաներից։ Գտիր բոլորը։",
  code: `<h1>Կենդանիներ</h2>
<img scr="cat.svg" alt="Կատու">
<ul>
<li>Կատու
<li>Շուն</li>
</ol>
<a href="https://www.google.com>Ավելին</a>
<table border="1"><tr><td>Ա</td><td>Բ</td></table>`,
  html: `<h1>Կենդանիներ</h1>
<img src="@/cat.svg" alt="Կատու" width="150">
<ul>
<li>Կատու</li>
<li>Շուն</li>
</ul>
<a href="https://www.google.com">Ավելին</a>
<table border="1"><tr><td>Ա</td><td>Բ</td></tr></table>` },
{ t: "Լրացրու ամեն ինչ", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ ստացվի ներքևի էջը։",
  code: `<___>Իմ կենդանին</h1>
<img ___="dog.svg" alt="Շուն" ___="160">
<___>
<li>Անունը՝ Բոբիկ</li>
<li>Տարիքը՝ 3</li>
</ol>
<input ___="text" placeholder="Քո կենդանու անունը">`,
  html: `<h1>Իմ կենդանին</h1>
<img src="@/dog.svg" alt="Շուն" width="160">
<ol>
<li>Անունը՝ Բոբիկ</li>
<li>Տարիքը՝ 3</li>
</ol>
<input type="text" placeholder="Քո կենդանու անունը">` }
],
extra: [
{ kind: "Արագության մրցույթ", minutes: 8, t: "Ամբողջ HTML-ը 8 րոպեում", x: "Ո՞վ կստեղծի ամենաարագը։ Մեկ էջում օգտագործիր բոլոր թեգերը, որ սովորել ենք՝ վերնագրեր, տեքստային թեգեր, նկար, հղում, ցուցակներ, ֆորմա, աղյուսակ և տեսանյութ։",
  html: `<h1>Ամեն ինչ մեկ էջում</h1>
<p><strong>Հաստ</strong>, <em>շեղ</em>, <u>ընդգծված</u>, <s>գծված</s><br>նոր տող</p>
<img src="@/robot.svg" alt="Ռոբոտ" width="100"> <a href="https://www.google.com">Հղում</a>
<ul><li>Կետ</li></ul><ol><li>Համար</li></ol>
<form><input type="text" placeholder="Անուն"><button>OK</button></form>
<table border="1"><tr><th>Ա</th><th>Բ</th></tr><tr><td>1</td><td>2</td></tr></table>
<video src="@/video-ball.mp4" width="200" controls></video>` },
{ kind: "Գուշակիր արդյունքը", t: "Քանի՞ բան կերևա", x: "Առանց բացելու ասա՝ քանի նկար, քանի հղում, քանի ցուցակի կետ և քանի աղյուսակի վանդակ կերևա։",
  code: `<a href="#"><img src="a.svg"></a>
<ul><li>1</li><li><a href="#">2</a></li></ul>
<table><tr><td colspan="2">3</td></tr><tr><td>4</td><td>5</td></tr></table>
<img src="b.svg">` }
]};

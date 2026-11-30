module.exports = {
easy: [
{ t: "Մրգերի զամբյուղ", x: "Ստեղծիր այս էջը։ Նկարները նույն լայնությունն ունեն (`width`)։",
  html: `<h2>Իմ զամբյուղը</h2>
<img src="@/apple.svg" alt="Խնձոր" width="120">
<img src="@/banana.svg" alt="Բանան" width="120">
<img src="@/cake.svg" alt="Տորթ" width="120">
<p>Այսօր կերա <strong>երեք</strong> համեղ բան։</p>` },
{ t: "Լրացրու ատրիբուտները", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները։ Նկարը պետք է լինի 200 լայնությամբ, հղումը՝ Google։",
  code: `<h2>Իմ ռոբոտը</h2>
<img ___="robot.svg" ___="Ռոբոտ" ___="200">
<p><a ___="https://www.google.com">Փնտրել ռոբոտներ</a></p>`,
  html: `<h2>Իմ ռոբոտը</h2>
<img src="@/robot.svg" alt="Ռոբոտ" width="200">
<p><a href="https://www.google.com">Փնտրել ռոբոտներ</a></p>` },
{ t: "Նկարը հղում է", x: "Ստեղծիր 2 նկար, որոնք սեղմելիս բացում են կայքեր։ Նկարը դիր `a`-ի մեջ։",
  html: `<h2>Սեղմիր նկարին</h2>
<a href="https://www.youtube.com"><img src="@/camera.svg" alt="Տեսանյութեր" width="140"></a>
<a href="https://www.wikipedia.org"><img src="@/book.svg" alt="Հանրագիտարան" width="140"></a>` },
{ t: "Ինչո՞ւ է պետք alt-ը", kind: "Գուշակիր արդյունքը", x: "Նկարի ֆայլը ջնջվել է։ Ի՞նչ կերևա էջում երկու դեպքում էլ։ Ինչո՞ւ է `alt`-ը կարևոր։",
  code: `<img src="kitten.png" alt="Փոքրիկ կատու" width="200">
<img src="kitten.png" width="200">` }
],
medium: [
{ t: "Տիեզերքի էջ", x: "Ստեղծիր այս էջը։ Ամեն մոլորակի մասին վերնագիր, նկար, տեքստ և հղում։",
  html: `<h1>Տիեզերք</h1>
<h2>Մոլորակ</h2>
<img src="@/planet.svg" alt="Մոլորակ" width="150">
<p>Մոլորակները պտտվում են <strong>Արեգակի</strong> շուրջը։ <a href="https://www.wikipedia.org">Կարդալ ավելին</a></p>
<h2>Լուսին</h2>
<img src="@/moon.svg" alt="Լուսին" width="120">
<p>Լուսինը Երկրի <em>միակ</em> արբանյակն է։ <a href="https://www.wikipedia.org">Կարդալ ավելին</a></p>
<h2>Հրթիռ</h2>
<img src="@/rocket.svg" alt="Հրթիռ" width="120" height="120">` },
{ t: "Ուղղիր նկարները", kind: "Գտիր սխալը", x: "Այս կոդում 5 սխալ կա։ Գտիր և ուղղիր, որ ստացվի ներքևի էջը։",
  code: `<h2>Իմ ընտանի կենդանիները</h1>
<img scr="cat.svg" alt="Կատու" width="150">
<img src="dog.svg" alt=Շուն width="150"
<a href="https://www.google.com">Ավելին<a>
<img src="fish.svg" alt="Ձուկ" widht="150">`,
  html: `<h2>Իմ ընտանի կենդանիները</h2>
<img src="@/cat.svg" alt="Կատու" width="150">
<img src="@/dog.svg" alt="Շուն" width="150">
<a href="https://www.google.com">Ավելին</a>
<img src="@/fish.svg" alt="Ձուկ" width="150">` }
],
extra: [
{ kind: "Ազատ թեմա", t: "Իմ երազանքի ճամփորդությունը", x: "Ստեղծիր էջ այն վայրի մասին, ուր կուզենայիր գնալ։ Գոնե 3 նկար, 2 հղում և `strong`, `em`, `br` թեգեր։" }
]};

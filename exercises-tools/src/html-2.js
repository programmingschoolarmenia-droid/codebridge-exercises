module.exports = {
easy: [
{ t: "Իմ կենդանին", x: "Ստեղծիր այս էջը։ Նկարին տուր 200 լայնություն։",
  html: `<h1>Իմ կատուն</h1>
<img src="@/cat.svg" alt="Կատու" width="200">
<p>Նրա անունը Փիսո է։</p>` },
{ t: "Օգտակար կայքեր", x: "Ստեղծիր այս հղումները։ Ամեն մեկը պետք է բացի իր կայքը։",
  html: `<h2>Օգտակար կայքեր</h2>
<p><a href="https://www.google.com">Որոնում</a></p>
<p><a href="https://www.wikipedia.org">Հանրագիտարան</a></p>
<p><a href="https://www.youtube.com">Տեսանյութեր</a></p>` },
{ t: "Նկարների շարք", x: "Դիր 3 նկար նույն չափսերով՝ 150 լայնություն, 150 բարձրություն։",
  html: `<h2>Իմ կենդանիները</h2>
<img src="@/dog.svg" alt="Շուն" width="150" height="150">
<img src="@/rabbit.svg" alt="Նապաստակ" width="150" height="150">
<img src="@/fish.svg" alt="Ձուկ" width="150" height="150">` },
{ t: "Տարբեր չափսեր", x: "Դիր նույն նկարը 3 անգամ՝ 80, 140 և 220 լայնությամբ։",
  html: `<h2>Մեծացող աստղ</h2>
<img src="@/star.svg" alt="Աստղ" width="80">
<img src="@/star.svg" alt="Աստղ" width="140">
<img src="@/star.svg" alt="Աստղ" width="220">` }
],
medium: [
{ t: "Ճամփորդություն", x: "Ստեղծիր այս էջը։ Ամեն տեղ ունի նկար, տեքստ և հղում։",
  html: `<h1>Որտեղ գնալ</h1>
<h2>Սարեր</h2>
<img src="@/mountain.svg" alt="Սարեր" width="320">
<p>Քայլիր <strong>բարձր սարերում</strong> և տես ամպերը։</p>
<p><a href="https://www.wikipedia.org">Կարդալ ավելին</a></p>
<h2>Ծով</h2>
<img src="@/sea.svg" alt="Ծով" width="320">
<p>Լողա և <em>արևի տակ</em> հանգստացիր։</p>
<p><a href="https://www.wikipedia.org">Կարդալ ավելին</a></p>` },
{ t: "Սեղմվող նկարներ", x: "Այս նկարները հղումներ են։ Դիր `img`-ը `a`-ի մեջ, որ նկարին սեղմելիս բացվի կայքը։",
  html: `<h1>Ընտրիր խաղը</h1>
<a href="https://www.google.com"><img src="@/ball.svg" alt="Ֆուտբոլ" width="170"></a>
<a href="https://www.google.com"><img src="@/car.svg" alt="Մրցարշավ" width="170"></a>
<a href="https://www.google.com"><img src="@/rocket.svg" alt="Տիեզերք" width="170"></a>
<p><strong>Սեղմիր</strong> նկարի վրա։</p>` }
],
extra: [
{ kind: "Գտիր սխալը", t: "6 սխալ", x: "Այս կոդում կա 6 սխալ։ Գրիր այն քո մոտ և ուղղիր բոլորը։",
  code: `<h1>Իմ շունը</h1>
<img href="dog.svg" alt="Շուն">
<img src="cat.svg" width=200 height=>
<a src="https://www.google.com">Որոնում</a>
<a href="https://www.youtube.com">Տեսանյութեր<a>
<img src="fish.svg" alt="Ձուկ"></img>
<a>Հանրագիտարան</a>` }
]};

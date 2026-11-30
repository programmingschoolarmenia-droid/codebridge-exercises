module.exports = {
easy: [
{ t: "Լուրերի վերնագիր", x: "Ստեղծիր լուր՝ `h2` վերնագիր, `h6` ամսաթիվ, պարբերություն, որտեղ մի բառ գծված է (`s`)։",
  html: `<h2>Դպրոցում բացվեց ռոբոտների խմբակ</h2>
<h6>2026 թ. դեկտեմբերի 1</h6>
<p>Խմբակը կլինի <s>երեքշաբթի</s> ուրբաթ օրերին։</p>` },
{ t: "Նկարների շարք հղումներով", x: "3 փոքր նկար, որոնցից ամեն մեկը հղում է։",
  html: `<a href="https://www.google.com"><img src="@/apple.svg" alt="Խնձոր" width="90"></a>
<a href="https://www.google.com"><img src="@/banana.svg" alt="Բանան" width="90"></a>
<a href="https://www.google.com"><img src="@/cake.svg" alt="Տորթ" width="90"></a>` },
{ t: "Ցուցակ ցուցակի մեջ", x: "Կետերով ցուցակ 2 կատեգորիայով, ամեն մեկի մեջ համարակալված ցուցակ։",
  html: `<ul>
<li>Մարզաձևեր
  <ol><li>Ֆուտբոլ</li><li>Լող</li></ol>
</li>
<li>Երաժշտություն
  <ol><li>Դաշնամուր</li><li>Ջութակ</li></ol>
</li>
</ul>` },
{ t: "Ընտրության ֆորմա", x: "Ֆորմա՝ `select` (3 քաղաք), 2 `radio` և `textarea`։",
  html: `<form>
<select><option>Երևան</option><option>Գյումրի</option><option>Վանաձոր</option></select>
<p><input type="radio"> Ամառ <input type="radio"> Ձմեռ</p>
<textarea placeholder="Ինչու ես սիրում այս քաղաքը"></textarea>
</form>` },
{ t: "Միավորված վանդակներ", x: "Աղյուսակ, որի վերնագիրը միավորում է 3 սյունակ, իսկ մի վանդակը՝ 2 տող։",
  html: `<table border="1">
<tr><th colspan="3">Մրցույթ</th></tr>
<tr><td rowspan="2">Թիմ Ա</td><td>Խաղ 1</td><td>3</td></tr>
<tr><td>Խաղ 2</td><td>1</td></tr>
</table>` },
{ t: "Ինքնաշխատ տեսանյութ", x: "Տեսանյութ, որը սկսում է ինքն իրեն և առանց ձայնի է։",
  html: `<video src="@/video-rocket.mp4" width="320" autoplay muted></video>` }
],
medium: [
{ t: "Ռեստորանի էջ", x: "Ստեղծիր ռեստորանի էջ՝ ճաշացանկը աղյուսակով նկարներով, պատվերի ֆորմա և հղում։",
  html: `<h1>Համով Սրճարան</h1>
<table border="1">
<tr><th>Նկար</th><th>Ուտեստ</th><th>Գին</th></tr>
<tr><td><img src="@/pizza.svg" alt="" width="50"></td><td>Պիցցա</td><td>2500</td></tr>
<tr><td><img src="@/burger.svg" alt="" width="50"></td><td>Բուրգեր</td><td>1800</td></tr>
</table>
<h2>Պատվիրել</h2>
<form>
<select><option>Պիցցա</option><option>Բուրգեր</option></select>
<input type="number" value="1">
<button>Պատվիրել</button>
</form>
<p><a href="https://www.google.com">Մեր հասցեն</a></p>` },
{ t: "Ձևափոխիր էջը", kind: "Ձևափոխիր", x: "Այս էջը փոխիր, որ նմանվի ներքևի օրինակին՝ ցուցակը համարակալված, տեքստը աղյուսակում։",
  code: `<p>Լավագույն խաղացողներ</p>
<p>Լևոն 10</p>
<p>Աննա 9</p>
<p>Գոռ 8</p>`,
  html: `<h2>Լավագույն խաղացողներ</h2>
<table border="1">
<tr><th>Անուն</th><th>Միավոր</th></tr>
<tr><td>Լևոն</td><td>10</td></tr>
<tr><td>Աննա</td><td>9</td></tr>
<tr><td>Գոռ</td><td>8</td></tr>
</table>` },
{ t: "Գտիր ֆորմայի սխալները", kind: "Գտիր սխալը", x: "5 սխալ կա։ Գտիր և ուղղիր։",
  code: `<form>
<input type="text" placehloder="Անուն">
<input type="pasword">
<select><option>1</option><option>2</option>
<textarea>Գրիր այստեղ<textarea>
<button>OK</buton>
</form>`,
  html: `<form>
<input type="text" placeholder="Անուն">
<input type="password">
<select><option>1</option><option>2</option></select>
<textarea>Գրիր այստեղ</textarea>
<button>OK</button>
</form>` }
],
extra: [
{ kind: "Մինի խաղ", t: "Թեգի անունը", x: "Զույգով խաղ։ Մեկը ցույց է տալիս էջի ինչ-որ մաս (նկար, հղում, աղյուսակի վանդակ…), մյուսը 5 վայրկյանում ասում է թեգի անունը։ Ամեն ճիշտը՝ 1 միավոր։",
  html: `<h2>Գուշակիր թեգը</h2>
<p>Ես <strong>հաստ</strong> եմ, իսկ ես՝ <em>շեղ</em>։</p>
<img src="@/cat.svg" alt="Կատու" width="80">
<a href="https://www.google.com">Ես ո՞վ եմ</a>
<ol><li>Մեկ</li><li>Երկու</li></ol>
<table border="1"><tr><td>Վանդակ</td></tr></table>
<input type="text" placeholder="Ես էլ">
<button>Իսկ ես</button>` },
{ kind: "Ազատ թեմա", t: "Իմ հոբբիի կայքը", x: "Ստեղծիր կայք քո հոբբիի մասին՝ օգտագործելով գոնե 12 տարբեր թեգ։" }
]};

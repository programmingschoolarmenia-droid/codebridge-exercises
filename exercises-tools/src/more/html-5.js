module.exports = {
easy: [
{ t: "Բազմապատկման աղյուսակ", x: "Ստեղծիր 3-ի բազմապատկման այս աղյուսակը։",
  html: `<table border="1">
<tr><th>Օրինակ</th><th>Պատասխան</th></tr>
<tr><td>3 × 1</td><td>3</td></tr>
<tr><td>3 × 2</td><td>6</td></tr>
<tr><td>3 × 3</td><td>9</td></tr>
<tr><td>3 × 4</td><td>12</td></tr>
</table>` },
{ t: "Լրացրու աղյուսակը", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ ստացվի ներքևի աղյուսակը։",
  code: `<___ border="1">
<tr><___>Կենդանի</th><th>Ոտքեր</th></tr>
<___><td>Շուն</td><td>4</td></tr>
<tr><td>Հավ</td><___>2</td></tr>
</table>`,
  html: `<table border="1">
<tr><th>Կենդանի</th><th>Ոտքեր</th></tr>
<tr><td>Շուն</td><td>4</td></tr>
<tr><td>Հավ</td><td>2</td></tr>
</table>` },
{ t: "Նկարներով աղյուսակ", x: "Ստեղծիր այս աղյուսակը։ Առաջին սյունակում նկարներ են։",
  html: `<table border="1">
<tr><th>Նկար</th><th>Անուն</th><th>Գին</th></tr>
<tr><td><img src="@/pizza.svg" alt="Պիցցա" width="50"></td><td>Պիցցա</td><td>2500</td></tr>
<tr><td><img src="@/burger.svg" alt="Բուրգեր" width="50"></td><td>Բուրգեր</td><td>1800</td></tr>
<tr><td><img src="@/icecream.svg" alt="Պաղպաղակ" width="50"></td><td>Պաղպաղակ</td><td>500</td></tr>
</table>` },
{ t: "Քանի՞ վանդակ", kind: "Գուշակիր արդյունքը", x: "Առանց բացելու ասա՝ քանի տող և քանի սյունակ կունենա աղյուսակը, և որ վանդակն է ամենամեծը։",
  code: `<table border="1">
<tr><td colspan="3">Վերնագիր</td></tr>
<tr><td rowspan="2">Ա</td><td>Բ</td><td>Գ</td></tr>
<tr><td>Դ</td><td>Ե</td></tr>
</table>` }
],
medium: [
{ t: "Եղանակ շաբաթվա ընթացքում", x: "Ստեղծիր այս աղյուսակը։ Վերնագիրը միավորում է բոլոր սյունակները (`colspan`)։",
  html: `<table border="1">
<tr><th colspan="4">Երևանի եղանակը</th></tr>
<tr><th>Օր</th><th>Եղանակ</th><th>Ցերեկը</th><th>Գիշերը</th></tr>
<tr><td>Երկուշաբթի</td><td><img src="@/sun.svg" alt="Արև" width="36"></td><td>30°</td><td>18°</td></tr>
<tr><td>Երեքշաբթի</td><td><img src="@/cloud.svg" alt="Ամպ" width="36"></td><td>25°</td><td>15°</td></tr>
<tr><td>Չորեքշաբթի</td><td><img src="@/sun.svg" alt="Արև" width="36"></td><td>32°</td><td>20°</td></tr>
</table>` },
{ t: "Ուղղիր աղյուսակը", kind: "Գտիր սխալը", x: "Այս աղյուսակում 4 սխալ կա։ Ուղղիր, որ ստացվի ներքևի էջը։",
  code: `<table border="1">
<tr><th>Անուն<th>Միավոր</th></tr>
<td><td>Արամ</td><td>9</td></tr>
<tr><td>Լիլիթ</td><td rowspan="2">10</td>
<tr><td>Գոռ</td></tr>
</tabel>`,
  html: `<table border="1">
<tr><th>Անուն</th><th>Միավոր</th></tr>
<tr><td>Արամ</td><td>9</td></tr>
<tr><td>Լիլիթ</td><td rowspan="2">10</td></tr>
<tr><td>Գոռ</td></tr>
</table>` }
],
extra: [
{ kind: "Պիքսել արտ", t: "Սիրտ աղյուսակով", x: "Աղյուսակի վանդակներում գրիր ❤️ և ⬜ այնպես, որ ստացվի սիրտ։ Հետո նկարիր քո պատկերը։",
  html: `<table>
<tr><td>⬜</td><td>❤️</td><td>⬜</td><td>❤️</td><td>⬜</td></tr>
<tr><td>❤️</td><td>❤️</td><td>❤️</td><td>❤️</td><td>❤️</td></tr>
<tr><td>❤️</td><td>❤️</td><td>❤️</td><td>❤️</td><td>❤️</td></tr>
<tr><td>⬜</td><td>❤️</td><td>❤️</td><td>❤️</td><td>⬜</td></tr>
<tr><td>⬜</td><td>⬜</td><td>❤️</td><td>⬜</td><td>⬜</td></tr>
</table>` }
]};

CB.add("html", 5, {
 "easy": [
  {
   "id": "e1",
   "t": "Իմ ընկերները",
   "x": "Ստեղծիր այս աղյուսակը։ Օգտագործիր `border`։",
   "target": "targets/html/5/e1.html",
   "tags": [
    "table",
    "tr",
    "td"
   ]
  },
  {
   "id": "e2",
   "t": "Գնահատականներ",
   "x": "Առաջին տողը վերնագիր է։ Օգտագործիր `th`։",
   "target": "targets/html/5/e2.html",
   "tags": [
    "h2",
    "table",
    "tr",
    "th",
    "td"
   ]
  },
  {
   "id": "e3",
   "t": "Խանութ",
   "x": "Վերջին վանդակը զբաղեցնում է 2 սյունակ։ Օգտագործիր `colspan`։",
   "target": "targets/html/5/e3.html",
   "tags": [
    "h2",
    "table",
    "tr",
    "th",
    "td"
   ]
  },
  {
   "id": "e4",
   "t": "Կենդանիներ",
   "x": "Առաջին վանդակը զբաղեցնում է 3 տող։ Օգտագործիր `rowspan`։",
   "target": "targets/html/5/e4.html",
   "tags": [
    "h2",
    "table",
    "tr",
    "td"
   ]
  },
  {
   "id": "e5",
   "t": "Բազմապատկման աղյուսակ",
   "x": "Ստեղծիր 3-ի բազմապատկման այս աղյուսակը։",
   "target": "targets/html/5/e5.html",
   "tags": [
    "table",
    "tr",
    "th",
    "td"
   ]
  },
  {
   "id": "e6",
   "t": "Լրացրու աղյուսակը",
   "x": "Լրացրու `___`-ները, որ ստացվի ներքևի աղյուսակը։",
   "kind": "Լրացրու բացերը",
   "code": "<___ border=\"1\">\n<tr><___>Կենդանի</th><th>Ոտքեր</th></tr>\n<___><td>Շուն</td><td>4</td></tr>\n<tr><td>Հավ</td><___>2</td></tr>\n</table>",
   "target": "targets/html/5/e6.html",
   "tags": [
    "table",
    "tr",
    "th",
    "td"
   ]
  },
  {
   "id": "e7",
   "t": "Նկարներով աղյուսակ",
   "x": "Ստեղծիր այս աղյուսակը։ Առաջին սյունակում նկարներ են։",
   "target": "targets/html/5/e7.html",
   "assets": [
    "pizza.svg",
    "burger.svg",
    "icecream.svg"
   ],
   "tags": [
    "table",
    "tr",
    "th",
    "td",
    "img"
   ]
  },
  {
   "id": "e8",
   "t": "Քանի՞ վանդակ",
   "x": "Առանց բացելու ասա՝ քանի տող և քանի սյունակ կունենա աղյուսակը, և որ վանդակն է ամենամեծը։",
   "kind": "Գուշակիր արդյունքը",
   "code": "<table border=\"1\">\n<tr><td colspan=\"3\">Վերնագիր</td></tr>\n<tr><td rowspan=\"2\">Ա</td><td>Բ</td><td>Գ</td></tr>\n<tr><td>Դ</td><td>Ե</td></tr>\n</table>"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Դասացուցակ",
   "x": "Ստեղծիր շաբաթվա այս դասացուցակը։ Կան և՛ `colspan`, և՛ `rowspan`։",
   "target": "targets/html/5/m1.html",
   "tags": [
    "h1",
    "table",
    "tr",
    "th",
    "td"
   ]
  },
  {
   "id": "m2",
   "t": "Ֆուտբոլի մրցաշար",
   "x": "Ստեղծիր մրցաշարի այս աղյուսակը։ Վանդակների մեջ կան նկարներ և հղումներ։",
   "target": "targets/html/5/m2.html",
   "assets": [
    "ball.svg",
    "star.svg",
    "trophy.svg"
   ],
   "tags": [
    "h1",
    "table",
    "tr",
    "th",
    "td",
    "img",
    "a",
    "strong",
    "em"
   ]
  },
  {
   "id": "m3",
   "t": "Եղանակ շաբաթվա ընթացքում",
   "x": "Ստեղծիր այս աղյուսակը։ Վերնագիրը միավորում է բոլոր սյունակները (`colspan`)։",
   "target": "targets/html/5/m3.html",
   "assets": [
    "sun.svg",
    "cloud.svg"
   ],
   "tags": [
    "table",
    "tr",
    "th",
    "td",
    "img"
   ]
  },
  {
   "id": "m4",
   "t": "Ուղղիր աղյուսակը",
   "x": "Այս աղյուսակում 4 սխալ կա։ Ուղղիր, որ ստացվի ներքևի էջը։",
   "kind": "Գտիր սխալը",
   "code": "<table border=\"1\">\n<tr><th>Անուն<th>Միավոր</th></tr>\n<td><td>Արամ</td><td>9</td></tr>\n<tr><td>Լիլիթ</td><td rowspan=\"2\">10</td>\n<tr><td>Գոռ</td></tr>\n</tabel>",
   "target": "targets/html/5/m4.html",
   "tags": [
    "table",
    "tr",
    "th",
    "td"
   ]
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "X-O",
   "x": "Աղյուսակով ստեղծիր X-O խաղի տախտակը։ Հետո ընկերոջդ հետ խաղա՝ հերթով կոդում գրելով X և O։ Ով հաղթեց։",
   "kind": "Մինի խաղ",
   "target": "targets/html/5/x1.html",
   "tags": [
    "table",
    "tr",
    "td"
   ]
  },
  {
   "id": "x2",
   "t": "Սիրտ աղյուսակով",
   "x": "Աղյուսակի վանդակներում գրիր ❤️ և ⬜ այնպես, որ ստացվի սիրտ։ Հետո նկարիր քո պատկերը։",
   "kind": "Պիքսել արտ",
   "target": "targets/html/5/x2.html",
   "tags": [
    "table",
    "tr",
    "td"
   ]
  }
 ]
});

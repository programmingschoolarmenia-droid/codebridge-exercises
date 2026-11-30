CB.add("css", 13, {
 "easy": [
  {
   "id": "e1",
   "t": "Տառատեսակներ",
   "x": "Ստեղծիր այս տողերը տարբեր տառատեսակներով։ Օգտագործիր `font-family`։",
   "target": "targets/css/13/e1.html",
   "tags": [
    "font-family",
    "font-size",
    "color"
   ]
  },
  {
   "id": "e2",
   "t": "Հաստ և բարակ",
   "x": "Ստեղծիր այս տեքստերը տարբեր հաստությամբ։ Օգտագործիր `font-weight`։",
   "target": "targets/css/13/e2.html",
   "tags": [
    "font-weight",
    "font-family",
    "font-size"
   ]
  },
  {
   "id": "e3",
   "t": "Հղումներ առանց գծի",
   "x": "Հեռացրու հղման տակի գիծը։ Մկնիկը տանելիս գիծը երևում է։ Օգտագործիր `text-decoration`։",
   "target": "targets/css/13/e3.html",
   "tags": [
    "text-decoration",
    "padding",
    "margin",
    "background-color",
    "text-align",
    "color",
    "font-size",
    ":hover"
   ]
  },
  {
   "id": "e4",
   "t": "Մեկ տողում",
   "x": "Վերևի տեքստը չի փոխում տողը։ Օգտագործիր `white-space: nowrap`։ Տես տարբերությունը։",
   "target": "targets/css/13/e4.html",
   "tags": [
    "white-space",
    "padding",
    "margin-bottom",
    "width",
    "background-color"
   ]
  },
  {
   "id": "e5",
   "t": "Տառատեսակների ցուցահանդես",
   "x": "Ստեղծիր 3 տող՝ `serif`, `sans-serif` և `monospace` տառատեսակներով։",
   "target": "targets/css/13/e5.html",
   "tags": [
    "font-family",
    "font-size"
   ]
  },
  {
   "id": "e6",
   "t": "Լրացրու տեքստի ոճը",
   "x": "Լրացրու `___`-ները, որ վերնագիրը լինի հաստ, իսկ հղումը՝ առանց գծի և hover-ի ժամանակ ընդգծված։",
   "kind": "Լրացրու բացերը",
   "code": ".title { ___: bold; }\n.link { ___: none; }\n.link:hover { text-decoration: ___; }",
   "target": "targets/css/13/e6.html",
   "tags": [
    "font-weight",
    "text-decoration",
    "font-size",
    "color",
    ":hover"
   ]
  },
  {
   "id": "e7",
   "t": "Չբաժանվող տող",
   "x": "Երկար անունը չպետք է բաժանվի 2 տողի (`white-space: nowrap`)։ Կողքին համեմատիր սովորականի հետ։",
   "target": "targets/css/13/e7.html",
   "tags": [
    "white-space",
    "padding",
    "margin-bottom",
    "width",
    "background-color"
   ]
  },
  {
   "id": "e8",
   "t": "Ինչպիսի՞ն կլինի տեքստը",
   "x": "Առանց բացելու նկարագրիր տեքստի տեսքը։",
   "kind": "Գուշակիր արդյունքը",
   "code": ".t { font-family: monospace; font-weight: 900; text-decoration: line-through; letter-spacing: 8px; }"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Նորությունների էջ",
   "x": "Ստեղծիր այս էջը։ Ուշադրություն դարձրու տառատեսակին, հաստությանը և հղումներին։",
   "target": "targets/css/13/m1.html",
   "tags": [
    "font-family",
    "font-weight",
    "text-decoration",
    "letter-spacing",
    "padding",
    "border-bottom",
    "margin",
    ":hover"
   ]
  },
  {
   "id": "m2",
   "t": "Գեղեցիկ վերնամաս և ներքնամաս",
   "x": "Ստեղծիր կայքի այս մասերը։ Կոճակն ունի ջնջված գին։",
   "target": "targets/css/13/m2.html",
   "tags": [
    "font-family",
    "font-weight",
    "text-decoration",
    "white-space",
    "justify-content",
    "align-items",
    "display",
    ":hover"
   ]
  },
  {
   "id": "m3",
   "t": "Գրքի էջ",
   "x": "Ստեղծիր գրքի էջ՝ գլխի վերնագիր, տեքստ serif-ով, առաջին բառը հաստ, էջի համարը ներքևում։",
   "target": "targets/css/13/m3.html",
   "tags": [
    "font-family",
    "font-weight",
    "line-height",
    "padding",
    "border",
    "box-shadow",
    "width"
   ]
  },
  {
   "id": "m4",
   "t": "Ուղղիր տեքստը",
   "x": "Այս CSS-ում 4 սխալ կա։ Ուղղիր, որ ստացվի ներքևի էջը։",
   "kind": "Գտիր սխալը",
   "code": ".title { font-weigth: bold; font-family: Arial }\n.code { font-family: mono; }\n.link { text-decoration: no; }\n.line { white-space: no-wrap; }",
   "target": "targets/css/13/m4.html",
   "tags": [
    "font-weight",
    "font-family",
    "text-decoration",
    "white-space",
    "padding",
    "font-size",
    "background-color"
   ]
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "6 սխալ",
   "x": "Այս CSS-ում կա 6 սխալ։ Գրիր այն քո մոտ և ուղղիր բոլորը։",
   "kind": "Գտիր սխալը",
   "code": ".title {\n  font-size: 30;\n  font-famly: Arial;\n  font-weight: hasd;\n}\n\n.link {\n  text-decoration: no;\n  color: blue\n}\n\n.text:hovr {\n  white-space: nowrap;\n}"
  },
  {
   "id": "x2",
   "t": "Ամսագրի շապիկ",
   "x": "Ո՞վ կստեղծի ամենաարագը։ Ամսագրի շապիկ՝ մեծ հաստ վերնագիր, monospace ամսաթիվ, գծված հին գին և նոր գին։",
   "kind": "Արագության մրցույթ",
   "minutes": 6,
   "target": "targets/css/13/x2.html",
   "tags": [
    "font-weight",
    "font-family",
    "text-decoration",
    "letter-spacing",
    "padding",
    "border-radius",
    "width"
   ]
  }
 ]
});

CB.add("css", 6, {
 "easy": [
  {
   "id": "e1",
   "t": "Կողք կողքի",
   "x": "Դիր 3 տուփը կողք կողքի։ Օգտագործիր `display: inline-block`։",
   "target": "targets/css/6/e1.html",
   "tags": [
    "display",
    "margin",
    "border-radius",
    "width",
    "height",
    "background-color"
   ]
  },
  {
   "id": "e2",
   "t": "Մենյու",
   "x": "Ստեղծիր այս մենյուն։ Հղումները կանգնած են կողք կողքի։",
   "target": "targets/css/6/e2.html",
   "tags": [
    "display",
    "padding",
    "margin",
    "border-radius",
    "background-color",
    "text-align",
    "color"
   ]
  },
  {
   "id": "e3",
   "t": "Տուփ դարձած հղում",
   "x": "`a`-ն դարձրու `block`, որ ամբողջ տողը սեղմվող լինի։",
   "target": "targets/css/6/e3.html",
   "tags": [
    "display",
    "padding",
    "margin",
    "border-radius",
    "font-size",
    "background-color"
   ]
  },
  {
   "id": "e4",
   "t": "Թաքնված տուփ",
   "x": "Այստեղ 4 տուփ կա, բայց երևում է 3-ը։ 3-րդը թաքցրու `display: none`-ով։",
   "target": "targets/css/6/e4.html",
   "tags": [
    "display",
    "padding",
    "margin",
    "border-radius",
    "width",
    "color",
    "font-size"
   ]
  },
  {
   "id": "e5",
   "t": "Պիտակներ մեկ տողում",
   "x": "Ստեղծիր պիտակներ, որոնք կանգնած են կողք կողքի (`inline-block`)։",
   "target": "targets/css/6/e5.html",
   "tags": [
    "display",
    "padding",
    "margin",
    "border-radius",
    "color",
    "background-color"
   ]
  },
  {
   "id": "e6",
   "t": "Լրացրու display-ը",
   "x": "Լրացրու `___`-ները, որ քառակուսիները կանգնեն կողք կողքի, իսկ գաղտնի տուփը չերևա։",
   "kind": "Լրացրու բացերը",
   "code": ".sq { display: ___; width: 80px; height: 80px; margin: 6px; background-color: #3399ff; }\n.secret { display: ___; }",
   "target": "targets/css/6/e6.html",
   "tags": [
    "display",
    "margin",
    "width",
    "height",
    "background-color"
   ]
  },
  {
   "id": "e7",
   "t": "Հղումները դարձրու կոճակ",
   "x": "Հղումները դարձրու `inline-block` կոճակներ՝ padding-ով և hover-ով։",
   "target": "targets/css/6/e7.html",
   "tags": [
    "display",
    "transition",
    "padding",
    "margin",
    "border-radius",
    "color",
    "background-color",
    ":hover"
   ]
  },
  {
   "id": "e8",
   "t": "Քանի՞ տուփ կերևա",
   "x": "Առանց բացելու ասա՝ քանի տուփ կերևա, և որոնք կլինեն նույն տողում։",
   "kind": "Գուշակիր արդյունքը",
   "code": ".a { display: inline-block; width: 50px; height: 50px; background: red; }\n.b { display: block; width: 50px; height: 50px; background: blue; }\n.c { display: none; }\n<div class=\"a\"></div><div class=\"a\"></div><div class=\"b\"></div><div class=\"c\"></div><div class=\"a\"></div>"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Խանութի դարակ",
   "x": "Ստեղծիր այս խանութը։ Քարտերը կանգնած են կողք կողքի։ Հովեր կա։",
   "target": "targets/css/6/m1.html",
   "assets": [
    "apple.svg",
    "banana.svg",
    "pizza.svg"
   ],
   "tags": [
    "display",
    "cursor",
    "transition",
    "padding",
    "margin",
    "border-radius",
    "box-shadow",
    ":hover"
   ]
  },
  {
   "id": "m2",
   "t": "Պիքսելներով սիրտ",
   "x": "Ստեղծիր այս սիրտը փոքր քառակուսիներից։ Ամեն տողը առանձին `div` է։",
   "target": "targets/css/6/m2.html",
   "tags": [
    "display: inline-block",
    "width",
    "height",
    "background-color"
   ]
  },
  {
   "id": "m3",
   "t": "Ֆոտոալբոմ",
   "x": "Ստեղծիր ֆոտոալբոմ՝ նկարների քարտեր `inline-block`-ով։ Hover-ի ժամանակ քարտը մգանում է (`opacity`)։",
   "target": "targets/css/6/m3.html",
   "assets": [
    "mountain.svg",
    "sea.svg",
    "forest.svg",
    "city.svg"
   ],
   "tags": [
    "display",
    "transition",
    "opacity",
    "padding",
    "border",
    "margin",
    "border-radius",
    ":hover"
   ]
  },
  {
   "id": "m4",
   "t": "Ուղղիր մենյուն",
   "x": "Մենյուի կետերը պետք է կողք կողքի լինեն, իսկ գովազդը՝ թաքնված։ Գտիր 4 սխալը։",
   "kind": "Գտիր սխալը",
   "code": ".item { display: inline block; padding: 10px; background-color: #333333; color: white; }\n.item:hover { background-color: #ff9933 }\n.ad { display: hidden; }\n.items { margin: 4px; }",
   "target": "targets/css/6/m4.html",
   "tags": [
    "display",
    "padding",
    "margin",
    "background-color",
    "color",
    ":hover"
   ]
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Քո պիքսել նկարը",
   "x": "Նույն ձևով՝ քառակուսիներով, նկարիր այս սունկը։ Հետո ստեղծիր քո պիքսել նկարը։",
   "kind": "Պիքսել արտ",
   "target": "targets/css/6/x1.html",
   "tags": [
    "display: inline-block",
    "width",
    "height",
    "background-color"
   ]
  },
  {
   "id": "x2",
   "t": "Պիքսելային սունկ",
   "x": "`inline-block` քառակուսիներից ստեղծիր սունկ (կարմիր գլխարկ սպիտակ կետերով և բաց ոտք)։ Ամեն տողը առանձին `div`։",
   "kind": "Պիքսել արտ",
   "target": "targets/css/6/x2.html",
   "tags": [
    "display",
    "height",
    "width",
    "background-color"
   ]
  }
 ]
});

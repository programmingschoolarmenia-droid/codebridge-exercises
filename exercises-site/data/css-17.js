CB.add("css", 17, {
 "easy": [
  {
   "id": "e1",
   "t": "Քայլ 1. Վերնամաս",
   "x": "Սկսում ենք մեր վերջնական կայքը։ Ստեղծիր վերնամասը։ Այն ֆիքսված է վերևում։",
   "target": "targets/css/17/e1.html",
   "tags": [
    "font-family",
    "font-weight",
    "text-decoration",
    "z-index",
    "position",
    "top",
    "justify-content",
    ":hover"
   ]
  },
  {
   "id": "e2",
   "t": "Քայլ 2. Գլխավոր նկար",
   "x": "Ստեղծիր գլխավոր նկարը։ Նկարը ավելի մեծ է, քան տուփը։ Ավելորդ մասը թաքցրու `overflow: hidden`-ով։",
   "target": "targets/css/17/e2.html",
   "assets": [
    "mountain.svg"
   ],
   "tags": [
    "overflow",
    "font-family",
    "text-decoration",
    "position",
    "top",
    "left",
    "display"
   ]
  },
  {
   "id": "e3",
   "t": "Կարդալու տուփ",
   "x": "Տեքստը չի տեղավորվում։ Տուր `overflow: auto`, որ տուփի ներսում ոլորվի։",
   "target": "targets/css/17/e3.html",
   "tags": [
    "overflow",
    "font-family",
    "padding",
    "border-radius",
    "width",
    "height",
    "background-color"
   ]
  },
  {
   "id": "e4",
   "t": "Սահուն ոլորում",
   "x": "Սեղմիր հղումների վրա։ Էջը սահուն ոլորվում է դեպի բաժինը։ `html`-ին տուր `scroll-behavior: smooth`, իսկ բաժիններին՝ `id`։",
   "scrollH": 360,
   "target": "targets/css/17/e4.html",
   "tags": [
    "scroll-behavior",
    "font-family",
    "padding",
    "margin",
    "background-color",
    "text-align",
    "color"
   ]
  },
  {
   "id": "e5",
   "t": "Ոլորվող տուփ",
   "x": "Երկար տեքստը տեղավորիր 150px բարձրությամբ տուփում՝ ոլորման գծով (`overflow: auto`)։",
   "target": "targets/css/17/e5.html",
   "tags": [
    "overflow",
    "padding",
    "border",
    "width",
    "height",
    "background-color"
   ]
  },
  {
   "id": "e6",
   "t": "Լրացրու overflow-ը",
   "x": "Լրացրու `___`-ները, որ մեծ նկարը կտրվի տուփի եզրերով, իսկ էջը սահուն ոլորվի։",
   "kind": "Լրացրու բացերը",
   "code": "___ { scroll-behavior: ___; }\n.frame { width: 200px; height: 120px; ___: hidden; }",
   "target": "targets/css/17/e6.html",
   "assets": [
    "mountain.svg"
   ],
   "tags": [
    "scroll-behavior",
    "overflow",
    "border-radius",
    "width",
    "height"
   ]
  },
  {
   "id": "e7",
   "t": "Հորիզոնական ոլորում",
   "x": "Քարտերը մեկ տողում են, իսկ ծնողը ոլորվում է աջ-ձախ (`overflow: auto` + `flex`)։",
   "target": "targets/css/17/e7.html",
   "tags": [
    "overflow",
    "justify-content",
    "align-items",
    "display",
    "padding",
    "margin-right",
    "border-radius"
   ]
  },
  {
   "id": "e8",
   "t": "Կերևա՞ արդյոք",
   "x": "Ներսի տուփը 300px է, ծնողը՝ 150px։ Ի՞նչ կերևա `hidden`, `auto` և `visible` դեպքերում։",
   "kind": "Գուշակիր արդյունքը",
   "code": ".parent { width: 150px; height: 150px; overflow: hidden; }\n.child { width: 300px; height: 300px; }"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Մեծացող նկար",
   "x": "Մկնիկի տակ նկարը մեծանում է, բայց քարտից դուրս չի գալիս։ Օգտագործիր `overflow: hidden` և `scale`։",
   "target": "targets/css/17/m1.html",
   "assets": [
    "forest.svg"
   ],
   "tags": [
    "overflow",
    "transform",
    "transition",
    "margin",
    "border-radius",
    "box-shadow",
    "width",
    ":hover"
   ]
  },
  {
   "id": "m2",
   "t": "Քայլ 3. Միացրու",
   "x": "Միացրու վերնամասը և գլխավոր նկարը։ Ավելացրու սահուն ոլորում և «Վայրեր» բաժին։ Ոլորիր ու տես՝ վերնամասը մնում է վերևում։",
   "scrollH": 480,
   "target": "targets/css/17/m2.html",
   "assets": [
    "mountain.svg"
   ],
   "tags": [
    "scroll-behavior",
    "overflow",
    "font-family",
    "font-weight",
    "text-decoration",
    "z-index",
    "position",
    ":hover"
   ]
  },
  {
   "id": "m3",
   "t": "Էջի նավարկություն",
   "x": "Ստեղծիր մենյու՝ հղումներ դեպի էջի բաժիններ (`href=\"#about\"`), սահուն ոլորումով։ Բաժինները բարձր են։",
   "target": "targets/css/17/m3.html",
   "tags": [
    "scroll-behavior",
    "padding",
    "margin-right",
    "background-color",
    "color",
    "height"
   ]
  },
  {
   "id": "m4",
   "t": "Ուղղիր կտրված նկարը",
   "x": "Նկարը պետք է կտրվի կլոր շրջանակով, իսկ էջը սահուն ոլորվի։ Գտիր 3 սխալը։",
   "kind": "Գտիր սխալը",
   "code": "body { scroll-behaviour: smooth; }\n.round { width: 150px; height: 150px; border-radius: 75px; overflow: hiden; }",
   "target": "targets/css/17/m4.html",
   "assets": [
    "forest.svg"
   ],
   "tags": [
    "scroll-behavior",
    "overflow",
    "border-radius",
    "width",
    "height"
   ]
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Չաշխատող ոլորում",
   "x": "Սեղմելիս էջը չի գնում բաժնին և չի ոլորվում սահուն։ Գտիր 3 սխալը և ուղղիր։",
   "kind": "Գտիր սխալը",
   "code": "<style>\n  .html {\n    scroll-behaviour: smooth;\n  }\n</style>\n\n<a href=\"places\">Վայրեր</a>\n\n<div id=\"#places\">Մեր վայրերը</div>"
  },
  {
   "id": "x2",
   "t": "Չաթի պատուհան",
   "x": "Ո՞վ կստեղծի ամենաարագը։ Չաթ՝ վերնագիր, 200px բարձրությամբ ոլորվող հաղորդագրություններ և ներքևում input։",
   "kind": "Արագության մրցույթ",
   "minutes": 7,
   "target": "targets/css/17/x2.html",
   "tags": [
    "overflow",
    "box-sizing",
    "border",
    "padding",
    "border-radius",
    "margin-bottom",
    "margin"
   ]
  }
 ]
});

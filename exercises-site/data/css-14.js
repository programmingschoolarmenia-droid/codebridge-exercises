CB.add("css", 14, {
 "easy": [
  {
   "id": "e1",
   "t": "Նույն լայնությամբ",
   "x": "Երկու տուփին էլ տրված է 300 լայնություն։ Երկրորդին տուր `box-sizing: border-box` և տես տարբերությունը։",
   "target": "targets/css/14/e1.html",
   "tags": [
    "box-sizing",
    "padding",
    "border",
    "margin-bottom",
    "width",
    "background-color",
    "color"
   ]
  },
  {
   "id": "e2",
   "t": "Հավասար դաշտեր",
   "x": "Դաշտերն ու կոճակը ճիշտ նույն լայնությունն ունեն։ Օգտագործիր `box-sizing`։",
   "target": "targets/css/14/e2.html",
   "tags": [
    "box-sizing",
    "display",
    "cursor",
    "padding",
    "border",
    "margin",
    "border-radius"
   ]
  },
  {
   "id": "e3",
   "t": "3 հավասար քարտ",
   "x": "3 քարտը ճիշտ տեղավորվում են 900 լայնությամբ տողում։",
   "target": "targets/css/14/e3.html",
   "tags": [
    "box-sizing",
    "font-family",
    "display",
    "padding",
    "border",
    "width",
    "background-color"
   ]
  },
  {
   "id": "e4",
   "t": "Գնացուցակի քարտ",
   "x": "Ստեղծիր այս գնացուցակի քարտը։",
   "target": "targets/css/14/e4.html",
   "tags": [
    "box-sizing",
    "font-family",
    "font-weight",
    "transform",
    "letter-spacing",
    "cursor",
    "transition",
    ":hover"
   ]
  },
  {
   "id": "e5",
   "t": "Նույն չափի input-ներ",
   "x": "Ստեղծիր 2 դաշտ և կոճակ՝ բոլորը ճիշտ 280px լայն, թեև padding և border ունեն (`box-sizing: border-box`)։",
   "target": "targets/css/14/e5.html",
   "tags": [
    "box-sizing",
    "display",
    "padding",
    "border",
    "margin-bottom",
    "border-radius",
    "width"
   ]
  },
  {
   "id": "e6",
   "t": "Լրացրու box-sizing-ը",
   "x": "Լրացրու `___`-ը, որ երկու տուփն էլ լինեն ճիշտ 200px լայն։",
   "kind": "Լրացրու բացերը",
   "code": ".a { width: 200px; padding: 30px; border: 10px solid red; ___: ___; }\n.b { width: 200px; height: 40px; background: blue; }",
   "target": "targets/css/14/e6.html",
   "tags": [
    "box-sizing",
    "padding",
    "border",
    "margin-bottom",
    "width",
    "height",
    "background-color"
   ]
  },
  {
   "id": "e7",
   "t": "Երկու սյուն",
   "x": "Ստեղծիր 2 հավասար սյուն 500px ծնողի մեջ՝ ամեն մեկը 250px padding-ով և border-ով։",
   "target": "targets/css/14/e7.html",
   "tags": [
    "box-sizing",
    "display",
    "padding",
    "border",
    "width"
   ]
  },
  {
   "id": "e8",
   "t": "Քանի՞ պիքսել",
   "x": "Առանց բացելու հաշվիր՝ երկու տուփերից յուրաքանչյուրը քանի պիքսել լայն կլինի։",
   "kind": "Գուշակիր արդյունքը",
   "code": ".a { width: 300px; padding: 20px; border: 5px solid; }\n.b { width: 300px; padding: 20px; border: 5px solid; box-sizing: border-box; }"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Խաղի գլխավոր էջ",
   "x": "Ստեղծիր այս գլխավոր էջը։ Սա կրկնություն է՝ `flex`, `position`, `transform`, տառատեսակներ։",
   "target": "targets/css/14/m1.html",
   "assets": [
    "rocket.svg"
   ],
   "tags": [
    "font-family",
    "font-weight",
    "text-decoration",
    "transform",
    "right",
    "position",
    "top",
    ":hover"
   ]
  },
  {
   "id": "m2",
   "t": "Գնացուցակ",
   "x": "Ստեղծիր 3 փաթեթով այս գնացուցակը։ Մեջտեղինը մեծ է և ունի պիտակ։",
   "target": "targets/css/14/m2.html",
   "tags": [
    "box-sizing",
    "font-family",
    "font-weight",
    "transform",
    "right",
    "position",
    "top"
   ]
  },
  {
   "id": "m3",
   "t": "Բաժանորդագրության ձև",
   "x": "Ստեղծիր այս ձևը՝ input և կոճակ մեկ տողում, միասին ճիշտ 420px։",
   "target": "targets/css/14/m3.html",
   "tags": [
    "box-sizing",
    "display",
    "padding",
    "border",
    "border-radius",
    "width",
    "background-color"
   ]
  },
  {
   "id": "m4",
   "t": "Ուղղիր քարտերը",
   "x": "3 քարտը պետք է տեղավորվեն մեկ տողում, բայց չեն տեղավորվում։ Գտիր 3 սխալը։",
   "kind": "Գտիր սխալը",
   "code": ".row { width: 600px; display: flex; }\n.card { width: 200px; padding: 20px; border: 2px solid gray; box-sizing: borderbox }\n.cards { box-sizing: border-box; }",
   "target": "targets/css/14/m4.html",
   "tags": [
    "box-sizing",
    "display",
    "padding",
    "border",
    "width"
   ]
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Սոցիալական գրառում",
   "x": "Ո՞վ կստեղծի ամենաարագը։ Ստեղծիր այս գրառումը։",
   "kind": "Արագության մրցույթ",
   "minutes": 7,
   "target": "targets/css/14/x1.html",
   "assets": [
    "avatar-b.svg",
    "sea.svg"
   ],
   "tags": [
    "box-sizing",
    "font-family",
    "font-weight",
    "align-items",
    "justify-content",
    "display",
    "padding"
   ]
  },
  {
   "id": "x2",
   "t": "Իմ ֆորման",
   "x": "Ստեղծիր գրանցման ձև քո խաղի կամ ակումբի համար։ Բոլոր դաշտերն ու կոճակները պետք է ունենան նույն լայնությունը (`box-sizing`)։ Ավելացրու hover և ստվերներ։",
   "kind": "Ազատ թեմա"
  }
 ]
});

CB.add("css", 8, {
 "easy": [
  {
   "id": "e1",
   "t": "Ուղղահայաց լուսացույց",
   "x": "Դիր շրջանները իրար տակ։ Օգտագործիր `flex-direction: column`։",
   "target": "targets/css/8/e1.html",
   "tags": [
    "flex-direction",
    "justify-content",
    "align-items",
    "display",
    "border-radius",
    "width",
    "height"
   ]
  },
  {
   "id": "e2",
   "t": "Կողային մենյու",
   "x": "Ստեղծիր ուղղահայաց այս մենյուն։ Հղումները իրար տակ են։",
   "target": "targets/css/8/e2.html",
   "tags": [
    "flex-direction",
    "display",
    "cursor",
    "transition",
    "padding",
    "border-radius",
    "margin",
    ":hover"
   ]
  },
  {
   "id": "e3",
   "t": "Քարտը կենտրոնում",
   "x": "Քարտի մասերը իրար տակ են և հորիզոնական կենտրոնում։",
   "target": "targets/css/8/e3.html",
   "assets": [
    "robot.svg"
   ],
   "tags": [
    "flex-direction",
    "justify-content",
    "align-items",
    "display",
    "padding",
    "border-radius",
    "box-shadow"
   ]
  },
  {
   "id": "e4",
   "t": "Տող, թե սյուն",
   "x": "Ստեղծիր 2 բլոկ՝ մեկը `row`, մյուսը `column`։",
   "target": "targets/css/8/e4.html",
   "tags": [
    "flex-direction",
    "display",
    "padding",
    "margin-bottom",
    "margin",
    "border-radius",
    "background-color"
   ]
  },
  {
   "id": "e5",
   "t": "Պրոֆիլ սյունով",
   "x": "Ստեղծիր պրոֆիլ՝ նկար, անուն, դեր իրար տակ (`flex-direction: column`) և կենտրոնում։",
   "target": "targets/css/8/e5.html",
   "assets": [
    "avatar-a.svg"
   ],
   "tags": [
    "flex-direction",
    "align-items",
    "display",
    "padding",
    "border-radius",
    "width",
    "background-color"
   ]
  },
  {
   "id": "e6",
   "t": "Լրացրու ուղղությունը",
   "x": "Լրացրու `___`-ները, որ կոճակները լինեն սյունով և աջ եզրին կպած։",
   "kind": "Լրացրու բացերը",
   "code": ".panel { display: flex; flex-direction: ___; align-items: ___; }",
   "target": "targets/css/8/e6.html",
   "tags": [
    "flex-direction",
    "align-items",
    "display",
    "padding",
    "margin",
    "border-radius",
    "width"
   ]
  },
  {
   "id": "e7",
   "t": "Հակառակ հերթականություն",
   "x": "Ստեղծիր 1, 2, 3 տուփեր, բայց էկրանին թող երևան 3, 2, 1 (`row-reverse`)։",
   "target": "targets/css/8/e7.html",
   "tags": [
    "flex-direction",
    "justify-content",
    "align-items",
    "display",
    "margin",
    "border-radius",
    "width"
   ]
  },
  {
   "id": "e8",
   "t": "Ի՞նչ դասավորություն",
   "x": "Առանց բացելու ասա՝ տուփերը տողով կլինեն, թե սյունով, և որտեղ կլինեն ծնողի մեջ։",
   "kind": "Գուշակիր արդյունքը",
   "code": ".parent { display: flex; flex-direction: column; justify-content: flex-end; align-items: center; height: 300px; }"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Կառավարման վահանակ",
   "x": "Ստեղծիր այս էջը։ Ձախից մենյու է, աջից՝ քարտեր։ `flex`-ը `flex`-ի մեջ է։",
   "target": "targets/css/8/m1.html",
   "tags": [
    "flex-direction",
    "justify-content",
    "align-items",
    "display",
    "cursor",
    "transition",
    "opacity",
    ":hover"
   ]
  },
  {
   "id": "m2",
   "t": "Հեռախոսի հավելված",
   "x": "Ստեղծիր այս հեռախոսի էկրանը։ Վերևը և ներքևը տող են, ամբողջ հեռախոսը՝ սյուն։",
   "target": "targets/css/8/m2.html",
   "assets": [
    "music.svg",
    "guitar.svg",
    "star.svg"
   ],
   "tags": [
    "flex-direction",
    "justify-content",
    "align-items",
    "display",
    "border",
    "padding",
    "margin"
   ]
  },
  {
   "id": "m3",
   "t": "Չաթ",
   "x": "Ստեղծիր չաթի պատուհան՝ հաղորդագրությունները սյունով, քոնը՝ աջում, ընկերոջը՝ ձախում։",
   "target": "targets/css/8/m3.html",
   "tags": [
    "flex-direction",
    "justify-content",
    "display",
    "padding",
    "border-radius",
    "margin",
    "width"
   ]
  },
  {
   "id": "m4",
   "t": "Ուղղիր սյունը",
   "x": "Քարտերը պետք է սյունով լինեն և կենտրոնում։ Գտիր 4 սխալը։",
   "kind": "Գտիր սխալը",
   "code": ".list { display: block; flex-direction: colum; align-items: centre; }\n.card { width: 200px; padding: 10px; margin: 6px; background-color: #ff9933 }\n.cards { color: white; }",
   "target": "targets/css/8/m4.html",
   "tags": [
    "flex-direction",
    "align-items",
    "display",
    "padding",
    "margin",
    "border-radius",
    "width"
   ]
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Զառի նիստեր",
   "x": "Ո՞վ կստեղծի ամենաարագը։ Ստեղծիր զառի 3 նիստը `flex`-ով։",
   "kind": "Արագության մրցույթ",
   "minutes": 6,
   "target": "targets/css/8/x1.html",
   "tags": [
    "flex-direction",
    "justify-content",
    "align-items",
    "display",
    "padding",
    "border",
    "margin"
   ]
  },
  {
   "id": "x2",
   "t": "Ձուկ սյուներով",
   "x": "Սյուներով (`column`) ստեղծիր ձուկ՝ պոչ, բարձր մարմին, աչք և քիթ։ Հետո ստեղծիր քո կենդանին։",
   "kind": "Պիքսել արտ",
   "target": "targets/css/8/x2.html",
   "tags": [
    "flex-direction",
    "align-items",
    "justify-content",
    "display",
    "padding",
    "margin",
    "border-radius"
   ]
  }
 ]
});

CB.add("css", 7, {
 "easy": [
  {
   "id": "e1",
   "t": "Լուսացույց",
   "x": "Ստեղծիր այս լուսացույցը։ Շրջանները կենտրոնում են՝ և՛ հորիզոնական, և՛ ուղղահայաց։",
   "tags": [
    "display: flex",
    "justify-content: center",
    "align-items: center"
   ],
   "target": "targets/css/7/e1.html",
   "h": 240
  },
  {
   "id": "e2",
   "t": "Կայքի վերնամաս",
   "x": "Ստեղծիր այս վերնամասը։ Անունը ձախ կողմում է, կոճակը՝ աջ։",
   "tags": [
    "display: flex",
    "justify-content: space-between",
    "align-items: center"
   ],
   "target": "targets/css/7/e2.html",
   "h": 130
  },
  {
   "id": "e3",
   "t": "Շնորհավորական բացիկ",
   "x": "Ստեղծիր այս բացիկը։ Այն ճիշտ կենտրոնում է։",
   "tags": [
    "display: flex",
    "justify-content: center",
    "align-items: center"
   ],
   "target": "targets/css/7/e3.html",
   "h": 400
  },
  {
   "id": "e4",
   "t": "Մրգերի խանութ",
   "x": "Ստեղծիր այս խանութը։ Քարտերի շուրջը հավասար տարածություն է։",
   "tags": [
    "display: flex",
    "justify-content: space-around",
    "align-items: center"
   ],
   "target": "targets/css/7/e4.html",
   "h": 340
  },
  {
   "id": "e5",
   "t": "Զառի հինգը",
   "x": "Ստեղծիր զառի նիստ, որի մեջտեղում մեկ կետ է՝ `justify-content` և `align-items` center։",
   "target": "targets/css/7/e5.html",
   "tags": [
    "justify-content",
    "align-items",
    "display",
    "border",
    "border-radius",
    "width",
    "height"
   ]
  },
  {
   "id": "e6",
   "t": "Լրացրու flex-ը",
   "x": "Լրացրու `___`-ները, որ լոգոն լինի ձախում, կոճակը՝ աջում, երկուսն էլ ուղղահայաց կենտրոնում։",
   "kind": "Լրացրու բացերը",
   "code": ".bar { padding: 14px; background-color: #3399ff; display: ___; justify-content: ___; ___: center; }",
   "target": "targets/css/7/e6.html",
   "tags": [
    "justify-content",
    "align-items",
    "display",
    "padding",
    "border-radius",
    "color",
    "background-color"
   ]
  },
  {
   "id": "e7",
   "t": "Հավասար տարածություն",
   "x": "Ստեղծիր 4 կենդանիների նկար՝ `space-evenly`-ով։",
   "target": "targets/css/7/e7.html",
   "assets": [
    "cat.svg",
    "dog.svg",
    "rabbit.svg",
    "bird.svg"
   ],
   "tags": [
    "justify-content",
    "align-items",
    "display",
    "padding",
    "border-radius",
    "background-color",
    "width"
   ]
  },
  {
   "id": "e8",
   "t": "Ո՞ւր կգնան տուփերը",
   "x": "Առանց բացելու նկարիր թղթի վրա՝ որտեղ կլինեն 3 տուփերը։",
   "kind": "Գուշակիր արդյունքը",
   "code": ".row { display: flex; justify-content: flex-end; align-items: flex-end; height: 200px; }\n.box { width: 50px; height: 50px; }"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Խաղասրահ",
   "x": "Ստեղծիր այս կայքը։ Մկնիկը տար ընտրացանկի և քարտերի վրա՝ տեսնելու hover-ը։",
   "tags": [
    "display: flex",
    "justify-content",
    "align-items",
    ":hover",
    "transition"
   ],
   "target": "targets/css/7/m1.html",
   "h": 620
  },
  {
   "id": "m2",
   "t": "Շաբաթվա աշակերտները",
   "x": "Ստեղծիր այս էջը։ Ամեն տողում կա 3 մաս՝ նկար, տեքստ և կոճակ։",
   "tags": [
    "display: flex",
    "justify-content",
    "align-items",
    "img",
    ":hover"
   ],
   "target": "targets/css/7/m2.html",
   "h": 480,
   "assets": [
    "avatar-blue.svg",
    "avatar-orange.svg",
    "avatar-green.svg"
   ]
  },
  {
   "id": "m3",
   "t": "Խաղի վահանակ",
   "x": "Ստեղծիր խաղի վերևի վահանակ՝ ձախում կյանքեր, մեջտեղում հաշիվ, աջում դադարի կոճակ։",
   "target": "targets/css/7/m3.html",
   "tags": [
    "justify-content",
    "align-items",
    "display",
    "padding",
    "border-radius",
    "color",
    "background-color"
   ]
  },
  {
   "id": "m4",
   "t": "Ձևափոխիր վերնամասը",
   "x": "Այս վերնամասի CSS-ը փոխիր flex-ով, որ ստացվի ներքևի օրինակը։",
   "kind": "Ձևափոխիր",
   "code": ".header { background-color: gray; }\n.links { }",
   "target": "targets/css/7/m4.html",
   "tags": [
    "justify-content",
    "align-items",
    "display",
    "padding",
    "color",
    "background-color",
    "width"
   ]
  }
 ],
 "extra": [
  {
   "id": "x1",
   "kind": "Արագության մրցույթ",
   "t": "Ֆուտբոլի հաշիվ",
   "x": "Ո՞վ կստեղծի այս հաշվատախտակը ամենաարագը։ Ունես 5 րոպե։",
   "minutes": 5,
   "tags": [
    "display: flex",
    "justify-content: space-between",
    "align-items: center"
   ],
   "target": "targets/css/7/x1.html",
   "h": 180
  },
  {
   "id": "x2",
   "t": "Վարկանիշ",
   "x": "Ո՞վ կստեղծի ամենաարագը։ 5 աստղ մեկ տողում՝ կենտրոնում, տակը «4.8 / 5» կենտրոնում։",
   "kind": "Արագության մրցույթ",
   "minutes": 5,
   "target": "targets/css/7/x2.html",
   "tags": [
    "justify-content",
    "align-items",
    "display",
    "padding",
    "border-radius",
    "background-color",
    "font-size"
   ]
  }
 ]
});

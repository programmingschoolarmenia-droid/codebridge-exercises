CB.add("css", 23, {
 "easy": [
  {
   "id": "e1",
   "t": "Overflow քարտ",
   "x": "Քարտ 120px բարձրությամբ, որի երկար տեքստը ոլորվում է։",
   "target": "targets/css/23/e1.html",
   "tags": [
    "overflow",
    "padding",
    "border-radius",
    "width",
    "height",
    "background-color"
   ]
  },
  {
   "id": "e2",
   "t": "Media գույն",
   "x": "600px-ից նեղ էկրանում էջի տուփը դառնում է կանաչ։",
   "responsive": true,
   "target": "targets/css/23/e2.html",
   "tags": [
    "padding",
    "color",
    "text-align",
    "background-color",
    "@media"
   ]
  },
  {
   "id": "e3",
   "t": "Fixed կոճակ",
   "x": "Էջի ներքևի աջ անկյունում ամրացված կլոր «↑» կոճակ։",
   "target": "targets/css/23/e3.html",
   "tags": [
    "bottom",
    "right",
    "position",
    "justify-content",
    "align-items",
    "display",
    "border-radius"
   ]
  },
  {
   "id": "e4",
   "t": "Տոկոսային քայլերով անիմացիա",
   "x": "Տուփը շարժվում է քառակուսու շուրջը՝ 4 քայլով (`0%`, `25%`, `50%`, `75%`, `100%`)։",
   "target": "targets/css/23/e4.html",
   "tags": [
    "animation",
    "transform",
    "position",
    "top",
    "left",
    "width",
    "height",
    "@keyframes"
   ]
  },
  {
   "id": "e5",
   "t": "Մեկ տողում տեքստ",
   "x": "Երկար վերնագիրը մնում է մեկ տողում (`nowrap`), իսկ կտրվածը թաքնվում է (`overflow: hidden`)։",
   "target": "targets/css/23/e5.html",
   "tags": [
    "overflow",
    "white-space",
    "padding",
    "width",
    "background-color"
   ]
  },
  {
   "id": "e6",
   "t": "Հարմարվող տառաչափ",
   "x": "Լայն էկրանում վերնագիրը 50px է, 800px-ից նեղում՝ 34px, 500px-ից նեղում՝ 22px։",
   "responsive": true,
   "target": "targets/css/23/e6.html",
   "tags": [
    "font-size",
    "color",
    "@media"
   ]
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Լրիվ կայք",
   "x": "Վերնամաս, անիմացիոն գլխավոր մաս, քարտեր և ներքնամաս։ Հեռախոսում քարտերը սյունով, մենյուն թաքնված։",
   "responsive": true,
   "target": "targets/css/23/m1.html",
   "assets": [
    "tree.svg"
   ],
   "tags": [
    "scroll-behavior",
    "animation",
    "box-sizing",
    "transform",
    "flex-direction",
    "justify-content",
    "align-items",
    ":hover",
    "@keyframes",
    "@media"
   ]
  },
  {
   "id": "m2",
   "t": "Լրացրու վերջնական կոդը",
   "x": "Լրացրու `___`-ները։",
   "kind": "Լրացրու բացերը",
   "code": "___ { scroll-behavior: smooth; }\n.box { overflow: ___; animation: pulse 1s ___ alternate; }\n@keyframes pulse { from { transform: scale(1); } to { transform: ___(1.1); } }\n@media (___: 600px) { .box { display: ___; } }",
   "responsive": true,
   "target": "targets/css/23/m2.html",
   "tags": [
    "scroll-behavior",
    "overflow",
    "animation",
    "transform",
    "display",
    "margin",
    "border-radius",
    "@keyframes",
    "@media"
   ]
  },
  {
   "id": "m3",
   "t": "Ի՞նչ կերևա հեռախոսում",
   "x": "Էկրանը 400px է։ Նկարագրիր՝ ինչ կերևա և ինչպես կդասավորվի։",
   "kind": "Գուշակիր արդյունքը",
   "code": ".row { display: flex; }\n.side { width: 200px; }\n@media (max-width: 500px) {\n  .row { flex-direction: column-reverse; }\n  .side { display: none; }\n}\n<div class=\"row\"><div class=\"main\">Ա</div><div class=\"side\">Բ</div><div class=\"main\">Գ</div></div>"
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "CSS-ի վերջնական մրցույթ",
   "x": "Ո՞վ կստեղծի ամենաարագը։ Մի էջ, որտեղ կան՝ flex, position, transform, transition, animation, overflow և @media։ Ներքևում օրինակ է։",
   "kind": "Արագության մրցույթ",
   "minutes": 15,
   "responsive": true,
   "target": "targets/css/23/x1.html",
   "assets": [
    "star.svg"
   ],
   "tags": [
    "overflow",
    "animation",
    "transform",
    "right",
    "position",
    "top",
    "flex-direction",
    ":hover",
    "@keyframes",
    "@media"
   ]
  },
  {
   "id": "x2",
   "t": "Իմ CSS պորտֆոլիոն",
   "x": "Ստեղծիր քո պորտֆոլիո կայքը, որտեղ ցույց ես տալիս քո լավագույն CSS աշխատանքները։ Պետք է լավ երևա և՛ համակարգչում, և՛ հեռախոսում։",
   "kind": "Ազատ թեմա"
  }
 ]
});

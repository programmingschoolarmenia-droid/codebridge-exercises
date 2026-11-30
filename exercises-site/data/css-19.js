CB.add("css", 19, {
 "easy": [
  {
   "id": "e1",
   "t": "Փոխվող գույն",
   "x": "Փոքր էկրանին ֆոնը փոխվում է։ Սեղմիր «Հեռախոս» կոճակը և տես։ Օգտագործիր `@media`։",
   "responsive": true,
   "target": "targets/css/19/e1.html",
   "tags": [
    "height",
    "color",
    "font-size",
    "text-align",
    "background-color",
    "@media"
   ]
  },
  {
   "id": "e2",
   "t": "Փոքրացող վերնագիր",
   "x": "Հեռախոսում վերնագիրը պետք է փոքր լինի։",
   "responsive": true,
   "target": "targets/css/19/e2.html",
   "tags": [
    "color",
    "font-size",
    "text-align",
    "@media"
   ]
  },
  {
   "id": "e3",
   "t": "Տողից սյուն",
   "x": "Համակարգչում տուփերը կողք կողքի են, հեռախոսում՝ իրար տակ։",
   "responsive": true,
   "target": "targets/css/19/e3.html",
   "tags": [
    "flex-direction",
    "justify-content",
    "align-items",
    "display",
    "margin",
    "border-radius",
    "width",
    "@media"
   ]
  },
  {
   "id": "e4",
   "t": "Թաքնվող մաս",
   "x": "Հեռախոսում կողային տուփը թաքնվում է։ Օգտագործիր `display: none`։",
   "responsive": true,
   "target": "targets/css/19/e4.html",
   "tags": [
    "box-sizing",
    "display",
    "padding",
    "margin",
    "border-radius",
    "width",
    "background-color",
    "@media"
   ]
  },
  {
   "id": "e5",
   "t": "Հեռախոսում թաքնվող նկար",
   "x": "Մեծ էկրանում նկարը երևում է, իսկ 600px-ից նեղ էկրանում թաքնվում է (`@media`)։",
   "responsive": true,
   "target": "targets/css/19/e5.html",
   "assets": [
    "forest.svg"
   ],
   "tags": [
    "align-items",
    "display",
    "padding",
    "background-color",
    "width",
    "@media"
   ]
  },
  {
   "id": "e6",
   "t": "Լրացրու media-ն",
   "x": "Լրացրու `___`-ները, որ 700px-ից նեղ էկրանում տեքստը փոքրանա, իսկ ֆոնը դառնա նարնջագույն։",
   "kind": "Լրացրու բացերը",
   "code": ".title { font-size: 48px; background-color: #3399ff; }\n___ (___: 700px) { .title { font-size: ___; background-color: orange; } }",
   "responsive": true,
   "target": "targets/css/19/e6.html",
   "tags": [
    "padding",
    "font-size",
    "color",
    "background-color",
    "@media"
   ]
  },
  {
   "id": "e7",
   "t": "Մենյուն սյունով",
   "x": "Լայն էկրանում մենյուն տողով է, իսկ 600px-ից նեղում՝ սյունով։",
   "responsive": true,
   "target": "targets/css/19/e7.html",
   "tags": [
    "flex-direction",
    "justify-content",
    "display",
    "padding",
    "background-color",
    "color",
    "text-align",
    "@media"
   ]
  },
  {
   "id": "e8",
   "t": "Ո՞ր գույնը",
   "x": "Էկրանը 500px լայն է։ Ի՞նչ գույնի կլինի ֆոնը։ Իսկ 900px-ի դեպքում։",
   "kind": "Գուշակիր արդյունքը",
   "code": ".page { background: white; }\n@media (max-width: 800px) { .page { background: yellow; } }\n@media (max-width: 400px) { .page { background: red; } }"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Քայլ 9. Հարմարեցված վերնամաս",
   "x": "Հեռախոսում վերնամասի մասերը իրար տակ են, իսկ գլխավոր նկարի վերնագիրը՝ փոքր։",
   "responsive": true,
   "target": "targets/css/19/m1.html",
   "assets": [
    "mountain.svg"
   ],
   "tags": [
    "overflow",
    "font-family",
    "font-weight",
    "text-decoration",
    "z-index",
    "position",
    "top",
    ":hover",
    "@media"
   ]
  },
  {
   "id": "m2",
   "t": "Քայլ 10. Ամբողջ կայքը հեռախոսում",
   "x": "Հարմարեցրու ամբողջ կայքը հեռախոսի համար։ Ոչինչ չպետք է դուրս գա էկրանից։",
   "scrollH": 560,
   "responsive": true,
   "target": "targets/css/19/m2.html",
   "assets": [
    "mountain.svg",
    "sea.svg",
    "forest.svg",
    "city.svg",
    "avatar-a.svg",
    "avatar-b.svg",
    "avatar-c.svg"
   ],
   "tags": [
    "scroll-behavior",
    "overflow",
    "box-sizing",
    "font-family",
    "font-weight",
    "text-decoration",
    "z-index",
    ":hover",
    "@media"
   ]
  },
  {
   "id": "m3",
   "t": "Հարմարվող քարտեր",
   "x": "3 քարտ լայն էկրանում մեկ տողում են, 700px-ից նեղում՝ իրար տակ և ավելի լայն։",
   "responsive": true,
   "target": "targets/css/19/m3.html",
   "assets": [
    "pizza.svg",
    "burger.svg",
    "icecream.svg"
   ],
   "tags": [
    "flex-direction",
    "justify-content",
    "align-items",
    "display",
    "padding",
    "margin",
    "border-radius",
    "@media"
   ]
  },
  {
   "id": "m4",
   "t": "Ուղղիր media-ն",
   "x": "Հեռախոսում վերնագիրը պետք է փոքրանա։ Գտիր 4 սխալը։",
   "kind": "Գտիր սխալը",
   "code": ".title { font-size: 50px; }\n@media max-width: 600px { .title { font-size: 24 px } }\n@medai (max-width: 600px) { title { color: red; } }",
   "responsive": true,
   "target": "targets/css/19/m4.html",
   "tags": [
    "font-size",
    "color",
    "@media"
   ]
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "3 չափս",
   "x": "Ո՞վ կստեղծի ամենաարագը։ Տուփի գույնը փոխվում է 2 էկրանի չափսերում՝ 800-ից և 500-ից փոքր։",
   "kind": "Արագության մրցույթ",
   "minutes": 5,
   "responsive": true,
   "target": "targets/css/19/x1.html",
   "tags": [
    "height",
    "color",
    "font-size",
    "text-align",
    "background-color",
    "@media"
   ]
  },
  {
   "id": "x2",
   "t": "Հարմարվող վերնամաս",
   "x": "Ո՞վ կստեղծի ամենաարագը։ Վերնամաս՝ լոգո և 3 հղում։ Հեռախոսում հղումները թաքնվում են և երևում է ☰ նշանը։",
   "kind": "Արագության մրցույթ",
   "minutes": 8,
   "responsive": true,
   "target": "targets/css/19/x2.html",
   "tags": [
    "justify-content",
    "align-items",
    "display",
    "padding",
    "margin-left",
    "color",
    "background-color",
    "@media"
   ]
  }
 ]
});

CB.add("css", 5, {
 "easy": [
  {
   "id": "e1",
   "t": "Գույնը փոխվում է",
   "x": "Մկնիկը կոճակի վրա տանելիս գույնը պետք է փոխվի։ Փորձիր։",
   "target": "targets/css/5/e1.html",
   "tags": [
    "cursor",
    "padding",
    "border",
    "border-radius",
    "font-size",
    "background-color",
    "color",
    ":hover"
   ]
  },
  {
   "id": "e2",
   "t": "Սահուն անցում",
   "x": "Նույնը, բայց գույնը փոխվում է դանդաղ։ Օգտագործիր `transition`։",
   "target": "targets/css/5/e2.html",
   "tags": [
    "cursor",
    "transition",
    "padding",
    "border",
    "border-radius",
    "font-size",
    "background-color",
    ":hover"
   ]
  },
  {
   "id": "e3",
   "t": "Անհետացող նկար",
   "x": "Մկնիկը նկարի վրա տանելիս այն դառնում է թափանցիկ։",
   "target": "targets/css/5/e3.html",
   "assets": [
    "planet.svg"
   ],
   "tags": [
    "cursor",
    "transition",
    "opacity",
    "width",
    ":hover"
   ]
  },
  {
   "id": "e4",
   "t": "Տեքստի տեսք",
   "x": "Ստեղծիր տեքստերը տարբեր տառերի և տողերի հեռավորությամբ։",
   "target": "targets/css/5/e4.html",
   "tags": [
    "letter-spacing",
    "line-height",
    "padding",
    "font-size",
    "color",
    "width",
    "background-color"
   ]
  },
  {
   "id": "e5",
   "t": "Մուգ կոճակ",
   "x": "Կոճակը մկնիկը վրան տանելիս մգանում է, իսկ կուրսորը դառնում է ձեռք (`cursor: pointer`)։",
   "target": "targets/css/5/e5.html",
   "tags": [
    "cursor",
    "transition",
    "padding",
    "border-radius",
    "width",
    "color",
    "text-align",
    ":hover"
   ]
  },
  {
   "id": "e6",
   "t": "Լրացրու hover-ը",
   "x": "Լրացրու `___`-ները, որ քարտը hover-ի ժամանակ սահուն թափանցիկ դառնա։",
   "kind": "Լրացրու բացերը",
   "code": ".card { width: 200px; height: 120px; background-color: #ff9933; ___: opacity 0.5s; }\n.card___ { ___: 0.3; }",
   "target": "targets/css/5/e6.html",
   "tags": [
    "transition",
    "opacity",
    "border-radius",
    "width",
    "height",
    "background-color",
    ":hover"
   ]
  },
  {
   "id": "e7",
   "t": "Տառերի միջև",
   "x": "Ստեղծիր 3 վերնագիր տարբեր `letter-spacing`-ով, իսկ վերջինը՝ hover-ի ժամանակ ընդլայնվող։",
   "target": "targets/css/5/e7.html",
   "tags": [
    "letter-spacing",
    "transition",
    "cursor",
    "color",
    ":hover"
   ]
  },
  {
   "id": "e8",
   "t": "Ի՞նչ կլինի hover-ին",
   "x": "Առանց բացելու ասա՝ ինչ կփոխվի և որքան արագ, երբ մկնիկը տանես տուփի վրա։",
   "kind": "Գուշակիր արդյունքը",
   "code": ".box { width: 100px; height: 100px; background: red; transition: width 2s; }\n.box:hover { width: 300px; background: blue; }"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Կենդանի քարտեր",
   "x": "Մկնիկը քարտի վրա տանելիս փոխվում են գույնը և ստվերը։",
   "target": "targets/css/5/m1.html",
   "tags": [
    "cursor",
    "transition",
    "letter-spacing",
    "padding",
    "margin",
    "border-radius",
    "box-shadow",
    ":hover"
   ]
  },
  {
   "id": "m2",
   "t": "Մեծացող կոճակներ",
   "x": "Մկնիկի տակ կոճակը լայնանում է, կլորանում և փոխում գույնը։",
   "target": "targets/css/5/m2.html",
   "tags": [
    "transition",
    "cursor",
    "letter-spacing",
    ":hover",
    "width",
    "border-radius"
   ]
  },
  {
   "id": "m3",
   "t": "Ընտրացանկ hover-ով",
   "x": "Ստեղծիր ուղղահայաց մենյու։ Hover-ի ժամանակ կետը գունավորվում է և տեքստը հեռանում է ձախից (`padding-left`)։",
   "target": "targets/css/5/m3.html",
   "tags": [
    "cursor",
    "transition",
    "padding",
    "padding-left",
    "border-radius",
    "width",
    "background-color",
    ":hover"
   ]
  },
  {
   "id": "m4",
   "t": "Ուղղիր hover-ը",
   "x": "Hover-ը չի աշխատում և անցումը կտրուկ է։ Այս CSS-ում 4 սխալ կա։",
   "kind": "Գտիր սխալը",
   "code": ".btn { padding: 12px; background-color: green; transition: 0.3; }\n.btn : hover { background-color: darkgreen; }\n.btn:hovr { cursor: pointer }\n.btn:hover { opacity 0.8; }",
   "target": "targets/css/5/m4.html",
   "tags": [
    "transition",
    "cursor",
    "opacity",
    "padding",
    "border-radius",
    "width",
    "color",
    ":hover"
   ]
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Գտիր գաղտնիքը",
   "x": "Ստեղծիր 4 տուփ։ Երեքը հովեր-ի ժամանակ դառնում են կարմիր, իսկ մեկը՝ կանաչ։ Ընկերոջդ առաջարկիր գտնել կանաչը։",
   "kind": "Մինի խաղ",
   "target": "targets/css/5/x1.html",
   "tags": [
    "cursor",
    "transition",
    "margin",
    "border-radius",
    "width",
    "height",
    "background-color",
    ":hover"
   ]
  },
  {
   "id": "x2",
   "t": "Գտիր ճիշտ կոճակը",
   "x": "6 նույն տեսքի տուփ։ Միայն մեկը hover-ի ժամանակ կանաչում է 🎉, մյուսները՝ կարմրում։ Ընկերդ թող գտնի ճիշտը։",
   "kind": "Մինի խաղ",
   "target": "targets/css/5/x2.html",
   "tags": [
    "cursor",
    "transition",
    "margin",
    "border-radius",
    "width",
    "height",
    "background-color",
    ":hover"
   ]
  }
 ]
});

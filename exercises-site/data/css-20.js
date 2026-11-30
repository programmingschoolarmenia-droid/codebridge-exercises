CB.add("css", 20, {
 "easy": [
  {
   "id": "e1",
   "t": "Քայլ 11. Կենդանի քարտեր",
   "x": "Մկնիկի տակ քարտը բարձրանում է, ստվերը մեծանում է։",
   "target": "targets/css/20/e1.html",
   "assets": [
    "sea.svg",
    "forest.svg",
    "city.svg"
   ],
   "tags": [
    "overflow",
    "box-sizing",
    "font-family",
    "transform",
    "flex-wrap",
    "justify-content",
    "display",
    ":hover"
   ]
  },
  {
   "id": "e2",
   "t": "Քայլ 12. Վերնագրի անիմացիա",
   "x": "Էջը բացելիս վերնագիրը սահում է ձախից։ Թարմացրու էջը և տես։",
   "target": "targets/css/20/e2.html",
   "assets": [
    "mountain.svg"
   ],
   "tags": [
    "overflow",
    "animation",
    "font-family",
    "text-decoration",
    "transform",
    "position",
    "top",
    "@keyframes"
   ]
  },
  {
   "id": "e3",
   "t": "Քայլ 13. Վերև կոճակ",
   "x": "Ստեղծիր ֆիքսված կոճակ։ Սեղմելիս էջը սահուն գնում է վերև։",
   "scrollH": 340,
   "target": "targets/css/20/e3.html",
   "tags": [
    "scroll-behavior",
    "text-decoration",
    "right",
    "bottom",
    "position",
    "justify-content",
    "align-items"
   ]
  },
  {
   "id": "e4",
   "t": "Քայլ 14. Պտտվող լոգո",
   "x": "Ավելացրու փոքր լոգո։ Մկնիկը տանելիս այն պտտվում է ամբողջ շրջան։",
   "target": "targets/css/20/e4.html",
   "assets": [
    "sun.svg"
   ],
   "tags": [
    "font-family",
    "font-weight",
    "transform",
    "align-items",
    "display",
    "transition",
    "padding",
    ":hover"
   ]
  },
  {
   "id": "e5",
   "t": "Պտտվող նշան",
   "x": "Կայքի անկյունում `fixed` շրջան «NEW», որը անվերջ դանդաղ պտտվում է։",
   "target": "targets/css/20/e5.html",
   "tags": [
    "animation",
    "font-weight",
    "transform",
    "bottom",
    "right",
    "position",
    "justify-content",
    "@keyframes"
   ]
  },
  {
   "id": "e6",
   "t": "Լրացրու վերջնական կոճակը",
   "x": "Լրացրու `___`-ները, որ կոճակը hover-ի ժամանակ մեծանա, ստվեր ստանա, իսկ հեռախոսում լինի ամբողջ լայնությամբ։",
   "kind": "Լրացրու բացերը",
   "code": ".cta { padding: 16px 30px; transition: ___ 0.3s; }\n.cta:hover { transform: ___(1.1); box-shadow: 0 8px 16px gray; }\n@media (max-width: 600px) { .cta { ___: 300px; } }",
   "responsive": true,
   "target": "targets/css/20/e6.html",
   "tags": [
    "transform",
    "display",
    "transition",
    "padding",
    "border-radius",
    "box-shadow",
    "color",
    ":hover",
    "@media"
   ]
  },
  {
   "id": "e7",
   "t": "Հայտնվող քարտ",
   "x": "Քարտը էջը բացելիս ներքևից բարձրանում և հայտնվում է (`opacity` + `translateY` մեկ անգամ)։",
   "target": "targets/css/20/e7.html",
   "tags": [
    "animation",
    "transform",
    "opacity",
    "padding",
    "border-radius",
    "width",
    "background-color",
    "@keyframes"
   ]
  },
  {
   "id": "e8",
   "t": "Ի՞նչ է կատարվում",
   "x": "Առանց բացելու բացատրիր, թե ինչ կանի այս կոդը մեծ էկրանում և հեռախոսում։",
   "kind": "Գուշակիր արդյունքը",
   "code": ".logo { animation: spin 3s infinite linear; }\n@media (max-width: 600px) { .logo { animation: none; display: none; } }\n@keyframes spin { to { transform: rotate(360deg); } }"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Քայլ 15. Վերջնական կայքը",
   "x": "Միացրու բոլոր մասերը։ Պատրաստ է քո առաջին ամբողջական կայքը։ Ստուգիր և՛ համակարգչում, և՛ հեռախոսում։",
   "scrollH": 560,
   "responsive": true,
   "target": "targets/css/20/m1.html",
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
    "animation",
    "box-sizing",
    "font-family",
    "font-weight",
    "text-decoration",
    ":hover",
    "@keyframes",
    "@media"
   ]
  },
  {
   "id": "m2",
   "t": "Քո գույներով",
   "x": "Փոխիր վերջնական կայքի գույները, նկարները և տեքստերը։ Դարձրու այն քո կայքը։ Այստեղ օրինակ է՝ մուգ տարբերակով։",
   "target": "targets/css/20/m2.html",
   "assets": [
    "planet.svg",
    "rocket.svg",
    "moon.svg"
   ],
   "tags": [
    "animation",
    "box-sizing",
    "font-family",
    "font-weight",
    "transform",
    "flex-wrap",
    "justify-content",
    ":hover",
    "@keyframes"
   ]
  },
  {
   "id": "m3",
   "t": "Մեկ էջանի կայք",
   "x": "Ստեղծիր փոքր կայք՝ վերնամաս, գլխավոր նկար անիմացիայով, 3 քարտ և ներքնամաս։ Հեռախոսում քարտերը իրար տակ։",
   "responsive": true,
   "target": "targets/css/20/m3.html",
   "assets": [
    "rocket.svg"
   ],
   "tags": [
    "scroll-behavior",
    "animation",
    "transform",
    "flex-direction",
    "justify-content",
    "align-items",
    "display",
    ":hover",
    "@keyframes",
    "@media"
   ]
  },
  {
   "id": "m4",
   "t": "Ուղղիր կայքը",
   "x": "Այս կոդում 5 սխալ կա տարբեր թեմաներից։ Գտիր բոլորը։",
   "kind": "Գտիր սխալը",
   "code": ".header { display: flex; justify-content: space between; }\n.logo { animation: spin 2s infinite; }\n@keyframes spinn { to { transform: rotate(360deg); } }\n.card:hover { transform: scale(1.1) }\n@media (max-width: 600px) { .header { flex-direction: colum; } }\n.btn { box-sizing: border; }",
   "responsive": true,
   "target": "targets/css/20/m4.html",
   "tags": [
    "animation",
    "box-sizing",
    "transform",
    "flex-direction",
    "justify-content",
    "display",
    "transition",
    ":hover",
    "@keyframes",
    "@media"
   ]
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Իմ վերջնական կայքը",
   "x": "Ստեղծիր քո սեփական կայքը քո թեմայով։ Պետք է լինի՝ վերնամաս, գլխավոր նկար, քարտեր, հովեր, անիմացիա, ձև և հեռախոսի տարբերակ։ Ներկայացրու այն դասարանին։",
   "kind": "Ազատ թեմա"
  },
  {
   "id": "x2",
   "t": "Կայքի մասկոտ",
   "x": "Ստեղծիր քո կայքի մասկոտ (ռոբոտ, կենդանի) անիմացիաներով՝ թափահարում, ցատկ և hover-ի ժամանակ պտույտ։ Հեռախոսում թող փոքրանա։",
   "kind": "Անիմացիոն տեսարան",
   "responsive": true,
   "target": "targets/css/20/x2.html",
   "assets": [
    "robot.svg"
   ],
   "tags": [
    "animation",
    "transform",
    "transition",
    "margin",
    "margin-top",
    "width",
    ":hover",
    "@keyframes",
    "@media"
   ]
  }
 ]
});

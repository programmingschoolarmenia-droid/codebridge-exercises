CB.add("css", 22, {
 "easy": [
  {
   "id": "e1",
   "t": "Տեքստային հատկություններ",
   "x": "Վերնագիր monospace, հաստ, տառերի միջև հեռավորություն և առանց գծի հղում։",
   "target": "targets/css/22/e1.html",
   "tags": [
    "font-family",
    "font-weight",
    "text-decoration",
    "letter-spacing",
    "color"
   ]
  },
  {
   "id": "e2",
   "t": "Flex սյուն",
   "x": "3 կոճակ իրար տակ, աջ եզրին կպած (`column` + `flex-end`)։",
   "target": "targets/css/22/e2.html",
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
   "id": "e3",
   "t": "Պտտված և մեծացած",
   "x": "3 տուփ՝ մեկը պտտված, մեկը մեծացած, մեկը տեղաշարժված (`transform`)։",
   "target": "targets/css/22/e3.html",
   "tags": [
    "transform",
    "display",
    "margin",
    "width",
    "height",
    "background-color"
   ]
  },
  {
   "id": "e4",
   "t": "Box-sizing",
   "x": "Երկու տուփ՝ նույն `width`-ով, բայց մեկը `border-box`։ Տես տարբերությունը։",
   "target": "targets/css/22/e4.html",
   "tags": [
    "box-sizing",
    "padding",
    "border",
    "margin-bottom",
    "width"
   ]
  },
  {
   "id": "e5",
   "t": "Անվերջ պտույտ",
   "x": "Աստղ, որը անվերջ պտտվում է։",
   "target": "targets/css/22/e5.html",
   "assets": [
    "star.svg"
   ],
   "tags": [
    "animation",
    "transform",
    "margin",
    "width",
    "@keyframes"
   ]
  },
  {
   "id": "e6",
   "t": "z-index",
   "x": "3 քարտ իրար վրա՝ մեջտեղինը ամենավերևում։",
   "target": "targets/css/22/e6.html",
   "tags": [
    "z-index",
    "position",
    "top",
    "left",
    "width",
    "height",
    "background-color"
   ]
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Մուլտֆիլմի քարտեր",
   "x": "Քարտեր, որոնք hover-ի ժամանակ պտտվում են ու մեծանում, իսկ նշանը absolute-ով անկյունում է։",
   "target": "targets/css/22/m1.html",
   "assets": [
    "robot.svg",
    "rocket.svg",
    "fish.svg"
   ],
   "tags": [
    "transform",
    "right",
    "position",
    "top",
    "justify-content",
    "display",
    "transition",
    ":hover"
   ]
  },
  {
   "id": "m2",
   "t": "Ձևափոխիր ամբողջը",
   "x": "Այս պարզ էջը դարձրու ներքևի օրինակի նման՝ flex, անիմացիա, hover։",
   "kind": "Ձևափոխիր",
   "code": ".page { }\n.logo { }\n.menu { }",
   "target": "targets/css/22/m2.html",
   "assets": [
    "rocket.svg"
   ],
   "tags": [
    "animation",
    "transform",
    "justify-content",
    "align-items",
    "display",
    "transition",
    "opacity",
    ":hover",
    "@keyframes"
   ]
  },
  {
   "id": "m3",
   "t": "Ուղղիր անիմացիան և դիրքը",
   "x": "5 սխալ կա։ Գտիր բոլորը։",
   "kind": "Գտիր սխալը",
   "code": ".wrap { position: relativ; }\n.badge { position: absolute; top: 0; rigth: 0; }\n.ball { animation: jump 1s infinite }\n@keyframes jumps { from { transform: translateY(0); } to { transform: translateY(-50px) } }",
   "target": "targets/css/22/m3.html",
   "assets": [
    "ball.svg"
   ],
   "tags": [
    "animation",
    "transform",
    "right",
    "position",
    "top",
    "padding",
    "margin-top",
    "@keyframes"
   ]
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Ֆուտբոլային գոլ",
   "x": "Գնդակը թռչում է դեպի դարպաս և պտտվում, իսկ «ԳՈԼ» տեքստը թարթում է։",
   "kind": "Անիմացիոն տեսարան",
   "target": "targets/css/22/x1.html",
   "assets": [
    "ball.svg"
   ],
   "tags": [
    "animation",
    "font-weight",
    "transform",
    "position",
    "top",
    "left",
    "opacity",
    "@keyframes"
   ]
  },
  {
   "id": "x2",
   "t": "Ո՞րն է ճիշտ",
   "x": "Առանց բացելու ասա՝ վերջում ինչ գույն, ինչ չափ և որտեղ կլինի տուփը։",
   "kind": "Գուշակիր արդյունքը",
   "code": ".box { width: 100px; background: red; }\n.box { width: 150px; }\n#b { background: green; }\n.box:hover { width: 200px; }\n<div class=\"box\" id=\"b\"></div>"
  }
 ]
});

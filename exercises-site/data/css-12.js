CB.add("css", 12, {
 "easy": [
  {
   "id": "e1",
   "t": "Պտտվող տուփեր",
   "x": "Ստեղծիր այս տուփերը։ Ամեն մեկը պտտված է տարբեր անկյունով։",
   "target": "targets/css/12/e1.html",
   "tags": [
    "transform",
    "margin",
    "width",
    "height",
    "background-color"
   ]
  },
  {
   "id": "e2",
   "t": "Մեծացիր",
   "x": "Մկնիկը նկարի վրա տանելիս նկարը մեծանում է։ Օգտագործիր `scale`։",
   "target": "targets/css/12/e2.html",
   "assets": [
    "planet.svg"
   ],
   "tags": [
    "transform",
    "transition",
    "margin",
    "width",
    ":hover"
   ]
  },
  {
   "id": "e3",
   "t": "Բարձրացող կոճակ",
   "x": "Մկնիկը կոճակի վրա տանելիս այն բարձրանում է վերև։ Օգտագործիր `translate`։",
   "target": "targets/css/12/e3.html",
   "tags": [
    "transform",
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
   "id": "e4",
   "t": "Պտույտ հովերով",
   "x": "Մկնիկը տանելիս աստղը պտտվում է 180 աստիճան։",
   "target": "targets/css/12/e4.html",
   "assets": [
    "star.svg"
   ],
   "tags": [
    "transform",
    "transition",
    "margin",
    "width",
    ":hover"
   ]
  },
  {
   "id": "e5",
   "t": "Թեքված պիտակ",
   "x": "Ստեղծիր 3 պիտակ, ամեն մեկը տարբեր անկյունով պտտված (`rotate`)։",
   "target": "targets/css/12/e5.html",
   "tags": [
    "transform",
    "display",
    "padding",
    "margin",
    "color",
    "background-color"
   ]
  },
  {
   "id": "e6",
   "t": "Լրացրու transform-ը",
   "x": "Լրացրու `___`-ները, որ նկարը hover-ի ժամանակ մեծանա 1.3 անգամ և պտտվի 10°։",
   "kind": "Լրացրու բացերը",
   "code": ".pic { width: 140px; transition: ___ 0.4s; }\n.pic:hover { transform: ___(1.3) ___(10deg); }",
   "target": "targets/css/12/e6.html",
   "assets": [
    "rocket.svg"
   ],
   "tags": [
    "transform",
    "transition",
    "margin",
    "width",
    ":hover"
   ]
  },
  {
   "id": "e7",
   "t": "Ադամանդ",
   "x": "Քառակուսին պտտիր 45°, որ դառնա ադամանդ, իսկ hover-ի ժամանակ ավելի պտտվի։",
   "target": "targets/css/12/e7.html",
   "tags": [
    "transform",
    "transition",
    "margin",
    "width",
    "height",
    "background-color",
    ":hover"
   ]
  },
  {
   "id": "e8",
   "t": "Ո՞ւր կգնա",
   "x": "Առանց բացելու ասա՝ hover-ի ժամանակ տուփը ո՞ր կողմ և քանի պիքսել կշարժվի։",
   "kind": "Գուշակիր արդյունքը",
   "code": ".box { transition: transform 1s; }\n.box:hover { transform: translate(-40px, 20px); }"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Խաղային քարտեր",
   "x": "Քարտերը մի փոքր թեք են։ Մկնիկի տակ ուղղվում են և մեծանում։",
   "target": "targets/css/12/m1.html",
   "assets": [
    "cat.svg",
    "dog.svg",
    "bird.svg"
   ],
   "tags": [
    "transform",
    "justify-content",
    "display",
    "transition",
    "padding",
    "margin",
    "border-radius",
    ":hover"
   ]
  },
  {
   "id": "m2",
   "t": "Ժամացույց",
   "x": "Ստեղծիր ժամացույց։ Սլաքները `absolute` են, պտտված են `rotate`-ով։ Ժամը 3:00 է։",
   "target": "targets/css/12/m2.html",
   "tags": [
    "transform",
    "bottom",
    "position",
    "top",
    "left",
    "border",
    "margin"
   ]
  },
  {
   "id": "m3",
   "t": "Խաղաքարտեր հովհարով",
   "x": "Ստեղծիր 3 քարտ, որոնք դասավորված են հովհարով (`rotate` և `translate`), hover-ի ժամանակ քարտը բարձրանում է։",
   "target": "targets/css/12/m3.html",
   "tags": [
    "transform",
    "position",
    "top",
    "left",
    "justify-content",
    "align-items",
    "display",
    ":hover"
   ]
  },
  {
   "id": "m4",
   "t": "Ուղղիր պտույտը",
   "x": "Հողմաղացը պետք է թեքված լինի և hover-ի ժամանակ պտտվի։ Գտիր 4 սխալը։",
   "kind": "Գտիր սխալը",
   "code": ".mill { width: 120px; height: 120px; transform: rotate(20); transition: transfrom 1s; }\n.mill:hover { transform: rotate(380deg) }\n.mill:hover { transform: scale(1,5); }",
   "target": "targets/css/12/m4.html",
   "tags": [
    "transform",
    "transition",
    "margin",
    "width",
    "height",
    "font-size",
    ":hover"
   ]
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Ադամանդներ",
   "x": "Պտտված քառակուսիներով (`rotate(45deg)`) ստեղծիր այս ադամանդների շարքը։ Մկնիկի տակ մեծանում են։",
   "kind": "Պիքսել արտ",
   "target": "targets/css/12/x1.html",
   "tags": [
    "transform",
    "justify-content",
    "display",
    "transition",
    "padding",
    "margin",
    "width",
    ":hover"
   ]
  },
  {
   "id": "x2",
   "t": "Կռահիր պտույտը",
   "x": "6 սլաք ⬆️, ամեն մեկը տարբեր անկյունով պտտված (`rotate`)։ Ընկերդ պետք է ասի, թե ամեն մեկը ո՞ր ժամի ուղղությամբ է նայում։",
   "kind": "Մինի խաղ",
   "target": "targets/css/12/x2.html",
   "tags": [
    "transform",
    "justify-content",
    "display",
    "padding",
    "font-size"
   ]
  }
 ]
});

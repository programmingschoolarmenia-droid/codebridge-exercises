CB.add("css", 11, {
 "easy": [
  {
   "id": "e1",
   "t": "Պիտակ քարտի վրա",
   "x": "Պիտակը կպած է քարտի անկյունին։ Ծնողին տուր `relative`, պիտակին՝ `absolute`։",
   "target": "targets/css/11/e1.html",
   "tags": [
    "right",
    "position",
    "top",
    "padding",
    "margin",
    "border-radius",
    "width"
   ]
  },
  {
   "id": "e2",
   "t": "4 անկյուն ծնողի մեջ",
   "x": "Դիր փոքր տուփերը մեծի 4 անկյուններում։ Օգտագործիր `top`, `left`, `right`, `bottom`։",
   "target": "targets/css/11/e2.html",
   "tags": [
    "right",
    "bottom",
    "position",
    "top",
    "left",
    "border-radius",
    "width"
   ]
  },
  {
   "id": "e3",
   "t": "Ով է վերևում",
   "x": "Թղթե քարտերը իրար վրա են։ `z-index`-ով դիր կապույտը ամենավերևում։",
   "target": "targets/css/11/e3.html",
   "tags": [
    "z-index",
    "position",
    "top",
    "left",
    "border-radius",
    "height",
    "width"
   ]
  },
  {
   "id": "e4",
   "t": "Կպած վերնամաս",
   "x": "Ոլորիր էջը։ Վերնամասը մնում է վերևում։ Օգտագործիր `position: sticky`։",
   "scrollH": 340,
   "target": "targets/css/11/e4.html",
   "tags": [
    "position",
    "top",
    "padding",
    "margin",
    "border-radius",
    "color",
    "background-color"
   ]
  },
  {
   "id": "e5",
   "t": "Զեղչի նշան",
   "x": "Ապրանքի քարտի աջ վերևի անկյունում դիր կարմիր «-30%» նշան (`position: relative` ծնողին, `absolute` + `top`, `right` նշանին)։",
   "target": "targets/css/11/e5.html",
   "assets": [
    "ball.svg"
   ],
   "tags": [
    "right",
    "position",
    "top",
    "padding",
    "border",
    "border-radius",
    "width"
   ]
  },
  {
   "id": "e6",
   "t": "Լրացրու z-index-ը",
   "x": "Լրացրու `___`-ները, որ կապույտ տուփը լինի կարմիրի վրայից։",
   "kind": "Լրացրու բացերը",
   "code": ".red { position: absolute; top: 20px; left: 20px; ___: 1; }\n.blue { position: absolute; top: 60px; left: 60px; ___: ___; }",
   "target": "targets/css/11/e6.html",
   "tags": [
    "z-index",
    "position",
    "top",
    "left",
    "width",
    "height",
    "background-color"
   ]
  },
  {
   "id": "e7",
   "t": "Ներքևի աջ անկյուն",
   "x": "Քարտի ներքևի աջ անկյունում դիր ❤️ կոճակ (`bottom`, `right`)։",
   "target": "targets/css/11/e7.html",
   "tags": [
    "bottom",
    "right",
    "position",
    "justify-content",
    "align-items",
    "display",
    "padding"
   ]
  },
  {
   "id": "e8",
   "t": "Ո՞րն է երևում",
   "x": "Առանց բացելու ասա՝ ո՞ր գույնի տուփն է ամենավերևում և ո՞րն է ամենաներքևում։",
   "kind": "Գուշակիր արդյունքը",
   "code": ".a { position: absolute; z-index: 3; background: red; }\n.b { position: absolute; z-index: 10; background: green; }\n.c { position: absolute; background: blue; }"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Ծանուցման կոճակ",
   "x": "Ստեղծիր այս մենյուն։ Թվերը կպած են պատկերակների վրա։ Ներքևի կոճակը ֆիքսված է։",
   "scrollH": 420,
   "target": "targets/css/11/m1.html",
   "assets": [
    "game.svg",
    "music.svg",
    "heart.svg"
   ],
   "tags": [
    "right",
    "bottom",
    "z-index",
    "position",
    "top",
    "justify-content",
    "align-items"
   ]
  },
  {
   "id": "m2",
   "t": "Տիեզերքի կայք",
   "x": "Ստեղծիր այս գլխավոր նկարը։ Տեքստը նկարի վրա է, ներքևում կա կոճակ։",
   "target": "targets/css/11/m2.html",
   "assets": [
    "space.svg"
   ],
   "tags": [
    "z-index",
    "bottom",
    "right",
    "position",
    "top",
    "left",
    "cursor",
    ":hover"
   ]
  },
  {
   "id": "m3",
   "t": "Ավատար կարգավիճակով",
   "x": "Ստեղծիր կլոր ավատար, որի ներքևի աջ անկյունում կանաչ կետ է (առցանց), իսկ վերևում՝ թագ 👑։",
   "target": "targets/css/11/m3.html",
   "assets": [
    "avatar-blue.svg"
   ],
   "tags": [
    "bottom",
    "right",
    "position",
    "top",
    "left",
    "border",
    "border-radius"
   ]
  },
  {
   "id": "m4",
   "t": "Ուղղիր նշանը",
   "x": "Նշանը պետք է լինի քարտի անկյունում, բայց թռչում է էջի անկյուն։ Գտիր 3 սխալը։",
   "kind": "Գտիր սխալը",
   "code": ".card { width: 200px; height: 120px; background-color: #eeeeee; }\n.new { position: relative; top: 8px; rigth: 8px; z-index: one; }",
   "target": "targets/css/11/m4.html",
   "tags": [
    "right",
    "z-index",
    "position",
    "top",
    "padding",
    "border-radius",
    "width"
   ]
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Ո՞ր տուփն է երևում",
   "x": "Առանց աշխատեցնելու ասա՝ ո՞ր գույնի տուփն է ամենավերևում։ Հետո փոխիր `z-index`-ները և դիր կանաչը վերև։",
   "kind": "Գուշակիր արդյունքը",
   "code": ".red {\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 200px;\n  height: 200px;\n  background-color: red;\n  z-index: 10;\n}\n.blue {\n  position: absolute;\n  top: 50px;\n  left: 50px;\n  width: 200px;\n  height: 200px;\n  background-color: blue;\n  z-index: 5;\n}\n.green {\n  position: absolute;\n  top: 100px;\n  left: 100px;\n  width: 200px;\n  height: 200px;\n  background-color: green;\n}"
  },
  {
   "id": "x2",
   "t": "Fixed թե absolute",
   "x": "Էջը երկար է։ Ոլորելիս ո՞ր կոճակը կմնա տեղում, և ո՞րը կգնա էջի հետ։ Ինչո՞ւ։",
   "kind": "Գուշակիր արդյունքը",
   "code": ".chat { position: fixed; bottom: 20px; right: 20px; }\n.top { position: absolute; bottom: 20px; left: 20px; }"
  }
 ]
});

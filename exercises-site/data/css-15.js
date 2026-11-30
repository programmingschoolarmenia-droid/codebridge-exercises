CB.add("css", 15, {
 "easy": [
  {
   "id": "e1",
   "t": "Գույն փոխող տուփ",
   "x": "Տուփի գույնը անընդհատ փոխվում է։ Ստեղծիր `@keyframes` և միացրու `animation`-ով։",
   "target": "targets/css/15/e1.html",
   "tags": [
    "animation",
    "margin",
    "border-radius",
    "width",
    "height",
    "background-color",
    "@keyframes"
   ]
  },
  {
   "id": "e2",
   "t": "Գնա և արի",
   "x": "Տուփը գնում է աջ և հետ գալիս։ Օգտագործիր `transform: translate`։",
   "target": "targets/css/15/e2.html",
   "tags": [
    "animation",
    "transform",
    "margin",
    "border-radius",
    "width",
    "height",
    "background-color",
    "@keyframes"
   ]
  },
  {
   "id": "e3",
   "t": "Բաբախող սիրտ",
   "x": "Սիրտը մեծանում է և փոքրանում։ Օգտագործիր 0%, 50% և 100%։",
   "target": "targets/css/15/e3.html",
   "assets": [
    "heart.svg"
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
   "id": "e4",
   "t": "Պտտվող աստղ",
   "x": "Աստղը պտտվում է առանց կանգնելու։ Օգտագործիր `linear` և `infinite`։",
   "target": "targets/css/15/e4.html",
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
   "id": "e5",
   "t": "Լողացող ամպ",
   "x": "Ամպը անվերջ շարժվում է աջ ու հետ (`@keyframes` + `animation`)։",
   "target": "targets/css/15/e5.html",
   "assets": [
    "cloud.svg"
   ],
   "tags": [
    "animation",
    "transform",
    "width",
    "@keyframes"
   ]
  },
  {
   "id": "e6",
   "t": "Լրացրու անիմացիան",
   "x": "Լրացրու `___`-ները, որ տուփը 2 վայրկյանում անվերջ պտտվի։",
   "kind": "Լրացրու բացերը",
   "code": ".box { width: 80px; height: 80px; background: orange; animation: ___ 2s ___ linear; }\n___ spin { from { transform: rotate(0deg); } to { transform: ___(360deg); } }",
   "target": "targets/css/15/e6.html",
   "tags": [
    "animation",
    "transform",
    "margin",
    "width",
    "height",
    "background-color",
    "@keyframes"
   ]
  },
  {
   "id": "e7",
   "t": "Մեղմ թարթում",
   "x": "Տեքստը անվերջ հայտնվում և անհետանում է (`opacity`)։",
   "target": "targets/css/15/e7.html",
   "tags": [
    "animation",
    "opacity",
    "font-size",
    "color",
    "@keyframes"
   ]
  },
  {
   "id": "e8",
   "t": "Ի՞նչ կանի",
   "x": "Առանց բացելու նկարագրիր՝ ինչ կանի գնդակը, քանի անգամ և որքան արագ։",
   "kind": "Գուշակիր արդյունքը",
   "code": ".ball { animation: jump 0.5s 3 alternate; }\n@keyframes jump { from { transform: translateY(0px); } to { transform: translateY(-100px); } }"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Բեռնում",
   "x": "Ստեղծիր բեռնման անիմացիա։ Կետերը սկսում են հերթով՝ մի փոքր ուշացումով։",
   "target": "targets/css/15/m1.html",
   "tags": [
    "animation",
    "transform",
    "justify-content",
    "display",
    "padding",
    "border-radius",
    "margin",
    "@keyframes"
   ]
  },
  {
   "id": "m2",
   "t": "Թռչող գնդակ",
   "x": "Գնդակը ցատկում է գետնից։ Վերևում դանդաղում է՝ `ease-in-out`։ Ստվերը փոքրանում է։",
   "target": "targets/css/15/m2.html",
   "assets": [
    "ball.svg"
   ],
   "tags": [
    "animation",
    "transform",
    "bottom",
    "position",
    "left",
    "border-radius",
    "width",
    "@keyframes"
   ]
  },
  {
   "id": "m3",
   "t": "Ռոբոտի բարև",
   "x": "Ռոբոտը անվերջ թափահարում է (պտտվում է `-10deg`-ից `10deg`), իսկ ներքևի տեքստը մեծանում-փոքրանում է։",
   "target": "targets/css/15/m3.html",
   "assets": [
    "robot.svg"
   ],
   "tags": [
    "animation",
    "transform",
    "margin",
    "width",
    "font-size",
    "@keyframes"
   ]
  },
  {
   "id": "m4",
   "t": "Ուղղիր անիմացիան",
   "x": "Սիրտը պետք է անվերջ բաբախի։ Գտիր 4 սխալը։",
   "kind": "Գտիր սխալը",
   "code": ".heart { width: 100px; animation: beat 1 infinite; }\n@keyframe beat { from { transform: scale(1) } to { transform: scale(1.3); }\n.heart { animation-name: beet; }",
   "target": "targets/css/15/m4.html",
   "assets": [
    "heart.svg"
   ],
   "tags": [
    "animation",
    "transform",
    "margin",
    "width",
    "@keyframes"
   ]
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Արևածագ",
   "x": "Ստեղծիր արևածագ։ Արևը բարձրանում է, երկինքը գունավորվում է։",
   "kind": "Անիմացիոն տեսարան",
   "target": "targets/css/15/x1.html",
   "tags": [
    "animation",
    "transform",
    "bottom",
    "position",
    "left",
    "top",
    "border-radius",
    "@keyframes"
   ]
  },
  {
   "id": "x2",
   "t": "Թռչող հրթիռ",
   "x": "Հրթիռը անվերջ բարձրանում է երկինք, իսկ աստղերը թարթում են։ Ավելացրու քո մանրամասները։",
   "kind": "Անիմացիոն տեսարան",
   "target": "targets/css/15/x2.html",
   "assets": [
    "star.svg",
    "rocket.svg"
   ],
   "tags": [
    "animation",
    "transform",
    "position",
    "left",
    "top",
    "opacity",
    "border-radius",
    "@keyframes"
   ]
  }
 ]
});

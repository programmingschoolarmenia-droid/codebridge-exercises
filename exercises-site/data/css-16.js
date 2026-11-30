CB.add("css", 16, {
 "easy": [
  {
   "id": "e1",
   "t": "Մեքենան ճանապարհին",
   "x": "Մեքենան գնում է ճանապարհով՝ ձախից աջ, և նորից սկսում։",
   "target": "targets/css/16/e1.html",
   "assets": [
    "car.svg"
   ],
   "tags": [
    "animation",
    "transform",
    "bottom",
    "position",
    "left",
    "width",
    "height",
    "@keyframes"
   ]
  },
  {
   "id": "e2",
   "t": "Աշխատող լուսացույց",
   "x": "Լույսերը վառվում են հերթով։ Մեկ անիմացիայում օգտագործիր `opacity` և տարբեր ուշացումներ։",
   "target": "targets/css/16/e2.html",
   "tags": [
    "animation",
    "flex-direction",
    "align-items",
    "display",
    "opacity",
    "padding",
    "border-radius",
    "@keyframes"
   ]
  },
  {
   "id": "e3",
   "t": "Թարթող աստղեր",
   "x": "Գիշերային երկնքում աստղերը թարթում են տարբեր արագությամբ։",
   "target": "targets/css/16/e3.html",
   "tags": [
    "animation",
    "position",
    "top",
    "left",
    "opacity",
    "border-radius",
    "height",
    "@keyframes"
   ]
  },
  {
   "id": "e4",
   "t": "Ուշադրություն",
   "x": "Կոճակը անընդհատ շարժվում է։ 4 քայլով օրորվում է աջ ու ձախ։",
   "target": "targets/css/16/e4.html",
   "tags": [
    "animation",
    "transform",
    "padding",
    "margin",
    "border-radius",
    "width",
    "font-size",
    "@keyframes"
   ]
  },
  {
   "id": "e5",
   "t": "Ցատկող գնդակ տոկոսներով",
   "x": "Գնդակը ցատկում է՝ `0%`, `50%`, `100%` քայլերով `@keyframes`-ում։",
   "target": "targets/css/16/e5.html",
   "assets": [
    "ball.svg"
   ],
   "tags": [
    "animation",
    "transform",
    "margin-top",
    "width",
    "@keyframes"
   ]
  },
  {
   "id": "e6",
   "t": "Լրացրու քայլերը",
   "x": "Լրացրու `___`-ները, որ տուփը փոխի գույնը կարմիր → դեղին → կանաչ։",
   "kind": "Լրացրու բացերը",
   "code": ".box { width: 120px; height: 120px; animation: lights 3s infinite; }\n@keyframes lights {\n  ___ { background-color: red; }\n  50% { ___: yellow; }\n  ___ { background-color: green; }\n}",
   "target": "targets/css/16/e6.html",
   "tags": [
    "animation",
    "border-radius",
    "width",
    "height",
    "background-color",
    "@keyframes"
   ]
  },
  {
   "id": "e7",
   "t": "Ուշացումով կետեր",
   "x": "3 կետ, որոնք հերթով մեծանում են (նույն անիմացիա, տարբեր ուշացում՝ `animation: pop 0.9s 0.3s infinite`)։",
   "target": "targets/css/16/e7.html",
   "tags": [
    "animation",
    "transform",
    "display",
    "margin",
    "border-radius",
    "width",
    "height",
    "@keyframes"
   ]
  },
  {
   "id": "e8",
   "t": "Քանի՞ վայրկյան",
   "x": "Առանց բացելու ասա՝ քանի վայրկյան հետո կսկսի անիմացիան, քանի անգամ կկրկնվի և որտեղ կկանգնի։",
   "kind": "Գուշակիր արդյունքը",
   "code": ".car { animation: drive 2s 1s 2 forwards; }\n@keyframes drive { from { transform: translateX(0px); } to { transform: translateX(300px); } }"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Արեգակնային համակարգ",
   "x": "Մոլորակները պտտվում են արևի շուրջ։ Պտտվում է ուղեծիրը, իսկ մոլորակը ուղեծրի մեջ է։",
   "target": "targets/css/16/m1.html",
   "tags": [
    "animation",
    "transform",
    "position",
    "top",
    "left",
    "border",
    "border-radius",
    "@keyframes"
   ]
  },
  {
   "id": "m2",
   "t": "Օր և գիշեր",
   "x": "Երկինքը մթնում է, արևը իջնում է, լուսինն ու աստղերը հայտնվում են։ Ամեն ինչ նույն ժամանակում։",
   "target": "targets/css/16/m2.html",
   "tags": [
    "animation",
    "transform",
    "bottom",
    "z-index",
    "position",
    "top",
    "left",
    "@keyframes"
   ]
  },
  {
   "id": "m3",
   "t": "Քայլող կատու",
   "x": "Կատուն քայլում է աջ, շրջվում և վերադառնում (`0%`, `45%`, `50%`, `95%`, `100%`)։",
   "target": "targets/css/16/m3.html",
   "assets": [
    "cat.svg"
   ],
   "tags": [
    "animation",
    "transform",
    "position",
    "top",
    "left",
    "border-radius",
    "width",
    "@keyframes"
   ]
  },
  {
   "id": "m4",
   "t": "Ուղղիր բեռնիչը",
   "x": "Բեռնիչը պետք է անվերջ պտտվի հավասար արագությամբ։ Գտիր 4 սխալը։",
   "kind": "Գտիր սխալը",
   "code": ".loader { width: 60px; height: 60px; border: 8px solid #eee; border-top: 8px solid blue; border-radius: 50px;\n  animation: spin 1s infinte lineer; }\n@keyframes spin { 0 { transform: rotate(0deg); } 100% { transform: rotate(360); } }",
   "target": "targets/css/16/m4.html",
   "tags": [
    "animation",
    "transform",
    "border",
    "border-top",
    "margin",
    "border-radius",
    "width",
    "@keyframes"
   ]
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Ակվարիում",
   "x": "Ստեղծիր ակվարիում։ Ձկները լողում են տարբեր արագությամբ, պղպջակները բարձրանում են։ Հետո ավելացրու քո կենդանիները։",
   "kind": "Անիմացիոն տեսարան",
   "target": "targets/css/16/x1.html",
   "assets": [
    "fish.svg"
   ],
   "tags": [
    "animation",
    "transform",
    "bottom",
    "position",
    "top",
    "left",
    "opacity",
    "@keyframes"
   ]
  },
  {
   "id": "x2",
   "t": "Ձյուն",
   "x": "Ստեղծիր ձմեռային տեսարան՝ ❄️ փաթիլներ, որոնք ընկնում են տարբեր արագությամբ և ուշացումով։",
   "kind": "Անիմացիոն տեսարան",
   "target": "targets/css/16/x2.html",
   "tags": [
    "animation",
    "transform",
    "position",
    "top",
    "left",
    "border-radius",
    "width",
    "@keyframes"
   ]
  }
 ]
});

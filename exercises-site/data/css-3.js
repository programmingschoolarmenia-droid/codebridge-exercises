CB.add("css", 3, {
 "easy": [
  {
   "id": "e1",
   "t": "Կոճակ",
   "x": "Ստեղծիր այս կոճակը։ Տեքստի շուրջ տարածությունը `padding` է։",
   "target": "targets/css/3/e1.html",
   "tags": [
    "padding",
    "border",
    "border-radius",
    "font-size",
    "background-color",
    "color"
   ]
  },
  {
   "id": "e2",
   "t": "Եզրագծեր",
   "x": "Ստեղծիր տարբեր եզրագծերով այս տուփերը։",
   "target": "targets/css/3/e2.html",
   "tags": [
    "padding",
    "border",
    "margin",
    "border-radius"
   ]
  },
  {
   "id": "e3",
   "t": "Զգուշացում",
   "x": "Ստեղծիր այս հաղորդագրությունները։ Ձախ կողմում հաստ գիծ կա։",
   "target": "targets/css/3/e3.html",
   "tags": [
    "padding",
    "border-left",
    "margin",
    "background-color",
    "font-size"
   ]
  },
  {
   "id": "e4",
   "t": "Պրոֆիլի քարտ",
   "x": "Ստեղծիր այս քարտը։ Տեքստը հեռու է եզրերից՝ `padding`-ի շնորհիվ։",
   "target": "targets/css/3/e4.html",
   "assets": [
    "avatar-a.svg"
   ],
   "tags": [
    "padding",
    "border",
    "margin",
    "border-radius",
    "box-shadow",
    "width",
    "background-color"
   ]
  },
  {
   "id": "e5",
   "t": "Կետագծով շրջանակ",
   "x": "Ստեղծիր 3 տուփ տարբեր եզրագծերով՝ `solid`, `dashed`, `dotted`։",
   "target": "targets/css/3/e5.html",
   "tags": [
    "padding",
    "border",
    "margin-bottom",
    "width"
   ]
  },
  {
   "id": "e6",
   "t": "Լրացրու padding-ը",
   "x": "Լրացրու `___`-ները, որ տեքստը եզրից հեռու լինի և ներքևում հաստ գիծ լինի։",
   "kind": "Լրացրու բացերը",
   "code": ".tip { width: 300px; ___: 20px; background-color: #fff3e0; ___: 6px solid #ff9933; border-radius: 10px; }",
   "target": "targets/css/3/e6.html",
   "tags": [
    "padding",
    "border-bottom",
    "border-radius",
    "width",
    "background-color"
   ]
  },
  {
   "id": "e7",
   "t": "Մեջբերում",
   "x": "Ստեղծիր մեջբերում՝ ձախ կողմում հաստ եզրագիծ, ներսում padding։",
   "target": "targets/css/3/e7.html",
   "tags": [
    "padding",
    "border-left",
    "padding-top",
    "width",
    "font-size",
    "color",
    "background-color"
   ]
  },
  {
   "id": "e8",
   "t": "Որքա՞ն լայն",
   "x": "Առանց բացելու հաշվիր՝ էկրանին տուփը քանի պիքսել լայն կլինի։",
   "kind": "Գուշակիր արդյունքը",
   "code": ".box { width: 200px; padding: 20px; border: 5px solid black; margin: 10px; }"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Բլոգի գրառում",
   "x": "Ստեղծիր այս բլոգի գրառումը։",
   "target": "targets/css/3/m1.html",
   "assets": [
    "mountain.svg"
   ],
   "tags": [
    "padding",
    "border",
    "margin",
    "border-radius",
    "box-shadow",
    "margin-top",
    "margin-bottom"
   ]
  },
  {
   "id": "m2",
   "t": "Մուտքի ձև",
   "x": "Տուր ձևին այս տեսքը։ Դաշտերն ու կոճակն ունեն մեծ `padding`։",
   "target": "targets/css/3/m2.html",
   "tags": [
    "padding",
    "border",
    "margin",
    "border-radius",
    "box-shadow",
    "margin-top",
    "margin-bottom"
   ]
  },
  {
   "id": "m3",
   "t": "Տոմս",
   "x": "Ստեղծիր կինոյի տոմս՝ կետագծով բաժանված երկու մասով։",
   "target": "targets/css/3/m3.html",
   "tags": [
    "padding",
    "border-bottom",
    "border-radius",
    "width",
    "background-color",
    "color",
    "font-size"
   ]
  },
  {
   "id": "m4",
   "t": "Ուղղիր CSS-ը",
   "x": "Այս CSS-ում 5 սխալ կա։ Ուղղիր, որ ստացվի ներքևի քարտը։",
   "kind": "Գտիր սխալը",
   "code": ".card { width: 280px padding: 20px; border: 2px solid; }\n.title { colr: #3399ff; font-size: 26 }\ncard { border-radius: 12px; }\n.text { padding-top 10px; }",
   "target": "targets/css/3/m4.html",
   "tags": [
    "padding",
    "border",
    "padding-top",
    "border-radius",
    "width",
    "color",
    "font-size"
   ]
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Որն է ավելի մեծ",
   "x": "Առանց աշխատեցնելու ասա՝ `.a` և `.b` տուփերից որն է ավելի լայն, և քանի պիքսել է։ Հետո ստուգիր։",
   "kind": "Գուշակիր արդյունքը",
   "code": ".a {\n  width: 200px;\n  padding: 20px;\n  border: 5px solid black;\n}\n\n.b {\n  width: 240px;\n  border: 1px solid black;\n}"
  },
  {
   "id": "x2",
   "t": "Շրջանակների շրջանակ",
   "x": "Ստեղծիր 4 տուփ իրար մեջ՝ ամեն մեկը իր գույնի եզրագծով և padding-ով, թիրախի նման։",
   "kind": "Պիքսել արտ",
   "target": "targets/css/3/x2.html",
   "tags": [
    "padding",
    "border",
    "width",
    "height"
   ]
  }
 ]
});

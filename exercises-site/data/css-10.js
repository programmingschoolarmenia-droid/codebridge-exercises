CB.add("css", 10, {
 "easy": [
  {
   "id": "e1",
   "t": "Անկյուններում",
   "x": "Դիր 4 տուփը ճիշտ այս տեղերում։ Օգտագործիր `position: absolute`, `top` և `left`։",
   "target": "targets/css/10/e1.html",
   "tags": [
    "position",
    "top",
    "left",
    "width",
    "height",
    "background-color"
   ]
  },
  {
   "id": "e2",
   "t": "Իրար վրա",
   "x": "Տուփերը իրար վրա են ընկած։ Հերթականությունը կարևոր է։",
   "target": "targets/css/10/e2.html",
   "tags": [
    "position",
    "top",
    "left",
    "width",
    "height",
    "background-color"
   ]
  },
  {
   "id": "e3",
   "t": "Թիրախ",
   "x": "Ստեղծիր թիրախը իրար մեջ ընկած շրջաններով։",
   "target": "targets/css/10/e3.html",
   "tags": [
    "position",
    "top",
    "left",
    "border-radius",
    "width",
    "height",
    "background-color"
   ]
  },
  {
   "id": "e4",
   "t": "Ժպիտ",
   "x": "Նկարիր դեմք՝ մեծ շրջան, 2 աչք և բերան։",
   "target": "targets/css/10/e4.html",
   "tags": [
    "position",
    "top",
    "left",
    "border-radius",
    "width",
    "height",
    "background-color"
   ]
  },
  {
   "id": "e5",
   "t": "Արևը երկնքում",
   "x": "Մեծ կապույտ երկնքի մեջ արևը դիր `position: absolute`-ով՝ վերևից 30px, ձախից 300px։",
   "target": "targets/css/10/e5.html",
   "assets": [
    "sun.svg"
   ],
   "tags": [
    "position",
    "top",
    "left",
    "border-radius",
    "width",
    "height",
    "background-color"
   ]
  },
  {
   "id": "e6",
   "t": "Լրացրու դիրքը",
   "x": "Լրացրու `___`-ները, որ աստղը լինի վերևից 50px, ձախից 120px։",
   "kind": "Լրացրու բացերը",
   "code": ".star { ___: absolute; ___: 50px; ___: 120px; width: 60px; }",
   "target": "targets/css/10/e6.html",
   "assets": [
    "star.svg"
   ],
   "tags": [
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
   "t": "Տան պատուհան",
   "x": "Ստեղծիր տուն (մեծ տուփ) և երկու պատուհան absolute-ով։",
   "target": "targets/css/10/e7.html",
   "tags": [
    "position",
    "top",
    "left",
    "border",
    "width",
    "height",
    "background-color"
   ]
  },
  {
   "id": "e8",
   "t": "Որտե՞ղ կհայտնվի",
   "x": "Առանց բացելու ասա՝ երկու տուփերից որն է ավելի ձախ և որն ավելի ներքև։",
   "kind": "Գուշակիր արդյունքը",
   "code": ".a { position: absolute; top: 100px; left: 20px; }\n.b { position: absolute; top: 20px; left: 100px; }"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Ձնեմարդ",
   "x": "Ստեղծիր այս ձնեմարդը։ Ամեն մաս իր տեղն ունի։",
   "target": "targets/css/10/m1.html",
   "tags": [
    "position",
    "top",
    "left",
    "border-radius",
    "width",
    "height",
    "background-color"
   ]
  },
  {
   "id": "m2",
   "t": "Մեքենան ճանապարհին",
   "x": "Ստեղծիր այս տեսարանը տուփերից և շրջաններից։",
   "target": "targets/css/10/m2.html",
   "tags": [
    "position",
    "top",
    "left",
    "border-radius",
    "width",
    "height",
    "background-color"
   ]
  },
  {
   "id": "m3",
   "t": "Ծովային տեսարան",
   "x": "Ստեղծիր ծով՝ ձուկ, նավ և արև absolute դիրքերով։",
   "target": "targets/css/10/m3.html",
   "assets": [
    "sun.svg",
    "fish.svg"
   ],
   "tags": [
    "position",
    "top",
    "left",
    "border-radius",
    "width",
    "height",
    "background-color"
   ]
  },
  {
   "id": "m4",
   "t": "Ուղղիր դեմքը",
   "x": "Աչքերն ու բերանը պետք է դեմքի վրա լինեն։ Գտիր 4 սխալը։",
   "kind": "Գտիր սխալը",
   "code": ".face { width: 200px; height: 200px; background-color: gold; border-radius: 100px; }\n.eye1 { position: absolut; top: 60px; left: 50px; }\n.eye2 { position: absolute; top: 60px left: 120px; }\n.mouth { position: absolute; top: 130; left: 60px; }\n.eye1, .eye2 { width: 30px; height: 30px; }",
   "target": "targets/css/10/m4.html",
   "tags": [
    "position",
    "top",
    "left",
    "border-radius",
    "width",
    "height",
    "background-color"
   ]
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Ռոբոտի դեմք",
   "x": "Ստեղծիր ռոբոտի դեմք միայն ուղղանկյուններով։ Գույներն ու չափսերը ընտրիր դու, հետո ավելացրու մարմին։",
   "kind": "Պիքսել արտ",
   "target": "targets/css/10/x1.html",
   "tags": [
    "position",
    "top",
    "left",
    "border-radius",
    "width",
    "height",
    "background-color"
   ]
  },
  {
   "id": "x2",
   "t": "Ձմեռային դաշտ",
   "x": "Absolute դիրքերով ստեղծիր ձմեռային դաշտ՝ ձյան փաթիլներ ❄️ տարբեր տեղերում, ծառ և տուն։ Ավելացրու քո մանրամասները։",
   "kind": "Պիքսել արտ",
   "target": "targets/css/10/x2.html",
   "assets": [
    "tree.svg",
    "house.svg"
   ],
   "tags": [
    "position",
    "top",
    "left",
    "border-radius",
    "width",
    "height",
    "background-color"
   ]
  }
 ]
});

CB.add("html", 2, {
 "easy": [
  {
   "id": "e1",
   "t": "Իմ կենդանին",
   "x": "Ստեղծիր այս էջը։ Նկարին տուր 200 լայնություն։",
   "target": "targets/html/2/e1.html",
   "assets": [
    "cat.svg"
   ],
   "tags": [
    "h1",
    "img",
    "p"
   ]
  },
  {
   "id": "e2",
   "t": "Օգտակար կայքեր",
   "x": "Ստեղծիր այս հղումները։ Ամեն մեկը պետք է բացի իր կայքը։",
   "target": "targets/html/2/e2.html",
   "tags": [
    "h2",
    "p",
    "a"
   ]
  },
  {
   "id": "e3",
   "t": "Նկարների շարք",
   "x": "Դիր 3 նկար նույն չափսերով՝ 150 լայնություն, 150 բարձրություն։",
   "target": "targets/html/2/e3.html",
   "assets": [
    "dog.svg",
    "rabbit.svg",
    "fish.svg"
   ],
   "tags": [
    "h2",
    "img"
   ]
  },
  {
   "id": "e4",
   "t": "Տարբեր չափսեր",
   "x": "Դիր նույն նկարը 3 անգամ՝ 80, 140 և 220 լայնությամբ։",
   "target": "targets/html/2/e4.html",
   "assets": [
    "star.svg"
   ],
   "tags": [
    "h2",
    "img"
   ]
  },
  {
   "id": "e5",
   "t": "Մրգերի զամբյուղ",
   "x": "Ստեղծիր այս էջը։ Նկարները նույն լայնությունն ունեն (`width`)։",
   "target": "targets/html/2/e5.html",
   "assets": [
    "apple.svg",
    "banana.svg",
    "cake.svg"
   ],
   "tags": [
    "h2",
    "img",
    "p",
    "strong"
   ]
  },
  {
   "id": "e6",
   "t": "Լրացրու ատրիբուտները",
   "x": "Լրացրու `___`-ները։ Նկարը պետք է լինի 200 լայնությամբ, հղումը՝ Google։",
   "kind": "Լրացրու բացերը",
   "code": "<h2>Իմ ռոբոտը</h2>\n<img ___=\"robot.svg\" ___=\"Ռոբոտ\" ___=\"200\">\n<p><a ___=\"https://www.google.com\">Փնտրել ռոբոտներ</a></p>",
   "target": "targets/html/2/e6.html",
   "assets": [
    "robot.svg"
   ],
   "tags": [
    "h2",
    "img",
    "p",
    "a"
   ]
  },
  {
   "id": "e7",
   "t": "Նկարը հղում է",
   "x": "Ստեղծիր 2 նկար, որոնք սեղմելիս բացում են կայքեր։ Նկարը դիր `a`-ի մեջ։",
   "target": "targets/html/2/e7.html",
   "assets": [
    "camera.svg",
    "book.svg"
   ],
   "tags": [
    "h2",
    "a",
    "img"
   ]
  },
  {
   "id": "e8",
   "t": "Ինչո՞ւ է պետք alt-ը",
   "x": "Նկարի ֆայլը ջնջվել է։ Ի՞նչ կերևա էջում երկու դեպքում էլ։ Ինչո՞ւ է `alt`-ը կարևոր։",
   "kind": "Գուշակիր արդյունքը",
   "code": "<img src=\"kitten.png\" alt=\"Փոքրիկ կատու\" width=\"200\">\n<img src=\"kitten.png\" width=\"200\">"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Ճամփորդություն",
   "x": "Ստեղծիր այս էջը։ Ամեն տեղ ունի նկար, տեքստ և հղում։",
   "target": "targets/html/2/m1.html",
   "assets": [
    "mountain.svg",
    "sea.svg"
   ],
   "tags": [
    "h1",
    "h2",
    "img",
    "p",
    "strong",
    "a",
    "em"
   ]
  },
  {
   "id": "m2",
   "t": "Սեղմվող նկարներ",
   "x": "Այս նկարները հղումներ են։ Դիր `img`-ը `a`-ի մեջ, որ նկարին սեղմելիս բացվի կայքը։",
   "target": "targets/html/2/m2.html",
   "assets": [
    "ball.svg",
    "car.svg",
    "rocket.svg"
   ],
   "tags": [
    "h1",
    "a",
    "img",
    "p",
    "strong"
   ]
  },
  {
   "id": "m3",
   "t": "Տիեզերքի էջ",
   "x": "Ստեղծիր այս էջը։ Ամեն մոլորակի մասին վերնագիր, նկար, տեքստ և հղում։",
   "target": "targets/html/2/m3.html",
   "assets": [
    "planet.svg",
    "moon.svg",
    "rocket.svg"
   ],
   "tags": [
    "h1",
    "h2",
    "img",
    "p",
    "strong",
    "a",
    "em"
   ]
  },
  {
   "id": "m4",
   "t": "Ուղղիր նկարները",
   "x": "Այս կոդում 5 սխալ կա։ Գտիր և ուղղիր, որ ստացվի ներքևի էջը։",
   "kind": "Գտիր սխալը",
   "code": "<h2>Իմ ընտանի կենդանիները</h1>\n<img scr=\"cat.svg\" alt=\"Կատու\" width=\"150\">\n<img src=\"dog.svg\" alt=Շուն width=\"150\"\n<a href=\"https://www.google.com\">Ավելին<a>\n<img src=\"fish.svg\" alt=\"Ձուկ\" widht=\"150\">",
   "target": "targets/html/2/m4.html",
   "assets": [
    "cat.svg",
    "dog.svg",
    "fish.svg"
   ],
   "tags": [
    "h2",
    "img",
    "a"
   ]
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "6 սխալ",
   "x": "Այս կոդում կա 6 սխալ։ Գրիր այն քո մոտ և ուղղիր բոլորը։",
   "kind": "Գտիր սխալը",
   "code": "<h1>Իմ շունը</h1>\n<img href=\"dog.svg\" alt=\"Շուն\">\n<img src=\"cat.svg\" width=200 height=>\n<a src=\"https://www.google.com\">Որոնում</a>\n<a href=\"https://www.youtube.com\">Տեսանյութեր<a>\n<img src=\"fish.svg\" alt=\"Ձուկ\"></img>\n<a>Հանրագիտարան</a>"
  },
  {
   "id": "x2",
   "t": "Իմ երազանքի ճամփորդությունը",
   "x": "Ստեղծիր էջ այն վայրի մասին, ուր կուզենայիր գնալ։ Գոնե 3 նկար, 2 հղում և `strong`, `em`, `br` թեգեր։",
   "kind": "Ազատ թեմա"
  }
 ]
});

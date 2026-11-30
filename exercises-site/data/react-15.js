CB.add("react", 15, {
 "easy": [
  {
   "id": "e1",
   "t": "find խաղացող",
   "x": "`[{ nick: \"Ace\", lvl: 5 }, { nick: \"Bolt\", lvl: 12 }]`։ `find`-ով գտիր 10-ից բարձր մակարդակով խաղացողի nick-ը։",
   "ex": [
    {
     "out": [
      "Bolt"
     ]
    }
   ]
  },
  {
   "id": "e2",
   "t": "reduce միավորներ",
   "x": "`[10, 25, 5, 60]`։ `reduce`-ով գտիր գումարը և տպիր «Ընդամենը՝ 100»։",
   "ex": [
    {
     "out": [
      "Ընդամենը՝ 100"
     ]
    }
   ]
  },
  {
   "id": "e3",
   "t": "some և every",
   "x": "`[12, 15, 9]` տարիքներ։ Տպիր՝ կա՞ 10-ից փոքր (`some`) և բոլո՞րն են 5-ից մեծ (`every`)։",
   "ex": [
    {
     "out": [
      "true",
      "true"
     ]
    }
   ]
  },
  {
   "id": "e4",
   "t": "Optional chaining",
   "x": "`const pet = { name: \"Մուրկա\" }`։ Տպիր `pet.owner?.name` և `pet?.name`։",
   "ex": [
    {
     "out": [
      "undefined",
      "Մուրկա"
     ]
    }
   ]
  },
  {
   "id": "e5",
   "t": "JSX հաշվարկ",
   "x": "`const apples = 7`, `const kids = 2`։ Ցույց տուր «Ամեն երեխային՝ 3 խնձոր, մնաց 1» (`Math.floor`, `%`)։",
   "target": "targets/react/15/e5.html"
  },
  {
   "id": "e6",
   "t": "Prompt-ով տարիք",
   "x": "Հարցրու տարիքը `prompt`-ով և ցույց տուր «Հաջորդ տարի կլինես 12»։",
   "ex": [
    {
     "in": [
      "11"
     ],
     "out": [
      "Հաջորդ տարի կլինես 12"
     ]
    }
   ],
   "target": "targets/react/15/e6.html"
  },
  {
   "id": "e7",
   "t": "Կլոր ավատար",
   "x": "Կլոր նկար (`avatar-green.svg`) կանաչ շրջանակով, inline style-ով։",
   "target": "targets/react/15/e7.html",
   "assets": [
    "avatar-green.svg"
   ]
  },
  {
   "id": "e8",
   "t": "Կոմպոնենտներից էջ",
   "x": "`Title`, `Picture`, `Text` կոմպոնենտներից հավաքիր «Իմ կատուն» էջը։",
   "target": "targets/react/15/e8.html",
   "assets": [
    "cat.svg"
   ]
  },
  {
   "id": "e9",
   "t": "Props գույնով կոճակ",
   "x": "`ColorButton({ color, text })`։ Ստեղծիր կարմիր «Ջնջել» և կանաչ «Պահել»։",
   "target": "targets/react/15/e9.html"
  },
  {
   "id": "e10",
   "t": "Props-ով պայման",
   "x": "`Grade({ score })`՝ «Գերազանց 🏅» (≥ 90), «Լավ 👍» (≥ 60), այլապես՝ «Փորձիր նորից 💪»։",
   "target": "targets/react/15/e10.html"
  },
  {
   "id": "e11",
   "t": "Մեծացրու և փոքրացրու",
   "x": "Քառակուսի, որի չափը state-ում է (100)։ «+» և «−» կոճակներ 20px-ով, բայց ոչ 20-ից փոքր։",
   "target": "targets/react/15/e11.html"
  },
  {
   "id": "e12",
   "t": "Օբյեկտի state",
   "x": "State `{ hp: 100, coins: 0 }`։ «⚔️ Կռիվ» կոճակը `hp`-ից հանում է 10, «💰 Գտնել»-ը `coins`-ին ավելացնում 5։",
   "target": "targets/react/15/e12.html"
  },
  {
   "id": "e13",
   "t": "Օբյեկտների ցուցակ",
   "x": "`books` (id, title, pages)։ Ցույց տուր «📖 Փոքրիկ իշխանը — 96 էջ»։",
   "target": "targets/react/15/e13.html"
  },
  {
   "id": "e14",
   "t": "Դատարկ է թե ոչ",
   "x": "State զանգված (դատարկ)։ Եթե դատարկ է՝ «Զամբյուղը դատարկ է 🛒», իսկ կոճակով ավելացնելուց հետո՝ ապրանքների քանակը։",
   "target": "targets/react/15/e14.html"
  },
  {
   "id": "e15",
   "t": "Event e.target",
   "x": "3 նկար։ Սեղմածի `alt`-ը ցույց տուր «Ընտրեցիր՝ շուն» (`e.target.alt`)։",
   "target": "targets/react/15/e15.html",
   "assets": [
    "cat.svg",
    "dog.svg",
    "fish.svg"
   ]
  },
  {
   "id": "e16",
   "t": "Enter-ով ավելացում",
   "x": "Input, որում Enter սեղմելիս գրածը ավելանում է ցուցակին և input-ը մաքրվում է։",
   "target": "targets/react/15/e16.html"
  },
  {
   "id": "e17",
   "t": "Effect կախվածությամբ",
   "x": "Input անվան համար։ Ամեն փոփոխությունից հետո էջի վերնագիրը՝ «✍️ Աննա»։",
   "target": "targets/react/15/e17.html"
  },
  {
   "id": "e18",
   "t": "Ինտերվալ գույներ",
   "x": "Ամեն վայրկյան ֆոնը փոխվում է հաջորդ գույնով՝ red → orange → yellow → (նորից)։",
   "target": "targets/react/15/e18.html"
  },
  {
   "id": "e19",
   "t": "Select էմոջի",
   "x": "`select` 3 եղանակով (☀️ 🌧️ ❄️)։ Ընտրածը ցույց տուր մեծ, և ֆոնը փոխիր։",
   "target": "targets/react/15/e19.html"
  },
  {
   "id": "e20",
   "t": "useParams",
   "x": "Route `/color/:name`։ Էջը ներկվում է URL-ի գույնով։ Հղումներ red, green, blue։",
   "target": "targets/react/15/e20.html"
  },
  {
   "id": "e21",
   "t": "Context լեզու",
   "x": "`LangContext` «hy»։ `Hello` կոմպոնենտը ցույց է տալիս «Բարև» (hy) կամ «Hello» (en)։",
   "target": "targets/react/15/e21.html"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Պոկեմոնների ցուցակ",
   "x": "`https://pokeapi.co/api/v2/pokemon?limit=5`։ Ցույց տուր անունները (`results`) և որոնման input, որը ֆիլտրում է դրանք։",
   "target": "targets/react/15/m1.html"
  },
  {
   "id": "m2",
   "t": "Քվիզ",
   "x": "3 հարց (օբյեկտների զանգված՝ հարց, 3 պատասխան, ճիշտը)։ Պատասխանի կոճակները `map`-ով։ Սեղմելիս հաջորդ հարցը, վերջում՝ «Հաշիվ՝ 2 / 3»։",
   "target": "targets/react/15/m2.html"
  },
  {
   "id": "m3",
   "t": "Router + API",
   "x": "`/` էջում օգտատերերի ցուցակ API-ից (`/users`), իսկ `/user/:id` էջում՝ մեկ օգտատիրոջ էլ. փոստը (`/users/:id`)։",
   "target": "targets/react/15/m3.html"
  },
  {
   "id": "m4",
   "t": "Գաղտնաբառի ուժը",
   "x": "Input գաղտնաբառի համար և գիծ (պրոգրես), որը ցույց է տալիս ուժը՝ երկարություն ≥ 8 (+1), թիվ կա (+1), մեծատառ կա (+1)։ «Թույլ/Միջին/Ուժեղ»։",
   "target": "targets/react/15/m4.html"
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Ամեն ինչ խառն է",
   "x": "Այս ժամաչափը չի աշխատում։ Գտիր 4 սխալը։",
   "kind": "Գտիր սխալը",
   "code": "import { useState, useEffect } from \"react\";\n\nexport default function App() {\n  const [left, setLeft] = useState(5);\n  useEffect(() => {\n    setTimeout(() => setLeft(left - 1), 1000);\n  });\n  return (\n    <div>\n      <h1>{left === 0 ? \"🔔\" : left}</h1>\n      <button onclick={setLeft(5)}>↺</button>\n    </div>\n  );\n}",
   "target": "targets/react/15/x1.html"
  },
  {
   "id": "x2",
   "t": "Ի՞նչ կերևա ցուցակում",
   "x": "Կոճակին սեղմում ենք 1 անգամ։ Ի՞նչ կերևա։",
   "kind": "Գուշակիր արդյունքը",
   "code": "import { useState } from \"react\";\n\nexport default function App() {\n  const [nums, setNums] = useState([1, 2, 3]);\n  const go = () => setNums(nums.map((n) => n * n).filter((n) => n > 1));\n  return (\n    <div>\n      <button onClick={go}>Go</button>\n      <p>{nums.join(\" + \")} = {nums.reduce((a, b) => a + b, 0)}</p>\n    </div>\n  );\n}"
  },
  {
   "id": "x3",
   "t": "Ձուկ բռնիր",
   "x": "🎣 խաղ՝ ամեն 1.5 վայրկյան ձուկը (🐟 կամ 🐠 կամ 👢) փոխվում է։ «Բռնել» կոճակ՝ ձկան համար +1, կոշիկի համար −1։ 30 վայրկյան, հետո արդյունք։",
   "kind": "Մինի խաղ",
   "target": "targets/react/15/x3.html"
  },
  {
   "id": "x4",
   "t": "Մեծ մրցույթ",
   "x": "Ո՞վ ամենաարագը կստեղծի «Եղանակ 3 քաղաքում»՝ քաղաքի կոճակներ (Երևան, Գյումրի, Վանաձոր), կոորդինատներով fetch open-meteo-ից, loading և ջերմաստիճան էմոջիով։",
   "kind": "Արագության մրցույթ",
   "minutes": 15,
   "target": "targets/react/15/x4.html"
  },
  {
   "id": "x5",
   "t": "Ազատ նախագիծ",
   "x": "Ստեղծիր «Ֆլեշ քարտեր» սովորելու համար՝ բառ/թարգմանություն, շրջել սեղմելով, «Գիտեմ / Չգիտեմ» կոճակներ, պրոգրես և արդյունք վերջում։",
   "kind": "Ազատ թեմա"
  }
 ]
});

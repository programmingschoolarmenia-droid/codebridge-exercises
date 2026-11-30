CB.add("react", 16, {
 "easy": [
  {
   "id": "e1",
   "t": "Լռելյայն պարամետր",
   "x": "`const power = (n, p = 2) => n ** p`։ Տպիր `power(5)` և `power(2, 10)`։",
   "ex": [
    {
     "out": [
      "25",
      "1024"
     ]
    }
   ]
  },
  {
   "id": "e2",
   "t": "map օբյեկտներից",
   "x": "`[{ city: \"Երևան\", t: 30 }, { city: \"Գյումրի\", t: 22 }]`։ `map`-ով ստացիր `[\"Երևան 30°\", \"Գյումրի 22°\"]`։",
   "ex": [
    {
     "out": [
      "[\"Երևան 30°\", \"Գյումրի 22°\"]"
     ]
    }
   ]
  },
  {
   "id": "e3",
   "t": "Spread օբյեկտներ միացնել",
   "x": "`const a = { name: \"Մարի\" }`, `const b = { age: 10, city: \"Երևան\" }`։ Միացրու մեկ օբյեկտում։",
   "ex": [
    {
     "out": [
      "{name: \"Մարի\", age: 10, city: \"Երևան\"}"
     ]
    }
   ]
  },
  {
   "id": "e4",
   "t": "JSX պայման &&",
   "x": "`const unread = 3`։ Ցույց տուր «📩 3 նոր նամակ» միայն եթե `unread > 0`։",
   "target": "targets/react/16/e4.html"
  },
  {
   "id": "e5",
   "t": "Inline style օբյեկտը փոփոխականում",
   "x": "`const card = { padding: \"20px\", background: \"lavender\", borderRadius: \"12px\" }`։ Տուր այն `div`-ին `style={card}`։",
   "target": "targets/react/16/e5.html"
  },
  {
   "id": "e6",
   "t": "Prompt և պայման",
   "x": "Հարցրու գաղտնաբառը։ «react123»-ի դեպքում՝ «🔓 Բաց է», հակառակ դեպքում՝ «🔒 Փակ է»։",
   "ex": [
    {
     "in": [
      "react123"
     ],
     "out": [
      "🔓 Բաց է"
     ]
    },
    {
     "in": [
      "1111"
     ],
     "out": [
      "🔒 Փակ է"
     ]
    }
   ],
   "target": "targets/react/16/e6.html"
  },
  {
   "id": "e7",
   "t": "Կոմպոնենտ ներսում կոմպոնենտ",
   "x": "`Wheel` (⚙️) և `Bike`, որը 2 անիվ ունի մեջտեղում 🚲։",
   "target": "targets/react/16/e7.html"
  },
  {
   "id": "e8",
   "t": "Props թիվ և բազմապատկում",
   "x": "`Table({ n })` ցույց է տալիս n-ի բազմապատկման առաջին 5 տողը (`[1, 2, 3, 4, 5].map`)։",
   "target": "targets/react/16/e8.html"
  },
  {
   "id": "e9",
   "t": "Children և վերնագիր",
   "x": "`Panel({ title, children })`։ Վերնագիրը թավ, children-ը տակը։ Ստեղծիր 2 պանել։",
   "target": "targets/react/16/e9.html"
  },
  {
   "id": "e10",
   "t": "Toggle թեմա",
   "x": "Կոճակ, որ ֆոնը փոխում է 3 թեմայի միջև՝ սպիտակ → սև → կապույտ → սպիտակ։",
   "target": "targets/react/16/e10.html"
  },
  {
   "id": "e11",
   "t": "Ջնջիր ըստ id-ի",
   "x": "Նամակների ցուցակ (id, տեքստ)։ Ամեն նամակի կողքին 🗑️, որ `filter`-ով ջնջում է։",
   "target": "targets/react/16/e11.html"
  },
  {
   "id": "e12",
   "t": "Hover նկար",
   "x": "Նկար, որը մկնիկը վրան տանելիս փոխվում է `sun.svg` → `moon.svg`։",
   "target": "targets/react/16/e12.html",
   "assets": [
    "moon.svg",
    "sun.svg"
   ]
  },
  {
   "id": "e13",
   "t": "Ստեղն պատուհանում",
   "x": "`useEffect`-ով լսիր `keydown`-ը։ «r» ստեղնը ֆոնը դարձնում է կարմիր, «b»-ն՝ կապույտ։",
   "target": "targets/react/16/e13.html"
  },
  {
   "id": "e14",
   "t": "Հետհաշվարկ 5-ից",
   "x": "5-ից 0 հետհաշվարկ, որից հետո «🎆»։",
   "target": "targets/react/16/e14.html"
  },
  {
   "id": "e15",
   "t": "Checkbox ցուցակ",
   "x": "3 checkbox (HTML, CSS, JS)։ Տակը՝ «Գիտեմ՝ HTML, JS»։",
   "target": "targets/react/16/e15.html"
  },
  {
   "id": "e16",
   "t": "Ֆորմայի ստուգում",
   "x": "Էլ. փոստի input։ Ուղարկելիս, եթե չկա «@»՝ կարմիր «Սխալ փոստ», հակառակ դեպքում՝ կանաչ «✅ Բաժանորդագրվեցիր»։",
   "target": "targets/react/16/e16.html"
  },
  {
   "id": "e17",
   "t": "NavLink ակտիվ",
   "x": "2 էջ NavLink-ով։ Ակտիվը ընդգծված (`textDecoration: \"underline\"`), մյուսը՝ ոչ։",
   "target": "targets/react/16/e17.html"
  },
  {
   "id": "e18",
   "t": "Fetch կոճակով կատակ",
   "x": "«😂 Կատակ» կոճակ՝ `https://official-joke-api.appspot.com/random_joke`։ Ցույց տուր `setup` և `punchline`։",
   "target": "targets/react/16/e18.html"
  },
  {
   "id": "e19",
   "t": "useRef scroll",
   "x": "Կոճակ «⬆ Վերև», որը `ref`-ով բարձրանում է էջի վերնագրին։",
   "target": "targets/react/16/e19.html"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Աստղային գնահատում ֆիլմերի համար",
   "x": "`Movie({ title })` կոմպոնենտ իր `rating` state-ով և 5 աստղ-կոճակով։ `App`-ում՝ 3 ֆիլմ, ամեն մեկը իր գնահատականով։",
   "target": "targets/react/16/m1.html"
  },
  {
   "id": "m2",
   "t": "Context + state զամբյուղ",
   "x": "`CartContext`։ `Shop`-ում 3 ապրանք «+» կոճակով, `Cart`-ում ցուցակը և ընդհանուր գինը։ Ոչ մի props։",
   "target": "targets/react/16/m2.html"
  },
  {
   "id": "m3",
   "t": "Լուսանկարների ալբոմ API-ից",
   "x": "`https://jsonplaceholder.typicode.com/albums/1/photos`։ Ցույց տուր առաջին 6-ի վերնագրերը (`slice(0, 6)`) և «Ցույց տալ բոլորը» կոճակ։",
   "target": "targets/react/16/m3.html"
  },
  {
   "id": "m4",
   "t": "Նշումների հավելված",
   "x": "Նշումներ՝ վերնագիր + տեքստ ֆորմայով։ Ամեն նշում քարտ է՝ ❌ ջնջումով։ Վերևում որոնում, որը ֆիլտրում է վերնագրով։",
   "target": "targets/react/16/m4.html"
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Երկու սխալ effect-ում և մեկը router-ում",
   "x": "Էջը չի բացվում, ժամացույցը չի կանգնում։ Գտիր 3 սխալը։",
   "kind": "Գտիր սխալը",
   "code": "import { useState, useEffect } from \"react\";\nimport { BrowserRouter, Routes, Route } from \"react-router-dom\";\n\nfunction Clock() {\n  const [t, setT] = useState(0);\n  useEffect(() => {\n    setInterval(() => setT((x) => x + 1), 1000);\n  }, []);\n  return <h1>{t}</h1>;\n}\n\nexport default function App() {\n  return (\n    <Routes>\n      <Route path=\"/\" element={Clock} />\n    </Routes>\n  );\n}",
   "target": "targets/react/16/x1.html"
  },
  {
   "id": "x2",
   "t": "Props, state, թե context",
   "x": "Կոճակին սեղմում ենք 2 անգամ։ Ի՞նչ կգրվի երեք `p`-երում։",
   "kind": "Գուշակիր արդյունքը",
   "code": "import { useState, createContext, useContext } from \"react\";\n\nconst Ctx = createContext(0);\n\nfunction A({ n }) {\n  return <p>A: {n}</p>;\n}\n\nfunction B() {\n  const n = useContext(Ctx);\n  return <p>B: {n}</p>;\n}\n\nfunction C() {\n  const [n, setN] = useState(10);\n  return <p>C: {n}</p>;\n}\n\nexport default function App() {\n  const [n, setN] = useState(1);\n  return (\n    <div>\n      <button onClick={() => setN(n + n)}>×2</button>\n      <A n={n} />\n      <B />\n      <Ctx.Provider value={n * 10}>\n        <C />\n      </Ctx.Provider>\n    </div>\n  );\n}"
  },
  {
   "id": "x3",
   "t": "Տիկ-տակ-տո",
   "x": "3×3 ցանց (`map`)։ X և O հերթով։ Լցված վանդակին նորից սեղմել չի կարելի։ Վերևում՝ «Հերթը՝ X» և «Նորից» կոճակ։",
   "kind": "Մինի խաղ",
   "target": "targets/react/16/x3.html"
  },
  {
   "id": "x4",
   "t": "Վերջնական մրցույթ",
   "x": "Ո՞վ ամենաարագը կստեղծի «Մինի Instagram»՝ 2 էջ (Լրահոս, Պրոֆիլ) router-ով, գրառումներ (նկար + ❤️ հաշվիչ), նոր գրառման ֆորմա և `ThemeContext` մութ ռեժիմով։",
   "kind": "Արագության մրցույթ",
   "minutes": 20,
   "target": "targets/react/16/x4.html",
   "assets": [
    "mountain.svg",
    "sea.svg"
   ]
  },
  {
   "id": "x5",
   "t": "Իմ վերջնական նախագիծը",
   "x": "Ստեղծիր քո սեփական React հավելվածը, որտեղ կա ամեն ինչ, ինչ սովորել ես՝ կոմպոնենտներ, props, state, ցուցակներ, event-ներ, useEffect, input-ներ, router, API և context։ Ներկայացրու այն դասարանին։",
   "kind": "Ազատ թեմա"
  }
 ]
});

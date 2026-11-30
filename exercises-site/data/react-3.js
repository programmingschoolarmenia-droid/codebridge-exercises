CB.add("react", 3, {
 "easy": [
  {
   "id": "e1",
   "t": "Իմ անունը h1-ում",
   "x": "`App`-ը թող վերադարձնի `<h1>` քո անունով։",
   "target": "targets/react/3/e1.html"
  },
  {
   "id": "e2",
   "t": "Անուն և տարիք",
   "x": "Ստեղծիր `const name = \"Աննա\"` և `const age = 15`։ `{}`-ով ցույց տուր `<p>Ես Աննան եմ, 15 տարեկան</p>`։",
   "target": "targets/react/3/e2.html"
  },
  {
   "id": "e3",
   "t": "Հաշվիր JSX-ում",
   "x": "`<p>`-ի մեջ գրիր `{5 + 10}` և տես, որ էկրանին 15 է։",
   "target": "targets/react/3/e3.html"
  },
  {
   "id": "e4",
   "t": "Մեծատառ հոբբի",
   "x": "`const hobby = \"football\"`։ Ցույց տուր `<h2>`-ում մեծատառերով՝ `{hobby.toUpperCase()}`։",
   "target": "targets/react/3/e4.html"
  },
  {
   "id": "e5",
   "t": "Fragment",
   "x": "Վերադարձրու երեք `<h1>` կողք կողքի՝ առանց `div`-ի, `<> </>`-ի մեջ։",
   "target": "targets/react/3/e5.html"
  },
  {
   "id": "e6",
   "t": "Նկարը փոփոխականից",
   "x": "`const imageURL = \"/cat.svg\"`։ Տեղադրիր այն `<img src={imageURL} />`-ի մեջ (`cat.svg`-ը դիր `public`-ում)։",
   "target": "targets/react/3/e6.html",
   "assets": [
    "cat.svg"
   ]
  },
  {
   "id": "e7",
   "t": "Առցանց թե անցանց",
   "x": "`const isOnline = true`։ `{isOnline ? \"Առցանց\" : \"Անցանց\"}`-ով ցույց տուր կարգավիճակը։",
   "target": "targets/react/3/e7.html"
  },
  {
   "id": "e8",
   "t": "class-ից className",
   "x": "Ստեղծիր `<ul>` 3 `<li>`-ով։ Ամեն `li`-ին տուր `className=\"food\"` և `App.css`-ում `.food`-ը դարձրու կանաչ։",
   "target": "targets/react/3/e8.html"
  },
  {
   "id": "e9",
   "t": "Մեկնաբանություն JSX-ում",
   "x": "`<h1>`-ից հետո `{/* սա մեկնաբանություն է */}` ավելացրու և `<p>` «Մեկնաբանությունը չի երևում»։",
   "target": "targets/react/3/e9.html"
  },
  {
   "id": "e10",
   "t": "Կարմիր տեքստ",
   "x": "Տեքստը դարձրու կարմիր inline style-ով՝ `style={{ color: \"red\" }}`։",
   "target": "targets/react/3/e10.html"
  },
  {
   "id": "e11",
   "t": "fontSize",
   "x": "`<h2>` «Մեծ տեքստ»՝ `fontSize: \"30px\"`։",
   "target": "targets/react/3/e11.html"
  },
  {
   "id": "e12",
   "t": "Կանաչ քառակուսի",
   "x": "`div` 100×100 կանաչ ֆոնով (`backgroundColor`)։",
   "target": "targets/react/3/e12.html"
  },
  {
   "id": "e13",
   "t": "Գույնը փոփոխականից",
   "x": "`const favoriteColor = \"purple\"`։ Տեքստի ֆոնը դարձրու այդ գույնը՝ `style={{ background: favoriteColor }}`։",
   "target": "targets/react/3/e13.html"
  },
  {
   "id": "e14",
   "t": "Կլոր կոճակ",
   "x": "Կապույտ կոճակ՝ `borderRadius: \"10px\"`, սպիտակ տեքստ։",
   "target": "targets/react/3/e14.html"
  },
  {
   "id": "e15",
   "t": "Մութ թե լուսավոր",
   "x": "`const isDark = true`։ `div`-ի ֆոնը թող լինի սև (true) կամ սպիտակ (false), տեքստը՝ հակառակը։",
   "target": "targets/react/3/e15.html"
  },
  {
   "id": "e16",
   "t": "Ոսկե շրջանակով նկար",
   "x": "`<img>`՝ `border: \"5px solid gold\"` և `padding: \"10px\"`։",
   "target": "targets/react/3/e16.html",
   "assets": [
    "star.svg"
   ]
  },
  {
   "id": "e17",
   "t": "Զանգվածի առաջինը",
   "x": "`const consoles = [\"PS5\", \"Xbox\", \"Switch\"]`։ `<h2>`-ում ցույց տուր առաջինը։",
   "target": "targets/react/3/e17.html"
  },
  {
   "id": "e18",
   "t": "Օբյեկտից տեքստ",
   "x": "`const user = { username: \"gamer123\", level: 50 }`։ Ցույց տուր «Օգտատեր gamer123, Մակարդակ՝ 50»։",
   "target": "targets/react/3/e18.html"
  },
  {
   "id": "e19",
   "t": "Մեծագույնը",
   "x": "`a = 20`, `b = 30`։ `{Math.max(a, b)}`-ով ցույց տուր մեծը։",
   "target": "targets/react/3/e19.html"
  },
  {
   "id": "e20",
   "t": "Միայն եթե կա",
   "x": "`const text = \"Նոր նամակ\"`։ `{text && <p>{text}</p>}`-ով ցույց տուր պարբերությունը միայն եթե տեքստը դատարկ չէ։",
   "target": "targets/react/3/e20.html"
  },
  {
   "id": "e21",
   "t": "Գին դրամով",
   "x": "`const price = 1000`։ Ցույց տուր «1000 դրամ», իսկ կողքին զեղչը՝ `const discount = 20` → «-20%»։",
   "target": "targets/react/3/e21.html"
  },
  {
   "id": "e22",
   "t": "Լամպ",
   "x": "`const lightOn = false`։ Ցույց տուր 💡 (true) կամ 🌑 (false)՝ `font-size` 80px։",
   "target": "targets/react/3/e22.html"
  },
  {
   "id": "e23",
   "t": "Placeholder փոփոխականից",
   "x": "`const hint = \"Գրիր անունդ\"`։ Ստեղծիր `<input placeholder={hint} />`։",
   "target": "targets/react/3/e23.html"
  },
  {
   "id": "e24",
   "t": "Բարև, անուն",
   "x": "`App`-ի մեջ `const name = prompt(\"Անունդ\")` և ցույց տուր `<h1>Բարև, {name}</h1>`։",
   "ex": [
    {
     "in": [
      "Լիլիթ"
     ],
     "out": [
      "Բարև, Լիլիթ"
     ]
    }
   ],
   "target": "targets/react/3/e24.html"
  },
  {
   "id": "e25",
   "t": "Գումարը JSX-ում",
   "x": "Հարցրու 2 թիվ (`Number(prompt())`) և ցույց տուր `<p>Գումարը՝ 12</p>`։",
   "ex": [
    {
     "in": [
      "5",
      "7"
     ],
     "out": [
      "Գումարը՝ 12"
     ]
    }
   ],
   "target": "targets/react/3/e25.html"
  },
  {
   "id": "e26",
   "t": "Բառի երկարությունը",
   "x": "Հարցրու բառ և ցույց տուր `<p>Երկարությունը՝ {word.length}</p>`։",
   "ex": [
    {
     "in": [
      "ծիածան"
     ],
     "out": [
      "Երկարությունը՝ 6"
     ]
    }
   ],
   "target": "targets/react/3/e26.html"
  },
  {
   "id": "e27",
   "t": "Առաջին և վերջին տառը",
   "x": "Հարցրու բառ։ Ցույց տուր առաջին `{word[0]}` և վերջին տառը։",
   "ex": [
    {
     "in": [
      "գիրք"
     ],
     "out": [
      "գ ... ք"
     ]
    }
   ],
   "target": "targets/react/3/e27.html"
  },
  {
   "id": "e28",
   "t": "Զույգ թե կենտ",
   "x": "Հարցրու թիվ։ Տերնարով ցույց տուր «Զույգ» կամ «Կենտ»։",
   "ex": [
    {
     "in": [
      "8"
     ],
     "out": [
      "Զույգ"
     ]
    },
    {
     "in": [
      "7"
     ],
     "out": [
      "Կենտ"
     ]
    }
   ],
   "target": "targets/react/3/e28.html"
  },
  {
   "id": "e29",
   "t": "Ադմին թե օգտատեր",
   "x": "Հարցրու օգտանուն։ Եթե «admin» է՝ `<h1>Բարի գալուստ, Ադմին</h1>`, հակառակ դեպքում՝ «Բարի գալուստ, Օգտատեր»։",
   "ex": [
    {
     "in": [
      "admin"
     ],
     "out": [
      "Բարի գալուստ, Ադմին"
     ]
    },
    {
     "in": [
      "ani"
     ],
     "out": [
      "Բարի գալուստ, Օգտատեր"
     ]
    }
   ],
   "target": "targets/react/3/e29.html"
  },
  {
   "id": "e30",
   "t": "Լրացրու JSX-ը",
   "x": "Լրացրու `___`-ները, որ էկրանին լինի կապույտ «Բարև, Մարի»։",
   "kind": "Լրացրու բացերը",
   "code": "export default function App() {\n  const name = \"Մարի\";\n  return <h1 ___={{ ___: \"blue\" }}>Բարև, ___</h1>;\n}",
   "target": "targets/react/3/e30.html"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Պրոֆիլի քարտ",
   "x": "`div` քարտ՝ նկար (`avatar-b.svg`), `<h2>` անուն և «Գրել նամակ» կոճակ։ Ամեն ինչ կենտրոնում, շրջանակով, inline style-ով։",
   "target": "targets/react/3/m1.html",
   "assets": [
    "avatar-b.svg"
   ]
  },
  {
   "id": "m2",
   "t": "Թվային ժամացույց",
   "x": "`const hours = 14` և `const minutes = 5`։ Ցույց տուր «14:05» մեծ տառերով։ Րոպեն միշտ երկու թվանշանով (`minutes < 10 ? \"0\" + minutes : minutes`)։",
   "target": "targets/react/3/m2.html"
  },
  {
   "id": "m3",
   "t": "Ծանուցման նշան",
   "x": "🔔 և կողքին կարմիր կլոր, որի մեջ `const alertsCount = 5`։ Եթե 0 է, կլորը չերևա (`&&`)։",
   "target": "targets/react/3/m3.html"
  },
  {
   "id": "m4",
   "t": "Պրոգրես բար",
   "x": "Գորշ երկար `div`, ներսում կապույտ `div`։ `const percent = 70`, կապույտի լայնությունը՝ `percent` տոկոս (template literal-ով `%` ավելացրու)։ Վրան գրիր «70%»։",
   "target": "targets/react/3/m4.html"
  },
  {
   "id": "m5",
   "t": "Մարտկոց",
   "x": "`const battery = 15`։ Ցույց տուր «🔋 15%»։ Եթե 20-ից ցածր է՝ կարմիր, հակառակ դեպքում՝ կանաչ։",
   "target": "targets/react/3/m5.html"
  },
  {
   "id": "m6",
   "t": "Աստղային գնահատական",
   "x": "`const rating = 4`։ Ցույց տուր 4 հատ ⭐ և 1 հատ ☆ (`\"⭐\".repeat(rating)`)։",
   "target": "targets/react/3/m6.html"
  },
  {
   "id": "m7",
   "t": "Երգի նվագարկիչ",
   "x": "Երգի անուն, հեղինակ և երեք կոճակ ⏪ ▶️ ⏩։ Մեջտեղի կոճակը մեծ ու կլոր լինի, մյուսները՝ փոքր։",
   "target": "targets/react/3/m7.html"
  },
  {
   "id": "m8",
   "t": "Տարիքային կատեգորիա",
   "x": "Հարցրու տարիք։ Ցույց տուր «Երեխա» (մինչև 12), «Դեռահաս» (13–17) կամ «Չափահաս»՝ JSX-ից առաջ `let`-ով և `if`-ով որոշելով։",
   "ex": [
    {
     "in": [
      "9"
     ],
     "out": [
      "Երեխա"
     ]
    },
    {
     "in": [
      "15"
     ],
     "out": [
      "Դեռահաս"
     ]
    },
    {
     "in": [
      "30"
     ],
     "out": [
      "Չափահաս"
     ]
    }
   ],
   "target": "targets/react/3/m8.html"
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Ի՞նչ կերևա էջում",
   "x": "Առանց աշխատեցնելու ասա՝ ինչ կերևա։",
   "kind": "Գուշակիր արդյունքը",
   "code": "export default function App() {\n  const items = 0;\n  const isNew = false;\n  return (\n    <div>\n      <p>{items && \"Զամբյուղում ապրանք կա\"}</p>\n      <p>{isNew && \"Նոր է\"}</p>\n      <p>{2 + \"2\"}</p>\n    </div>\n  );\n}"
  },
  {
   "id": "x2",
   "t": "JSX-ը HTML չէ",
   "x": "Այս կոդը HTML-ից է պատճենված։ Գտիր 5 սխալը, որ աշխատի React-ում։",
   "kind": "Գտիր սխալը",
   "code": "export default function App() {\n  return (\n    <div class=\"card\">\n      <img src=\"/dog.svg\">\n      <h2 style=\"color: red\">Բոբիկ</h2>\n      <p>Տարիք՝ age</p><br>\n    </div>\n  );\n}",
   "target": "targets/react/3/x2.html",
   "assets": [
    "dog.svg"
   ]
  },
  {
   "id": "x3",
   "t": "Ինչ հագնել",
   "x": "Հարցրու ջերմաստիճանը։ Ցույց տուր մեծ էմոջի և խորհուրդ՝ 25-ից բարձր 😎 «Շորտ», 10–25 🧥 «Բաճկոն», ցածր 🧣 «Շարֆ ու գլխարկ»։ Ֆոնի գույնն էլ փոխվի։",
   "kind": "Մինի խաղ",
   "ex": [
    {
     "in": [
      "30"
     ],
     "out": [
      "😎 Շորտ"
     ]
    }
   ],
   "target": "targets/react/3/x3.html"
  },
  {
   "id": "x4",
   "t": "Արագ քարտ",
   "x": "Ո՞վ ամենաարագը կստեղծի ֆիլմի քարտ՝ `const movie = { title: \"Լեռների արքան\", year: 2019, rating: 8 }`։ Անուն, տարի և վարկանիշ ⭐-ով, ոճավորված inline style-ով։",
   "kind": "Արագության մրցույթ",
   "minutes": 8,
   "target": "targets/react/3/x4.html"
  },
  {
   "id": "x5",
   "t": "Իմ գովազդը",
   "x": "Ստեղծիր գովազդային պաստառ քո հորինած ապրանքի համար՝ փոփոխականներ, `{}`, տերնար, inline style և `App.css`։ Որքան գեղեցիկ, այնքան լավ։",
   "kind": "Ազատ թեմա"
  }
 ]
});

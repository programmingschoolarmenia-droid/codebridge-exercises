CB.add("react", 5, {
 "easy": [
  {
   "id": "e1",
   "t": "Greeting",
   "x": "`Greeting` կոմպոնենտը ստանում է `name` prop և ցույց տալիս «Բարև, {name}!»։ `App`-ում՝ `<Greeting name=\"Աննա\" />` և `<Greeting name=\"Դավիթ\" />`։",
   "target": "targets/react/5/e1.html"
  },
  {
   "id": "e2",
   "t": "Destructuring props",
   "x": "Նույնը գրիր `function Greeting({ name })` ձևով։ Օգտագործիր 3 անունով։",
   "target": "targets/react/5/e2.html"
  },
  {
   "id": "e3",
   "t": "Ապրանք",
   "x": "`Product` ստանում է `title` և `price`։ Ցույց տուր «Գնդակ — 3000 դրամ»։ Օգտագործիր 2 ապրանքով։",
   "target": "targets/react/5/e3.html"
  },
  {
   "id": "e4",
   "t": "Ավատար",
   "x": "`Avatar` ստանում է `src` և ցույց է տալիս կլոր նկար։ Օգտագործիր `avatar-a.svg` և `avatar-b.svg`-ով։",
   "target": "targets/react/5/e4.html",
   "assets": [
    "avatar-a.svg",
    "avatar-b.svg"
   ]
  },
  {
   "id": "e5",
   "t": "Գունավոր տուփ",
   "x": "`ColorBox` ստանում է `color` և ցույց է տալիս 80×80 քառակուսի այդ գույնով։ Ստեղծիր կարմիր, կանաչ, կապույտ։",
   "target": "targets/react/5/e5.html"
  },
  {
   "id": "e6",
   "t": "Կոճակի պիտակ",
   "x": "`Button` ստանում է `label` և ցույց տալիս կոճակ այդ տեքստով։ Ստեղծիր «Մուտք», «Գրանցում», «Ելք»։",
   "target": "targets/react/5/e6.html"
  },
  {
   "id": "e7",
   "t": "Կենդանու ձայնը",
   "x": "`Animal` ստանում է `type` և `sound`։ Ցույց տուր «Շունն ասում է Հաֆ»։ Ստեղծիր 3 կենդանի։",
   "target": "targets/react/5/e7.html"
  },
  {
   "id": "e8",
   "t": "Ֆիլմ",
   "x": "`Movie` ստանում է `title`, `year`, `rating`։ Ցույց տուր քարտով։",
   "target": "targets/react/5/e8.html"
  },
  {
   "id": "e9",
   "t": "Թիվ որպես prop",
   "x": "`Square` ստանում է `n` թիվ (`n={4}`) և ցույց տալիս «4² = 16»։",
   "target": "targets/react/5/e9.html"
  },
  {
   "id": "e10",
   "t": "Լայնություն և բարձրություն",
   "x": "`Box` ստանում է `width` և `height` (թվեր) և ցույց տալիս նարնջագույն ուղղանկյուն։",
   "target": "targets/react/5/e10.html"
  },
  {
   "id": "e11",
   "t": "Տառաչափ prop-ով",
   "x": "`SizedText` ստանում է `size` և `text`։ Ցույց տուր նույն բառը 3 չափով (14, 24, 40)։",
   "target": "targets/react/5/e11.html"
  },
  {
   "id": "e12",
   "t": "Ամբողջական անուն",
   "x": "`FullName` ստանում է `firstName` և `lastName` և ցույց տալիս դրանք միասին։",
   "target": "targets/react/5/e12.html"
  },
  {
   "id": "e13",
   "t": "Զույգ թե կենտ prop",
   "x": "`EvenOdd` ստանում է `number` և ցույց տալիս «8 — զույգ» կամ «7 — կենտ»։",
   "target": "targets/react/5/e13.html"
  },
  {
   "id": "e14",
   "t": "Տարիքը տարեթվից",
   "x": "`Age` ստանում է `birthYear` և ցույց տալիս տարիքը (`2026 - birthYear`)։",
   "target": "targets/react/5/e14.html"
  },
  {
   "id": "e15",
   "t": "Առցանց կարգավիճակ",
   "x": "`Status` ստանում է `online` (true/false) և ցույց տալիս 🟢 «Առցանց» կամ 🔴 «Անցանց»։",
   "target": "targets/react/5/e15.html"
  },
  {
   "id": "e16",
   "t": "Պահեստում կա՞",
   "x": "`Stock` ստանում է `quantity`։ 0-ից մեծ՝ «Առկա է (5 հատ)», հակառակ դեպքում կարմիր «Վաճառված է»։",
   "target": "targets/react/5/e16.html"
  },
  {
   "id": "e17",
   "t": "VIP աստղ",
   "x": "`User` ստանում է `name` և `isVIP`։ VIP-ների անվան կողքին ⭐ երևա (`&&`)։",
   "target": "targets/react/5/e17.html"
  },
  {
   "id": "e18",
   "t": "Գնահատական աստղերով",
   "x": "`Rating` ստանում է `stars` (1–5) և ցույց տալիս այդքան ⭐ (`\"⭐\".repeat(stars)`)։",
   "target": "targets/react/5/e18.html"
  },
  {
   "id": "e19",
   "t": "Օբյեկտ որպես prop",
   "x": "`PersonCard` ստանում է `person={{ name: \"Մարի\", age: 12 }}` և ցույց տալիս անունն ու տարիքը։",
   "target": "targets/react/5/e19.html"
  },
  {
   "id": "e20",
   "t": "Զանգված որպես prop",
   "x": "`Hobbies` ստանում է 3 հոբբիի զանգված և ցույց տալիս `ul`-ում (`hobbies[0]`, `hobbies[1]`, `hobbies[2]`)։",
   "target": "targets/react/5/e20.html"
  },
  {
   "id": "e21",
   "t": "Card children-ով",
   "x": "`Card` կոմպոնենտը ցույց է տալիս իր `children`-ը շրջանակի մեջ։ Մեջը դիր `h3` և `p`։",
   "target": "targets/react/5/e21.html"
  },
  {
   "id": "e22",
   "t": "Highlight",
   "x": "`Highlight` կոմպոնենտը իր `children`-ին տալիս է դեղին ֆոն։ Օգտագործիր նախադասության մեջ։",
   "target": "targets/react/5/e22.html"
  },
  {
   "id": "e23",
   "t": "Լռելյայն արժեք",
   "x": "`Hello` ստանում է `name`, իսկ եթե չի փոխանցվել՝ «հյուր» (`{ name = \"հյուր\" }`)։",
   "target": "targets/react/5/e23.html"
  },
  {
   "id": "e24",
   "t": "Լրացրու props-ը",
   "x": "Լրացրու, որ էկրանին լինի «🍎 Խնձոր — 300 դրամ»։",
   "kind": "Լրացրու բացերը",
   "code": "function Fruit({ ___, price, emoji }) {\n  return <p>{___} {name} — {___} դրամ</p>;\n}\n\nexport default function App() {\n  return <Fruit name=\"Խնձոր\" ___={300} emoji=\"🍎\" />;\n}",
   "target": "targets/react/5/e24.html"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Ջերմաստիճան",
   "x": "`Temperature` ստանում է `value`։ Ցույց տուր «28°C», գույնը՝ 25-ից բարձր կարմիր, 10-ից ցածր կապույտ, այլապես՝ կանաչ։",
   "target": "targets/react/5/m1.html"
  },
  {
   "id": "m2",
   "t": "Տրամադրություն",
   "x": "`Mood` ստանում է `mood` («ուրախ», «տխուր», «զայրացած», «քնկոտ») և ցույց տալիս համապատասխան մեծ էմոջի։",
   "target": "targets/react/5/m2.html"
  },
  {
   "id": "m3",
   "t": "ProgressBar prop-ով",
   "x": "`ProgressBar` ստանում է `percent` և `color`։ Ցույց տուր 3 տարբեր բար (30%, 70%, 100%)։",
   "target": "targets/react/5/m3.html"
  },
  {
   "id": "m4",
   "t": "Մոլորակներ",
   "x": "`Planet` ստանում է `name`, `size` և `color` և նկարում է կլոր մոլորակ անվամբ տակը։ Ստեղծիր Երկիր, Մարս, Յուպիտեր տարբեր չափերով։",
   "target": "targets/react/5/m4.html"
  },
  {
   "id": "m5",
   "t": "Badge կոմպոնենտ",
   "x": "`Badge` ստանում է `text`, `background` և `big` (true/false)։ `big`-ի դեպքում տառերը 2 անգամ մեծ։ Ստեղծիր «Նոր», «-50%», «HIT»։",
   "target": "targets/react/5/m5.html"
  },
  {
   "id": "m6",
   "t": "Props-ը ներքև",
   "x": "`App`-ում կա `const user = { name: \"Տիգրան\", avatar: \"/avatar-c.svg\", city: \"Գյումրի\" }`։ Ստեղծիր `Profile` → `ProfileImage` + `ProfileInfo`, և `user`-ը փոխանցիր props-ով մինչև ամենաներքևի կոմպոնենտները։",
   "kind": "Բաժանիր կոմպոնենտների",
   "target": "targets/react/5/m6.html",
   "assets": [
    "avatar-c.svg"
   ]
  },
  {
   "id": "m7",
   "t": "Layout children-ով",
   "x": "`Layout` կոմպոնենտ, որը ունի `title` prop և `children`։ Ցույց տուր վերնագիրը կապույտ գոտում, իսկ children-ը՝ տակը։ Օգտագործիր 2 տարբեր էջի համար։",
   "target": "targets/react/5/m7.html"
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Ինչո՞ւ undefined",
   "x": "Էկրանին գրված է «Բարև, » առանց անվան և գինը չի հաշվվում։ Գտիր 3 սխալը։",
   "kind": "Գտիր սխալը",
   "code": "function Hello(name) {\n  return <h2>Բարև, {name.name}</h2>;\n}\n\nfunction Price({ price }) {\n  return <p>Զեղչով՝ {price - 100}</p>;\n}\n\nexport default function App() {\n  return (\n    <div>\n      <Hello nmae=\"Արա\" />\n      <Price price=\"1000\" />\n    </div>\n  );\n}",
   "target": "targets/react/5/x1.html"
  },
  {
   "id": "x2",
   "t": "Ի՞նչ կերևա",
   "x": "Գրիր, թե ինչ կերևա 3 պարբերություններում։",
   "kind": "Գուշակիր արդյունքը",
   "code": "function Box({ a, b = 5, children }) {\n  return <p>{a + b} {children}</p>;\n}\n\nexport default function App() {\n  return (\n    <div>\n      <Box a={1} />\n      <Box a={1} b={1}>🍎</Box>\n      <Box a=\"1\">🍌</Box>\n    </div>\n  );\n}"
  },
  {
   "id": "x3",
   "t": "Pokemon քարտեր",
   "x": "`PokeCard` ստանում է `name`, `hp`, `type` և `emoji`։ Ստեղծիր 3 քարտ։ `type`-ից կախված ֆոնի գույն (կրակ՝ նարնջագույն, ջուր՝ կապույտ, խոտ՝ կանաչ)։ Ամենաշատ `hp`-ով քարտի վրա 👑։",
   "kind": "Մինի խաղ",
   "target": "targets/react/5/x3.html"
  },
  {
   "id": "x4",
   "t": "Props մրցույթ",
   "x": "Ո՞վ ամենաարագը կստեղծի `Weather` կոմպոնենտ (`city`, `temp`, `icon`) և կցույց տա 4 քաղաքի եղանակ՝ Երևան, Գյումրի, Վանաձոր, Դիլիջան։",
   "kind": "Արագության մրցույթ",
   "minutes": 8,
   "target": "targets/react/5/x4.html"
  },
  {
   "id": "x5",
   "t": "Իմ թիմը",
   "x": "Ստեղծիր `Player` կոմպոնենտ քո երազանքի ֆուտբոլային (կամ e-sport) թիմի համար։ Props՝ անուն, համար, դիրք, նկար, `isCaptain`։ Հավաքիր թիմը և ձևավորիր։",
   "kind": "Ազատ թեմա"
  }
 ]
});

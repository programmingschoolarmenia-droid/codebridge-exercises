CB.add("react", 13, {
 "easy": [
  {
   "id": "e1",
   "t": "Ֆոկուս կոճակով",
   "x": "`useRef`-ով միացրու input-ին (`ref={inputRef}`)։ «✏️ Գրել» կոճակը կանչում է `inputRef.current.focus()`։",
   "target": "targets/react/13/e1.html"
  },
  {
   "id": "e2",
   "t": "Ֆոկուս բեռնվելիս",
   "x": "Էջը բացվելիս որոնման input-ը ինքը ֆոկուս ստանա (`useEffect` + ref)։",
   "target": "targets/react/13/e2.html"
  },
  {
   "id": "e3",
   "t": "Կարդա առանց state-ի",
   "x": "Input `ref`-ով (առանց state-ի)։ «Ասա» կոճակը `alert`-ով ցույց է տալիս `ref.current.value`-ն։",
   "target": "targets/react/13/e3.html"
  },
  {
   "id": "e4",
   "t": "Մաքրիր և ֆոկուս",
   "x": "Input `ref`-ով։ «Մաքրել» կոճակը դատարկում է այն (`ref.current.value = \"\"`) և ֆոկուս տալիս։",
   "target": "targets/react/13/e4.html"
  },
  {
   "id": "e5",
   "t": "Render-ների հաշվիչ",
   "x": "`useRef(0)`-ով հաշվիր, թե քանի անգամ է կոմպոնենտը render եղել (ամեն render-ում `renders.current++`)։ Կոճակով փոխիր state։",
   "target": "targets/react/13/e5.html"
  },
  {
   "id": "e6",
   "t": "Գույն ref-ով",
   "x": "`div` `ref`-ով։ Կոճակը նրա `style.background`-ը դարձնում է պատահական գույն (`ref.current.style.background = ...`)։",
   "target": "targets/react/13/e6.html"
  },
  {
   "id": "e7",
   "t": "Վիդեոյի կառավարում",
   "x": "`video` (`video-ball.mp4`) `ref`-ով և կոճակներ «▶»/«⏸» (`ref.current.play()`, `pause()`)։",
   "target": "targets/react/13/e7.html",
   "assets": [
    "video-ball.mp4"
   ]
  },
  {
   "id": "e8",
   "t": "Իջնել ներքև",
   "x": "Երկար էջ։ Վերևի կոճակ «⬇ Ներքև» `ref.current.scrollIntoView()`-ով տանում է վերջի բաժնին։",
   "target": "targets/react/13/e8.html"
  },
  {
   "id": "e9",
   "t": "Թեմայի կոնտեքստ",
   "x": "`const ThemeContext = createContext(\"light\")`։ `App`-ը `<ThemeContext.Provider value=\"dark\">`, իսկ ներքևի `Box`-ը `useContext`-ով կարդում է թեման և ներկվում։",
   "target": "targets/react/13/e9.html"
  },
  {
   "id": "e10",
   "t": "Օգտատիրոջ անունը ամեն տեղ",
   "x": "`UserContext`՝ `\"Արամ\"`։ `Header`-ը և `Footer`-ը (ներսում `App`-ի) երկուսն էլ `useContext`-ով ցույց են տալիս անունը՝ առանց props-ի։",
   "target": "targets/react/13/e10.html"
  },
  {
   "id": "e11",
   "t": "Լռելյայն արժեք",
   "x": "Եթե կոմպոնենտը Provider-ից դուրս է, `useContext`-ը վերադարձնում է `createContext`-ի լռելյայն արժեքը։ Ցույց տուր դա 2 `Lang` կոմպոնենտով՝ մեկը Provider-ի մեջ («en»), մյուսը՝ դուրս («hy»)։",
   "target": "targets/react/13/e11.html"
  },
  {
   "id": "e12",
   "t": "Լրացրու context-ը",
   "x": "Լրացրու, որ `Score`-ը ցույց տա «🏆 42»։",
   "kind": "Լրացրու բացերը",
   "code": "import { createContext, ___ } from \"react\";\n\nconst ScoreContext = ___(0);\n\nfunction Score() {\n  const score = useContext(___);\n  return <h1>🏆 {score}</h1>;\n}\n\nexport default function App() {\n  return (\n    <ScoreContext.___ value={___}>\n      <Score />\n    </ScoreContext.Provider>\n  );\n}",
   "target": "targets/react/13/e12.html"
  },
  {
   "id": "e13",
   "t": "Ե՞րբ ref, ե՞րբ state",
   "x": "Ինչո՞ւ `ref.current`-ը փոխելիս էկրանը չի թարմանում, իսկ state-ը փոխելիս՝ թարմանում է։ Բեր մեկ օրինակ, երբ ref-ն է ավելի լավ, և մեկը, երբ state-ը։",
   "kind": "Հարց"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Մութ ռեժիմ context-ով",
   "x": "`ThemeContext`-ի մեջ դիր և՛ `theme`, և՛ `toggle` ֆունկցիան (`value={{ theme, toggle }}`)։ Խորը `ThemeButton`-ը փոխում է թեման, իսկ `Page`-ը ներկվում է։",
   "target": "targets/react/13/m1.html"
  },
  {
   "id": "m2",
   "t": "Զամբյուղի context",
   "x": "`CartContext` (`cart`, `add`)։ `ProductList`-ում «Ավելացնել» կոճակներ, իսկ `Header`-ում 🛒-ի կողքին քանակը։ Ոչ մի props։",
   "target": "targets/react/13/m2.html"
  },
  {
   "id": "m3",
   "t": "Վայրկյանաչափ ref-ով",
   "x": "Վայրկյանաչափ «Սկսել», «Կանգնեցնել»։ Ինտերվալի id-ն պահիր `useRef`-ում (`timer.current = setInterval(...)`), որ կանգնեցնելիս `clearInterval(timer.current)`։",
   "target": "targets/react/13/m3.html"
  },
  {
   "id": "m4",
   "t": "Նախորդ արժեքը",
   "x": "Հաշվիչ, որի տակ երևում է նախորդ արժեքը՝ «Հիմա՝ 3, նախկինում՝ 2» (նախորդը պահիր `useRef`-ում `useEffect`-ով)։",
   "target": "targets/react/13/m4.html"
  },
  {
   "id": "m5",
   "t": "Լեզվի փոխարկիչ",
   "x": "Այս կայքին ավելացրու `LangContext` և կոճակներ «ՀԱՅ / ENG», որ բոլոր կոմպոնենտների տեքստը փոխվի։",
   "kind": "Ավելացրու ֆունկցիա",
   "code": "function Title() {\n  return <h1>Բարի գալուստ</h1>;\n}\n\nfunction Button() {\n  return <button>Սկսել</button>;\n}\n\nexport default function App() {\n  return (\n    <div>\n      <Title />\n      <Button />\n    </div>\n  );\n}",
   "target": "targets/react/13/m5.html"
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "current-ը մոռացել են",
   "x": "Կոճակը սեղմելիս սխալ է դուրս գալիս, իսկ ներքևի կոմպոնենտը թեման չի տեսնում։ Գտիր 3 սխալը։",
   "kind": "Գտիր սխալը",
   "code": "import { useRef, createContext, useContext } from \"react\";\n\nconst ThemeContext = createContext(\"light\");\n\nfunction Box() {\n  const theme = useContext(\"ThemeContext\");\n  return <p>{theme}</p>;\n}\n\nexport default function App() {\n  const ref = useRef(null);\n  return (\n    <div>\n      <input ref=\"ref\" />\n      <button onClick={() => ref.focus()}>Ֆոկուս</button>\n      <ThemeContext.Provider value=\"dark\">\n        <Box />\n      </ThemeContext.Provider>\n    </div>\n  );\n}",
   "target": "targets/react/13/x1.html"
  },
  {
   "id": "x2",
   "t": "Ի՞նչ կերևա էկրանին",
   "x": "Կոճակին սեղմում ենք 3 անգամ։ Ի՞նչ թիվ կերևա և ինչո՞ւ։",
   "kind": "Գուշակիր արդյունքը",
   "code": "import { useRef } from \"react\";\n\nexport default function App() {\n  const count = useRef(0);\n  return (\n    <div>\n      <h1>{count.current}</h1>\n      <button onClick={() => (count.current = count.current + 1)}>+1</button>\n    </div>\n  );\n}"
  },
  {
   "id": "x3",
   "t": "Ռեակցիայի խաղ",
   "x": "«Սկսել»-ից պատահական 1–3 վայրկյան հետո էկրանը կանաչում է։ Որքան արագ սեղմես, այնքան լավ։ Ժամանակը պահիր `useRef`-ում (`Date.now()`) և ցույց տուր «⚡ 320 մվ»։ Շուտ սեղմելը՝ «Շատ շուտ 😅»։",
   "kind": "Մինի խաղ",
   "target": "targets/react/13/x3.html"
  },
  {
   "id": "x4",
   "t": "Context մրցույթ",
   "x": "Ո՞վ ամենաարագը կստեղծի `AuthContext` (`user`, `login`, `logout`)։ `Navbar`-ը ցույց է տալիս «Մուտք» կամ «👤 Աննա | Ելք», իսկ `Page`-ը՝ «Բարև, Աննա» կամ «Խնդրում ենք մուտք գործել»։",
   "kind": "Արագության մրցույթ",
   "minutes": 12,
   "target": "targets/react/13/x4.html"
  },
  {
   "id": "x5",
   "t": "Իմ գլոբալ կարգավորումները",
   "x": "Ստեղծիր `SettingsContext` (թեմա, լեզու, տառաչափ) և կարգավորումների էջ, որը փոխում է ամբողջ հավելվածի տեսքը։ Օգտագործիր `useRef` մի տեղ, որտեղ պետք է ֆոկուս կամ scroll։",
   "kind": "Ազատ թեմա"
  }
 ]
});

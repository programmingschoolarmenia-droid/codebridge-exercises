CB.add("react", 14, {
 "easy": [
  {
   "id": "e1",
   "t": "Arrow և template",
   "x": "Գրիր `const hi = (name) => ...`, որը տպում է «Բարև, Արամ!» template literal-ով։",
   "ex": [
    {
     "out": [
      "Բարև, Արամ!"
     ]
    }
   ]
  },
  {
   "id": "e2",
   "t": "Destructuring հերոս",
   "x": "`const hero = { name: \"Spider\", power: 90 }`։ Destructuring-ով տպիր «Spider 90»։",
   "ex": [
    {
     "out": [
      "Spider 90"
     ]
    }
   ]
  },
  {
   "id": "e3",
   "t": "map + filter",
   "x": "`[3, 8, 1, 10, 6]`։ Թող 5-ից մեծերը և ամեն մեկը բազմապատկիր 10-ով։",
   "ex": [
    {
     "out": [
      "[80, 100, 60]"
     ]
    }
   ]
  },
  {
   "id": "e4",
   "t": "Spread ավելացում",
   "x": "`const team = [\"Աննա\", \"Գոռ\"]`։ Spread-ով ստեղծիր նոր զանգված «Լիլիթ»-ով վերջում։",
   "ex": [
    {
     "out": [
      "[\"Աննա\", \"Գոռ\", \"Լիլիթ\"]"
     ]
    }
   ]
  },
  {
   "id": "e5",
   "t": "JSX փոփոխական",
   "x": "`const game = \"Minecraft\"`։ Ցույց տուր `<h1>Իմ սիրելի խաղը՝ Minecraft</h1>`։",
   "target": "targets/react/14/e5.html"
  },
  {
   "id": "e6",
   "t": "Inline style",
   "x": "Կարմիր ֆոնով, սպիտակ, 40px տառերով «STOP» (`backgroundColor`, `fontSize`)։",
   "target": "targets/react/14/e6.html"
  },
  {
   "id": "e7",
   "t": "className",
   "x": "Կոճակ `className=\"btn\"`, `App.css`-ում՝ կանաչ ֆոն և կլոր անկյուններ։",
   "target": "targets/react/14/e7.html"
  },
  {
   "id": "e8",
   "t": "Fragment-ով երկու տող",
   "x": "Վերադարձրու `h2` և `p` առանց `div`-ի։",
   "target": "targets/react/14/e8.html"
  },
  {
   "id": "e9",
   "t": "Կոմպոնենտ 3 անգամ",
   "x": "`Heart` կոմպոնենտ (❤️)։ `App`-ում՝ 3 սիրտ։",
   "target": "targets/react/14/e9.html"
  },
  {
   "id": "e10",
   "t": "Props քարտ",
   "x": "`Country({ name, flag })`։ Ցույց տուր 🇦🇲 Հայաստան և 🇫🇷 Ֆրանսիա։",
   "target": "targets/react/14/e10.html"
  },
  {
   "id": "e11",
   "t": "Children",
   "x": "`Box` կոմպոնենտ կապույտ շրջանակով, որը ցույց է տալիս իր `children`-ը։",
   "target": "targets/react/14/e11.html"
  },
  {
   "id": "e12",
   "t": "Հաշվիչ +5",
   "x": "Հաշվիչ, որը կոճակով մեծանում է 5-ով։",
   "target": "targets/react/14/e12.html"
  },
  {
   "id": "e13",
   "t": "Toggle էմոջի",
   "x": "Կոճակը փոխում է 🐣 ↔ 🐥։",
   "target": "targets/react/14/e13.html"
  },
  {
   "id": "e14",
   "t": "Ցուցակ map-ով",
   "x": "`[\"Լուսին\", \"Արև\", \"Աստղ\"]`։ `map`-ով `li`-ներ `key`-ով։",
   "target": "targets/react/14/e14.html"
  },
  {
   "id": "e15",
   "t": "Պայմանով ցույց տուր",
   "x": "`const hasHomework = false`։ «📚 Տնային կա» կամ «🎉 Ազատ ես»։",
   "target": "targets/react/14/e15.html"
  },
  {
   "id": "e16",
   "t": "Ավելացրու զանգվածին",
   "x": "Կոճակ «⭐ Ավելացնել», որը state զանգվածին ավելացնում է ⭐ և ցույց տալիս բոլորը։",
   "target": "targets/react/14/e16.html"
  },
  {
   "id": "e17",
   "t": "Կրկնակի սեղմում",
   "x": "`onDoubleClick`-ով 🎈-ը դառնում է 💥։",
   "target": "targets/react/14/e17.html"
  },
  {
   "id": "e18",
   "t": "Hover գույն",
   "x": "Կոճակ, որը մկնիկը վրան տանելիս դառնում է նարնջագույն (`onMouseEnter`/`onMouseLeave` և state)։",
   "target": "targets/react/14/e18.html"
  },
  {
   "id": "e19",
   "t": "useEffect վերնագիր",
   "x": "Բեռնվելիս էջի վերնագիրը դարձրու «🚀 Կրկնություն»։",
   "target": "targets/react/14/e19.html"
  },
  {
   "id": "e20",
   "t": "3 վայրկյան հետո",
   "x": "3 վայրկյան հետո «👻 Բու!» հայտնվի։",
   "target": "targets/react/14/e20.html"
  },
  {
   "id": "e21",
   "t": "Controlled input",
   "x": "Input, որի տակ երևում է գրածը հակառակ հերթականությամբ (`split(\"\").reverse().join(\"\")`)։",
   "target": "targets/react/14/e21.html"
  },
  {
   "id": "e22",
   "t": "Router երկու էջ",
   "x": "`/` → «Ձմեռ ❄️», `/summer` → «Ամառ ☀️», և հղումներ։",
   "target": "targets/react/14/e22.html"
  },
  {
   "id": "e23",
   "t": "Fetch կատվի փաստ",
   "x": "`https://catfact.ninja/fact`-ից բերիր և ցույց տուր փաստը։",
   "target": "targets/react/14/e23.html"
  },
  {
   "id": "e24",
   "t": "useRef ֆոկուս",
   "x": "Կոճակ «🔍», որը ֆոկուս է տալիս որոնման input-ին։",
   "target": "targets/react/14/e24.html"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Սիրված ֆիլմեր",
   "x": "Ֆիլմերի զանգված state։ Ամեն ֆիլմի կողքին 🤍 կոճակ, որը դառնում է ❤️ (`map` + spread)։ Վերևում՝ «❤️ 2»։",
   "target": "targets/react/14/m1.html"
  },
  {
   "id": "m2",
   "t": "Գնումների ցուցակ ֆորմայով",
   "x": "Ֆորմա (input + կոճակ)։ Ուղարկելիս ապրանքը ավելանում է ցուցակին, input-ը մաքրվում է։ Վերևում՝ քանակը։",
   "target": "targets/react/14/m2.html"
  },
  {
   "id": "m3",
   "t": "Ժամացույց և կանգ",
   "x": "Վայրկյանաչափ, որը ավտոմատ սկսում է և «⏸» կոճակով կանգնում (`running` state + effect `[running]`)։",
   "target": "targets/react/14/m3.html"
  },
  {
   "id": "m4",
   "t": "Props + state միասին",
   "x": "`Counter({ label, step })` կոմպոնենտ իր state-ով։ `App`-ում՝ 3 հաշվիչ տարբեր քայլերով (1, 10, 100)։",
   "target": "targets/react/14/m4.html"
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Գտիր բոլոր սխալները",
   "x": "Այս կոդում 5 սխալ կա՝ տարբեր թեմաներից։ Գտիր բոլորը։",
   "kind": "Գտիր սխալը",
   "code": "import { useState } from \"react\";\n\nfunction Item({ name }) {\n  return <li class=\"item\">{props.name}</li>;\n}\n\nexport default function App() {\n  const [items, setItems] = useState([\"Ա\", \"Բ\"]);\n  return (\n    <ul>\n      {items.map((x) => <Item name={x} />)}\n      <button onClick={items.push(\"Գ\")}>+</button>\n    </ul>\n  );\n}",
   "target": "targets/react/14/x1.html"
  },
  {
   "id": "x2",
   "t": "Ի՞նչ կլինի",
   "x": "Կոճակին սեղմում ենք 2 անգամ։ Ի՞նչ կերևա էկրանին և console-ում։",
   "kind": "Գուշակիր արդյունքը",
   "code": "import { useState, useEffect } from \"react\";\n\nexport default function App() {\n  const [a, setA] = useState(1);\n  useEffect(() => {\n    console.log(\"a =\", a);\n  }, [a]);\n  return <button onClick={() => setA(a * 3)}>{a}</button>;\n}"
  },
  {
   "id": "x3",
   "t": "Օձի մասնիկներ",
   "x": "10×10 ցանց։ ⬆⬇⬅➡ կոճակներով շարժիր 🐍-ին։ Պատահական տեղում 🍎 է, կերածի դեպքում հաշիվը +1 և նոր 🍎։",
   "kind": "Մինի խաղ",
   "target": "targets/react/14/x3.html"
  },
  {
   "id": "x4",
   "t": "Կրկնության մրցույթ",
   "x": "Ո՞վ ամենաարագը կստեղծի «Իմ ընկերները» հավելված՝ ֆորմայով ավելացում, `Friend` կոմպոնենտ props-ով, ❌ ջնջում, և վերնագրում ընկերների քանակը (`useEffect` + `document.title`)։",
   "kind": "Արագության մրցույթ",
   "minutes": 15,
   "target": "targets/react/14/x4.html"
  },
  {
   "id": "x5",
   "t": "Ազատ կրկնություն",
   "x": "Ստեղծիր փոքր «Օրագիր» հավելված՝ ամսաթիվ, տրամադրության էմոջի (select), տեքստ (textarea), գրառումների ցուցակ և ֆիլտր ըստ տրամադրության։",
   "kind": "Ազատ թեմա"
  }
 ]
});

CB.add("react", 9, {
 "easy": [
  {
   "id": "e1",
   "t": "Բարև բեռնվելիս",
   "x": "`useEffect(() => {...}, [])`-ով console-ում տպիր «Hello» միայն մեկ անգամ՝ կոմպոնենտը բեռնվելիս։",
   "target": "targets/react/9/e1.html"
  },
  {
   "id": "e2",
   "t": "Էջի վերնագիրը",
   "x": "Բեռնվելիս էջի վերնագիրը (`document.title`) դարձրու «Welcome»։",
   "target": "targets/react/9/e2.html"
  },
  {
   "id": "e3",
   "t": "Mounted alert",
   "x": "Առաջին անգամ ցուցադրվելիս `alert(\"Component mounted\")`։",
   "target": "targets/react/9/e3.html"
  },
  {
   "id": "e4",
   "t": "Loaded հաղորդագրություն",
   "x": "`message` state սկզբում «Բեռնվում է…»։ `useEffect`-ում դարձրու այն «Loaded ✅»։",
   "target": "targets/react/9/e4.html"
  },
  {
   "id": "e5",
   "t": "Էջի ֆոնը",
   "x": "Բեռնվելիս `document.body.style.background`-ը դարձրու `lightblue`։",
   "target": "targets/react/9/e5.html"
  },
  {
   "id": "e6",
   "t": "1 վայրկյան հետո",
   "x": "Սկզբում «⏳ Բեռնվում է…», իսկ `setTimeout`-ով 1 վայրկյան հետո «Data fetched! 📦»։",
   "target": "targets/react/9/e6.html"
  },
  {
   "id": "e7",
   "t": "Պատահական սկիզբ",
   "x": "`useEffect`-ում մեկ անգամ հաշվիչին տուր պատահական թիվ 1-ից 100։",
   "target": "targets/react/9/e7.html"
  },
  {
   "id": "e8",
   "t": "Պատուհանի լայնությունը",
   "x": "Բեռնվելիս տպիր `window.innerWidth`-ը console-ում և ցույց տուր էկրանին։",
   "target": "targets/react/9/e8.html"
  },
  {
   "id": "e9",
   "t": "Հաշվիչը console-ում",
   "x": "Հաշվիչ կոճակով։ Ամեն անգամ, երբ `count`-ը փոխվում է, console-ում տպիր այն (`[count]`)։",
   "target": "targets/react/9/e9.html"
  },
  {
   "id": "e10",
   "t": "Վերնագրում հաշվիչը",
   "x": "Հաշվիչ, որի արժեքը երևում է էջի վերնագրում՝ «Սեղմել ես 3 անգամ»։",
   "target": "targets/react/9/e10.html"
  },
  {
   "id": "e11",
   "t": "Գույնից ֆոն",
   "x": "Գույնի կոճակներ (`color` state)։ `useEffect`-ով ամբողջ էջի ֆոնը փոխիր այդ գույնով, երբ `color`-ը փոխվում է։",
   "target": "targets/react/9/e11.html"
  },
  {
   "id": "e12",
   "t": "Տեսանելիությունը փոխվեց",
   "x": "`isVisible` state և կոճակ։ Ամեն անգամ, երբ այն փոխվում է, console-ում տպիր «Visibility: true» կամ «Visibility: false»։",
   "target": "targets/react/9/e12.html"
  },
  {
   "id": "e13",
   "t": "Հասավ 10-ի",
   "x": "Հաշվիչ։ Երբ `count`-ը հասնում է 10-ի, `useEffect`-ը այն վերադարձնում է 0 և տալիս `alert(\"🎉 10!\")`։",
   "target": "targets/react/9/e13.html"
  },
  {
   "id": "e14",
   "t": "Հաշվիչ ամեն վայրկյան",
   "x": "`setInterval`-ով հաշվիչը ամեն վայրկյան մեծանում է 1-ով։ Մի մոռացիր `return () => clearInterval(id)`։",
   "target": "targets/react/9/e14.html"
  },
  {
   "id": "e15",
   "t": "Ժամացույց",
   "x": "Ցույց տուր ընթացիկ ժամը (`new Date().toLocaleTimeString()`), որը թարմանում է ամեն վայրկյան։",
   "target": "targets/react/9/e15.html"
  },
  {
   "id": "e16",
   "t": "ON / OFF",
   "x": "Ամեն վայրկյան տեքստը փոխվում է «ON» ↔ «OFF» (և գույնը՝ կանաչ ↔ կարմիր)։",
   "target": "targets/react/9/e16.html"
  },
  {
   "id": "e17",
   "t": "Loading 5 վայրկյան",
   "x": "`loading` state `true`։ 5 վայրկյան հետո այն `false` է դառնում, և «⏳»-ի փոխարեն երևում է «Պատրաստ է 🚀»։",
   "target": "targets/react/9/e17.html"
  },
  {
   "id": "e18",
   "t": "Ստեղնի լսող",
   "x": "`window.addEventListener(\"keydown\", ...)`-ով պահիր վերջին սեղմված ստեղնը և ցույց տուր մեծ տառերով։ Cleanup-ում հեռացրու լսողը։",
   "target": "targets/react/9/e18.html"
  },
  {
   "id": "e19",
   "t": "Սեղմումներ էջում",
   "x": "`window`-ի `click`-ի լսողով հաշվիր, թե քանի անգամ են սեղմել էջի ցանկացած մասում։",
   "target": "targets/react/9/e19.html"
  },
  {
   "id": "e20",
   "t": "Պատուհանի չափը",
   "x": "`resize`-ի լսողով ցույց տուր պատուհանի լայնությունը, որը թարմանում է չափը փոխելիս։",
   "target": "targets/react/9/e20.html"
  },
  {
   "id": "e21",
   "t": "Մաքրում հեռանալիս",
   "x": "`Child` կոմպոնենտ, որի `useEffect`-ը բեռնվելիս տպում է «Mounted!», իսկ cleanup-ում՝ «Unmounted!»։ `App`-ում կոճակ, որը ցույց է տալիս / թաքցնում `Child`-ը։",
   "target": "targets/react/9/e21.html"
  },
  {
   "id": "e22",
   "t": "Լրացրու effect-ը",
   "x": "Լրացրու, որ ամեն 2 վայրկյանը մեկ նոր էմոջի երևա, և ինտերվալը մաքրվի։",
   "kind": "Լրացրու բացերը",
   "code": "import { useState, ___ } from \"react\";\n\nconst list = [\"🐶\", \"🐱\", \"🐭\", \"🐹\"];\n\nexport default function App() {\n  const [i, setI] = useState(0);\n  useEffect(() => {\n    const id = ___(() => setI((x) => (x + 1) % list.length), ___);\n    ___ () => clearInterval(___);\n  }, ___);\n  return <p style={{ fontSize: \"80px\" }}>{list[i]}</p>;\n}",
   "target": "targets/react/9/e22.html"
  },
  {
   "id": "e23",
   "t": "Ինչո՞ւ երկու անգամ",
   "x": "Քո նախագծում `useEffect`-ի `console.log`-ը կոնսոլում 2 անգամ է երևում։ Բաց `main.jsx`-ը։ Ի՞նչ է `<StrictMode>`-ը և ինչո՞ւ է այն այդպես անում միայն մշակման ժամանակ։",
   "kind": "Հարց"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Վայրկյանաչափ",
   "x": "Կոճակներ «▶ Սկսել», «⏸ Կանգնեցնել», «↺ Զրոյացնել»։ `isRunning` state։ Ինտերվալը սկսվում է միայն երբ `isRunning`-ը `true` է և մաքրվում է, երբ `false`։",
   "target": "targets/react/9/m1.html"
  },
  {
   "id": "m2",
   "t": "Հետհաշվարկ",
   "x": "10-ից 0 հետհաշվարկ։ 0-ին հասնելիս ինտերվալը կանգ է առնում և երևում է «🚀 Թռիչք»։",
   "target": "targets/react/9/m2.html"
  },
  {
   "id": "m3",
   "t": "Saved! 1 վայրկյան հետո",
   "x": "Հաշվիչ։ Ամեն փոփոխությունից 1 վայրկյան հետո երևում է «💾 Saved!»։ Եթե արագ նորից սեղմեն, նախորդ timeout-ը մաքրվում է։",
   "target": "targets/react/9/m3.html"
  },
  {
   "id": "m4",
   "t": "Ստեղն միայն երբ միացված է",
   "x": "`enabled` checkbox-ի փոխարեն կոճակ «Լսել: ON/OFF»։ Space ստեղնը փոխում է 🌕 ↔ 🌑, բայց միայն երբ `enabled` է (effect-ը կախված է `[enabled]`-ից)։",
   "target": "targets/react/9/m4.html"
  },
  {
   "id": "m5",
   "t": "Scroll պրոգրես",
   "x": "Այս երկար էջին ավելացրու վերևում ամրացված գիծ, որը ցույց է տալիս, թե որքան է իջել օգտատերը (`window.scrollY`)՝ `scroll`-ի լսողով։",
   "kind": "Ավելացրու ֆունկցիա",
   "code": "export default function App() {\n  return (\n    <div>\n      <h1>Երկար պատմություն</h1>\n      <div style={{ height: \"2000px\", background: \"linear-gradient(white, lightblue)\" }}></div>\n    </div>\n  );\n}",
   "target": "targets/react/9/m5.html"
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Անվերջ ցիկլ",
   "x": "Այս էջը կախվում է, իսկ ժամացույցը արագանում է։ Գտիր 2 սխալը։",
   "kind": "Գտիր սխալը",
   "code": "import { useState, useEffect } from \"react\";\n\nexport default function App() {\n  const [sec, setSec] = useState(0);\n  useEffect(() => {\n    setInterval(() => setSec(sec + 1), 1000);\n  });\n  return <h1>{sec}</h1>;\n}",
   "target": "targets/react/9/x1.html"
  },
  {
   "id": "x2",
   "t": "Ի՞նչ հերթականությամբ",
   "x": "Կոճակին սեղմում ենք 1 անգամ։ Գրիր console-ի բոլոր տողերը հերթով։",
   "kind": "Գուշակիր արդյունքը",
   "code": "import { useState, useEffect } from \"react\";\n\nexport default function App() {\n  const [n, setN] = useState(0);\n  console.log(\"render\", n);\n  useEffect(() => {\n    console.log(\"effect\", n);\n    return () => console.log(\"cleanup\", n);\n  }, [n]);\n  return <button onClick={() => setN(n + 1)}>+</button>;\n}"
  },
  {
   "id": "x3",
   "t": "Whack-a-mole",
   "x": "6 անցք (`map`)։ Ամեն վայրկյան 🐹-ը հայտնվում է պատահական անցքում։ Սեղմիր նրան՝ +1։ 20 վայրկյան հետո խաղը վերջանում է և ցույց է տալիս արդյունքը։",
   "kind": "Մինի խաղ",
   "target": "targets/react/9/x3.html"
  },
  {
   "id": "x4",
   "t": "Pomodoro",
   "x": "Ո՞վ ամենաարագը կստեղծի Պոմոդորո ժամաչափ՝ 25:00 հետհաշվարկ «Սկսել/Կանգնեցնել» կոճակով։ 0-ին հասնելիս՝ alert «Հանգստի ժամանակն է ☕»։",
   "kind": "Արագության մրցույթ",
   "minutes": 12,
   "target": "targets/react/9/x4.html"
  },
  {
   "id": "x5",
   "t": "Իմ կենդանի էջը",
   "x": "Ստեղծիր «կենդանի» էջ՝ ժամացույց, որը փոխում է ֆոնը ըստ ժամի (առավոտ/ցերեկ/գիշեր), վերնագրում ցույց է տալիս վայրկյանները և մկնիկի հետևից շարժվող էմոջի։",
   "kind": "Ազատ թեմա"
  }
 ]
});

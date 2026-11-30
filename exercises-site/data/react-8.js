CB.add("react", 8, {
 "easy": [
  {
   "id": "e1",
   "t": "alert կոճակով",
   "x": "Կոճակ «Սեղմիր», որը `alert(\"Բարև React\")` է բացում։",
   "target": "targets/react/8/e1.html"
  },
  {
   "id": "e2",
   "t": "Ֆունկցիա handler-ով",
   "x": "`App`-ի մեջ գրիր `const handleClick = () => {...}`, որը console-ում տպում է «Սեղմեցին»։ Տուր կոճակին՝ `onClick={handleClick}` (առանց `()`)։",
   "target": "targets/react/8/e2.html"
  },
  {
   "id": "e3",
   "t": "Արգումենտով",
   "x": "Երեք կոճակ՝ «🍎», «🍌», «🍇»։ Բոլորը կանչում են նույն `choose(fruit)` ֆունկցիան, որը ցույց է տալիս «Ընտրեցիր 🍌»։",
   "target": "targets/react/8/e3.html"
  },
  {
   "id": "e4",
   "t": "Կրկնակի սեղմում",
   "x": "`div` 💛։ `onDoubleClick`-ով այն դառնում է ❤️ և մեծանում։",
   "target": "targets/react/8/e4.html"
  },
  {
   "id": "e5",
   "t": "Մկնիկը վրան",
   "x": "Քառակուսի, որը `onMouseEnter`-ի ժամանակ դառնում է կանաչ, `onMouseLeave`-ի ժամանակ՝ նորից մոխրագույն։",
   "target": "targets/react/8/e5.html"
  },
  {
   "id": "e6",
   "t": "Մկնիկը ներս, մկնիկը դուրս",
   "x": "Տուփի վրա գրվում է «Մկնիկը ներսում է 🐭» կամ «Մկնիկը դուրս է 🚪»։",
   "target": "targets/react/8/e6.html"
  },
  {
   "id": "e7",
   "t": "Աջ սեղմում",
   "x": "`div`-ի վրա աջ սեղմելիս (`onContextMenu`) բրաուզերի մենյուն չբացվի (`e.preventDefault()`), իսկ տեքստը դառնա «Աջ սեղմեցիր 🖱️»։",
   "target": "targets/react/8/e7.html"
  },
  {
   "id": "e8",
   "t": "Event օբյեկտ",
   "x": "Կոճակները ունեն տարբեր տեքստ։ Մեկ `handle(e)` ֆունկցիա, որը `e.target.textContent`-ով ցույց է տալիս, թե որ կոճակն են սեղմել։",
   "target": "targets/react/8/e8.html"
  },
  {
   "id": "e9",
   "t": "Ստեղնի անունը",
   "x": "`input`-ում ստեղն սեղմելիս (`onKeyDown`) ցույց տուր «Վերջին ստեղնը՝ a» (`e.key`)։",
   "target": "targets/react/8/e9.html"
  },
  {
   "id": "e10",
   "t": "Enter-ով",
   "x": "`input`, որում Enter սեղմելիս երևում է «Ուղարկվեց ✅»։",
   "target": "targets/react/8/e10.html"
  },
  {
   "id": "e11",
   "t": "Մկնիկի դիրքը",
   "x": "`div` 300×200։ `onMouseMove`-ով ցույց տուր մկնիկի `x` և `y`-ը (`e.clientX`, `e.clientY`)։",
   "target": "targets/react/8/e11.html"
  },
  {
   "id": "e12",
   "t": "Պատճենեցիր",
   "x": "Պարբերություն «Գաղտնի կոդ՝ 4815»։ Երբ այն պատճենում են (`onCopy`), տակը երևում է «Պատճենվեց 📋»։",
   "target": "targets/react/8/e12.html"
  },
  {
   "id": "e13",
   "t": "Սեղմումների քանակ ամեն տեղ",
   "x": "Մեծ տարածք (`div`)։ Ամեն անգամ նրա վրա սեղմելիս հաշվիչը մեծանում է, իսկ ներսի «Զրոյացնել» կոճակը զրոյացնում է այն՝ `e.stopPropagation()`-ով, որ տարածքի սեղմումը չհաշվվի։",
   "target": "targets/react/8/e13.html"
  },
  {
   "id": "e14",
   "t": "Handler prop-ով",
   "x": "`BigButton({ label, onPress })` կոմպոնենտ։ `App`-ը փոխանցում է `onPress` ֆունկցիա, որը հաշվիչն է մեծացնում։",
   "target": "targets/react/8/e14.html"
  },
  {
   "id": "e15",
   "t": "Մանրանկար ու մեծ նկար",
   "x": "Նկար 100px։ Սեղմելիս դառնում է 300px, նորից սեղմելիս՝ 100px։",
   "target": "targets/react/8/e15.html",
   "assets": [
    "mountain.svg"
   ]
  },
  {
   "id": "e16",
   "t": "Լրացրու event-ները",
   "x": "Լրացրու, որ մկնիկը վրան տանելիս 😴-ն արթնանա 😃, իսկ սեղմելիս ասի «Բարև» alert-ով։",
   "kind": "Լրացրու բացերը",
   "code": "import { useState } from \"react\";\n\nexport default function App() {\n  const [awake, setAwake] = useState(false);\n  return (\n    <span\n      ___={() => setAwake(true)}\n      onMouseLeave={() => ___}\n      ___={() => alert(\"Բարև\")}\n      style={{ fontSize: \"80px\" }}\n    >\n      {awake ? \"😃\" : \"😴\"}\n    </span>\n  );\n}",
   "target": "targets/react/8/e16.html"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Նկարչական տախտակ",
   "x": "5 գույնի կոճակ (`map`) և 6×4 վանդակների ցանց։ Ընտրիր գույն, հետո սեղմիր վանդակին՝ այն ներկվում է։",
   "target": "targets/react/8/m1.html"
  },
  {
   "id": "m2",
   "t": "Սեղմիր թիրախին",
   "x": "Թիրախ 🎯, որը ամեն սեղմելիս թռչում է նոր պատահական տեղ (`position: \"absolute\"`, `left`, `top`) և հաշվը +1։",
   "target": "targets/react/8/m2.html"
  },
  {
   "id": "m3",
   "t": "Ստեղնաշարի նվագարան",
   "x": "Կոճակներ Դո Ռե Մի Ֆա Սոլ (`map`)։ Սեղմելիս վերևում ավելանում է նոտան («Դո Մի Սոլ…») և կա «Մաքրել» կոճակ։",
   "target": "targets/react/8/m3.html"
  },
  {
   "id": "m4",
   "t": "Hover քարտեր",
   "x": "3 քարտ (`map`)։ Մկնիկը վրան տանելիս տվյալ քարտը բարձրանում է (`transform: \"translateY(-10px)\"`) և ստվեր է ստանում։ Մեկ state՝ `hovered` id-ով։",
   "target": "targets/react/8/m4.html"
  },
  {
   "id": "m5",
   "t": "Ստեղներով շարժիր",
   "x": "Այս 🐢-ին ավելացրու շարժում՝ `div`-ի մեջ (`tabIndex={0}`) ← և → ստեղներով 20px-ով։",
   "kind": "Ավելացրու ֆունկցիա",
   "code": "import { useState } from \"react\";\n\nexport default function App() {\n  const [x, setX] = useState(0);\n  return (\n    <div tabIndex={0} style={{ height: \"80px\", background: \"#d3f9d8\", position: \"relative\" }}>\n      <span style={{ position: \"absolute\", left: x + \"px\", fontSize: \"50px\" }}>🐢</span>\n    </div>\n  );\n}",
   "target": "targets/react/8/m5.html"
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Alert-ը միանգամից բացվում է",
   "x": "Էջը բացելիս alert-ը միանգամից բացվում է, իսկ կոճակները չեն աշխատում։ Գտիր 3 սխալը։",
   "kind": "Գտիր սխալը",
   "code": "export default function App() {\n  const sayHi = (name) => alert(\"Բարև, \" + name);\n  return (\n    <div>\n      <button onclick={sayHi}>Բարևել</button>\n      <button onClick={sayHi(\"Աննա\")}>Բարևել Աննային</button>\n      <button onClick=\"sayHi('Դավիթ')\">Բարևել Դավիթին</button>\n    </div>\n  );\n}",
   "target": "targets/react/8/x1.html"
  },
  {
   "id": "x2",
   "t": "Ի՞նչ կտպվի console-ում",
   "x": "Կոճակին սեղմում ենք 1 անգամ։ Ի՞նչ կտպվի և ինչ հերթականությամբ։",
   "kind": "Գուշակիր արդյունքը",
   "code": "export default function App() {\n  return (\n    <div onClick={() => console.log(\"div\")}>\n      <p onClick={() => console.log(\"p\")}>\n        <button onClick={() => console.log(\"button\")}>Սեղմիր</button>\n      </p>\n    </div>\n  );\n}"
  },
  {
   "id": "x3",
   "t": "Արագ մատներ",
   "x": "«Սկսել» կոճակից հետո 🐞-ը հայտնվում է պատահական տեղում։ Ամեն սեղմելիս +1 և նոր տեղ։ Կրկնակի սեղմումը (`onDoubleClick`) տալիս է +5 բոնուս 🌟։",
   "kind": "Մինի խաղ",
   "target": "targets/react/8/x3.html"
  },
  {
   "id": "x4",
   "t": "Event մրցույթ",
   "x": "Ո՞վ ամենաարագը կստեղծի լամպ, որը միանում է `onMouseEnter`-ով, անջատվում `onMouseLeave`-ով, կրկնակի սեղմելիս փոխում գույնը (դեղին ↔ կապույտ), իսկ աջ սեղմելիս կոտրվում է 💥։",
   "kind": "Արագության մրցույթ",
   "minutes": 8,
   "target": "targets/react/8/x4.html"
  },
  {
   "id": "x5",
   "t": "Իմ ինտերակտիվ կենդանին",
   "x": "Ստեղծիր կենդանի, որը տարբեր կերպ է արձագանքում՝ սեղմելիս, կրկնակի սեղմելիս, մկնիկը վրան տանելիս, ստեղն սեղմելիս։ Ամեն գործողությանը՝ նոր էմոջի կամ ձայնի տեքստ։",
   "kind": "Ազատ թեմա"
  }
 ]
});

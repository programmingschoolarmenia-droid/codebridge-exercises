CB.add("react", 4, {
 "easy": [
  {
   "id": "e1",
   "t": "Header կոմպոնենտ",
   "x": "Ստեղծիր `Header` կոմպոնենտ, որը վերադարձնում է `<h1>Իմ կայքը</h1>`։ Օգտագործիր `App`-ում։",
   "target": "targets/react/4/e1.html"
  },
  {
   "id": "e2",
   "t": "Երեք անգամ",
   "x": "Ստեղծիր `Star` կոմպոնենտ, որը ցույց է տալիս ⭐։ `App`-ում օգտագործիր այն 3 անգամ։",
   "target": "targets/react/4/e2.html"
  },
  {
   "id": "e3",
   "t": "Header և Footer",
   "x": "Ստեղծիր `Header` (`h1` «Բարի գալուստ») և `Footer` (`p` «© 2026 CodeBridge»)։ `App`-ում դիր դրանք իրար տակ։",
   "target": "targets/react/4/e3.html"
  },
  {
   "id": "e4",
   "t": "Arrow կոմպոնենտ",
   "x": "`const Hello = () => <h2>Բարև arrow-ից</h2>`։ Օգտագործիր `App`-ում։",
   "target": "targets/react/4/e4.html"
  },
  {
   "id": "e5",
   "t": "Կոմպոնենտի ներսի փոփոխական",
   "x": "`Clock` կոմպոնենտի մեջ ստեղծիր `const time = \"10:30\"` և ցույց տուր `<h2>⏰ {time}</h2>`։",
   "target": "targets/react/4/e5.html"
  },
  {
   "id": "e6",
   "t": "Ցուցակի կոմպոնենտ",
   "x": "`FruitList` կոմպոնենտ, որը ցույց է տալիս `ul` 3 մրգով։",
   "target": "targets/react/4/e6.html"
  },
  {
   "id": "e7",
   "t": "Նավիգացիա",
   "x": "`Navbar` կոմպոնենտ՝ 3 հղում (Գլխավոր, Մեր մասին, Կապ) մեկ տողում, մուգ ֆոնով։",
   "target": "targets/react/4/e7.html"
  },
  {
   "id": "e8",
   "t": "Կոճակի կոմպոնենտ",
   "x": "`LikeButton` կոմպոնենտ՝ կարմիր կլոր կոճակ «❤️ Like»։ `App`-ում դիր 2 հատ։",
   "target": "targets/react/4/e8.html"
  },
  {
   "id": "e9",
   "t": "Կոմպոնենտ կոմպոնենտի մեջ",
   "x": "`Logo` (🚀 CodeBridge) կոմպոնենտը օգտագործիր `Header`-ի մեջ, իսկ `Header`-ը՝ `App`-ում։",
   "target": "targets/react/4/e9.html"
  },
  {
   "id": "e10",
   "t": "Նկարի կոմպոнենտ",
   "x": "`Avatar` կոմպոնենտ՝ կլոր նկար `avatar-c.svg` (100×100, `borderRadius: \"50%\"`)։",
   "target": "targets/react/4/e10.html",
   "assets": [
    "avatar-c.svg"
   ]
  },
  {
   "id": "e11",
   "t": "Քարտ կոմպոնենտ",
   "x": "`PetCard` կոմպոնենտ՝ շան նկար, անուն «Բոբիկ» և «3 տարեկան»։ Ձևավորիր `App.css`-ով `.pet-card` class-ով։",
   "target": "targets/react/4/e11.html",
   "assets": [
    "dog.svg"
   ]
  },
  {
   "id": "e12",
   "t": "Երկու քարտ կողք կողքի",
   "x": "Նախորդ `PetCard`-ը `App`-ում օգտագործիր 2 անգամ և դիր կողք կողքի (`display: \"flex\"`, `gap`)։",
   "target": "targets/react/4/e12.html",
   "assets": [
    "dog.svg"
   ]
  },
  {
   "id": "e13",
   "t": "Կոմպոնենտը առանձին ֆայլում",
   "x": "Ստեղծիր `src/components/Weather.jsx`՝ `export default function Weather()` «☀️ Երևան 28°»։ `App`-ում `import Weather from \"./components/Weather\"`։",
   "target": "targets/react/4/e13.html"
  },
  {
   "id": "e14",
   "t": "Մեծատառով անուն",
   "x": "Ինչո՞ւ `<header />`-ը և `<Header />`-ը տարբեր բաներ են React-ի համար։ Ի՞նչ կլինի, եթե կոմպոնենտը կոչես `header`։",
   "kind": "Հարց"
  },
  {
   "id": "e15",
   "t": "Էջի կմախք",
   "x": "Ստեղծիր `Header`, `Main` և `Footer` կոմպոնենտներ տարբեր ֆոներով և `App`-ում դիր իրար տակ՝ էջի տեսքով։",
   "target": "targets/react/4/e15.html"
  },
  {
   "id": "e16",
   "t": "Պատահական օր",
   "x": "`DayTip` կոմպոնենտ, որն ամեն բացելիս պատահական ցույց է տալիս մեկը՝ «Ջուր խմիր 💧», «Կարդա 📚», «Վազիր 🏃»։",
   "target": "targets/react/4/e16.html"
  },
  {
   "id": "e17",
   "t": "Ողջույն ըստ ժամի",
   "x": "`Greeting` կոմպոնենտ՝ `new Date().getHours()`-ով ցույց տուր «Բարի լույս» (մինչև 12), «Բարի օր» (մինչև 18) կամ «Բարի երեկո»։",
   "target": "targets/react/4/e17.html"
  },
  {
   "id": "e18",
   "t": "Լրացրու կոմպոնենտը",
   "x": "Լրացրու բացերը, որ էկրանին երևա «🐱 Մյաու» 2 անգամ։",
   "kind": "Լրացրու բացերը",
   "code": "function ___() {\n  ___ <p>🐱 Մյաու</p>;\n}\n\nexport default function App() {\n  return (\n    <>\n      <Cat ___\n      <Cat />\n    </>\n  );\n}",
   "target": "targets/react/4/e18.html"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Բաժանիր մասերի",
   "x": "Այս մեծ `App`-ը բաժանիր 3 կոմպոնենտի՝ `Profile`, `Skills`, `Contact`։ Էջի տեսքը չպետք է փոխվի։",
   "kind": "Բաժանիր կոմպոնենտների",
   "code": "export default function App() {\n  return (\n    <div>\n      <img src=\"/avatar-a.svg\" width=\"80\" />\n      <h2>Մարի</h2>\n      <h3>Ինչ գիտեմ</h3>\n      <ul>\n        <li>HTML</li>\n        <li>CSS</li>\n        <li>JS</li>\n      </ul>\n      <p>📧 mari@mail.am</p>\n    </div>\n  );\n}",
   "target": "targets/react/4/m1.html",
   "assets": [
    "avatar-a.svg"
   ]
  },
  {
   "id": "m2",
   "t": "Խանութի էջ",
   "x": "`ProductCard` կոմպոնենտ (նկար, անուն, գին, «Գնել» կոճակ) և `Shop`, որը 3 քարտ է ցույց տալիս շարքով։ `App`-ում՝ `Header` և `Shop`։",
   "target": "targets/react/4/m2.html",
   "assets": [
    "apple.svg"
   ]
  },
  {
   "id": "m3",
   "t": "Զառ",
   "x": "`Dice` կոմպոնենտ, որն ամեն բացելիս ցույց է տալիս պատահական զառ (⚀ ⚁ ⚂ ⚃ ⚄ ⚅) և թիվը։ `App`-ում՝ 2 զառ։",
   "target": "targets/react/4/m3.html"
  },
  {
   "id": "m4",
   "t": "Դասացուցակ",
   "x": "`Schedule` կոմպոնենտ՝ աղյուսակ 3 տողով (օր, դաս)։ `Title` կոմպոնենտը վերևում։",
   "target": "targets/react/4/m4.html"
  },
  {
   "id": "m5",
   "t": "Ավելացրու Footer",
   "x": "Այս էջին ավելացրու `Footer` կոմպոնենտ, որը ցույց է տալիս ընթացիկ տարին (`new Date().getFullYear()`) և «Պատրաստված է ❤️-ով»։",
   "kind": "Ավելացրու ֆունկցիա",
   "code": "function Header() {\n  return <h1>Իմ բլոգը</h1>;\n}\n\nexport default function App() {\n  return (\n    <div>\n      <Header />\n      <p>Այսօր սովորեցի կոմպոնենտներ։</p>\n    </div>\n  );\n}",
   "target": "targets/react/4/m5.html"
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Ինչո՞ւ չի երևում",
   "x": "Էջում ոչինչ չի երևում։ Գտիր 3 սխալը։",
   "kind": "Գտիր սխալը",
   "code": "function welcome() {\n  <h1>Բարև</h1>;\n}\n\nexport default function App() {\n  return (\n    <div>\n      <welcome />\n    </div>\n  )\n}",
   "target": "targets/react/4/x1.html"
  },
  {
   "id": "x2",
   "t": "Քանի՞ հատ",
   "x": "Քանի՞ 🍕 կերևա էջում։",
   "kind": "Գուշակիր արդյունքը",
   "code": "function Slice() {\n  return <span>🍕</span>;\n}\n\nfunction Pizza() {\n  return (\n    <div>\n      <Slice />\n      <Slice />\n      <Slice />\n    </div>\n  );\n}\n\nexport default function App() {\n  return (\n    <>\n      <Pizza />\n      <Pizza />\n      <Slice />\n    </>\n  );\n}"
  },
  {
   "id": "x3",
   "t": "Էմոջի դեմք",
   "x": "Ստեղծիր `Face` կոմպոնենտ, որը հավաքում է դեմք պատահական մասերից՝ աչքեր (👀 😑 🤩), քիթ (👃 🐽) և բերան (👄 😬 🫦)։ Ամեն թարմացնելիս՝ նոր ծիծաղելի դեմք։",
   "kind": "Մինի խաղ",
   "target": "targets/react/4/x3.html"
  },
  {
   "id": "x4",
   "t": "Կոմպոնենտների մրցույթ",
   "x": "Ո՞վ ամենաարագը կհավաքի էջ 5 կոմպոնենտից՝ `Navbar`, `Hero`, `Features`, `Gallery`, `Footer`։ Ամեն մեկը պետք է ունենա իր ոճը։",
   "kind": "Արագության մրցույթ",
   "minutes": 10,
   "target": "targets/react/4/x4.html",
   "assets": [
    "sun.svg",
    "moon.svg",
    "star.svg"
   ]
  },
  {
   "id": "x5",
   "t": "Իմ սենյակը կոմպոնենտներով",
   "x": "Նկարագրիր քո սենյակը կոմպոնենտներով՝ `Bed`, `Desk`, `Window`, `Toy`… Ամեն կոմպոնենտ ունի էմոջի կամ նկար և ոճ։ `App`-ում հավաքիր սենյակը։",
   "kind": "Ազատ թեմա"
  }
 ]
});

CB.add("react", 11, {
 "easy": [
  {
   "id": "e1",
   "t": "Տեղադրիր router-ը",
   "x": "Տերմինալում գրիր `npm install react-router-dom`։ Որտե՞ղ `package.json`-ում կերևա նոր փաթեթը։ Ինչո՞ւ էջերը փոխվում են առանց ամբողջ կայքը թարմացնելու (SPA)։",
   "kind": "Հարց"
  },
  {
   "id": "e2",
   "t": "Երկու էջ",
   "x": "`BrowserRouter`, `Routes` և երկու `Route`՝ `/` → «🏠 Գլխավոր» և `/about` → «ℹ️ Մեր մասին»։ Վերևում երկու `Link`։",
   "target": "targets/react/11/e2.html"
  },
  {
   "id": "e3",
   "t": "Երեք էջ և նավիգացիա",
   "x": "Էջեր `/`, `/games`, `/contact`։ Նավիգացիան մուգ գոտում, հղումները՝ սպիտակ։",
   "target": "targets/react/11/e3.html"
  },
  {
   "id": "e4",
   "t": "404 էջ",
   "x": "Ավելացրու `path=\"*\"` Route, որը ցույց է տալիս «😵 404 — Էջը չգտնվեց»։ Ստեղծիր հղում դեպի գոյություն չունեցող `/pizza` էջ։",
   "target": "targets/react/11/e4.html"
  },
  {
   "id": "e5",
   "t": "Link թե a",
   "x": "Ի՞նչ տարբերություն կա `<a href=\"/about\">`-ի և `<Link to=\"/about\">`-ի միջև։ Ի՞նչ է կատարվում էջի հետ `<a>` սեղմելիս։",
   "kind": "Հարց"
  },
  {
   "id": "e6",
   "t": "Էջերը առանձին կոմպոնենտներ",
   "x": "Ստեղծիր `Home`, `Animals`, `Food` կոմպոնենտներ (ամեն մեկը իր էմոջիով և պարբերությամբ) և միացրու router-ով։",
   "target": "targets/react/11/e6.html"
  },
  {
   "id": "e7",
   "t": "NavLink ակտիվ հղում",
   "x": "`NavLink`-ով նավիգացիա, որտեղ ակտիվ էջի հղումը կարմիր և թավ է (`style={({ isActive }) => ...}`)։",
   "target": "targets/react/11/e7.html"
  },
  {
   "id": "e8",
   "t": "Կոճակով էջ",
   "x": "`useNavigate`-ով «Սկսել խաղը ▶» կոճակը տանում է `/game` էջ։",
   "target": "targets/react/11/e8.html"
  },
  {
   "id": "e9",
   "t": "Հետ գնա",
   "x": "`/` էջից Link դեպի `/info`։ `/info`-ում կոճակ «← Հետ» (`navigate(-1)`)։",
   "target": "targets/react/11/e9.html"
  },
  {
   "id": "e10",
   "t": "Պարամետր URL-ում",
   "x": "Route `/hello/:name`։ `useParams`-ով ցույց տուր «Բարև, Աննա» (`/hello/Աննա`)։ Ստեղծիր 3 հղում տարբեր անուններով։",
   "target": "targets/react/11/e10.html"
  },
  {
   "id": "e11",
   "t": "Ապրանքի էջ id-ով",
   "x": "`products` զանգված։ Գլխավորում `map`-ով հղումներ (`/product/1`…), իսկ `/product/:id` էջում `find`-ով գտիր ապրանքը և ցույց տուր անունն ու գինը։",
   "target": "targets/react/11/e11.html"
  },
  {
   "id": "e12",
   "t": "Լրացրու Route-երը",
   "x": "Լրացրու, որ `/cats` էջը ցույց տա 🐱, իսկ `/dogs`-ը՝ 🐶։",
   "kind": "Լրացրու բացերը",
   "code": "import { BrowserRouter, ___, Route, Link } from \"react-router-dom\";\n\nexport default function App() {\n  return (\n    <___>\n      <Link ___=\"/cats\">Կատուներ</Link> <Link to=\"/dogs\">Շներ</Link>\n      <Routes>\n        <Route ___=\"/cats\" element={<h1>🐱</h1>} />\n        <Route path=\"/dogs\" ___={<h1>🐶</h1>} />\n      </Routes>\n    </BrowserRouter>\n  );\n}",
   "target": "targets/react/11/e12.html"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Layout և Outlet",
   "x": "`Layout` կոմպոնենտ՝ վերևում նավիգացիա, ներքևում ստորագիր, մեջտեղում `<Outlet />`։ Բոլոր էջերը դիր `Layout`-ի ներսում (`<Route element={<Layout />}>`)։",
   "target": "targets/react/11/m1.html"
  },
  {
   "id": "m2",
   "t": "Մուտքից հետո",
   "x": "Էջ `/login`՝ անվան input և «Մուտք» կոճակ։ Սեղմելիս `navigate(\"/welcome/\" + name)`, իսկ `/welcome/:name` էջը ասում է «Բարի գալուստ, Անի 👋»։",
   "target": "targets/react/11/m2.html"
  },
  {
   "id": "m3",
   "t": "Կենդանիների կատալոգ",
   "x": "Կենդանիների զանգված (id, անուն, էմոջի, նկարագրություն)։ Գլխավորում՝ քարտեր-հղումներ, `/animal/:id` էջում՝ մանրամասները և «Հաջորդը →» հղում։",
   "target": "targets/react/11/m3.html"
  },
  {
   "id": "m4",
   "t": "Պաշտպանված էջ",
   "x": "`isLoggedIn` state։ `/secret` էջը ցույց է տալիս «🔐 Գաղտնի տվյալներ» միայն մուտք գործածներին, իսկ մյուսներին `<Navigate to=\"/\" />`-ով հետ է ուղարկում։",
   "target": "targets/react/11/m4.html"
  },
  {
   "id": "m5",
   "t": "Ավելացրու էջ",
   "x": "Այս կայքին ավելացրու «Պատկերասրահ» էջ (`/gallery`) 3 նկարով և հղում նավիգացիայում։",
   "kind": "Ավելացրու ֆունկցիա",
   "code": "import { BrowserRouter, Routes, Route, Link } from \"react-router-dom\";\n\nexport default function App() {\n  return (\n    <BrowserRouter>\n      <nav>\n        <Link to=\"/\">Գլխավոր</Link>\n      </nav>\n      <Routes>\n        <Route path=\"/\" element={<h1>Իմ կայքը</h1>} />\n      </Routes>\n    </BrowserRouter>\n  );\n}",
   "target": "targets/react/11/m5.html",
   "assets": [
    "mountain.svg",
    "sea.svg",
    "forest.svg"
   ]
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Էջերը չեն բացվում",
   "x": "Հղումները թարմացնում են ամբողջ էջը, իսկ «Մեր մասին» էջը երբեք չի երևում։ Գտիր 3 սխալը։",
   "kind": "Գտիր սխալը",
   "code": "import { BrowserRouter, Routes, Route, Link } from \"react-router-dom\";\n\nexport default function App() {\n  return (\n    <BrowserRouter>\n      <a href=\"/\">Գլխավոր</a> <Link href=\"/about\">Մեր մասին</Link>\n      <Routes>\n        <Route path=\"/\" element={Home} />\n        <Route path=\"about\" component={<h1>Մեր մասին</h1>} />\n      </Routes>\n    </BrowserRouter>\n  );\n}",
   "target": "targets/react/11/x1.html"
  },
  {
   "id": "x2",
   "t": "Ո՞ր էջը կբացվի",
   "x": "Սեղմում ենք «Գնա» կոճակը։ Ի՞նչ կգրվի `h1`-ում։",
   "kind": "Գուշակիր արդյունքը",
   "code": "import { BrowserRouter, Routes, Route, useNavigate, useParams } from \"react-router-dom\";\n\nfunction Start() {\n  const navigate = useNavigate();\n  return <button onClick={() => navigate(\"/user/7/score\")}>Գնա</button>;\n}\n\nfunction Score() {\n  const { id } = useParams();\n  return <h1>Խաղացող {id * 2}</h1>;\n}\n\nexport default function App() {\n  return (\n    <BrowserRouter>\n      <Routes>\n        <Route path=\"/\" element={<Start />} />\n        <Route path=\"/user/:id\" element={<h1>Պրոֆիլ</h1>} />\n        <Route path=\"/user/:id/score\" element={<Score />} />\n        <Route path=\"*\" element={<h1>404</h1>} />\n      </Routes>\n    </BrowserRouter>\n  );\n}"
  },
  {
   "id": "x3",
   "t": "Քվեստ էջերով",
   "x": "Արկածային խաղ՝ ամեն էջ (`/room/:id`) սենյակ է՝ պատմությամբ և 2 հղմամբ («Ձախ դուռ», «Աջ դուռ»)։ Մի սենյակում 💎 գանձ է, մյուսում 🐉 վիշապ (նորից սկսել)։",
   "kind": "Մինի խաղ",
   "target": "targets/react/11/x3.html"
  },
  {
   "id": "x4",
   "t": "Router մրցույթ",
   "x": "Ո՞վ ամենաարագը կստեղծի 4 էջանի կայք (Գլխավոր, Նկարներ, Մեր մասին, Կապ)՝ ընդհանուր `Layout`-ով, ակտիվ `NavLink`-ով և 404 էջով։",
   "kind": "Արագության մրցույթ",
   "minutes": 12,
   "target": "targets/react/11/x4.html"
  },
  {
   "id": "x5",
   "t": "Իմ բազմաէջ կայքը",
   "x": "Ստեղծիր քո սիրելի խաղի / ֆիլմի / սպորտի մասին բազմաէջ կայք՝ Layout, NavLink, պարամետրով էջեր (`/hero/:id`) և 404։",
   "kind": "Ազատ թեմա"
  }
 ]
});

CB.add("react", 12, {
 "easy": [
  {
   "id": "e1",
   "t": "Շան նկար",
   "x": "Բեռնվելիս `useEffect`-ով `fetch(\"https://dog.ceo/api/breeds/image/random\")` և `data.message`-ը ցույց տուր `img`-ում։",
   "target": "targets/react/12/e1.html"
  },
  {
   "id": "e2",
   "t": "async/await-ով",
   "x": "Նույնը գրիր `async function load()`-ով `useEffect`-ի ներսում և կանչիր այն։",
   "target": "targets/react/12/e2.html"
  },
  {
   "id": "e3",
   "t": "Բեռնվում է…",
   "x": "Մինչև պատասխանը գալը ցույց տուր «⏳ Բեռնվում է…» (`loading` state), հետո՝ կատվի փաստը (`https://catfact.ninja/fact` → `fact`)։",
   "target": "targets/react/12/e3.html"
  },
  {
   "id": "e4",
   "t": "Պիկաչու",
   "x": "`https://pokeapi.co/api/v2/pokemon/pikachu`։ Ցույց տուր անունը (`name`) և նկարը (`sprites.front_default`)։",
   "target": "targets/react/12/e4.html"
  },
  {
   "id": "e5",
   "t": "Օգտատերերի ցուցակ",
   "x": "`https://jsonplaceholder.typicode.com/users`։ `map`-ով ցույց տուր բոլոր անունները (`key={u.id}`)։",
   "target": "targets/react/12/e5.html"
  },
  {
   "id": "e6",
   "t": "Քանի՞ օգտատեր",
   "x": "Նույն API-ից ցույց տուր միայն քանակը՝ «👥 10 օգտատեր»։",
   "target": "targets/react/12/e6.html"
  },
  {
   "id": "e7",
   "t": "Մեկ գործ",
   "x": "`https://jsonplaceholder.typicode.com/todos/1`։ Ցույց տուր `title`-ը և ✅ կամ ⬜ ըստ `completed`-ի։",
   "target": "targets/react/12/e7.html"
  },
  {
   "id": "e8",
   "t": "Կոճակով նոր շուն",
   "x": "Կոճակ «🐶 Նոր շուն», որը ամեն սեղմելիս նոր նկար է բերում։",
   "target": "targets/react/12/e8.html"
  },
  {
   "id": "e9",
   "t": "Երևանի եղանակը",
   "x": "`https://api.open-meteo.com/v1/forecast?latitude=40.18&longitude=44.51&current_weather=true`։ Ցույց տուր ջերմաստիճանը և քամին (`current_weather.temperature`, `windspeed`)։",
   "target": "targets/react/12/e9.html"
  },
  {
   "id": "e10",
   "t": "Սխալի դեպքում",
   "x": "`https://jsonplaceholder.typicode.com/posts/1`։ Եթե `r.ok` չէ, ցույց տուր կարմիր «❌ Սխալ է տեղի ունեցել», հակառակ դեպքում՝ վերնագիրը։",
   "target": "targets/react/12/e10.html"
  },
  {
   "id": "e11",
   "t": "Ռիկ և Մորթի",
   "x": "`https://rickandmortyapi.com/api/character/1`։ Քարտ՝ նկար, անուն, `status` (Alive՝ 🟢, Dead՝ 🔴)։",
   "target": "targets/react/12/e11.html"
  },
  {
   "id": "e12",
   "t": "Լրացրու fetch-ը",
   "x": "Լրացրու, որ գրառման վերնագիրը երևա։",
   "kind": "Լրացրու բացերը",
   "code": "import { useState, useEffect } from \"react\";\n\nexport default function App() {\n  const [post, setPost] = useState(___);\n  useEffect(() => {\n    ___(\"https://jsonplaceholder.typicode.com/posts/2\")\n      .then((r) => r.___())\n      .then((d) => setPost(___));\n  }, ___);\n  return <h2>{post ? post.title : \"⏳\"}</h2>;\n}",
   "target": "targets/react/12/e12.html"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Համարով գրառում",
   "x": "`number` input (1-100) և `useEffect([id])`, որը ամեն փոփոխությունից հետո բերում է `https://jsonplaceholder.typicode.com/posts/${id}` և ցույց տալիս վերնագիրը։",
   "target": "targets/react/12/m1.html"
  },
  {
   "id": "m2",
   "t": "Պոկեմոնի որոնում",
   "x": "Input և «Գտնել» կոճակ։ Բերիր `https://pokeapi.co/api/v2/pokemon/` + անունը։ Եթե չկա (`!r.ok`)՝ «Այդպիսի պոկեմոն չկա 😕»։",
   "target": "targets/react/12/m2.html"
  },
  {
   "id": "m3",
   "t": "Շների պատկերասրահ",
   "x": "`https://dog.ceo/api/breeds/image/random/6` (6 նկար)։ Ցույց տուր ցանցով, և «🔄 Թարմացնել» կոճակ։",
   "target": "targets/react/12/m3.html"
  },
  {
   "id": "m4",
   "t": "Անելիքներ API-ից",
   "x": "`https://jsonplaceholder.typicode.com/todos?userId=1`։ Ցույց տուր գործերը, վերևում «✅ 3 / 10», և կոճակներ «Բոլորը / Արված / Չարված» ֆիլտրով։",
   "target": "targets/react/12/m4.html"
  },
  {
   "id": "m5",
   "t": "Օգտատեր և իր գրառումները",
   "x": "Այս օգտատերերի ցուցակին ավելացրու՝ անվան վրա սեղմելիս ներքևում բեռնվեն նրա գրառումները (`/posts?userId=` + id)։",
   "kind": "Ավելացրու ֆունկցիա",
   "code": "import { useState, useEffect } from \"react\";\n\nexport default function App() {\n  const [users, setUsers] = useState([]);\n  useEffect(() => {\n    fetch(\"https://jsonplaceholder.typicode.com/users\")\n      .then((r) => r.json())\n      .then(setUsers);\n  }, []);\n  return (\n    <ul>\n      {users.map((u) => (\n        <li key={u.id}>{u.name}</li>\n      ))}\n    </ul>\n  );\n}",
   "target": "targets/react/12/m5.html"
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Անվերջ հարցումներ",
   "x": "Այս կոմպոնենտը անընդհատ հարցումներ է ուղարկում և էկրանին `[object Promise]` է գրում։ Գտիր 3 սխալը։",
   "kind": "Գտիր սխալը",
   "code": "import { useState, useEffect } from \"react\";\n\nexport default function App() {\n  const [fact, setFact] = useState(\"\");\n  useEffect(() => {\n    const r = fetch(\"https://catfact.ninja/fact\");\n    setFact(r.json());\n  });\n  return <p>{fact}</p>;\n}",
   "target": "targets/react/12/x1.html"
  },
  {
   "id": "x2",
   "t": "Ի՞նչ կտպվի առաջինը",
   "x": "Ի՞նչ հերթականությամբ կտպվեն տողերը։",
   "kind": "Գուշակիր արդյունքը",
   "code": "import { useEffect } from \"react\";\n\nexport default function App() {\n  console.log(\"1 render\");\n  useEffect(() => {\n    console.log(\"2 effect\");\n    fetch(\"https://jsonplaceholder.typicode.com/todos/1\")\n      .then((r) => r.json())\n      .then(() => console.log(\"4 data\"));\n    console.log(\"3 after fetch\");\n  }, []);\n  return <p>Նայիր console-ին</p>;\n}"
  },
  {
   "id": "x3",
   "t": "Ո՞վ է այս պոկեմոնը",
   "x": "Բեռնիր պատահական պոկեմոն (1–150)։ Ցույց տուր միայն նկարը սև ստվերով (`filter: brightness(0)`)։ Գուշակիր անունը. ճիշտ լինելու դեպքում նկարը գունավորվում է և +1 միավոր, «Հաջորդը» կոճակով՝ նոր պոկեմոն։",
   "kind": "Մինի խաղ",
   "target": "targets/react/12/x3.html"
  },
  {
   "id": "x4",
   "t": "API մրցույթ",
   "x": "Ո՞վ ամենաարագը կստեղծի Rick & Morty-ի հերոսների ցանց (`https://rickandmortyapi.com/api/character` → `results`)՝ նկար, անուն և «Loading…» սկզբում։",
   "kind": "Արագության մրցույթ",
   "minutes": 10,
   "target": "targets/react/12/x4.html"
  },
  {
   "id": "x5",
   "t": "Իմ API հավելվածը",
   "x": "Ընտրիր API (շներ, պոկեմոններ, եղանակ, Rick & Morty) և ստեղծիր փոքր հավելված՝ բեռնում, loading, սխալ, որոնում կամ ֆիլտր և գեղեցիկ քարտեր։",
   "kind": "Ազատ թեմա"
  }
 ]
});

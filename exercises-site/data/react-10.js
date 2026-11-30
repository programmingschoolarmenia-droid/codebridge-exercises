CB.add("react", 10, {
 "easy": [
  {
   "id": "e1",
   "t": "Հայելի",
   "x": "`input` և `text` state։ Ինչ գրում ես, անմիջապես երևում է տակը (`value` + `onChange`)։",
   "target": "targets/react/10/e1.html"
  },
  {
   "id": "e2",
   "t": "Մեծատառերով",
   "x": "Գրածը ցույց տուր մեծատառերով՝ գրելու ընթացքում։",
   "target": "targets/react/10/e2.html"
  },
  {
   "id": "e3",
   "t": "Քանի՞ տառ",
   "x": "Ցույց տուր գրածի երկարությունը՝ «5 տառ»։",
   "target": "targets/react/10/e3.html"
  },
  {
   "id": "e4",
   "t": "Մաքրիր input-ը",
   "x": "`input` և «Մաքրել» կոճակ, որը դատարկում է այն (`setText(\"\")`)։",
   "target": "targets/react/10/e4.html"
  },
  {
   "id": "e5",
   "t": "Անուն և ազգանուն",
   "x": "Երկու `input`։ Տակը ցույց տուր «Բարև, Աննա Սարգսյան»։",
   "target": "targets/react/10/e5.html"
  },
  {
   "id": "e6",
   "t": "Գույնը input-ից",
   "x": "Գրիր գույնի անունը (red, green...)՝ տեքստը ներկվում է այդ գույնով։",
   "target": "targets/react/10/e6.html"
  },
  {
   "id": "e7",
   "t": "Թվի քառակուսին",
   "x": "`type=\"number\"` input։ Ցույց տուր թվի քառակուսին։",
   "target": "targets/react/10/e7.html"
  },
  {
   "id": "e8",
   "t": "Ցույց տուր գաղտնաբառը",
   "x": "Գաղտնաբառի `input` և 👁 կոճակ, որը `type`-ը փոխում է `password` ↔ `text`։",
   "target": "targets/react/10/e8.html"
  },
  {
   "id": "e9",
   "t": "Կոճակն անջատված է",
   "x": "«Ուղարկել» կոճակը `disabled` է, քանի դեռ input-ում ոչինչ գրված չէ։",
   "target": "targets/react/10/e9.html"
  },
  {
   "id": "e10",
   "t": "Քանի՞ «ա»",
   "x": "Հաշվիր, թե քանի «ա» տառ կա գրածում (`split(\"ա\").length - 1`)։",
   "target": "targets/react/10/e10.html"
  },
  {
   "id": "e11",
   "t": "Textarea և սահմանափակում",
   "x": "`textarea`, որի տակ «12 / 100»։ 100-ից ավել տառ գրել չի թույլատրվում (`maxLength`)։",
   "target": "targets/react/10/e11.html"
  },
  {
   "id": "e12",
   "t": "Checkbox",
   "x": "Checkbox «Համաձայն եմ»։ Նշված լինելու դեպքում երևում է «✅ Շնորհակալություն»։",
   "target": "targets/react/10/e12.html"
  },
  {
   "id": "e13",
   "t": "Select",
   "x": "`select` 3 քաղաքով։ Ընտրածը երևում է տակը։",
   "target": "targets/react/10/e13.html"
  },
  {
   "id": "e14",
   "t": "Ռադիո կոճակներ",
   "x": "3 ռադիո (🍕 🍔 🌮)։ Ընտրածը ցույց տուր մեծ։",
   "target": "targets/react/10/e14.html"
  },
  {
   "id": "e15",
   "t": "Range սլայդեր",
   "x": "`type=\"range\"` 10-ից 80։ Տեքստի չափը փոխվում է սլայդերով։",
   "target": "targets/react/10/e15.html"
  },
  {
   "id": "e16",
   "t": "Ֆորմա onSubmit-ով",
   "x": "Ֆորմա անունով և «Ուղարկել» կոճակով։ `onSubmit`-ում `e.preventDefault()` և ցույց տուր «Շնորհակալություն, Աննա!»։",
   "target": "targets/react/10/e16.html"
  },
  {
   "id": "e17",
   "t": "Օբյեկտ state ֆորմայի համար",
   "x": "Մեկ state՝ `{ name: \"\", age: \"\" }` երկու input-ով (`{ ...form, [e.target.name]: e.target.value }`)։ Տակը՝ «Աննա, 11 տարեկան»։",
   "target": "targets/react/10/e17.html"
  },
  {
   "id": "e18",
   "t": "Ապրանքի գինը",
   "x": "`product` state `{ name: \"Գնդակ\", price: 3000 }`։ Input-ով փոխիր գինը, անունը թող մնա։",
   "target": "targets/react/10/e18.html"
  },
  {
   "id": "e19",
   "t": "Uncontrolled input",
   "x": "Առանց state-ի input (`defaultValue=\"Երևան\"`, `name=\"city\"`)։ Ֆորմա ուղարկելիս կարդա արժեքը `e.target.city.value`-ով և ցույց տուր alert-ով։",
   "target": "targets/react/10/e19.html"
  },
  {
   "id": "e20",
   "t": "Controlled թե uncontrolled",
   "x": "Ո՞րն է տարբերությունը `value={text}` + `onChange` և `defaultValue` input-ների միջև։ Ե՞րբ է պետք controlled input։",
   "kind": "Հարց"
  },
  {
   "id": "e21",
   "t": "Լրացրու input-ը",
   "x": "Լրացրու, որ գրելիս տակը երևա «Բարև, ...»։",
   "kind": "Լրացրու բացերը",
   "code": "import { useState } from \"react\";\n\nexport default function App() {\n  const [name, setName] = useState(___);\n  return (\n    <div>\n      <input value={___} onChange={(e) => setName(e.___.___)} />\n      <p>Բարև, {name}</p>\n    </div>\n  );\n}",
   "target": "targets/react/10/e21.html"
  }
 ],
 "medium": [
  {
   "id": "m1",
   "t": "Անելիքների ցուցակ",
   "x": "`input` և «Ավելացնել»։ Գործը ավելանում է ցուցակին, input-ը մաքրվում է։ Դատարկ գործ չի ավելանում։ Ամեն գործի կողքին ❌։",
   "target": "targets/react/10/m1.html"
  },
  {
   "id": "m2",
   "t": "Որոնում ցուցակում",
   "x": "Մրգերի ցուցակ և որոնման input։ Ցույց տուր միայն այն մրգերը, որոնք պարունակում են գրածը (`includes`)։",
   "target": "targets/react/10/m2.html"
  },
  {
   "id": "m3",
   "t": "Գրանցման ստուգում",
   "x": "Ֆորմա՝ անուն, էլ. փոստ, գաղտնաբառ։ Ուղարկելիս ստուգիր՝ անունը դատարկ չէ, փոստը ունի «@», գաղտնաբառը ≥ 6։ Սխալները ցույց տուր կարմիր, իսկ եթե ամեն ինչ լավ է՝ «Գրանցված է 🎉»։",
   "target": "targets/react/10/m3.html"
  },
  {
   "id": "m4",
   "t": "Հաշվիչ մեքենա",
   "x": "Երկու թվի input և `select` (+ − × ÷)։ Արդյունքը երևում է անմիջապես։ 0-ի բաժանելիս՝ «Չի կարելի 🙅»։",
   "target": "targets/react/10/m4.html"
  },
  {
   "id": "m5",
   "t": "Մեկնաբանություններ",
   "x": "Անուն և մեկնաբանություն (textarea) դաշտերով ֆորմա։ Ուղարկելիս մեկնաբանությունը ավելանում է ցուցակին («Աննա: Լավ էր»), դաշտերը մաքրվում են։",
   "target": "targets/react/10/m5.html"
  },
  {
   "id": "m6",
   "t": "Գույն ընտրող",
   "x": "Այս քառակուսուն ավելացրու 3 սլայդեր (R, G, B 0-ից 255), որոնք փոխում են նրա գույնը, և տակը ցույց տուր `rgb(…)` տեքստը։",
   "kind": "Ավելացրու ֆունկցիա",
   "code": "export default function App() {\n  return <div style={{ width: \"150px\", height: \"150px\", background: \"rgb(0, 0, 0)\" }}></div>;\n}",
   "target": "targets/react/10/m6.html"
  }
 ],
 "extra": [
  {
   "id": "x1",
   "t": "Չեմ կարողանում գրել",
   "x": "Input-ում ոչինչ չի գրվում, իսկ ֆորման թարմացնում է էջը։ Գտիր 3 սխալը։",
   "kind": "Գտիր սխալը",
   "code": "import { useState } from \"react\";\n\nexport default function App() {\n  const [name, setName] = useState(\"\");\n  const submit = () => alert(name);\n  return (\n    <form onSubmit={submit}>\n      <input value={name} onChange={(e) => setName(e.value)} />\n      <button onclick={submit}>OK</button>\n    </form>\n  );\n}",
   "target": "targets/react/10/x1.html"
  },
  {
   "id": "x2",
   "t": "Ի՞նչ կլինի գրելիս",
   "x": "Գրում ենք «abc»։ Ի՞նչ կերևա input-ում և պարբերությունում։",
   "kind": "Գուշակիր արդյունքը",
   "code": "import { useState } from \"react\";\n\nexport default function App() {\n  const [text, setText] = useState(\"\");\n  return (\n    <div>\n      <input value={text} onChange={(e) => setText(e.target.value.length > 2 ? text : e.target.value)} />\n      <p>{text.length}</p>\n    </div>\n  );\n}"
  },
  {
   "id": "x3",
   "t": "Գուշակիր թիվը",
   "x": "Համակարգիչը ընտրում է թիվ 1-100։ Input-ով գուշակիր․ պատասխան՝ «Մեծ է ⬆️», «Փոքր է ⬇️» կամ «Գտար 🎉 5 փորձով»։",
   "kind": "Մինի խաղ",
   "target": "targets/react/10/x3.html"
  },
  {
   "id": "x4",
   "t": "Արագ գրող",
   "x": "Ո՞վ ամենաարագը կստեղծի «Իմ պրոֆիլը» ձևաթուղթ՝ անուն, տարիք, սիրելի գույն (select), հոբբիներ (checkbox-ներ)։ Աջ կողմում «կենդանի» քարտը փոխվում է գրելու ընթացքում։",
   "kind": "Արագության մրցույթ",
   "minutes": 10,
   "target": "targets/react/10/x4.html"
  },
  {
   "id": "x5",
   "t": "Իմ մինի-խանութը",
   "x": "Ստեղծիր պատվերի ձև քո հորինած սրճարանի համար՝ ընտրություն (select), քանակ (number), հավելումներ (checkbox), մեկնաբանություն (textarea) և ամփոփում գնով։",
   "kind": "Ազատ թեմա"
  }
 ]
});

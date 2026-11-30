module.exports = {
easy: [
{ t: "Պրոֆիլ սյունով", x: "Ստեղծիր պրոֆիլ՝ նկար, անուն, դեր իրար տակ (`flex-direction: column`) և կենտրոնում։",
  css: `.profile { width: 240px; padding: 20px; background-color: #e3f2fd; border-radius: 20px; display: flex; flex-direction: column; align-items: center; }
.face { width: 100px; border-radius: 50px; }
.role { color: #1e88e5; }`,
  html: `<div class="profile">
  <img class="face" src="@/avatar-a.svg" alt="Աննա">
  <h3>Աննա</h3>
  <div class="role">Դիզայներ</div>
</div>` },
{ t: "Լրացրու ուղղությունը", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ կոճակները լինեն սյունով և աջ եզրին կպած։",
  code: `.panel { display: flex; flex-direction: ___; align-items: ___; }`,
  css: `.panel { width: 300px; padding: 12px; background-color: #eeeeee; display: flex; flex-direction: column; align-items: flex-end; }
.btn { margin: 4px; padding: 10px 16px; color: white; background-color: #3399ff; border-radius: 8px; }`,
  html: `<div class="panel">
  <div class="btn">Պահել</div>
  <div class="btn">Կիսվել</div>
  <div class="btn">Ջնջել</div>
</div>` },
{ t: "Հակառակ հերթականություն", x: "Ստեղծիր 1, 2, 3 տուփեր, բայց էկրանին թող երևան 3, 2, 1 (`row-reverse`)։",
  css: `.row { display: flex; flex-direction: row-reverse; justify-content: center; }
.n { width: 70px; height: 70px; margin: 6px; color: white; font-size: 30px; background-color: #ff9933; border-radius: 12px; display: flex; justify-content: center; align-items: center; }`,
  html: `<div class="row"><div class="n">1</div><div class="n">2</div><div class="n">3</div></div>` },
{ t: "Ի՞նչ դասավորություն", kind: "Գուշակիր արդյունքը", x: "Առանց բացելու ասա՝ տուփերը տողով կլինեն, թե սյունով, և որտեղ կլինեն ծնողի մեջ։",
  code: `.parent { display: flex; flex-direction: column; justify-content: flex-end; align-items: center; height: 300px; }` }
],
medium: [
{ t: "Չաթ", x: "Ստեղծիր չաթի պատուհան՝ հաղորդագրությունները սյունով, քոնը՝ աջում, ընկերոջը՝ ձախում։",
  css: `.chat { width: 340px; padding: 14px; background-color: #eeeeee; border-radius: 16px; display: flex; flex-direction: column; }
.left { display: flex; justify-content: flex-start; }
.right { display: flex; justify-content: flex-end; }
.msg { margin: 4px; padding: 10px 14px; background-color: white; border-radius: 14px; }
.mine { margin: 4px; padding: 10px 14px; color: white; background-color: #3399ff; border-radius: 14px; }`,
  html: `<div class="chat">
  <div class="left"><div class="msg">Բարև 👋</div></div>
  <div class="right"><div class="mine">Բարև, ո՞նց ես</div></div>
  <div class="left"><div class="msg">Լավ, դաս ենք անում?</div></div>
  <div class="right"><div class="mine">Այո, CSS 😎</div></div>
</div>` },
{ t: "Ուղղիր սյունը", kind: "Գտիր սխալը", x: "Քարտերը պետք է սյունով լինեն և կենտրոնում։ Գտիր 4 սխալը։",
  code: `.list { display: block; flex-direction: colum; align-items: centre; }
.card { width: 200px; padding: 10px; margin: 6px; background-color: #ff9933 }
.cards { color: white; }`,
  css: `.list { display: flex; flex-direction: column; align-items: center; }
.card { width: 200px; padding: 10px; margin: 6px; color: white; text-align: center; background-color: #ff9933; border-radius: 10px; }`,
  html: `<div class="list"><div class="card">Առաջին</div><div class="card">Երկրորդ</div><div class="card">Երրորդ</div></div>` }
],
extra: [
{ kind: "Պիքսել արտ", t: "Ձուկ սյուներով", x: "Սյուներով (`column`) ստեղծիր ձուկ՝ պոչ, բարձր մարմին, աչք և քիթ։ Հետո ստեղծիր քո կենդանին։",
  css: `.fish { padding: 20px; background-color: #e1f5fe; display: flex; align-items: center; justify-content: center; }
.col { margin: 3px; display: flex; flex-direction: column; }
.o { width: 30px; height: 30px; margin: 2px; background-color: #ff9933; border-radius: 6px; }
.k { width: 30px; height: 30px; margin: 2px; background-color: #1b1f25; border-radius: 15px; }`,
  html: `<div class="fish">
  <div class="col"><div class="o"></div><div class="o"></div><div class="o"></div></div>
  <div class="col"><div class="o"></div></div>
  <div class="col"><div class="o"></div><div class="o"></div><div class="o"></div></div>
  <div class="col"><div class="o"></div><div class="o"></div><div class="o"></div><div class="o"></div><div class="o"></div></div>
  <div class="col"><div class="o"></div><div class="o"></div><div class="o"></div><div class="o"></div><div class="o"></div></div>
  <div class="col"><div class="k"></div><div class="o"></div><div class="o"></div></div>
  <div class="col"><div class="o"></div></div>
</div>` }
]};

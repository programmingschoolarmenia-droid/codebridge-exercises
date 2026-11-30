module.exports = {
easy: [
{ t: "Փնտրել", x: "Ստեղծիր որոնման այս փոքր ֆորման։",
  html: `<h2>Որոնում</h2>
<form>
<input type="text" placeholder="Ի՞նչ ես փնտրում">
<button>Փնտրել</button>
</form>` },
{ t: "Լրացրու ֆորման", kind: "Լրացրու բացերը", x: "Լրացրու `___`-ները, որ գաղտնաբառը թաքնված լինի, իսկ էլ. փոստի դաշտը ունենա հուշում։",
  code: `<form>
<label>Էլ. փոստ</label>
<input type="email" ___="anun@mail.am">
<label>Գաղտնաբառ</label>
<input type="___">
<___>Մուտք</button>
</form>`,
  html: `<form>
<label>Էլ. փոստ</label>
<input type="email" placeholder="anun@mail.am">
<label>Գաղտնաբառ</label>
<input type="password">
<button>Մուտք</button>
</form>` },
{ t: "Տարբեր input-ներ", x: "Ստեղծիր այս էջը, որտեղ կան տարբեր տեսակի input-ներ՝ գույն, թիվ, ամսաթիվ և սլայդեր։",
  html: `<h2>Իմ կարգավորումները</h2>
<form>
<p><label>Սիրելի գույն</label> <input type="color"></p>
<p><label>Տարիք</label> <input type="number" value="10"></p>
<p><label>Ծննդյան օր</label> <input type="date"></p>
<p><label>Ձայն</label> <input type="range"></p>
</form>` },
{ t: "Ի՞նչ տեսք կունենա", kind: "Գուշակիր արդյունքը", x: "Առանց բացելու ասա՝ ինչ կերևա էկրանին և ինչ արժեք է ընտրված select-ում։",
  code: `<form>
<input type="text" value="Աննա">
<input type="password" value="12345">
<select>
<option>Երևան</option>
<option>Գյումրի</option>
</select>
<button>Ուղարկել</button>
</form>` }
],
medium: [
{ t: "Կինոյի տոմս", x: "Ստեղծիր կինոյի տոմսի պատվերի այս ֆորման։",
  html: `<h1>Կինոյի տոմս</h1>
<form>
<p><label>Անուն</label><br><input type="text" placeholder="Քո անունը"></p>
<p><label>Ֆիլմ</label><br>
<select>
<option>Մուլտֆիլմ</option>
<option>Արկածային</option>
<option>Ֆանտաստիկ</option>
</select></p>
<p><label>Տոմսերի քանակ</label><br><input type="number" value="1"></p>
<p><label>Լրացուցիչ</label><br>
<input type="checkbox"> Ադիբուդի
<input type="checkbox"> Հյութ</p>
<p><label>Մեկնաբանություն</label><br><textarea placeholder="Ուզում եմ առաջին շարքում"></textarea></p>
<button>Պատվիրել</button>
</form>` },
{ t: "Ուղղիր ֆորման", kind: "Գտիր սխալը", x: "Այս ֆորմայում 5 սխալ կա։ Ուղղիր, որ ստացվի ներքևի էջը։",
  code: `<form>
<label>Անուն<label>
<input type="txt" placeholder="Անուն">
<input type="radio"> Տղա
<input type="radio"> Աղջիկ
<select>
<opton>5-րդ դասարան</opton>
<option>6-րդ դասարան</option>
<textarea>Իմ մասին</textarea>
<button>Գրանցվել</buton>
</form>`,
  html: `<form>
<label>Անուն</label>
<input type="text" placeholder="Անուն">
<input type="radio"> Տղա
<input type="radio"> Աղջիկ
<select>
<option>5-րդ դասարան</option>
<option>6-րդ դասարան</option>
</select>
<textarea>Իմ մասին</textarea>
<button>Գրանցվել</button>
</form>` }
],
extra: [
{ kind: "Արագության մրցույթ", minutes: 5, t: "Խաղի գրանցում", x: "Ո՞վ կստեղծի ամենաարագը։ Խաղի գրանցման ֆորմա՝ մականուն, գաղտնաբառ, տարիք, թիմի ընտրություն և «Խաղալ» կոճակ։",
  html: `<h1>Գրանցվիր խաղին</h1>
<form>
<p><input type="text" placeholder="Մականուն"></p>
<p><input type="password" placeholder="Գաղտնաբառ"></p>
<p><input type="number" placeholder="Տարիք"></p>
<p><select>
<option>Կարմիր թիմ</option>
<option>Կապույտ թիմ</option>
</select></p>
<button>Խաղալ</button>
</form>` }
]};

module.exports = {
easy: [
{ t: "Մուտք", x: "Ստեղծիր մուտքի այս ձևը։ Գաղտնաբառը պետք է երևա կետերով։",
  html: `<h2>Մուտք</h2>
<form>
<p><label>Անուն</label><br><input type="text"></p>
<p><label>Գաղտնաբառ</label><br><input type="password"></p>
<button>Մտնել</button>
</form>` },
{ t: "Նոր աշակերտ", x: "Ստեղծիր այս ձևը։ Ամեն դաշտի տիպը տարբեր է։ Օգտագործիր `placeholder`։",
  html: `<h2>Նոր աշակերտ</h2>
<form>
<p><label>Անուն</label><br><input type="text" placeholder="Գրիր անունդ"></p>
<p><label>Էլ. փոստ</label><br><input type="email" placeholder="ani@mail.am"></p>
<p><label>Տարիք</label><br><input type="number" value="10"></p>
<p><label>Ծննդյան օր</label><br><input type="date"></p>
<button>Գրանցվել</button>
</form>` },
{ t: "Ընտրիր", x: "Ստեղծիր այս նշելու վանդակները և կլոր կոճակները։",
  html: `<h2>Ինչ ես սիրում</h2>
<form>
<p><input type="checkbox"> Պիցցա</p>
<p><input type="checkbox"> Պաղպաղակ</p>
<p><input type="checkbox"> Խնձոր</p>
<h2>Քո դասարանը</h2>
<p><input type="radio"> 4-րդ</p>
<p><input type="radio"> 5-րդ</p>
<p><input type="radio"> 6-րդ</p>
</form>` },
{ t: "Կարծիք", x: "Ստեղծիր ընտրացանկ և մեծ տեքստի դաշտ։",
  html: `<h2>Գրիր քո կարծիքը</h2>
<form>
<p><label>Ինչի մասին է</label><br>
<select>
<option>Դաս</option>
<option>Խաղ</option>
<option>Կայք</option>
</select></p>
<p><label>Կարծիք</label><br><textarea placeholder="Գրիր այստեղ"></textarea></p>
<button>Ուղարկել</button>
</form>` }
],
medium: [
{ t: "Խմբակի գրանցում", x: "Ստեղծիր գրանցման այս ամբողջական ձևը։",
  html: `<h1>Գրանցվիր խմբակին</h1>
<img src="@/robot.svg" alt="Ռոբոտ" width="110">
<form>
<p><label>Անուն</label><br><input type="text" placeholder="Անուն"></p>
<p><label>Ազգանուն</label><br><input type="text" placeholder="Ազգանուն"></p>
<p><label>Տարիք</label><br><input type="number" value="10"></p>
<p><label>Խմբակ</label><br>
<select>
<option>Ծրագրավորում</option>
<option>Շախմատ</option>
<option>Նկարչություն</option>
</select></p>
<h3>Օրերը</h3>
<p><input type="checkbox"> Երկուշաբթի</p>
<p><input type="checkbox"> Չորեքշաբթի</p>
<p><input type="checkbox"> Ուրբաթ</p>
<p><label>Ինչու ես ուզում գալ</label><br><textarea></textarea></p>
<button>Գրանցվել</button>
</form>` },
{ t: "Պատվիրիր պիցցա", x: "Ստեղծիր այս պատվերի ձևը։ Գույնի և չափի դաշտերն էլ `input` են։",
  html: `<h1>Պատվիրիր պիցցա</h1>
<form>
<h3>Չափսը</h3>
<p><input type="radio"> Փոքր</p>
<p><input type="radio"> Միջին</p>
<p><input type="radio"> Մեծ</p>
<h3>Ավելացնել</h3>
<p><input type="checkbox"> Պանիր</p>
<p><input type="checkbox"> Սունկ</p>
<p><label>Տուփի գույնը</label> <input type="color"></p>
<p><label>Որքան կծու</label> <input type="range"></p>
<p><label>Քանակ</label> <input type="number" value="1"></p>
<p><label>Հասցե</label><br><input type="text" placeholder="Երևան, Աբովյան 5"></p>
<button>Պատվիրել</button>
</form>` }
],
extra: [
{ kind: "Ազատ թեմա", t: "Իմ հարցաթերթիկը", x: "Ստեղծիր քո հարցաթերթիկը ցանկացած թեմայով՝ խաղեր, կենդանիներ, ֆիլմեր։ Օգտագործիր առնվազն 5 տարբեր տիպի դաշտ։" }
]};

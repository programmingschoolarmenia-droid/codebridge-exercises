module.exports = {
easy: [
{ t: "Անկյուններում", x: "Դիր 4 տուփը ճիշտ այս տեղերում։ Օգտագործիր `position: absolute`, `top` և `left`։",
  css: `.a { position: absolute; top: 20px; left: 20px; width: 100px; height: 100px; background-color: #3399ff; }
.b { position: absolute; top: 20px; left: 500px; width: 100px; height: 100px; background-color: #ff9933; }
.c { position: absolute; top: 240px; left: 20px; width: 100px; height: 100px; background-color: green; }
.d { position: absolute; top: 240px; left: 500px; width: 100px; height: 100px; background-color: red; }`,
  html: `<div class="a"></div>
<div class="b"></div>
<div class="c"></div>
<div class="d"></div>` },
{ t: "Իրար վրա", x: "Տուփերը իրար վրա են ընկած։ Հերթականությունը կարևոր է։",
  css: `.a { position: absolute; top: 30px; left: 30px; width: 180px; height: 180px; background-color: #3399ff; }
.b { position: absolute; top: 90px; left: 110px; width: 180px; height: 180px; background-color: #ff9933; }
.c { position: absolute; top: 150px; left: 190px; width: 180px; height: 180px; background-color: #333333; }`,
  html: `<div class="a"></div>
<div class="b"></div>
<div class="c"></div>` },
{ t: "Թիրախ", x: "Ստեղծիր թիրախը իրար մեջ ընկած շրջաններով։",
  css: `.c1 { position: absolute; top: 20px; left: 20px; width: 300px; height: 300px; background-color: #e0405a; border-radius: 150px; }
.c2 { position: absolute; top: 70px; left: 70px; width: 200px; height: 200px; background-color: white; border-radius: 100px; }
.c3 { position: absolute; top: 120px; left: 120px; width: 100px; height: 100px; background-color: #e0405a; border-radius: 50px; }`,
  html: `<div class="c1"></div>
<div class="c2"></div>
<div class="c3"></div>` },
{ t: "Ժպիտ", x: "Նկարիր դեմք՝ մեծ շրջան, 2 աչք և բերան։",
  css: `.face { position: absolute; top: 20px; left: 20px; width: 300px; height: 300px; background-color: #fdd835; border-radius: 150px; }
.eye1 { position: absolute; top: 110px; left: 100px; width: 40px; height: 40px; background-color: #333333; border-radius: 20px; }
.eye2 { position: absolute; top: 110px; left: 200px; width: 40px; height: 40px; background-color: #333333; border-radius: 20px; }
.mouth { position: absolute; top: 210px; left: 110px; width: 120px; height: 24px; background-color: #e0405a; border-radius: 12px; }`,
  html: `<div class="face"></div>
<div class="eye1"></div>
<div class="eye2"></div>
<div class="mouth"></div>` }
],
medium: [
{ t: "Ձնեմարդ", x: "Ստեղծիր այս ձնեմարդը։ Ամեն մաս իր տեղն ունի։",
  css: `.sky { position: absolute; top: 0; left: 0; width: 460px; height: 460px; background-color: #bfe3fb; }
.ground { position: absolute; top: 400px; left: 0; width: 460px; height: 60px; background-color: white; }
.bottom { position: absolute; top: 260px; left: 140px; width: 180px; height: 180px; background-color: white; border-radius: 90px; }
.middle { position: absolute; top: 160px; left: 165px; width: 130px; height: 130px; background-color: white; border-radius: 65px; }
.head { position: absolute; top: 80px; left: 185px; width: 90px; height: 90px; background-color: white; border-radius: 45px; }
.eye1 { position: absolute; top: 106px; left: 205px; width: 12px; height: 12px; background-color: black; border-radius: 6px; }
.eye2 { position: absolute; top: 106px; left: 243px; width: 12px; height: 12px; background-color: black; border-radius: 6px; }
.nose { position: absolute; top: 124px; left: 224px; width: 22px; height: 10px; background-color: #ff9933; border-radius: 5px; }
.hat { position: absolute; top: 34px; left: 195px; width: 70px; height: 56px; background-color: #333333; }
.brim { position: absolute; top: 84px; left: 176px; width: 108px; height: 10px; background-color: #333333; }`,
  html: `<div class="sky"></div>
<div class="ground"></div>
<div class="bottom"></div>
<div class="middle"></div>
<div class="head"></div>
<div class="eye1"></div>
<div class="eye2"></div>
<div class="nose"></div>
<div class="hat"></div>
<div class="brim"></div>` },
{ t: "Մեքենան ճանապարհին", x: "Ստեղծիր այս տեսարանը տուփերից և շրջաններից։",
  css: `.sky { position: absolute; top: 0; left: 0; width: 640px; height: 280px; background-color: #d7ecff; }
.sun { position: absolute; top: 30px; left: 520px; width: 70px; height: 70px; background-color: #ff9933; border-radius: 35px; }
.road { position: absolute; top: 280px; left: 0; width: 640px; height: 90px; background-color: #444444; }
.line { position: absolute; top: 320px; left: 40px; width: 560px; height: 8px; background-color: white; }
.body { position: absolute; top: 200px; left: 180px; width: 280px; height: 70px; background-color: #3399ff; border-radius: 14px; }
.top { position: absolute; top: 150px; left: 240px; width: 150px; height: 60px; background-color: #1a73cc; border-radius: 14px; }
.window { position: absolute; top: 162px; left: 256px; width: 118px; height: 36px; background-color: #e2f1ff; border-radius: 8px; }
.wheel1 { position: absolute; top: 250px; left: 210px; width: 60px; height: 60px; background-color: #1b1f25; border-radius: 30px; }
.wheel2 { position: absolute; top: 250px; left: 370px; width: 60px; height: 60px; background-color: #1b1f25; border-radius: 30px; }`,
  html: `<div class="sky"></div>
<div class="sun"></div>
<div class="road"></div>
<div class="line"></div>
<div class="body"></div>
<div class="top"></div>
<div class="window"></div>
<div class="wheel1"></div>
<div class="wheel2"></div>` }
],
extra: [
{ kind: "Պիքսել արտ", t: "Ռոբոտի դեմք", x: "Ստեղծիր ռոբոտի դեմք միայն ուղղանկյուններով։ Գույներն ու չափսերը ընտրիր դու, հետո ավելացրու մարմին։",
  css: `.head { position: absolute; top: 60px; left: 60px; width: 240px; height: 200px; background-color: #3399ff; border-radius: 20px; }
.ear1 { position: absolute; top: 120px; left: 30px; width: 30px; height: 70px; background-color: #1a73cc; }
.ear2 { position: absolute; top: 120px; left: 300px; width: 30px; height: 70px; background-color: #1a73cc; }
.eye1 { position: absolute; top: 110px; left: 100px; width: 50px; height: 50px; background-color: white; }
.eye2 { position: absolute; top: 110px; left: 210px; width: 50px; height: 50px; background-color: white; }
.mouth { position: absolute; top: 200px; left: 110px; width: 140px; height: 24px; background-color: #ff9933; }
.pole { position: absolute; top: 20px; left: 174px; width: 12px; height: 40px; background-color: #333333; }`,
  html: `<div class="head"></div>
<div class="ear1"></div>
<div class="ear2"></div>
<div class="eye1"></div>
<div class="eye2"></div>
<div class="mouth"></div>
<div class="pole"></div>` }
]};

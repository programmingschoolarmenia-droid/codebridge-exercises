// Shared pieces of the final website "Արկածների ակումբ" (CSS lessons 17-20).
const head = `.head { position: sticky; top: 0; padding: 14px 28px; background-color: white; box-shadow: 0 2px 10px lightgray; font-family: Arial, sans-serif; display: flex; justify-content: space-between; align-items: center; z-index: 5; }
.logo { font-size: 24px; font-weight: bold; color: #3399ff; }
.nav { display: flex; }
.link { margin-left: 22px; color: #333333; text-decoration: none; transition: color 0.3s; }
.link:hover { color: #ff9933; }`;
const headHtml = `<div class="head">
  <div class="logo">Արկածների ակումբ</div>
  <div class="nav">
    <a class="link" href="#places">Վայրեր</a>
    <a class="link" href="#team">Թիմ</a>
    <a class="link" href="#contact">Կապ</a>
  </div>
</div>`;
const hero = `.hero { position: relative; height: 380px; overflow: hidden; font-family: Arial, sans-serif; }
.hero-pic { position: absolute; top: -150px; left: 0; width: 1200px; }
.hero-text { position: absolute; top: 40px; left: 60px; color: #12355b; }
.hero-title { margin: 0; font-size: 54px; }
.hero-btn { display: inline-block; margin-top: 18px; padding: 14px 32px; color: white; background-color: #ff9933; border-radius: 26px; text-decoration: none; }`;
const heroHtml = `<div class="hero">
  <img class="hero-pic" src="@/mountain.svg" alt="Սարեր">
  <div class="hero-text">
    <h1 class="hero-title">Գնանք արկածի</h1>
    <a class="hero-btn" href="#places">Տեսնել վայրերը</a>
  </div>
</div>`;
const places = `.section { padding: 34px 20px; font-family: Arial, sans-serif; text-align: center; }
.section-title { margin: 0 0 22px; font-size: 34px; color: #3399ff; }
.cards { display: flex; flex-wrap: wrap; justify-content: center; }
.card { width: 270px; margin: 10px; background-color: white; border-radius: 16px; box-shadow: 0 4px 14px lightgray; overflow: hidden; box-sizing: border-box; }
.card-pic { width: 270px; height: 170px; }
.card-name { margin: 14px 0 18px; font-size: 22px; }`;
const placesHtml = `<div class="section" id="places">
  <h2 class="section-title">Մեր վայրերը</h2>
  <div class="cards">
    <div class="card"><img class="card-pic" src="@/sea.svg" alt="Ծով"><div class="card-name">Ծով</div></div>
    <div class="card"><img class="card-pic" src="@/forest.svg" alt="Անտառ"><div class="card-name">Անտառ</div></div>
    <div class="card"><img class="card-pic" src="@/city.svg" alt="Քաղաք"><div class="card-name">Քաղաք</div></div>
  </div>
</div>`;
const team = `.team { padding: 34px 20px; background-color: #eeeeee; font-family: Arial, sans-serif; text-align: center; }
.people { display: flex; flex-wrap: wrap; justify-content: center; }
.person { width: 180px; margin: 10px; display: flex; flex-direction: column; align-items: center; }
.face { width: 110px; height: 110px; border-radius: 55px; }
.who { margin-top: 10px; font-weight: bold; }`;
const teamHtml = `<div class="team" id="team">
  <h2 class="section-title">Մեր թիմը</h2>
  <div class="people">
    <div class="person"><img class="face" src="@/avatar-a.svg" alt="Արամ"><div class="who">Արամ</div><div>Ուղեկցորդ</div></div>
    <div class="person"><img class="face" src="@/avatar-b.svg" alt="Անի"><div class="who">Անի</div><div>Լուսանկարիչ</div></div>
    <div class="person"><img class="face" src="@/avatar-c.svg" alt="Լևոն"><div class="who">Լևոն</div><div>Խոհարար</div></div>
  </div>
</div>`;
const contact = `.contact { padding: 34px 20px; font-family: Arial, sans-serif; display: flex; flex-direction: column; align-items: center; }
.field { width: 340px; margin-bottom: 12px; padding: 14px; font-size: 16px; border: 2px solid #3399ff; border-radius: 10px; box-sizing: border-box; }
.send { width: 340px; padding: 14px; font-size: 18px; color: white; background-color: #ff9933; border: 0; border-radius: 10px; box-sizing: border-box; cursor: pointer; }`;
const contactHtml = `<div class="contact" id="contact">
  <h2 class="section-title">Գրիր մեզ</h2>
  <input class="field" type="text" placeholder="Անուն">
  <input class="field" type="email" placeholder="Էլ. փոստ">
  <textarea class="field" placeholder="Քո հարցը"></textarea>
  <button class="send">Ուղարկել</button>
</div>`;
const foot = `.foot { padding: 20px; color: white; background-color: #1b1f25; font-family: Arial, sans-serif; text-align: center; }`;
const footHtml = `<div class="foot">Արկածների ակումբ, Երևան</div>`;
module.exports = { head, headHtml, hero, heroHtml, places, placesHtml, team, teamHtml, contact, contactHtml, foot, footHtml };

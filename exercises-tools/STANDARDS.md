# Exercise standards (read before writing any lesson)

Audience: 10-year-olds; simple Armenian, imperative singular (Ստեղծիր, Հարցրու). Minimum text. Kid topics (games, animals, school, Yerevan). Easy = one idea. Medium = combines taught things, no tricks. No repeats, no filler, fewer than 50 if a topic runs out. JS ~35/10/5 easy/medium/extra. HTML/CSS 4/2/1. Extra types rotate: Գտիր սխալը, Գուշակիր արդյունքը, Պիքսել արտ, Անիմացիոն տեսարան, Մինի խաղ, Արագության մրցույթ, Ազատ թեմա.

Lesson order = Դասացուցակ spreadsheets. Allowed concepts are enforced by rules.js.
Teacher decisions: Number() from Base 2. HTML extras: alt (HTML 2), textarea (HTML 4). NOT taught: target, required, checked, disabled, for on label, span. CSS: div, class, id, color, background from CSS 1; div-in-div from CSS 2. Selectors: .class, #id, :hover (5+), `html` only for scroll-behavior (17+). Avoid %, auto, gap, max-width, text-transform, list-style, pseudo-elements, gradients. JS never: var, switch, map, filter, reduce, sort, reverse, concat, trim, replace, toUpperCase, toLowerCase, parseInt, parseFloat, str[i], try/catch, clearInterval, clearTimeout, delete, for-of/in, spread, destructuring, textContent, innerText, .remove(), localStorage.clear, classes.

Source: src/<course>-<lesson>.* ; `node build.js` generates site data + targets; `node check.js` verifies; `node dom-run.mjs` runs DOM lessons in Chrome; `node measure.mjs` sizes designs.

## JS source format (src/js-N.txt)
# easy | # medium | # extra        level switch
@ Title [kind:Գտիր սխալը] [min:5]  starts an exercise
next line: task text (`code` in backticks)
> a | b => out1 | out2             example shown and tested (`> => out` = no input)
~ shown text                       after a > line: show this instead of the full output
>> a => out                        hidden test
>set score=70 => out               example with changed variable
! expression over out              property check, 40 runs (random exercises)
code: ... end                      shown code (guess/bug)
sol: ... end                       private solution
html: ... end                      DOM lessons: model page
inputs: a | b                      DOM lessons: prompt answers
api: url => json                   DOM lessons: fake fetch reply
test: ... end                      DOM lessons: browser test (helpers: $, $$, click, type, key, fire, submit, eq, ok, alerts, logs, tick, flush). `---` splits phases (page reload, storage kept).

## Design source format (src/html-N.js, src/css-N.js)
module.exports = { easy:[{t,x,css,html,tags?}], medium:[...], extra:[{t,x,kind,minutes?,code?,css?,html?}] }
Images: src="@/cat.svg". Downloads and tag hints are automatic.

## Additions (2026-11)
- Extra exercises: `src/more/<course>-<n>.(txt|js)` are appended after `src/<course>-<n>.*` (or after a frozen `src/legacy/<key>.js` data file for html-1, css-7, js-5). Existing ids never change.
- Review lessons: html 7-9, css 21-23, js 29-31, react 14-16 (whole course, one short task per topic).
- New kinds: Լրացրու բացերը (code with ___ + solution), Ձևափոխիր (start code + target), Ավելացրու ֆունկցիա, Բաժանիր կոմպոնենտների, Հարց (no solution).
- React: `src/react-N.txt`, same format as JS. `sol:` is App.jsx as a student writes it (imports allowed, `export default function App`), `css:` = App.css, images `@/x.svg`. Build compiles it with esbuild into a live preview (targets/react, shared assets/react/vendor.js; BrowserRouter becomes MemoryRouter). Rules per lesson: rules.js `reactRules`.
- React tests (`node react-run.mjs [n]`), helpers are async: await click/type/key/hover/leave/fire/submit/tick/flush; text(sel), val(sel), title(), timersLeft(), eq, ok, alerts, logs; `---` = reload.
- Heights: `node measure.mjs [html|css|react]` measures only that folder.
- Full verification: node build.js && node check.js && node dom-run.mjs && node react-run.mjs && node site-test.mjs

// What each lesson may use. Number = lesson that introduces it.
const htmlTags = {1:["h1","h2","h3","h4","h5","h6","strong","em","p","u","s","br"],2:["img","a"],3:["ul","ol","li"],4:["input","form","label","button","select","option","textarea"],5:["table","tr","td","th"],6:["video"]};
const htmlAttrs = {1:[],2:["src","href","width","height","alt"],3:[],4:["type","placeholder","value"],5:["border","rowspan","colspan"],6:["controls","autoplay","muted"]};
const cssProps = {
  1:["background-color","background","color","width","height","font-size","text-align"],
  2:["margin","margin-top","margin-bottom","margin-left","margin-right","border-radius","box-shadow"],
  3:["padding","padding-top","padding-bottom","padding-left","padding-right","border","border-top","border-bottom","border-left","border-right"],
  5:["transition","cursor","line-height","letter-spacing","opacity"],
  6:["display"],7:["justify-content","align-items"],8:["flex-direction"],9:["flex-wrap"],
  10:["position","top","left"],11:["bottom","right","z-index"],12:["transform"],
  13:["font-family","font-weight","text-decoration","white-space"],14:["box-sizing"],15:["animation"],17:["scroll-behavior","overflow"]
};
const upTo = (m, n) => Object.keys(m).filter((k) => +k <= n).flatMap((k) => m[k]);
const propLesson = (p) => +Object.keys(cssProps).find((k) => cssProps[k].includes(p));

// JS: [regex, first lesson allowed]. Scanned on code with strings and comments removed.
const jsRules = [
  [/document\.write/,2],[/\bprompt\b/,2],[/\bNumber\(/,2],[/[<>]=?|==|!=/,2],[/\+=|-=|\*=|\/=|\+\+|--/,2],
  [/console\./,3],[/\bconst\b/,3],[/typeof/,3],
  [/\bif\b/,4],[/\belse\b/,5],[/===|!==/,5],
  [/&&|\|\|/,6],[/!(?!=)/,6],[/\.length/,6],
  [/\bfor\b/,7],[/\bwhile\b/,10],[/\bbreak\b|\bcontinue\b/,10],
  [/\[/,11],[/\.push\(|\.pop\(/,11],[/forEach/,12],[/\bfunction\s*\(/,12],[/Math\./,13],
  [/\bfunction\s+\w/,14],[/\breturn\b/,14],[/=\s*\{|\w\s*:\s*[\w"\[{]/,16],
  [/document\.querySelector\(|\.innerHTML|\.style\b|\.value\b/,17],[/onclick|classList/,18],[/addEventListener/,19],
  [/localStorage|JSON\./,20],[/querySelectorAll/,21],[/createElement|appendChild/,22],[/preventDefault/,23],
  [/\.slice\(|\.splice\(|\.join\(|\.split\(|\.includes\(/,24],[/=>/,24],[/\?(?!\.)/,24],
  [/\bnull\b/,20],[/\?\.|\bthis\b|setTimeout|setInterval|new Date|Date\./,25],
  [/\bfetch\(|\.then\(|\basync\b|\bawait\b/,26],
];
const jsNever = /\bvar\b|\bswitch\b|\.map\(|\.filter\(|\.reduce\(|\.sort\(|\.reverse\(|\.concat\(|\.trim\(|\.replace\(|toUpperCase|toLowerCase|parseInt|parseFloat|\btry\b|\bcatch\b|\bthrow\b|clearInterval|clearTimeout|\bdelete\b|\bfor\s*\(\s*(let|const)\s+\w+\s+(of|in)\b|\.\.\.|textContent|innerText|(?<!classList)\.remove\(|localStorage\.clear|localStorage\.key|\bclass\s+\w|Object\.|getElementById|getElementsBy|charAt|substring|indexOf|\.toFixed|\.shift\(|\.unshift\(|\bnew Array\b|Array\.|String\(|Boolean\(|Math\.(?!round|floor|ceil|random|max|min|pow|sqrt)\w+|\.catch\(/;
const stripCode = (src) => src
  .replace(/\/\*[\s\S]*?\*\//g, " ")
  .replace(/(^|[^:])\/\/.*$/gm, "$1")
  .replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
  .replace(/`(?:[^`\\$]|\\.|\$(?!\{)|\$\{[^}]*\})*`/g, (m) => "`" + (m.match(/\$\{[^}]*\}/g) || []).join(" ") + "`");
function jsViolations(code, lesson) {
  const s = stripCode(code), bad = [];
  for (const [re, from] of jsRules) if (lesson < from && re.test(s)) bad.push(`${re} is taught in lesson ${from}`);
  const n = s.match(jsNever); if (n) bad.push(`never taught: ${n[0]}`);
  if (/`/.test(s) && lesson < 3) bad.push("template literal before lesson 3");
  return bad;
}
// React course: [regex, first lesson allowed]. Lesson 1 = ES6+, 2 = setup, 3 = JSX, 4 = components, 5 = props, 6 = state,
// 7 = conditional/list rendering, 8 = events, 9 = useEffect, 10 = inputs, 11 = router, 12 = API, 13 = useRef/useContext.
const reactRules = [
  [/<\w/, 2], [/\bprops\b|children/, 5], [/useState/, 6], [/onClick/, 6], [/\bkey=/, 7],
  [/onDoubleClick|onMouse|onKey|onContextMenu|onCopy|preventDefault|stopPropagation|\be\.target|\bevent\.target|\be\.key\b/, 8], [/useEffect/, 9],
  [/onChange|onSubmit|checked=/, 10], [/\bBrowserRouter|\bRoutes\b|<Link|useNavigate|useParams/, 11], [/useRef|useContext|createContext/, 13],
];
const reactNever = /\bvar\b|\bclass\s+\w+\s+extends|\bthis\.|dangerouslySetInnerHTML|document\.querySelector|getElementById|\.innerHTML/;
function reactViolations(code, lesson) {
  const s = stripCode(code), bad = [];
  for (const [re, from] of reactRules) if (lesson < from && re.test(s)) bad.push(`${re} is taught in lesson ${from}`);
  const n = s.match(reactNever); if (n) bad.push(`never in React: ${n[0]}`);
  return bad;
}
module.exports = { reactViolations, htmlTags, htmlAttrs, cssProps, upTo, propLesson, jsViolations, stripCode };

// Lesson order follows the Դասացուցակ spreadsheets. `ready` lessons have a data file: data/<course>-<id>.js
window.CB = {
  store: {},
  add(course, id, data) { this.store[course + "-" + id] = data; },
  courses: {
    html: { name: "HTML", groups: [{ lessons: [
      { id: 1, title: "Տեքստային թեգեր" },
      { id: 2, title: "Նկարներ և հղումներ" },
      { id: 3, title: "Ցանկեր" },
      { id: 4, title: "Ֆորմաներ" },
      { id: 5, title: "Աղյուսակ" },
      { id: 6, title: "Վիդեո և կրկնություն" }
    ] }, { title: "Կրկնություն", lessons: [
      { id: 7, n: 1, title: "Կրկնություն 1" }, { id: 8, n: 2, title: "Կրկնություն 2" }, { id: 9, n: 3, title: "Կրկնություն 3" }
    ] }] },
    css: { name: "CSS", groups: [{ lessons: [
      { id: 1, title: "Բազա (մաս 1)" },
      { id: 2, title: "Բազա (մաս 2)" },
      { id: 3, title: "Բազա (մաս 3)" },
      { id: 4, title: "Կրկնություն" },
      { id: 5, title: "Hover և հատկություններ" },
      { id: 6, title: "Display (block, inline-block, none)" },
      { id: 7, title: "Display Flex (մաս 1)" },
      { id: 8, title: "Display Flex (մաս 2)" },
      { id: 9, title: "Display Flex (մաս 3) և կրկնություն" },
      { id: 10, title: "Position Absolute" },
      { id: 11, title: "Positions" },
      { id: 12, title: "Transform" },
      { id: 13, title: "Տեքստային հատկություններ" },
      { id: 14, title: "Կրկնություն 3" },
      { id: 15, title: "Animation (մաս 1)" },
      { id: 16, title: "Animation (մաս 2)" },
      { id: 17, title: "Հատկություններ և վերջնական աշխատանք (մաս 1)" },
      { id: 18, title: "Վերջնական աշխատանք (մաս 2)" },
      { id: 19, title: "Media և վերջնական աշխատանք (մաս 3)" },
      { id: 20, title: "Վերջնական աշխատանք (մաս 4)" }
    ] }, { title: "Կրկնություն", lessons: [
      { id: 21, n: 1, title: "Կրկնություն 1" }, { id: 22, n: 2, title: "Կրկնություն 2" }, { id: 23, n: 3, title: "Կրկնություն 3" }
    ] }] },
    js: { name: "JavaScript", short: "JS", groups: [
      { title: "Բազա", lessons: [
        { id: 1, n: 1, title: "Բազա (1)" }, { id: 2, n: 2, title: "Բազա (2)" }, { id: 3, n: 3, title: "Բազա (3)" },
        { id: 4, n: 4, title: "If (1)" }, { id: 5, n: 5, title: "If (2)" }, { id: 6, n: 6, title: "If (3)" },
        { id: 7, n: 7, title: "Ցիկլեր (1)" }, { id: 8, n: 8, title: "Ցիկլեր (2)" }, { id: 9, n: 9, title: "Ցիկլեր (3)" }, { id: 10, n: 10, title: "Ցիկլեր (4)" },
        { id: 11, n: 11, title: "Զանգվածներ" }, { id: 12, n: 12, title: "Զանգվածի պտույտ" }, { id: 13, n: 13, title: "Math" },
        { id: 14, n: 14, title: "Ֆունկցիաներ (1)" }, { id: 15, n: 15, title: "Ֆունկցիաներ (2)" }, { id: 16, n: 16, title: "Օբյեկտներ" }
      ] },
      { title: "Խորացված", lessons: [
        { id: 17, n: 1, title: "DOM (1)" }, { id: 18, n: 2, title: "DOM (2)" }, { id: 19, n: 3, title: "DOM (3)" },
        { id: 20, n: 4, title: "Local Storage" }, { id: 21, n: 5, title: "DOM (4)" }, { id: 22, n: 6, title: "DOM (5)" }, { id: 23, n: 7, title: "DOM (6)" },
        { id: 24, n: 8, title: "Զանգվածի մեթոդներ" }, { id: 25, n: 9, title: "Բարդ թեմաներ" },
        { id: 26, n: 10, title: "Fetch (1)" }, { id: 27, n: 11, title: "Fetch (2)" }, { id: 28, n: 12, title: "Ալգորիթմներ" }
      ] },
      { title: "Կրկնություն", lessons: [
        { id: 29, n: 1, title: "Կրկնություն 1" }, { id: 30, n: 2, title: "Կրկնություն 2" }, { id: 31, n: 3, title: "Կրկնություն 3" }
      ] }
    ] },
    react: { name: "React", groups: [
      { title: "Հիմունքներ", lessons: [
        { id: 1, n: 1, title: "JS-ի շատ օգտագործվող կոդեր (ES6+)" },
        { id: 2, n: 2, title: "Ծանոթացում և տեղադրում" },
        { id: 3, n: 3, title: "JSX" },
        { id: 4, n: 4, title: "Կոմպոնենտներ" },
        { id: 5, n: 5, title: "Props" },
        { id: 6, n: 6, title: "State (useState)" },
        { id: 7, n: 7, title: "Տվյալների ցույց տալը" },
        { id: 8, n: 8, title: "Event-ներ" },
        { id: 9, n: 9, title: "useEffect" },
        { id: 10, n: 10, title: "Input-ներ" },
        { id: 11, n: 11, title: "React Router" }
      ] },
      { title: "Խորացված", lessons: [
        { id: 12, n: 1, title: "API կանչեր" },
        { id: 13, n: 2, title: "useRef և useContext" }
      ] },
      { title: "Կրկնություն", lessons: [
        { id: 14, n: 1, title: "Կրկնություն 1" }, { id: 15, n: 2, title: "Կրկնություն 2" }, { id: 16, n: 3, title: "Կրկնություն 3" }
      ] }
    ] }
  }
};

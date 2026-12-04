var FIGMA_LINK = "https://www.figma.com/design/Og7RjmMpaQ5rydy36x3QxR/Temuin-%E2%80%94-Lost---Found-Campus?node-id=0-1&t=cljE62vux9lB6q6o-0";
var FORM_LINK  = "https://forms.gle/MgqSLN1Me5zxscqx8";

document.querySelectorAll("[data-figma]").forEach(function (a) {
  a.href = FIGMA_LINK;
});

document.querySelectorAll("[data-form]").forEach(function (a) {
  a.href = FORM_LINK;
});
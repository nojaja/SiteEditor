/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "../node_modules/css-loader/dist/cjs.js!../node_modules/uikit/dist/css/components/notify.css"
/*!***************************************************************************************************!*\
  !*** ../node_modules/css-loader/dist/cjs.js!../node_modules/uikit/dist/css/components/notify.css ***!
  \***************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../css-loader/dist/runtime/sourceMaps.js */ "../node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../css-loader/dist/runtime/api.js */ "../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `/*! UIkit 2.27.4 | http://www.getuikit.com | (c) 2014 YOOtheme | MIT License */
/* ========================================================================
   Component: Notify
 ========================================================================== */
/*
 * Message container for positioning
 */
.uk-notify {
  position: fixed;
  top: 10px;
  left: 10px;
  z-index: 1040;
  box-sizing: border-box;
  width: 350px;
}
/* Position modifiers
========================================================================== */
.uk-notify-top-right,
.uk-notify-bottom-right {
  left: auto;
  right: 10px;
}
.uk-notify-top-center,
.uk-notify-bottom-center {
  left: 50%;
  margin-left: -175px;
}
.uk-notify-bottom-left,
.uk-notify-bottom-right,
.uk-notify-bottom-center {
  top: auto;
  bottom: 10px;
}
/* Responsiveness
========================================================================== */
/* Phones portrait and smaller */
@media (max-width: 479px) {
  /*
     * Fit in small screen
     */
  .uk-notify {
    left: 10px;
    right: 10px;
    width: auto;
    margin: 0;
  }
}
/* Sub-object: \`uk-notify-message\`
========================================================================== */
.uk-notify-message {
  position: relative;
  margin-bottom: 10px;
  padding: 15px;
  background: #444;
  color: #fff;
  font-size: 16px;
  line-height: 22px;
  cursor: pointer;
}
/* Close in notify
 ========================================================================== */
.uk-notify-message > .uk-close {
  visibility: hidden;
  float: right;
}
.uk-notify-message:hover > .uk-close {
  visibility: visible;
}
/* Modifier: \`uk-notify-message-primary\`
 ========================================================================== */
.uk-notify-message-primary {
  background: #ebf7fd;
  color: #2d7091;
}
/* Modifier: \`uk-notify-message-success\`
 ========================================================================== */
.uk-notify-message-success {
  background: #f2fae3;
  color: #659f13;
}
/* Modifier: \`uk-notify-message-warning\`
 ========================================================================== */
.uk-notify-message-warning {
  background: #fffceb;
  color: #e28327;
}
/* Modifier: \`uk-notify-message-danger\`
 ========================================================================== */
.uk-notify-message-danger {
  background: #fff1f0;
  color: #d85030;
}
`, "",{"version":3,"sources":["webpack://./../node_modules/uikit/dist/css/components/notify.css"],"names":[],"mappings":"AAAA,8EAA8E;AAC9E;;6EAE6E;AAC7E;;EAEE;AACF;EACE,eAAe;EACf,SAAS;EACT,UAAU;EACV,aAAa;EACb,sBAAsB;EACtB,YAAY;AACd;AACA;4EAC4E;AAC5E;;EAEE,UAAU;EACV,WAAW;AACb;AACA;;EAEE,SAAS;EACT,mBAAmB;AACrB;AACA;;;EAGE,SAAS;EACT,YAAY;AACd;AACA;4EAC4E;AAC5E,gCAAgC;AAChC;EACE;;MAEI;EACJ;IACE,UAAU;IACV,WAAW;IACX,WAAW;IACX,SAAS;EACX;AACF;AACA;4EAC4E;AAC5E;EACE,kBAAkB;EAClB,mBAAmB;EACnB,aAAa;EACb,gBAAgB;EAChB,WAAW;EACX,eAAe;EACf,iBAAiB;EACjB,eAAe;AACjB;AACA;6EAC6E;AAC7E;EACE,kBAAkB;EAClB,YAAY;AACd;AACA;EACE,mBAAmB;AACrB;AACA;6EAC6E;AAC7E;EACE,mBAAmB;EACnB,cAAc;AAChB;AACA;6EAC6E;AAC7E;EACE,mBAAmB;EACnB,cAAc;AAChB;AACA;6EAC6E;AAC7E;EACE,mBAAmB;EACnB,cAAc;AAChB;AACA;6EAC6E;AAC7E;EACE,mBAAmB;EACnB,cAAc;AAChB","sourcesContent":["/*! UIkit 2.27.4 | http://www.getuikit.com | (c) 2014 YOOtheme | MIT License */\n/* ========================================================================\n   Component: Notify\n ========================================================================== */\n/*\n * Message container for positioning\n */\n.uk-notify {\n  position: fixed;\n  top: 10px;\n  left: 10px;\n  z-index: 1040;\n  box-sizing: border-box;\n  width: 350px;\n}\n/* Position modifiers\n========================================================================== */\n.uk-notify-top-right,\n.uk-notify-bottom-right {\n  left: auto;\n  right: 10px;\n}\n.uk-notify-top-center,\n.uk-notify-bottom-center {\n  left: 50%;\n  margin-left: -175px;\n}\n.uk-notify-bottom-left,\n.uk-notify-bottom-right,\n.uk-notify-bottom-center {\n  top: auto;\n  bottom: 10px;\n}\n/* Responsiveness\n========================================================================== */\n/* Phones portrait and smaller */\n@media (max-width: 479px) {\n  /*\n     * Fit in small screen\n     */\n  .uk-notify {\n    left: 10px;\n    right: 10px;\n    width: auto;\n    margin: 0;\n  }\n}\n/* Sub-object: `uk-notify-message`\n========================================================================== */\n.uk-notify-message {\n  position: relative;\n  margin-bottom: 10px;\n  padding: 15px;\n  background: #444;\n  color: #fff;\n  font-size: 16px;\n  line-height: 22px;\n  cursor: pointer;\n}\n/* Close in notify\n ========================================================================== */\n.uk-notify-message > .uk-close {\n  visibility: hidden;\n  float: right;\n}\n.uk-notify-message:hover > .uk-close {\n  visibility: visible;\n}\n/* Modifier: `uk-notify-message-primary`\n ========================================================================== */\n.uk-notify-message-primary {\n  background: #ebf7fd;\n  color: #2d7091;\n}\n/* Modifier: `uk-notify-message-success`\n ========================================================================== */\n.uk-notify-message-success {\n  background: #f2fae3;\n  color: #659f13;\n}\n/* Modifier: `uk-notify-message-warning`\n ========================================================================== */\n.uk-notify-message-warning {\n  background: #fffceb;\n  color: #e28327;\n}\n/* Modifier: `uk-notify-message-danger`\n ========================================================================== */\n.uk-notify-message-danger {\n  background: #fff1f0;\n  color: #d85030;\n}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "../node_modules/css-loader/dist/cjs.js!../node_modules/uikit/dist/css/uikit.css"
/*!***************************************************************************************!*\
  !*** ../node_modules/css-loader/dist/cjs.js!../node_modules/uikit/dist/css/uikit.css ***!
  \***************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../css-loader/dist/runtime/sourceMaps.js */ "../node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../css-loader/dist/runtime/api.js */ "../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../css-loader/dist/runtime/getUrl.js */ "../node_modules/css-loader/dist/runtime/getUrl.js");
/* harmony import */ var _css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__);
// Imports



var ___CSS_LOADER_URL_IMPORT_0___ = new URL(/* asset import */ __webpack_require__(/*! ../fonts/fontawesome-webfont.woff2 */ "../node_modules/uikit/dist/fonts/fontawesome-webfont.woff2"), __webpack_require__.b);
var ___CSS_LOADER_URL_IMPORT_1___ = new URL(/* asset import */ __webpack_require__(/*! ../fonts/fontawesome-webfont.woff */ "../node_modules/uikit/dist/fonts/fontawesome-webfont.woff"), __webpack_require__.b);
var ___CSS_LOADER_URL_IMPORT_2___ = new URL(/* asset import */ __webpack_require__(/*! ../fonts/fontawesome-webfont.ttf */ "../node_modules/uikit/dist/fonts/fontawesome-webfont.ttf"), __webpack_require__.b);
var ___CSS_LOADER_EXPORT___ = _css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
var ___CSS_LOADER_URL_REPLACEMENT_0___ = _css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default()(___CSS_LOADER_URL_IMPORT_0___);
var ___CSS_LOADER_URL_REPLACEMENT_1___ = _css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default()(___CSS_LOADER_URL_IMPORT_1___);
var ___CSS_LOADER_URL_REPLACEMENT_2___ = _css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default()(___CSS_LOADER_URL_IMPORT_2___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `/*! UIkit 2.27.4 | http://www.getuikit.com | (c) 2014 YOOtheme | MIT License */
/* ========================================================================
   Component: Base
 ========================================================================== */
/*
 * 1. Normalize default \`font-family\` and set \`font-size\` to support \`rem\` units
 * 2. Prevents iOS text size adjust after orientation change, without disabling user zoom
 * 3. Style
 */
html {
  /* 1 */
  font: normal 14px / 20px "Helvetica Neue", Helvetica, Arial, sans-serif;
  /* 2 */
  -webkit-text-size-adjust: 100%;
  -ms-text-size-adjust: 100%;
  /* 3 */
  background: #fff;
  color: #444;
}
/*
 * Removes default margin.
 */
body {
  margin: 0;
}
/* Links
 ========================================================================== */
/*
 * Remove the gray background color from active links in IE 10.
 */
a {
  background: transparent;
}
/*
 * Improve readability of focused elements when they are also in an active/hover state.
 */
a:active,
a:hover {
  outline: 0;
}
/*
 * Style
 */
a,
.uk-link {
  color: #07D;
  text-decoration: none;
  cursor: pointer;
}
a:hover,
.uk-link:hover {
  color: #059;
  text-decoration: underline;
}
/* Text-level semantics
 ========================================================================== */
/*
 * Address styling not present in IE 8/9/10/11, Safari, and Chrome.
 */
abbr[title] {
  border-bottom: 1px dotted;
}
/*
 * Address style set to \`bolder\` in Firefox 4+, Safari, and Chrome.
 */
b,
strong {
  font-weight: bold;
}
/*
 * 1. Address odd \`em\`-unit font size rendering in all browsers.
 * 2. Consolas has a better baseline in running text compared to \`Courier\`
 */
:not(pre) > code,
:not(pre) > kbd,
:not(pre) > samp {
  /* 1 */
  font-size: 12px;
  /* 2 */
  font-family: Consolas, monospace, serif;
  /* 3 */
  color: #D05;
  white-space: nowrap;
}
/*
 * Emphasize
 */
em {
  color: #D05;
}
/*
 * Insert
 */
ins {
  background: #ffa;
  color: #444;
  text-decoration: none;
}
/*
 * Mark
 * Note: Addresses styling not present in IE 8/9.
 */
mark {
  background: #ffa;
  color: #444;
}
/*
 * Quote
 */
q {
  font-style: italic;
}
/*
 * Addresses inconsistent and variable font size in all browsers.
 */
small {
  font-size: 80%;
}
/*
 * Prevents \`sub\` and \`sup\` affecting \`line-height\` in all browsers.
 */
sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}
sup {
  top: -0.5em;
}
sub {
  bottom: -0.25em;
}
/* Embedded content
 ========================================================================== */
/*
 * Remove the gap between embedded content and the bottom of their containers.
 */
audio,
canvas,
iframe,
img,
svg,
video {
  vertical-align: middle;
}
/*
 * Responsiveness
 * 1. Sets a maximum width relative to the parent and auto scales the height
 * 2. Corrects \`max-width\` behavior if padding and border are used
 */
audio,
canvas,
img,
svg,
video {
  /* 1 */
  max-width: 100%;
  height: auto;
  /* 2 */
  box-sizing: border-box;
}
/*
 * Preserve original dimensions
 */
.uk-img-preserve,
.uk-img-preserve audio,
.uk-img-preserve canvas,
.uk-img-preserve img,
.uk-img-preserve svg,
.uk-img-preserve video {
  max-width: none;
}
/*
 * Remove border when inside \`a\` element in IE 8/9/10.
 */
img {
  border: 0;
}
/*
 * Correct overflow not hidden in IE 9/10/11.
 */
svg:not(:root) {
  overflow: hidden;
}
/* Block elements
 ========================================================================== */
/*
 * Reset margin
 */
blockquote,
figure {
  margin: 0;
}
/*
 * Margins
 */
p,
ul,
ol,
dl,
blockquote,
pre,
address,
fieldset,
figure {
  margin: 0 0 15px 0;
}
* + p,
* + ul,
* + ol,
* + dl,
* + blockquote,
* + pre,
* + address,
* + fieldset,
* + figure {
  margin-top: 15px;
}
/* Headings
 ========================================================================== */
h1,
h2,
h3,
h4,
h5,
h6 {
  margin: 0 0 15px 0;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  font-weight: normal;
  color: #444;
  text-transform: none;
}
/*
 * Margins
 */
* + h1,
* + h2,
* + h3,
* + h4,
* + h5,
* + h6 {
  margin-top: 25px;
}
/*
 * Sizes
 */
h1,
.uk-h1 {
  font-size: 36px;
  line-height: 42px;
}
h2,
.uk-h2 {
  font-size: 24px;
  line-height: 30px;
}
h3,
.uk-h3 {
  font-size: 18px;
  line-height: 24px;
}
h4,
.uk-h4 {
  font-size: 16px;
  line-height: 22px;
}
h5,
.uk-h5 {
  font-size: 14px;
  line-height: 20px;
}
h6,
.uk-h6 {
  font-size: 12px;
  line-height: 18px;
}
/* Lists
 ========================================================================== */
ul,
ol {
  padding-left: 30px;
}
/*
 * Reset margin for nested lists
 */
ul > li > ul,
ul > li > ol,
ol > li > ol,
ol > li > ul {
  margin: 0;
}
/* Description lists
 ========================================================================== */
dt {
  font-weight: bold;
}
dd {
  margin-left: 0;
}
/* Horizontal rules
 ========================================================================== */
/*
 * 1. Address differences between Firefox and other browsers.
 * 2. Style
 */
hr {
  /* 1 */
  box-sizing: content-box;
  height: 0;
  /* 2 */
  margin: 15px 0;
  border: 0;
  border-top: 1px solid #ddd;
}
/* Address
 ========================================================================== */
address {
  font-style: normal;
}
/* Blockquotes
 ========================================================================== */
blockquote {
  padding-left: 15px;
  border-left: 5px solid #ddd;
  font-size: 16px;
  line-height: 22px;
  font-style: italic;
}
/* Preformatted text
 ========================================================================== */
/*
 * 1. Contain overflow in all browsers.
 */
pre {
  padding: 10px;
  background: #f5f5f5;
  font: 12px / 18px Consolas, monospace, serif;
  color: #444;
  -moz-tab-size: 4;
  tab-size: 4;
  /* 1 */
  overflow: auto;
}
/* Selection pseudo-element
 ========================================================================== */
::-moz-selection {
  background: #39f;
  color: #fff;
  text-shadow: none;
}
::selection {
  background: #39f;
  color: #fff;
  text-shadow: none;
}
/* HTML5 elements
 ========================================================================== */
/*
 * Correct \`block\` display not defined for any HTML5 element in IE 8/9.
 * Correct \`block\` display not defined for \`details\` or \`summary\` in IE 10/11 and Firefox.
 * Correct \`block\` display not defined for \`main\` in IE 11.
 */
article,
aside,
details,
figcaption,
figure,
footer,
header,
main,
nav,
section,
summary {
  display: block;
}
/*
 * Normalize vertical alignment of \`progress\` in Chrome, Firefox, and Opera.
 */
progress {
  vertical-align: baseline;
}
/*
 * Prevent displaying \`audio\` without controls in Chrome, Safari and Opera
 */
audio:not([controls]) {
  display: none;
}
/*
 * Address \`[hidden]\` styling not present in IE 8/9/10.
 * Hide the \`template\` element in IE 8/9/10/11, Safari, and Firefox < 22.
 */
[hidden],
template {
  display: none;
}
/* Iframe
 ========================================================================== */
iframe {
  border: 0;
}
/* Fix viewport for IE10 snap mode
 ========================================================================== */
@media screen and (max-width: 400px) {
  @-ms-viewport {
    width: device-width;
  }
}
/* ========================================================================
   Component: Grid
 ========================================================================== */
/*
 * 1. Makes grid more robust so that it can be used with other block elements like lists
 */
.uk-grid {
  display: -ms-flexbox;
  display: -webkit-flex;
  display: flex;
  -ms-flex-wrap: wrap;
  -webkit-flex-wrap: wrap;
  flex-wrap: wrap;
  /* 1 */
  margin: 0;
  padding: 0;
  list-style: none;
}
/*
 * DEPRECATED
 * Micro clearfix
 * Can't use \`table\` because it creates a 1px gap when it becomes a flex item, only in Webkit
 */
.uk-grid:before,
.uk-grid:after {
  content: "";
  display: block;
  overflow: hidden;
}
.uk-grid:after {
  clear: both;
}
/*
 * Grid cell
 * 1. Space is allocated solely based on content dimensions
 * 2. Makes grid more robust so that it can be used with other block elements
 * 3. DEPRECATED Using \`float\` to support IE9
 */
.uk-grid > * {
  /* 1 */
  -ms-flex: none;
  -webkit-flex: none;
  flex: none;
  /* 2 */
  margin: 0;
  /* 3 */
  float: left;
}
/*
 * Remove margin from the last-child
 */
.uk-grid > * > :last-child {
  margin-bottom: 0;
}
/* Grid gutter
 ========================================================================== */
/*
 * Default gutter
 */
/* Horizontal */
.uk-grid {
  margin-left: -25px;
}
.uk-grid > * {
  padding-left: 25px;
}
/* Vertical */
.uk-grid + .uk-grid,
.uk-grid-margin,
.uk-grid > * > .uk-panel + .uk-panel {
  margin-top: 25px;
}
/* Large screen and bigger */
@media (min-width: 1220px) {
  /* Horizontal */
  .uk-grid {
    margin-left: -35px;
  }
  .uk-grid > * {
    padding-left: 35px;
  }
  /* Vertical */
  .uk-grid + .uk-grid,
  .uk-grid-margin,
  .uk-grid > * > .uk-panel + .uk-panel {
    margin-top: 35px;
  }
}
/*
 * Collapse gutter
 */
/* Horizontal */
.uk-grid-collapse {
  margin-left: 0;
}
.uk-grid-collapse > * {
  padding-left: 0;
}
/* Vertical */
.uk-grid-collapse + .uk-grid-collapse,
.uk-grid-collapse > .uk-grid-margin,
.uk-grid-collapse > * > .uk-panel + .uk-panel {
  margin-top: 0;
}
/*
 * Small gutter
 */
/* Horizontal */
.uk-grid-small {
  margin-left: -10px;
}
.uk-grid-small > * {
  padding-left: 10px;
}
/* Vertical */
.uk-grid-small + .uk-grid-small,
.uk-grid-small > .uk-grid-margin,
.uk-grid-small > * > .uk-panel + .uk-panel {
  margin-top: 10px;
}
/*
 * Medium gutter
 */
/* Horizontal */
.uk-grid-medium {
  margin-left: -25px;
}
.uk-grid-medium > * {
  padding-left: 25px;
}
/* Vertical */
.uk-grid-medium + .uk-grid-medium,
.uk-grid-medium > .uk-grid-margin,
.uk-grid-medium > * > .uk-panel + .uk-panel {
  margin-top: 25px;
}
/*
 * Large gutter
 */
/* Large screen and bigger */
@media (min-width: 960px) {
  /* Horizontal */
  .uk-grid-large {
    margin-left: -35px;
  }
  .uk-grid-large > * {
    padding-left: 35px;
  }
  /* Vertical */
  .uk-grid-large + .uk-grid-large,
  .uk-grid-large-margin,
  .uk-grid-large > * > .uk-panel + .uk-panel {
    margin-top: 35px;
  }
}
/* Extra Large screens */
@media (min-width: 1220px) {
  /* Horizontal */
  .uk-grid-large {
    margin-left: -50px;
  }
  .uk-grid-large > * {
    padding-left: 50px;
  }
  /* Vertical */
  .uk-grid-large + .uk-grid-large,
  .uk-grid-large-margin,
  .uk-grid-large > * > .uk-panel + .uk-panel {
    margin-top: 50px;
  }
}
/* Modifier: \`uk-grid-divider\`
 ========================================================================== */
/*
 * Horizontal divider
 * Only works with the default gutter. Does not work with gutter collapse, small or large.
 * Does not work with \`uk-push-*\`, \`uk-pull-*\` and not if the columns float into the next row.
 */
.uk-grid-divider:not(:empty) {
  margin-left: -25px;
  margin-right: -25px;
}
.uk-grid-divider > * {
  padding-left: 25px;
  padding-right: 25px;
}
.uk-grid-divider > [class*='uk-width-1-']:not(.uk-width-1-1):nth-child(n+2),
.uk-grid-divider > [class*='uk-width-2-']:nth-child(n+2),
.uk-grid-divider > [class*='uk-width-3-']:nth-child(n+2),
.uk-grid-divider > [class*='uk-width-4-']:nth-child(n+2),
.uk-grid-divider > [class*='uk-width-5-']:nth-child(n+2),
.uk-grid-divider > [class*='uk-width-6-']:nth-child(n+2),
.uk-grid-divider > [class*='uk-width-7-']:nth-child(n+2),
.uk-grid-divider > [class*='uk-width-8-']:nth-child(n+2),
.uk-grid-divider > [class*='uk-width-9-']:nth-child(n+2) {
  border-left: 1px solid #ddd;
}
/* Tablet and bigger */
@media (min-width: 768px) {
  .uk-grid-divider > [class*='uk-width-medium-']:not(.uk-width-medium-1-1):nth-child(n+2) {
    border-left: 1px solid #ddd;
  }
}
/* Desktop and bigger */
@media (min-width: 960px) {
  .uk-grid-divider > [class*='uk-width-large-']:not(.uk-width-large-1-1):nth-child(n+2) {
    border-left: 1px solid #ddd;
  }
}
/* Large screen and bigger */
@media (min-width: 1220px) {
  /*
     * Large gutter
     */
  .uk-grid-divider:not(:empty) {
    margin-left: -35px;
    margin-right: -35px;
  }
  .uk-grid-divider > * {
    padding-left: 35px;
    padding-right: 35px;
  }
  .uk-grid-divider:empty {
    margin-top: 35px;
    margin-bottom: 35px;
  }
}
/*
 * Vertical divider
 */
.uk-grid-divider:empty {
  margin-top: 25px;
  margin-bottom: 25px;
  border-top: 1px solid #ddd;
}
/* Match panels in grids
 ========================================================================== */
/*
 * 1. Behave like a block element
 */
.uk-grid-match > * {
  display: -ms-flexbox;
  display: -webkit-flex;
  display: flex;
  /* 1 */
  -ms-flex-wrap: wrap;
  -webkit-flex-wrap: wrap;
  flex-wrap: wrap;
}
.uk-grid-match > * > * {
  /* 1 */
  -ms-flex: none;
  -webkit-flex: none;
  flex: none;
  box-sizing: border-box;
  width: 100%;
}
/* Even grid cell widths
 ========================================================================== */
[class*='uk-grid-width'] > * {
  box-sizing: border-box;
  width: 100%;
}
.uk-grid-width-1-2 > * {
  width: 50%;
}
.uk-grid-width-1-3 > * {
  width: 33.333%;
}
.uk-grid-width-1-4 > * {
  width: 25%;
}
.uk-grid-width-1-5 > * {
  width: 20%;
}
.uk-grid-width-1-6 > * {
  width: 16.666%;
}
.uk-grid-width-1-10 > * {
  width: 10%;
}
.uk-grid-width-auto > * {
  width: auto;
}
/* Phone landscape and bigger */
@media (min-width: 480px) {
  .uk-grid-width-small-1-1 > * {
    width: 100%;
  }
  .uk-grid-width-small-1-2 > * {
    width: 50%;
  }
  .uk-grid-width-small-1-3 > * {
    width: 33.333%;
  }
  .uk-grid-width-small-1-4 > * {
    width: 25%;
  }
  .uk-grid-width-small-1-5 > * {
    width: 20%;
  }
  .uk-grid-width-small-1-6 > * {
    width: 16.666%;
  }
  .uk-grid-width-small-1-10 > * {
    width: 10%;
  }
}
/* Tablet and bigger */
@media (min-width: 768px) {
  .uk-grid-width-medium-1-1 > * {
    width: 100%;
  }
  .uk-grid-width-medium-1-2 > * {
    width: 50%;
  }
  .uk-grid-width-medium-1-3 > * {
    width: 33.333%;
  }
  .uk-grid-width-medium-1-4 > * {
    width: 25%;
  }
  .uk-grid-width-medium-1-5 > * {
    width: 20%;
  }
  .uk-grid-width-medium-1-6 > * {
    width: 16.666%;
  }
  .uk-grid-width-medium-1-10 > * {
    width: 10%;
  }
}
/* Desktop and bigger */
@media (min-width: 960px) {
  .uk-grid-width-large-1-1 > * {
    width: 100%;
  }
  .uk-grid-width-large-1-2 > * {
    width: 50%;
  }
  .uk-grid-width-large-1-3 > * {
    width: 33.333%;
  }
  .uk-grid-width-large-1-4 > * {
    width: 25%;
  }
  .uk-grid-width-large-1-5 > * {
    width: 20%;
  }
  .uk-grid-width-large-1-6 > * {
    width: 16.666%;
  }
  .uk-grid-width-large-1-10 > * {
    width: 10%;
  }
}
/* Large screen and bigger */
@media (min-width: 1220px) {
  .uk-grid-width-xlarge-1-1 > * {
    width: 100%;
  }
  .uk-grid-width-xlarge-1-2 > * {
    width: 50%;
  }
  .uk-grid-width-xlarge-1-3 > * {
    width: 33.333%;
  }
  .uk-grid-width-xlarge-1-4 > * {
    width: 25%;
  }
  .uk-grid-width-xlarge-1-5 > * {
    width: 20%;
  }
  .uk-grid-width-xlarge-1-6 > * {
    width: 16.666%;
  }
  .uk-grid-width-xlarge-1-10 > * {
    width: 10%;
  }
}
/* Sub-objects: \`uk-width-*\`
 ========================================================================== */
[class*='uk-width'] {
  box-sizing: border-box;
  width: 100%;
}
/*
 * Widths
 */
/* Whole */
.uk-width-1-1 {
  width: 100%;
}
/* Halves */
.uk-width-1-2,
.uk-width-2-4,
.uk-width-3-6,
.uk-width-5-10 {
  width: 50%;
}
/* Thirds */
.uk-width-1-3,
.uk-width-2-6 {
  width: 33.333%;
}
.uk-width-2-3,
.uk-width-4-6 {
  width: 66.666%;
}
/* Quarters */
.uk-width-1-4 {
  width: 25%;
}
.uk-width-3-4 {
  width: 75%;
}
/* Fifths */
.uk-width-1-5,
.uk-width-2-10 {
  width: 20%;
}
.uk-width-2-5,
.uk-width-4-10 {
  width: 40%;
}
.uk-width-3-5,
.uk-width-6-10 {
  width: 60%;
}
.uk-width-4-5,
.uk-width-8-10 {
  width: 80%;
}
/* Sixths */
.uk-width-1-6 {
  width: 16.666%;
}
.uk-width-5-6 {
  width: 83.333%;
}
/* Tenths */
.uk-width-1-10 {
  width: 10%;
}
.uk-width-3-10 {
  width: 30%;
}
.uk-width-7-10 {
  width: 70%;
}
.uk-width-9-10 {
  width: 90%;
}
/* Phone landscape and bigger */
@media (min-width: 480px) {
  /* Whole */
  .uk-width-small-1-1 {
    width: 100%;
  }
  /* Halves */
  .uk-width-small-1-2,
  .uk-width-small-2-4,
  .uk-width-small-3-6,
  .uk-width-small-5-10 {
    width: 50%;
  }
  /* Thirds */
  .uk-width-small-1-3,
  .uk-width-small-2-6 {
    width: 33.333%;
  }
  .uk-width-small-2-3,
  .uk-width-small-4-6 {
    width: 66.666%;
  }
  /* Quarters */
  .uk-width-small-1-4 {
    width: 25%;
  }
  .uk-width-small-3-4 {
    width: 75%;
  }
  /* Fifths */
  .uk-width-small-1-5,
  .uk-width-small-2-10 {
    width: 20%;
  }
  .uk-width-small-2-5,
  .uk-width-small-4-10 {
    width: 40%;
  }
  .uk-width-small-3-5,
  .uk-width-small-6-10 {
    width: 60%;
  }
  .uk-width-small-4-5,
  .uk-width-small-8-10 {
    width: 80%;
  }
  /* Sixths */
  .uk-width-small-1-6 {
    width: 16.666%;
  }
  .uk-width-small-5-6 {
    width: 83.333%;
  }
  /* Tenths */
  .uk-width-small-1-10 {
    width: 10%;
  }
  .uk-width-small-3-10 {
    width: 30%;
  }
  .uk-width-small-7-10 {
    width: 70%;
  }
  .uk-width-small-9-10 {
    width: 90%;
  }
}
/* Tablet and bigger */
@media (min-width: 768px) {
  /* Whole */
  .uk-width-medium-1-1 {
    width: 100%;
  }
  /* Halves */
  .uk-width-medium-1-2,
  .uk-width-medium-2-4,
  .uk-width-medium-3-6,
  .uk-width-medium-5-10 {
    width: 50%;
  }
  /* Thirds */
  .uk-width-medium-1-3,
  .uk-width-medium-2-6 {
    width: 33.333%;
  }
  .uk-width-medium-2-3,
  .uk-width-medium-4-6 {
    width: 66.666%;
  }
  /* Quarters */
  .uk-width-medium-1-4 {
    width: 25%;
  }
  .uk-width-medium-3-4 {
    width: 75%;
  }
  /* Fifths */
  .uk-width-medium-1-5,
  .uk-width-medium-2-10 {
    width: 20%;
  }
  .uk-width-medium-2-5,
  .uk-width-medium-4-10 {
    width: 40%;
  }
  .uk-width-medium-3-5,
  .uk-width-medium-6-10 {
    width: 60%;
  }
  .uk-width-medium-4-5,
  .uk-width-medium-8-10 {
    width: 80%;
  }
  /* Sixths */
  .uk-width-medium-1-6 {
    width: 16.666%;
  }
  .uk-width-medium-5-6 {
    width: 83.333%;
  }
  /* Tenths */
  .uk-width-medium-1-10 {
    width: 10%;
  }
  .uk-width-medium-3-10 {
    width: 30%;
  }
  .uk-width-medium-7-10 {
    width: 70%;
  }
  .uk-width-medium-9-10 {
    width: 90%;
  }
}
/* Desktop and bigger */
@media (min-width: 960px) {
  /* Whole */
  .uk-width-large-1-1 {
    width: 100%;
  }
  /* Halves */
  .uk-width-large-1-2,
  .uk-width-large-2-4,
  .uk-width-large-3-6,
  .uk-width-large-5-10 {
    width: 50%;
  }
  /* Thirds */
  .uk-width-large-1-3,
  .uk-width-large-2-6 {
    width: 33.333%;
  }
  .uk-width-large-2-3,
  .uk-width-large-4-6 {
    width: 66.666%;
  }
  /* Quarters */
  .uk-width-large-1-4 {
    width: 25%;
  }
  .uk-width-large-3-4 {
    width: 75%;
  }
  /* Fifths */
  .uk-width-large-1-5,
  .uk-width-large-2-10 {
    width: 20%;
  }
  .uk-width-large-2-5,
  .uk-width-large-4-10 {
    width: 40%;
  }
  .uk-width-large-3-5,
  .uk-width-large-6-10 {
    width: 60%;
  }
  .uk-width-large-4-5,
  .uk-width-large-8-10 {
    width: 80%;
  }
  /* Sixths */
  .uk-width-large-1-6 {
    width: 16.666%;
  }
  .uk-width-large-5-6 {
    width: 83.333%;
  }
  /* Tenths */
  .uk-width-large-1-10 {
    width: 10%;
  }
  .uk-width-large-3-10 {
    width: 30%;
  }
  .uk-width-large-7-10 {
    width: 70%;
  }
  .uk-width-large-9-10 {
    width: 90%;
  }
}
/* Large screen and bigger */
@media (min-width: 1220px) {
  /* Whole */
  .uk-width-xlarge-1-1 {
    width: 100%;
  }
  /* Halves */
  .uk-width-xlarge-1-2,
  .uk-width-xlarge-2-4,
  .uk-width-xlarge-3-6,
  .uk-width-xlarge-5-10 {
    width: 50%;
  }
  /* Thirds */
  .uk-width-xlarge-1-3,
  .uk-width-xlarge-2-6 {
    width: 33.333%;
  }
  .uk-width-xlarge-2-3,
  .uk-width-xlarge-4-6 {
    width: 66.666%;
  }
  /* Quarters */
  .uk-width-xlarge-1-4 {
    width: 25%;
  }
  .uk-width-xlarge-3-4 {
    width: 75%;
  }
  /* Fifths */
  .uk-width-xlarge-1-5,
  .uk-width-xlarge-2-10 {
    width: 20%;
  }
  .uk-width-xlarge-2-5,
  .uk-width-xlarge-4-10 {
    width: 40%;
  }
  .uk-width-xlarge-3-5,
  .uk-width-xlarge-6-10 {
    width: 60%;
  }
  .uk-width-xlarge-4-5,
  .uk-width-xlarge-8-10 {
    width: 80%;
  }
  /* Sixths */
  .uk-width-xlarge-1-6 {
    width: 16.666%;
  }
  .uk-width-xlarge-5-6 {
    width: 83.333%;
  }
  /* Tenths */
  .uk-width-xlarge-1-10 {
    width: 10%;
  }
  .uk-width-xlarge-3-10 {
    width: 30%;
  }
  .uk-width-xlarge-7-10 {
    width: 70%;
  }
  .uk-width-xlarge-9-10 {
    width: 90%;
  }
}
/* Sub-object: \`uk-push-*\` and \`uk-pull-*\`
 ========================================================================== */
/*
 * Source ordering
 * Works only with \`uk-width-medium-*\`
 */
/* Tablet and bigger */
@media (min-width: 768px) {
  [class*='uk-push-'],
  [class*='uk-pull-'] {
    position: relative;
  }
  /*
     * Push
     */
  /* Halves */
  .uk-push-1-2,
  .uk-push-2-4,
  .uk-push-3-6,
  .uk-push-5-10 {
    left: 50%;
  }
  /* Thirds */
  .uk-push-1-3,
  .uk-push-2-6 {
    left: 33.333%;
  }
  .uk-push-2-3,
  .uk-push-4-6 {
    left: 66.666%;
  }
  /* Quarters */
  .uk-push-1-4 {
    left: 25%;
  }
  .uk-push-3-4 {
    left: 75%;
  }
  /* Fifths */
  .uk-push-1-5,
  .uk-push-2-10 {
    left: 20%;
  }
  .uk-push-2-5,
  .uk-push-4-10 {
    left: 40%;
  }
  .uk-push-3-5,
  .uk-push-6-10 {
    left: 60%;
  }
  .uk-push-4-5,
  .uk-push-8-10 {
    left: 80%;
  }
  /* Sixths */
  .uk-push-1-6 {
    left: 16.666%;
  }
  .uk-push-5-6 {
    left: 83.333%;
  }
  /* Tenths */
  .uk-push-1-10 {
    left: 10%;
  }
  .uk-push-3-10 {
    left: 30%;
  }
  .uk-push-7-10 {
    left: 70%;
  }
  .uk-push-9-10 {
    left: 90%;
  }
  /*
     * Pull
     */
  /* Halves */
  .uk-pull-1-2,
  .uk-pull-2-4,
  .uk-pull-3-6,
  .uk-pull-5-10 {
    left: -50%;
  }
  /* Thirds */
  .uk-pull-1-3,
  .uk-pull-2-6 {
    left: -33.333%;
  }
  .uk-pull-2-3,
  .uk-pull-4-6 {
    left: -66.666%;
  }
  /* Quarters */
  .uk-pull-1-4 {
    left: -25%;
  }
  .uk-pull-3-4 {
    left: -75%;
  }
  /* Fifths */
  .uk-pull-1-5,
  .uk-pull-2-10 {
    left: -20%;
  }
  .uk-pull-2-5,
  .uk-pull-4-10 {
    left: -40%;
  }
  .uk-pull-3-5,
  .uk-pull-6-10 {
    left: -60%;
  }
  .uk-pull-4-5,
  .uk-pull-8-10 {
    left: -80%;
  }
  /* Sixths */
  .uk-pull-1-6 {
    left: -16.666%;
  }
  .uk-pull-5-6 {
    left: -83.333%;
  }
  /* Tenths */
  .uk-pull-1-10 {
    left: -10%;
  }
  .uk-pull-3-10 {
    left: -30%;
  }
  .uk-pull-7-10 {
    left: -70%;
  }
  .uk-pull-9-10 {
    left: -90%;
  }
}
/* ========================================================================
   Component: Panel
 ========================================================================== */
/*
 * 1. Needed for \`a\` elements
 * 2. Create position context for badges
 */
.uk-panel {
  /* 1 */
  display: block;
  /* 2 */
  position: relative;
}
/*
 * Allow panels to be anchors
 */
.uk-panel,
.uk-panel:hover {
  text-decoration: none;
}
/*
 * Micro clearfix to make panels more robust
 */
.uk-panel:before,
.uk-panel:after {
  content: "";
  display: table;
}
.uk-panel:after {
  clear: both;
}
/*
 * Remove margin from the last-child if not \`uk-widget-title\`
 */
.uk-panel > :not(.uk-panel-title):last-child {
  margin-bottom: 0;
}
/* Sub-object: \`uk-panel-title\`
 ========================================================================== */
.uk-panel-title {
  margin-top: 0;
  margin-bottom: 15px;
  font-size: 18px;
  line-height: 24px;
  font-weight: normal;
  text-transform: none;
  color: #444;
}
/* Sub-object: \`uk-panel-badge\`
 ========================================================================== */
.uk-panel-badge {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 1;
}
/* Sub-object: \`uk-panel-teaser\`
 ========================================================================== */
.uk-panel-teaser {
  margin-bottom: 15px;
}
/* Sub-object: \`uk-panel-body\`
 ========================================================================== */
.uk-panel-body {
  padding: 15px;
}
/* Modifier: \`uk-panel-box\`
 ========================================================================== */
.uk-panel-box {
  padding: 15px;
  background: #f5f5f5;
  color: #444;
}
.uk-panel-box-hover:hover {
  color: #444;
}
.uk-panel-box .uk-panel-title {
  color: #444;
}
.uk-panel-box .uk-panel-badge {
  top: 10px;
  right: 10px;
}
.uk-panel-box > .uk-panel-teaser {
  margin-top: -15px;
  margin-left: -15px;
  margin-right: -15px;
}
/*
 * Nav in panel
 */
.uk-panel-box > .uk-nav-side {
  margin: 0 -15px;
}
/*
 * Sub-modifier: \`uk-panel-box-primary\`
 */
.uk-panel-box-primary {
  background-color: #ebf7fd;
  color: #2d7091;
}
.uk-panel-box-primary-hover:hover {
  color: #2d7091;
}
.uk-panel-box-primary .uk-panel-title {
  color: #2d7091;
}
/*
 * Sub-modifier: \`uk-panel-box-secondary\`
 */
.uk-panel-box-secondary {
  background-color: #eee;
  color: #444;
}
.uk-panel-box-secondary-hover:hover {
  color: #444;
}
.uk-panel-box-secondary .uk-panel-title {
  color: #444;
}
/* Modifier: \`uk-panel-hover\`
 ========================================================================== */
.uk-panel-hover {
  padding: 15px;
  color: #444;
}
.uk-panel-hover:hover {
  background: #f5f5f5;
  color: #444;
}
.uk-panel-hover .uk-panel-badge {
  top: 10px;
  right: 10px;
}
.uk-panel-hover > .uk-panel-teaser {
  margin-top: -15px;
  margin-left: -15px;
  margin-right: -15px;
}
/* Modifier: \`uk-panel-header\`
 ========================================================================== */
.uk-panel-header .uk-panel-title {
  padding-bottom: 10px;
  border-bottom: 1px solid #ddd;
  color: #444;
}
/* Modifier: \`uk-panel-space\`
 ========================================================================== */
.uk-panel-space {
  padding: 30px;
}
.uk-panel-space .uk-panel-badge {
  top: 30px;
  right: 30px;
}
/* Modifier: \`uk-panel-divider\`
 ========================================================================== */
.uk-panel + .uk-panel-divider {
  margin-top: 50px !important;
}
.uk-panel + .uk-panel-divider:before {
  content: "";
  display: block;
  position: absolute;
  top: -25px;
  left: 0;
  right: 0;
  border-top: 1px solid #ddd;
}
/* Large screen and bigger */
@media (min-width: 1220px) {
  .uk-panel + .uk-panel-divider {
    margin-top: 70px !important;
  }
  .uk-panel + .uk-panel-divider:before {
    top: -35px;
  }
}
/* ========================================================================
   Component: Block
 ========================================================================== */
.uk-block {
  position: relative;
  box-sizing: border-box;
  padding-top: 20px;
  padding-bottom: 20px;
}
/* Phone landscape and bigger */
@media (min-width: 768px) {
  .uk-block {
    padding-top: 50px;
    padding-bottom: 50px;
  }
}
/*
 * Micro clearfix to make blocks more robust
 */
.uk-block:before,
.uk-block:after {
  content: "";
  display: table;
}
.uk-block:after {
  clear: both;
}
/*
 * Remove margin from the last-child
 */
.uk-block > :last-child {
  margin-bottom: 0;
}
/* Padding Modifier
 ========================================================================== */
/*
 * Large padding
 */
.uk-block-large {
  padding-top: 20px;
  padding-bottom: 20px;
}
/* Tablets and bigger */
@media (min-width: 768px) {
  .uk-block-large {
    padding-top: 50px;
    padding-bottom: 50px;
  }
}
/* Desktop and bigger */
@media (min-width: 960px) {
  .uk-block-large {
    padding-top: 100px;
    padding-bottom: 100px;
  }
}
/* Color Modifier
 ========================================================================== */
/*
 * Default
 */
.uk-block-default {
  background: #fff;
}
/*
 * Muted
 */
.uk-block-muted {
  background: #f9f9f9;
}
/*
 * Primary
 */
.uk-block-primary {
  background: #00a8e6;
}
/*
 * Secondary
 */
.uk-block-secondary {
  background: #222;
}
/*
     * Adjust padding between equal colored blocks
     */
.uk-block-default + .uk-block-default,
.uk-block-muted + .uk-block-muted,
.uk-block-primary + .uk-block-primary,
.uk-block-secondary + .uk-block-secondary {
  padding-top: 0;
}
/* ========================================================================
   Component: Article
 ========================================================================== */
/*
 * Micro clearfix to make articles more robust
 */
.uk-article:before,
.uk-article:after {
  content: "";
  display: table;
}
.uk-article:after {
  clear: both;
}
/*
 * Remove margin from the last-child
 */
.uk-article > :last-child {
  margin-bottom: 0;
}
/*
 * Vertical gutter for articles
 */
.uk-article + .uk-article {
  margin-top: 25px;
}
/* Sub-object \`uk-article-title\`
 ========================================================================== */
.uk-article-title {
  font-size: 36px;
  line-height: 42px;
  font-weight: normal;
  text-transform: none;
}
.uk-article-title a {
  color: inherit;
  text-decoration: none;
}
/* Sub-object \`uk-article-meta\`
 ========================================================================== */
.uk-article-meta {
  font-size: 12px;
  line-height: 18px;
  color: #999;
}
/* Sub-object \`uk-article-lead\`
 ========================================================================== */
.uk-article-lead {
  color: #444;
  font-size: 18px;
  line-height: 24px;
  font-weight: normal;
}
/* Sub-object \`uk-article-divider\`
 ========================================================================== */
.uk-article-divider {
  margin-bottom: 25px;
  border-color: #ddd;
}
* + .uk-article-divider {
  margin-top: 25px;
}
/* ========================================================================
   Component: Comment
 ========================================================================== */
/* Sub-object \`uk-comment-header\`
 ========================================================================== */
.uk-comment-header {
  margin-bottom: 15px;
}
/*
 * Micro clearfix
 */
.uk-comment-header:before,
.uk-comment-header:after {
  content: "";
  display: table;
}
.uk-comment-header:after {
  clear: both;
}
/* Sub-object \`uk-comment-avatar\`
 ========================================================================== */
.uk-comment-avatar {
  margin-right: 15px;
  float: left;
}
/* Sub-object \`uk-comment-title\`
 ========================================================================== */
.uk-comment-title {
  margin: 5px 0 0 0;
  font-size: 16px;
  line-height: 22px;
}
/* Sub-object \`uk-comment-meta\`
 ========================================================================== */
.uk-comment-meta {
  margin: 2px 0 0 0;
  font-size: 11px;
  line-height: 16px;
  color: #999;
}
/* Sub-object \`uk-comment-body\`
 ========================================================================== */
/*
 * Remove margin from the last-child
 */
.uk-comment-body > :last-child {
  margin-bottom: 0;
}
/* Sub-object \`uk-comment-list\`
 ========================================================================== */
.uk-comment-list {
  padding: 0;
  list-style: none;
}
.uk-comment-list .uk-comment + ul {
  margin: 15px 0 0 0;
  list-style: none;
}
.uk-comment-list > li:nth-child(n+2),
.uk-comment-list .uk-comment + ul > li:nth-child(n+2) {
  margin-top: 15px;
}
/* Tablet and bigger */
@media (min-width: 768px) {
  .uk-comment-list .uk-comment + ul {
    padding-left: 100px;
  }
}
/* Modifier \`uk-comment-primary\`
 ========================================================================== */
/* ========================================================================
   Component: Cover
 ========================================================================== */
/*
 * Background image always covers and centers its element
 */
.uk-cover-background {
  background-position: 50% 50%;
  background-size: cover;
  background-repeat: no-repeat;
}
/*
 * Emulates image cover, works with video and image elements
 * 1. Parent container which clips resized object
 * 2. Resizes the object to always covers its container
 * 3. Reset the responsive image CSS
 * 4. Center object
 */
/* 1 */
.uk-cover {
  overflow: hidden;
}
.uk-cover-object {
  /* 2 */
  width: auto;
  height: auto;
  min-width: 100%;
  min-height: 100%;
  /* 3 */
  max-width: none;
  /* 4 */
  position: relative;
  left: 50%;
  top: 50%;
  -webkit-transform: translate(-50%, -50%);
  transform: translate(-50%, -50%);
}
/*
 * To center iframes use \`data-uk-cover\` JavaScript
 */
[data-uk-cover] {
  position: relative;
  left: 50%;
  top: 50%;
  -webkit-transform: translate(-50%, -50%);
  transform: translate(-50%, -50%);
}
/* ========================================================================
   Component: Nav
 ========================================================================== */
.uk-nav,
.uk-nav ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
/*
 * Items
 */
.uk-nav li > a {
  display: block;
  text-decoration: none;
}
.uk-nav > li > a {
  padding: 5px 15px;
}
/*
 * Nested items
 */
.uk-nav ul {
  padding-left: 15px;
}
.uk-nav ul a {
  padding: 2px 0;
}
/*
 * Item subtitle
 */
.uk-nav li > a > div {
  font-size: 12px;
  line-height: 18px;
}
/* Sub-object: \`uk-nav-header\`
 ========================================================================== */
.uk-nav-header {
  padding: 5px 15px;
  text-transform: uppercase;
  font-weight: bold;
  font-size: 12px;
}
.uk-nav-header:not(:first-child) {
  margin-top: 15px;
}
/* Sub-object: \`uk-nav-divider\`
 ========================================================================== */
.uk-nav-divider {
  margin: 9px 15px;
}
/* Sub-object: \`uk-nav-sub\`
 ========================================================================== */
/*
 * \`ul\` needed for higher specificity to override padding
 */
ul.uk-nav-sub {
  padding: 5px 0 5px 15px;
}
/* Modifier: \`uk-nav-parent-icon\`
 ========================================================================== */
.uk-nav-parent-icon > .uk-parent > a:after {
  content: "\\f104";
  width: 20px;
  margin-right: -10px;
  float: right;
  font-family: FontAwesome;
  text-align: center;
}
.uk-nav-parent-icon > .uk-parent.uk-open > a:after {
  content: "\\f107";
}
/* Modifier \`uk-nav-side\`
 ========================================================================== */
/*
 * Items
 */
.uk-nav-side > li > a {
  color: #444;
}
/*
 * Hover
 * 1. Apply hover style also to focus state
 * 2. Remove default focus style
 */
.uk-nav-side > li > a:hover,
.uk-nav-side > li > a:focus {
  background: rgba(0, 0, 0, 0.05);
  color: #444;
  /* 2 */
  outline: none;
}
/* Active */
.uk-nav-side > li.uk-active > a {
  background: #00a8e6;
  color: #fff;
}
/*
 * Sub-object: \`uk-nav-header\`
 */
.uk-nav-side .uk-nav-header {
  color: #444;
}
/*
 * Sub-object: \`uk-nav-divider\`
 */
.uk-nav-side .uk-nav-divider {
  border-top: 1px solid #ddd;
}
/*
 * Nested items
 */
.uk-nav-side ul a {
  color: #07D;
}
.uk-nav-side ul a:hover {
  color: #059;
}
/* Modifier \`uk-nav-dropdown\`
 ========================================================================== */
/*
 * Items
 */
.uk-nav-dropdown > li > a {
  color: #444;
}
/*
 * Hover
 * 1. Apply hover style also to focus state
 * 2. Remove default focus style
 */
.uk-nav-dropdown > li > a:hover,
.uk-nav-dropdown > li > a:focus {
  background: #00a8e6;
  color: #fff;
  /* 2 */
  outline: none;
}
/*
 * Sub-object: \`uk-nav-header\`
 */
.uk-nav-dropdown .uk-nav-header {
  color: #999;
}
/*
 * Sub-object: \`uk-nav-divider\`
 */
.uk-nav-dropdown .uk-nav-divider {
  border-top: 1px solid #ddd;
}
/*
 * Nested items
 */
.uk-nav-dropdown ul a {
  color: #07D;
}
.uk-nav-dropdown ul a:hover {
  color: #059;
}
/* Modifier \`uk-nav-navbar\`
 ========================================================================== */
/*
 * Items
 */
.uk-nav-navbar > li > a {
  color: #444;
}
/*
 * Hover
 * 1. Apply hover style also to focus state
 * 2. Remove default focus style
 */
.uk-nav-navbar > li > a:hover,
.uk-nav-navbar > li > a:focus {
  background: #00a8e6;
  color: #fff;
  /* 2 */
  outline: none;
}
/*
 * Sub-object: \`uk-nav-header\`
 */
.uk-nav-navbar .uk-nav-header {
  color: #999;
}
/*
 * Sub-object: \`uk-nav-divider\`
 */
.uk-nav-navbar .uk-nav-divider {
  border-top: 1px solid #ddd;
}
/*
 * Nested items
 */
.uk-nav-navbar ul a {
  color: #07D;
}
.uk-nav-navbar ul a:hover {
  color: #059;
}
/* Modifier \`uk-nav-offcanvas\`
 ========================================================================== */
/*
 * Items
 */
.uk-nav-offcanvas > li > a {
  color: #ccc;
  padding: 10px 15px;
}
/*
 * Hover
 * No hover on touch devices because it behaves buggy in fixed offcanvas
 * 1. Apply hover style also to focus state
 * 2. Remove default focus style
 */
.uk-nav-offcanvas > .uk-open > a,
html:not(.uk-touch) .uk-nav-offcanvas > li > a:hover,
html:not(.uk-touch) .uk-nav-offcanvas > li > a:focus {
  background: #404040;
  color: #fff;
  /* 2 */
  outline: none;
}
/*
 * Active
 * \`html .uk-nav\` needed for higher specificity to override hover
 */
html .uk-nav.uk-nav-offcanvas > li.uk-active > a {
  background: #1a1a1a;
  color: #fff;
}
/*
 * Sub-object: \`uk-nav-header\`
 */
.uk-nav-offcanvas .uk-nav-header {
  color: #777;
}
/*
 * Sub-object: \`uk-nav-divider\`
 */
.uk-nav-offcanvas .uk-nav-divider {
  border-top: 1px solid #1a1a1a;
}
/*
 * Nested items
 * No hover on touch devices because it behaves buggy in fixed offcanvas
 */
.uk-nav-offcanvas ul a {
  color: #ccc;
}
html:not(.uk-touch) .uk-nav-offcanvas ul a:hover {
  color: #fff;
}
/* ========================================================================
   Component: Navbar
 ========================================================================== */
.uk-navbar {
  background: #eee;
  color: #444;
}
/*
 * Micro clearfix
 */
.uk-navbar:before,
.uk-navbar:after {
  content: "";
  display: table;
}
.uk-navbar:after {
  clear: both;
}
/* Sub-object: \`uk-navbar-nav\`
 ========================================================================== */
.uk-navbar-nav {
  margin: 0;
  padding: 0;
  list-style: none;
  float: left;
}
/*
 * 1. Create position context for dropdowns
 */
.uk-navbar-nav > li {
  float: left;
  /* 1 */
  position: relative;
}
/*
 * 1. Dimensions
 * 2. Style
 */
.uk-navbar-nav > li > a {
  display: block;
  box-sizing: border-box;
  text-decoration: none;
  /* 1 */
  height: 40px;
  padding: 0 15px;
  line-height: 40px;
  /* 2 */
  color: #444;
  font-size: 14px;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  font-weight: normal;
}
/* Appear not as link */
.uk-navbar-nav > li > a[href='#'] {
  cursor: text;
}
/*
 * Hover
 * 1. Apply hover style also to focus state
 * 2. Also apply if dropdown is opened
 * 3. Remove default focus style
 */
.uk-navbar-nav > li:hover > a,
.uk-navbar-nav > li > a:focus,
.uk-navbar-nav > li.uk-open > a {
  background-color: #f5f5f5;
  color: #444;
  /* 3 */
  outline: none;
}
/* OnClick */
.uk-navbar-nav > li > a:active {
  background-color: #ddd;
  color: #444;
}
/* Active */
.uk-navbar-nav > li.uk-active > a {
  background-color: #f5f5f5;
  color: #444;
}
/* Sub-objects: \`uk-navbar-nav-subtitle\`
 ========================================================================== */
.uk-navbar-nav .uk-navbar-nav-subtitle {
  line-height: 28px;
}
.uk-navbar-nav-subtitle > div {
  margin-top: -6px;
  font-size: 10px;
  line-height: 12px;
}
/* Sub-objects: \`uk-navbar-content\`, \`uk-navbar-brand\`, \`uk-navbar-toggle\`
 ========================================================================== */
/*
 * Imitate navbar items
 */
.uk-navbar-content,
.uk-navbar-brand,
.uk-navbar-toggle {
  box-sizing: border-box;
  display: block;
  height: 40px;
  padding: 0 15px;
  float: left;
}
/*
 * Helper to center all child elements vertically
 */
.uk-navbar-content:before,
.uk-navbar-brand:before,
.uk-navbar-toggle:before {
  content: '';
  display: inline-block;
  height: 100%;
  vertical-align: middle;
}
/* Sub-objects: \`uk-navbar-content\`
 ========================================================================== */
/*
 * Better sibling spacing
 */
.uk-navbar-content + .uk-navbar-content:not(.uk-navbar-center) {
  padding-left: 0;
}
/*
 * Link colors
 */
.uk-navbar-content > a:not([class]) {
  color: #07D;
}
.uk-navbar-content > a:not([class]):hover {
  color: #059;
}
/* Sub-objects: \`uk-navbar-brand\`
 ========================================================================== */
.uk-navbar-brand {
  font-size: 18px;
  color: #444;
  text-decoration: none;
}
/*
 * 1. Apply hover style also to focus state
 * 2. Remove default focus style
 */
.uk-navbar-brand:hover,
.uk-navbar-brand:focus {
  color: #444;
  text-decoration: none;
  /* 2 */
  outline: none;
}
/* Sub-object: \`uk-navbar-toggle\`
 ========================================================================== */
.uk-navbar-toggle {
  font-size: 18px;
  color: #444;
  text-decoration: none;
}
/*
 * 1. Apply hover style also to focus state
 * 2. Remove default focus style
 */
.uk-navbar-toggle:hover,
.uk-navbar-toggle:focus {
  color: #444;
  text-decoration: none;
  /* 2 */
  outline: none;
}
/*
 * 1. Center icon vertically
 */
.uk-navbar-toggle:after {
  content: "\\f0c9";
  font-family: FontAwesome;
  /* 1 */
  vertical-align: middle;
}
.uk-navbar-toggle-alt:after {
  content: "\\f002";
}
/* Sub-object: \`uk-navbar-center\`
 ========================================================================== */
/*
 * The element with this class needs to be last child in the navbar
 * 1. This hack is needed because other float elements shift centered text
 */
.uk-navbar-center {
  float: none;
  text-align: center;
  /* 1 */
  max-width: 50%;
  margin-left: auto;
  margin-right: auto;
}
/* Sub-object: \`uk-navbar-flip\`
 ========================================================================== */
.uk-navbar-flip {
  float: right;
}
/* ========================================================================
   Component: Subnav
 ========================================================================== */
/*
 * 1. Gutter
 * 2. Remove default list style
 */
.uk-subnav {
  display: -ms-flexbox;
  display: -webkit-flex;
  display: flex;
  -ms-flex-wrap: wrap;
  -webkit-flex-wrap: wrap;
  flex-wrap: wrap;
  /* 1 */
  margin-left: -10px;
  margin-top: -10px;
  /* 2 */
  padding: 0;
  list-style: none;
}
/*
 * 1. Space is allocated solely based on content dimensions
 * 2. Horizontal gutter is using \`padding\` so \`uk-width-*\` classes can be applied
 * 3. Create position context for dropdowns
 */
.uk-subnav > * {
  /* 1 */
  -ms-flex: none;
  -webkit-flex: none;
  flex: none;
  /* 2 */
  padding-left: 10px;
  margin-top: 10px;
  /* 3 */
  position: relative;
}
/*
 * DEPRECATED IE9 Support
 */
.uk-subnav:before,
.uk-subnav:after {
  content: "";
  display: block;
  overflow: hidden;
}
.uk-subnav:after {
  clear: both;
}
.uk-subnav > * {
  float: left;
}
/* Items
 ========================================================================== */
.uk-subnav > * > * {
  display: inline-block;
  color: #444;
}
/*
 * Hover
 * 1. Apply hover style also to focus state
 */
.uk-subnav > * > :hover,
.uk-subnav > * > :focus {
  color: #07D;
  text-decoration: none;
}
/*
 * Active
 */
.uk-subnav > .uk-active > * {
  color: #07D;
}
/* Modifier: 'subnav-line'
 ========================================================================== */
.uk-subnav-line > :before {
  content: "";
  display: inline-block;
  height: 10px;
  vertical-align: middle;
}
.uk-subnav-line > :nth-child(n+2):before {
  margin-right: 10px;
  border-left: 1px solid #ddd;
}
/* Modifier: 'subnav-pill'
 ========================================================================== */
.uk-subnav-pill > * > * {
  padding: 3px 9px;
}
/*
 * Hover
 * 1. Apply hover style also to focus state
 * 2. Remove default focus style
 */
.uk-subnav-pill > * > :hover,
.uk-subnav-pill > * > :focus {
  background: #eee;
  color: #444;
  text-decoration: none;
  /* 2 */
  outline: none;
}
/*
 * Active
 * \`li\` needed for higher specificity to override hover
 */
.uk-subnav-pill > .uk-active > * {
  background: #00a8e6;
  color: #fff;
}
/* Disabled state
 ========================================================================== */
.uk-subnav > .uk-disabled > * {
  background: none;
  color: #999;
  text-decoration: none;
  cursor: text;
}
/* ========================================================================
   Component: Breadcrumb
 ========================================================================== */
/*
 * 1. Remove default list style
 * 2. Remove whitespace between child elements when using \`inline-block\`
 */
.uk-breadcrumb {
  /* 1 */
  padding: 0;
  list-style: none;
  /* 2 */
  font-size: 0.001px;
}
/* Items
 ========================================================================== */
/*
 * Reset whitespace hack
 */
.uk-breadcrumb > li {
  font-size: 1rem;
  vertical-align: top;
}
.uk-breadcrumb > li,
.uk-breadcrumb > li > a,
.uk-breadcrumb > li > span {
  display: inline-block;
}
.uk-breadcrumb > li:nth-child(n+2):before {
  content: "/";
  display: inline-block;
  margin: 0 8px;
}
/*
 * Disabled
 */
.uk-breadcrumb > li:not(.uk-active) > span {
  color: #999;
}
/* ========================================================================
   Component: Pagination
 ========================================================================== */
/*
 * 1. Remove default list style
 * 2. Center pagination by default
 * 3. Remove whitespace between child elements when using \`inline-block\`
 */
.uk-pagination {
  /* 1 */
  padding: 0;
  list-style: none;
  /* 2 */
  text-align: center;
  /* 3 */
  font-size: 0.001px;
}
/*
 * Micro clearfix
 * Needed if \`uk-pagination-previous\` or \`uk-pagination-next\` sub-objects are used
 */
.uk-pagination:before,
.uk-pagination:after {
  content: "";
  display: table;
}
.uk-pagination:after {
  clear: both;
}
/* Items
 ========================================================================== */
/*
 * 1. Reset whitespace hack
 * 2. Remove the gap at the bottom of it container
 */
.uk-pagination > li {
  display: inline-block;
  /* 1 */
  font-size: 1rem;
  /* 2 */
  vertical-align: top;
}
.uk-pagination > li:nth-child(n+2) {
  margin-left: 5px;
}
/*
 * 1. Makes pagination more robust against different box-sizing use
 * 2. Reset text-align to center if alignment modifier is used
 */
.uk-pagination > li > a,
.uk-pagination > li > span {
  display: inline-block;
  min-width: 16px;
  padding: 3px 5px;
  line-height: 20px;
  text-decoration: none;
  /* 1 */
  box-sizing: content-box;
  /* 2 */
  text-align: center;
}
/*
 * Links
 */
.uk-pagination > li > a {
  background: #eee;
  color: #444;
}
/*
 * Hover
 * 1. Apply hover style also to focus state
 * 2. Remove default focus style
 */
.uk-pagination > li > a:hover,
.uk-pagination > li > a:focus {
  background-color: #f5f5f5;
  color: #444;
  /* 2 */
  outline: none;
}
/* OnClick */
.uk-pagination > li > a:active {
  background-color: #ddd;
  color: #444;
}
/*
 * Active
 */
.uk-pagination > .uk-active > span {
  background: #00a8e6;
  color: #fff;
}
/*
 * Disabled
 */
.uk-pagination > .uk-disabled > span {
  background-color: #f5f5f5;
  color: #999;
}
/* Previous and next navigation
 ========================================================================== */
.uk-pagination-previous {
  float: left;
}
.uk-pagination-next {
  float: right;
}
/* Alignment modifiers
 ========================================================================== */
.uk-pagination-left {
  text-align: left;
}
.uk-pagination-right {
  text-align: right;
}
/* ========================================================================
   Component: Tab
 ========================================================================== */
.uk-tab {
  margin: 0;
  padding: 0;
  list-style: none;
  border-bottom: 1px solid #ddd;
}
/*
 * Micro clearfix on the deepest container
 */
.uk-tab:before,
.uk-tab:after {
  content: "";
  display: table;
}
.uk-tab:after {
  clear: both;
}
/*
 * Items
 * 1. Create position context for dropdowns
 */
.uk-tab > li {
  margin-bottom: -1px;
  float: left;
  /* 1 */
  position: relative;
}
.uk-tab > li > a {
  display: block;
  padding: 8px 12px 8px 12px;
  border: 1px solid transparent;
  border-bottom-width: 0;
  color: #07D;
  text-decoration: none;
}
.uk-tab > li:nth-child(n+2) > a {
  margin-left: 5px;
}
/*
 * Hover
 * 1. Apply hover style also to focus state
 * 2. Also apply if dropdown is opened
 * 3. Remove default focus style
 */
.uk-tab > li > a:hover,
.uk-tab > li > a:focus,
.uk-tab > li.uk-open > a {
  border-color: #f5f5f5;
  background: #f5f5f5;
  color: #059;
  /* 2 */
  outline: none;
}
.uk-tab > li:not(.uk-active) > a:hover,
.uk-tab > li:not(.uk-active) > a:focus,
.uk-tab > li.uk-open:not(.uk-active) > a {
  margin-bottom: 1px;
  padding-bottom: 7px;
}
/* Active */
.uk-tab > li.uk-active > a {
  border-color: #ddd;
  border-bottom-color: transparent;
  background: #fff;
  color: #444;
}
/* Disabled */
.uk-tab > li.uk-disabled > a {
  color: #999;
  cursor: text;
}
.uk-tab > li.uk-disabled > a:hover,
.uk-tab > li.uk-disabled > a:focus,
.uk-tab > li.uk-disabled.uk-active > a {
  background: none;
  border-color: transparent;
}
/* Modifier: 'tab-flip'
 ========================================================================== */
.uk-tab-flip > li {
  float: right;
}
.uk-tab-flip > li:nth-child(n+2) > a {
  margin-left: 0;
  margin-right: 5px;
}
/* Modifier: 'tab-responsive'
 ========================================================================== */
.uk-tab > li.uk-tab-responsive > a {
  margin-left: 0;
  margin-right: 0;
}
/*
 * Icon
 */
.uk-tab-responsive > a:before {
  content: "\\f0c9\\00a0";
  font-family: FontAwesome;
}
/* Modifier: 'tab-center'
 ========================================================================== */
.uk-tab-center {
  border-bottom: 1px solid #ddd;
}
.uk-tab-center-bottom {
  border-bottom: none;
  border-top: 1px solid #ddd;
}
.uk-tab-center:before,
.uk-tab-center:after {
  content: "";
  display: table;
}
.uk-tab-center:after {
  clear: both;
}
/*
 * 1. Using \`right\` to prevent vertical scrollbar caused by centering if to many tabs
 */
.uk-tab-center .uk-tab {
  position: relative;
  right: 50%;
  border: none;
  float: right;
}
.uk-tab-center .uk-tab > li {
  position: relative;
  right: -50%;
}
.uk-tab-center .uk-tab > li > a {
  text-align: center;
}
/* Modifier: 'tab-bottom'
 ========================================================================== */
.uk-tab-bottom {
  border-top: 1px solid #ddd;
  border-bottom: none;
}
.uk-tab-bottom > li {
  margin-top: -1px;
  margin-bottom: 0;
}
.uk-tab-bottom > li > a {
  padding-top: 8px;
  padding-bottom: 8px;
  border-bottom-width: 1px;
  border-top-width: 0;
}
.uk-tab-bottom > li:not(.uk-active) > a:hover,
.uk-tab-bottom > li:not(.uk-active) > a:focus,
.uk-tab-bottom > li.uk-open:not(.uk-active) > a {
  margin-bottom: 0;
  margin-top: 1px;
  padding-bottom: 8px;
  padding-top: 7px;
}
.uk-tab-bottom > li.uk-active > a {
  border-top-color: transparent;
  border-bottom-color: #ddd;
}
/* Modifier: 'tab-grid'
 ========================================================================== */
/*
 * 1. Create position context to prevent hidden border because of negative \`z-index\`
 */
.uk-tab-grid {
  margin-left: -5px;
  border-bottom: none;
  /* 1 */
  position: relative;
  z-index: 0;
}
.uk-tab-grid:before {
  display: block;
  position: absolute;
  left: 5px;
  right: 0;
  bottom: -1px;
  border-top: 1px solid #ddd;
  /* 1 */
  z-index: -1;
}
.uk-tab-grid > li:first-child > a {
  margin-left: 5px;
}
.uk-tab-grid > li > a {
  text-align: center;
}
/*
 * If \`uk-tab-bottom\`
 */
.uk-tab-grid.uk-tab-bottom {
  border-top: none;
}
.uk-tab-grid.uk-tab-bottom:before {
  top: -1px;
  bottom: auto;
}
/* Modifier: 'tab-left', 'tab-right'
 ========================================================================== */
/* Tablet and bigger */
@media (min-width: 768px) {
  .uk-tab-left,
  .uk-tab-right {
    border-bottom: none;
  }
  .uk-tab-left > li,
  .uk-tab-right > li {
    margin-bottom: 0;
    float: none;
  }
  .uk-tab-left > li > a,
  .uk-tab-right > li > a {
    padding-top: 8px;
    padding-bottom: 8px;
  }
  .uk-tab-left > li:nth-child(n+2) > a,
  .uk-tab-right > li:nth-child(n+2) > a {
    margin-left: 0;
    margin-top: 5px;
  }
  .uk-tab-left > li.uk-active > a,
  .uk-tab-right > li.uk-active > a {
    border-color: #ddd;
  }
  /*
     * Modifier: 'tab-left'
     */
  .uk-tab-left {
    border-right: 1px solid #ddd;
  }
  .uk-tab-left > li {
    margin-right: -1px;
  }
  .uk-tab-left > li > a {
    border-bottom-width: 1px;
    border-right-width: 0;
  }
  .uk-tab-left > li:not(.uk-active) > a:hover,
  .uk-tab-left > li:not(.uk-active) > a:focus {
    margin-bottom: 0;
    margin-right: 1px;
    padding-bottom: 8px;
    padding-right: 11px;
  }
  .uk-tab-left > li.uk-active > a {
    border-right-color: transparent;
  }
  /*
     * Modifier: 'tab-right'
     */
  .uk-tab-right {
    border-left: 1px solid #ddd;
  }
  .uk-tab-right > li {
    margin-left: -1px;
  }
  .uk-tab-right > li > a {
    border-bottom-width: 1px;
    border-left-width: 0;
  }
  .uk-tab-right > li:not(.uk-active) > a:hover,
  .uk-tab-right > li:not(.uk-active) > a:focus {
    margin-bottom: 0;
    margin-left: 1px;
    padding-bottom: 8px;
    padding-left: 11px;
  }
  .uk-tab-right > li.uk-active > a {
    border-left-color: transparent;
  }
}
/* ========================================================================
   Component: Thumbnav
 ========================================================================== */
/*
 * 1. Gutter
 * 2. Remove default list style
 */
.uk-thumbnav {
  display: -ms-flexbox;
  display: -webkit-flex;
  display: flex;
  -ms-flex-wrap: wrap;
  -webkit-flex-wrap: wrap;
  flex-wrap: wrap;
  /* 1 */
  margin-left: -10px;
  margin-top: -10px;
  /* 2 */
  padding: 0;
  list-style: none;
}
/*
 * 1. Space is allocated solely based on content dimensions
 * 2. Horizontal gutter is using \`padding\` so \`uk-width-*\` classes can be applied
 */
.uk-thumbnav > * {
  /* 1 */
  -ms-flex: none;
  -webkit-flex: none;
  flex: none;
  /* 2 */
  padding-left: 10px;
  margin-top: 10px;
}
/*
 * DEPRECATED IE9 Support
 */
.uk-thumbnav:before,
.uk-thumbnav:after {
  content: "";
  display: block;
  overflow: hidden;
}
.uk-thumbnav:after {
  clear: both;
}
.uk-thumbnav > * {
  float: left;
}
/* Items
 ========================================================================== */
.uk-thumbnav > * > * {
  display: block;
  background: #fff;
}
.uk-thumbnav > * > * > img {
  opacity: 0.7;
  -webkit-transition: opacity 0.15s linear;
  transition: opacity 0.15s linear;
}
/*
 * Hover
 */
.uk-thumbnav > * > :hover > img,
.uk-thumbnav > * > :focus > img {
  opacity: 1;
}
/*
 * Active
 */
.uk-thumbnav > .uk-active > * > img {
  opacity: 1;
}
/* ========================================================================
   Component: List
 ========================================================================== */
.uk-list {
  padding: 0;
  list-style: none;
}
/*
 * Micro clearfix to make list more robust
 */
.uk-list > li:before,
.uk-list > li:after {
  content: "";
  display: table;
}
.uk-list > li:after {
  clear: both;
}
/*
 * Remove margin from the last-child
 */
.uk-list > li > :last-child {
  margin-bottom: 0;
}
/*
 * Nested lists
 */
.uk-list ul {
  margin: 0;
  padding-left: 20px;
  list-style: none;
}
/* Modifier: \`uk-list-line\`
 ========================================================================== */
.uk-list-line > li:nth-child(n+2) {
  margin-top: 5px;
  padding-top: 5px;
  border-top: 1px solid #ddd;
}
/* Modifier: \`uk-list-striped\`
 ========================================================================== */
.uk-list-striped > li {
  padding: 5px 5px;
}
.uk-list-striped > li:nth-of-type(odd) {
  background: #f5f5f5;
}
/* Modifier: \`uk-list-space\`
 ========================================================================== */
.uk-list-space > li:nth-child(n+2) {
  margin-top: 10px;
}
/* ========================================================================
   Component: Description list
 ========================================================================== */
/* Modifier: \`uk-description-list-horizontal\`
 ========================================================================== */
/* Tablet and bigger */
@media (min-width: 768px) {
  .uk-description-list-horizontal {
    overflow: hidden;
  }
  .uk-description-list-horizontal > dt {
    width: 160px;
    float: left;
    clear: both;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .uk-description-list-horizontal > dd {
    margin-left: 180px;
  }
}
/* Modifier: \`uk-description-list-line\`
 ========================================================================== */
.uk-description-list-line > dt {
  font-weight: normal;
}
.uk-description-list-line > dt:nth-child(n+2) {
  margin-top: 5px;
  padding-top: 5px;
  border-top: 1px solid #ddd;
}
.uk-description-list-line > dd {
  color: #999;
}
/* ========================================================================
   Component: Table
 ========================================================================== */
/*
 * 1. Remove most spacing between table cells.
 * 2. Block element behavior
 * 3. Style
 */
.uk-table {
  /* 1 */
  border-collapse: collapse;
  border-spacing: 0;
  /* 2 */
  width: 100%;
  /* 3 */
  margin-bottom: 15px;
}
/*
 * Add margin if adjacent element
 */
* + .uk-table {
  margin-top: 15px;
}
.uk-table th,
.uk-table td {
  padding: 8px 8px;
}
/*
 * Set alignment
 */
.uk-table th {
  text-align: left;
}
.uk-table td {
  vertical-align: top;
}
.uk-table thead th {
  vertical-align: bottom;
}
/*
 * Caption and footer
 */
.uk-table caption,
.uk-table tfoot {
  font-size: 12px;
  font-style: italic;
}
.uk-table caption {
  text-align: left;
  color: #999;
}
/*
 * Active State
 */
.uk-table tbody tr.uk-active {
  background: #EEE;
}
/* Sub-modifier: \`uk-table-middle\`
 ========================================================================== */
.uk-table-middle,
.uk-table-middle td {
  vertical-align: middle !important;
}
/* Modifier: \`uk-table-striped\`
 ========================================================================== */
.uk-table-striped tbody tr:nth-of-type(odd) {
  background: #f5f5f5;
}
/* Modifier: \`uk-table-condensed\`
 ========================================================================== */
.uk-table-condensed td {
  padding: 4px 8px;
}
/* Modifier: \`uk-table-hover\`
 ========================================================================== */
.uk-table-hover tbody tr:hover {
  background: #EEE;
}
/* ========================================================================
   Component: Form
 ========================================================================== */
/*
 * 1. Define consistent box sizing.
 *    Default is \`content-box\` with following exceptions set to \`border-box\`
 *    \`button\`, \`select\`, \`input[type="checkbox"]\` and \`input[type="radio"]\`
 *    \`input[type="search"]\` in Chrome, Safari and Opera
 *    \`input[type="color"]\` in Firefox
 * 2. Address margins set differently in Firefox/IE and Chrome/Safari/Opera.
 * 3. Remove \`border-radius\` in iOS.
 * 4. Correct \`font\` properties and \`color\` not being inherited.
 */
.uk-form input,
.uk-form select,
.uk-form textarea {
  /* 1 */
  box-sizing: border-box;
  /* 2 */
  margin: 0;
  /* 3 */
  border-radius: 0;
  /* 4 */
  font: inherit;
  color: inherit;
}
/*
 * Address inconsistent \`text-transform\` inheritance which is only inherit in Firefox
 */
.uk-form select {
  text-transform: none;
}
/*
 * 1. Correct \`font\` properties not being inherited.
 * 2. Don't inherit the \`font-weight\` and use \`bold\` instead.
 * NOTE: Both declarations don't work in Chrome, Safari and Opera.
 */
.uk-form optgroup {
  /* 1 */
  font: inherit;
  /* 2 */
  font-weight: bold;
}
/*
 * Removes inner padding and border in Firefox 4+.
 */
.uk-form input::-moz-focus-inner {
  border: 0;
  padding: 0;
}
/*
 * Removes excess padding in IE 8/9/10.
 */
.uk-form input[type="checkbox"],
.uk-form input[type="radio"] {
  padding: 0;
}
/*
 * Improves consistency of cursor style for clickable elements
 */
.uk-form input[type="checkbox"]:not(:disabled),
.uk-form input[type="radio"]:not(:disabled) {
  cursor: pointer;
}
/*
 * Remove default style in iOS.
 */
.uk-form textarea,
.uk-form input:not([type]),
.uk-form input[type="text"],
.uk-form input[type="password"],
.uk-form input[type="email"],
.uk-form input[type="url"],
.uk-form input[type="search"],
.uk-form input[type="tel"],
.uk-form input[type="number"],
.uk-form input[type="datetime"] {
  -webkit-appearance: none;
}
/*
 * Remove inner padding and search cancel button in Chrome, Safari and Opera on OS X.
 */
.uk-form input[type="search"]::-webkit-search-cancel-button,
.uk-form input[type="search"]::-webkit-search-decoration {
  -webkit-appearance: none;
}
/*
 * Fix the cursor style for Chrome's increment/decrement buttons. For certain
 * \`font-size\` values of the \`input\`, it causes the cursor style of the
 * decrement button to change from \`default\` to \`text\`.
 */
.uk-form input[type="number"]::-webkit-inner-spin-button,
.uk-form input[type="number"]::-webkit-outer-spin-button {
  height: auto;
}
/*
 * Define consistent border, margin, and padding.
 */
.uk-form fieldset {
  border: none;
  margin: 0;
  padding: 0;
}
/*
 * 1. Remove default vertical scrollbar in IE 8/9/10/11.
 * 2. Improve readability and alignment in all browsers.
 */
.uk-form textarea {
  /* 1 */
  overflow: auto;
  /* 2 */
  vertical-align: top;
}
/*
 * Removes placeholder transparency in Firefox.
 */
.uk-form ::-moz-placeholder {
  opacity: 1;
}
/*
 * Removes \`box-shadow\` for invalid controls in Firefox.
 */
.uk-form :invalid {
  box-shadow: none;
}
/*
 * Vertical alignment
 */
.uk-form input:not([type="radio"]):not([type="checkbox"]),
.uk-form select {
  vertical-align: middle;
}
/* Style
 ========================================================================== */
/*
 * Remove margin from the last-child
 */
.uk-form > :last-child {
  margin-bottom: 0;
}
/*
 * Controls
 * Except for \`range\`, \`radio\`, \`checkbox\`, \`file\`, \`submit\`, \`reset\`, \`button\` and \`image\`
 * 1. Must be \`height\` because \`min-height\` is not working in OSX
 * 2. Responsiveness: Sets a maximum width relative to the parent to scale on narrower viewports
 * 3. Vertical \`padding\` needed for \`select\` elements in Firefox
 * 4. Style
 */
.uk-form select,
.uk-form textarea,
.uk-form input:not([type]),
.uk-form input[type="text"],
.uk-form input[type="password"],
.uk-form input[type="datetime"],
.uk-form input[type="datetime-local"],
.uk-form input[type="date"],
.uk-form input[type="month"],
.uk-form input[type="time"],
.uk-form input[type="week"],
.uk-form input[type="number"],
.uk-form input[type="email"],
.uk-form input[type="url"],
.uk-form input[type="search"],
.uk-form input[type="tel"],
.uk-form input[type="color"] {
  /* 1 */
  height: 30px;
  /* 2 */
  max-width: 100%;
  /* 3 */
  padding: 4px 6px;
  /* 4 */
  border: 1px solid #ddd;
  background: #fff;
  color: #444;
  -webkit-transition: all 0.2s linear;
  -webkit-transition-property: border, background, color, box-shadow, padding;
  transition: all 0.2s linear;
  transition-property: border, background, color, box-shadow, padding;
}
.uk-form select:focus,
.uk-form textarea:focus,
.uk-form input:not([type]):focus,
.uk-form input[type="text"]:focus,
.uk-form input[type="password"]:focus,
.uk-form input[type="datetime"]:focus,
.uk-form input[type="datetime-local"]:focus,
.uk-form input[type="date"]:focus,
.uk-form input[type="month"]:focus,
.uk-form input[type="time"]:focus,
.uk-form input[type="week"]:focus,
.uk-form input[type="number"]:focus,
.uk-form input[type="email"]:focus,
.uk-form input[type="url"]:focus,
.uk-form input[type="search"]:focus,
.uk-form input[type="tel"]:focus,
.uk-form input[type="color"]:focus {
  border-color: #99baca;
  outline: 0;
  background: #f5fbfe;
  color: #444;
}
.uk-form select:disabled,
.uk-form textarea:disabled,
.uk-form input:not([type]):disabled,
.uk-form input[type="text"]:disabled,
.uk-form input[type="password"]:disabled,
.uk-form input[type="datetime"]:disabled,
.uk-form input[type="datetime-local"]:disabled,
.uk-form input[type="date"]:disabled,
.uk-form input[type="month"]:disabled,
.uk-form input[type="time"]:disabled,
.uk-form input[type="week"]:disabled,
.uk-form input[type="number"]:disabled,
.uk-form input[type="email"]:disabled,
.uk-form input[type="url"]:disabled,
.uk-form input[type="search"]:disabled,
.uk-form input[type="tel"]:disabled,
.uk-form input[type="color"]:disabled {
  border-color: #ddd;
  background-color: #f5f5f5;
  color: #999;
}
/*
 * Placeholder
 */
.uk-form :-ms-input-placeholder {
  color: #999 !important;
}
.uk-form ::-moz-placeholder {
  color: #999;
}
.uk-form ::-webkit-input-placeholder {
  color: #999;
}
.uk-form :disabled:-ms-input-placeholder {
  color: #999 !important;
}
.uk-form :disabled::-moz-placeholder {
  color: #999;
}
.uk-form :disabled::-webkit-input-placeholder {
  color: #999;
}
/*
 * Legend
 * 1. Behave like block element
 * 2. Correct \`color\` not being inherited in IE 8/9/10/11.
 * 3. Remove padding
 * 4. \`margin-bottom\` is not working in Safari and Opera.
 *    Using \`padding\` and :after instead to create the border
 * 5. Style
 */
.uk-form legend {
  /* 1 */
  width: 100%;
  /* 2 */
  border: 0;
  /* 3 */
  padding: 0;
  /* 4 */
  padding-bottom: 15px;
  /* 5 */
  font-size: 18px;
  line-height: 30px;
}
/*
 * 1. Fixes IE9
 */
.uk-form legend:after {
  content: "";
  display: block;
  border-bottom: 1px solid #ddd;
  /* 1 */
  width: 100%;
}
/* Size modifiers
 * Higher specificity needed to override defaults
 ========================================================================== */
select.uk-form-small,
textarea.uk-form-small,
input[type].uk-form-small,
input:not([type]).uk-form-small {
  height: 25px;
  padding: 3px 3px;
  font-size: 12px;
}
select.uk-form-large,
textarea.uk-form-large,
input[type].uk-form-large,
input:not([type]).uk-form-large {
  height: 40px;
  padding: 8px 6px;
  font-size: 16px;
}
/* Reset height
 * Must be after size modifiers
 ========================================================================== */
.uk-form textarea,
.uk-form select[multiple],
.uk-form select[size] {
  height: auto;
}
/* Validation states
 * Using !important to keep the selector simple
 ========================================================================== */
/*
 * Error state
 */
.uk-form-danger {
  border-color: #dc8d99 !important;
  background: #fff7f8 !important;
  color: #d85030 !important;
}
/*
 * Success state
 */
.uk-form-success {
  border-color: #8ec73b !important;
  background: #fafff2 !important;
  color: #659f13 !important;
}
/* Style modifiers
 * Using !important to keep the selector simple
 ========================================================================== */
/*
 * Blank form
 */
.uk-form-blank {
  border-color: transparent !important;
  border-style: dashed !important;
  background: none !important;
}
.uk-form-blank:focus {
  border-color: #ddd !important;
}
/* Size sub-modifiers
 ========================================================================== */
/*
 * Fixed widths
 * Different widths for mini sized \`input\` and \`select\` elements
 */
input.uk-form-width-mini {
  width: 40px;
}
select.uk-form-width-mini {
  width: 65px;
}
.uk-form-width-small {
  width: 130px;
}
.uk-form-width-medium {
  width: 200px;
}
.uk-form-width-large {
  width: 500px;
}
/* Sub-objects: \`uk-form-row\`
 * Groups labels and controls in rows
 ========================================================================== */
/*
 * Micro clearfix
 * Needed for \`uk-form-horizontal\` modifier
 */
.uk-form-row:before,
.uk-form-row:after {
  content: "";
  display: table;
}
.uk-form-row:after {
  clear: both;
}
/*
 * Vertical gutter
 */
.uk-form-row + .uk-form-row {
  margin-top: 15px;
}
/* Help text
 * Sub-object: \`uk-form-help-inline\`, \`uk-form-help-block\`
 ========================================================================== */
.uk-form-help-inline {
  display: inline-block;
  margin: 0 0 0 10px;
}
.uk-form-help-block {
  margin: 5px 0 0 0;
}
/* Controls content
 * Sub-object: \`uk-form-controls\`, \`uk-form-controls-condensed\`
 ========================================================================== */
/*
 * Remove margins
 */
.uk-form-controls > :first-child {
  margin-top: 0;
}
.uk-form-controls > :last-child {
  margin-bottom: 0;
}
/*
 * Group controls and text into blocks with a small spacing between blocks
 */
.uk-form-controls-condensed {
  margin: 5px 0;
}
/* Modifier: \`uk-form-stacked\`
 * Requires sub-object: \`uk-form-label\`
 ========================================================================== */
.uk-form-stacked .uk-form-label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}
/* Modifier: \`uk-form-horizontal\`
 * Requires sub-objects: \`uk-form-label\`, \`uk-form-controls\`
 ========================================================================== */
/* Tablet portrait and smaller */
@media (max-width: 959px) {
  /* Behave like \`uk-form-stacked\` */
  .uk-form-horizontal .uk-form-label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
  }
}
/* Desktop and bigger */
@media (min-width: 960px) {
  .uk-form-horizontal .uk-form-label {
    width: 200px;
    margin-top: 5px;
    float: left;
  }
  .uk-form-horizontal .uk-form-controls {
    margin-left: 215px;
  }
  /* Better vertical alignment if controls are checkboxes and radio buttons with text */
  .uk-form-horizontal .uk-form-controls-text {
    padding-top: 5px;
  }
}
/* Sub-object: \`uk-form-icon\`
 ========================================================================== */
/*
 * 1. Container width fits its content
 * 2. Create position context
 * 3. Prevent \`inline-block\` consequences
 */
.uk-form-icon {
  /* 1 */
  display: inline-block;
  /* 2 */
  position: relative;
  /* 3 */
  max-width: 100%;
}
/*
 * 1. Make form element clickable through icon
 */
.uk-form-icon > [class*='uk-icon-'] {
  position: absolute;
  top: 50%;
  width: 30px;
  margin-top: -7px;
  font-size: 14px;
  color: #999;
  text-align: center;
  /* 1 */
  pointer-events: none;
}
.uk-form-icon:not(.uk-form-icon-flip) > input {
  padding-left: 30px !important;
}
/*
 * Sub-modifier: \`uk-form-icon-flip\`
 */
.uk-form-icon-flip > [class*='uk-icon-'] {
  right: 0;
}
.uk-form-icon-flip > input {
  padding-right: 30px !important;
}
/* ========================================================================
   Component: Button
 ========================================================================== */
/*
 * Removes inner padding and border in Firefox 4+.
 */
.uk-button::-moz-focus-inner {
  border: 0;
  padding: 0;
}
/*
 * 1. Correct inability to style clickable \`input\` types in iOS.
 * 2. Remove margins in Chrome, Safari and Opera.
 * 3. Remove borders for \`button\`.
 * 4. Address \`overflow\` set to \`hidden\` in IE 8/9/10/11.
 * 5. Correct \`font\` properties and \`color\` not being inherited for \`button\`.
 * 6. Address inconsistent \`text-transform\` inheritance which is only inherit in Firefox and IE
 * 7. Style
 * 8. \`line-height\` is used to create a height
 * 9. \`min-height\` is necessary for \`input\` elements in Firefox and Opera because \`line-height\` is not working.
 * 10. Reset button group whitespace hack
 * 11. Required for \`a\`.
 */
.uk-button {
  /* 1 */
  -webkit-appearance: none;
  /* 2 */
  margin: 0;
  /* 3 */
  border: none;
  /* 4 */
  overflow: visible;
  /* 5 */
  font: inherit;
  color: #444;
  /* 6 */
  text-transform: none;
  /* 7 */
  display: inline-block;
  box-sizing: border-box;
  padding: 0 12px;
  background: #eee;
  vertical-align: middle;
  /* 8 */
  line-height: 30px;
  /* 9 */
  min-height: 30px;
  /* 10 */
  font-size: 1rem;
  /* 11 */
  text-decoration: none;
  text-align: center;
}
.uk-button:not(:disabled) {
  cursor: pointer;
}
/*
 * Hover
 * 1. Apply hover style also to focus state
 * 2. Remove default focus style
 * 3. Required for \`a\` elements
 */
.uk-button:hover,
.uk-button:focus {
  background-color: #f5f5f5;
  color: #444;
  /* 2 */
  outline: none;
  /* 3 */
  text-decoration: none;
}
/* Active */
.uk-button:active,
.uk-button.uk-active {
  background-color: #ddd;
  color: #444;
}
/* Color modifiers
 ========================================================================== */
/*
 * Modifier: \`uk-button-primary\`
 */
.uk-button-primary {
  background-color: #00a8e6;
  color: #fff;
}
/* Hover */
.uk-button-primary:hover,
.uk-button-primary:focus {
  background-color: #35b3ee;
  color: #fff;
}
/* Active */
.uk-button-primary:active,
.uk-button-primary.uk-active {
  background-color: #0091ca;
  color: #fff;
}
/*
 * Modifier: \`uk-button-success\`
 */
.uk-button-success {
  background-color: #8cc14c;
  color: #fff;
}
/* Hover */
.uk-button-success:hover,
.uk-button-success:focus {
  background-color: #8ec73b;
  color: #fff;
}
/* Active */
.uk-button-success:active,
.uk-button-success.uk-active {
  background-color: #72ae41;
  color: #fff;
}
/*
 * Modifier: \`uk-button-danger\`
 */
.uk-button-danger {
  background-color: #da314b;
  color: #fff;
}
/* Hover */
.uk-button-danger:hover,
.uk-button-danger:focus {
  background-color: #e4354f;
  color: #fff;
}
/* Active */
.uk-button-danger:active,
.uk-button-danger.uk-active {
  background-color: #c91032;
  color: #fff;
}
/* Disabled state
 * Overrides also the color modifiers
 ========================================================================== */
/* Equal for all button types */
.uk-button:disabled {
  background-color: #f5f5f5;
  color: #999;
}
/* Modifier: \`uk-button-link\`
 ========================================================================== */
/* Reset */
.uk-button-link,
.uk-button-link:hover,
.uk-button-link:focus,
.uk-button-link:active,
.uk-button-link.uk-active,
.uk-button-link:disabled {
  border-color: transparent;
  background: none;
}
/* Color */
.uk-button-link {
  color: #07D;
}
.uk-button-link:hover,
.uk-button-link:focus,
.uk-button-link:active,
.uk-button-link.uk-active {
  color: #059;
  text-decoration: underline;
}
.uk-button-link:disabled {
  color: #999;
}
/* Focus */
.uk-button-link:focus {
  outline: 1px dotted;
}
/* Size modifiers
 ========================================================================== */
.uk-button-mini {
  min-height: 20px;
  padding: 0 6px;
  line-height: 20px;
  font-size: 11px;
}
.uk-button-small {
  min-height: 25px;
  padding: 0 10px;
  line-height: 25px;
  font-size: 12px;
}
.uk-button-large {
  min-height: 40px;
  padding: 0 15px;
  line-height: 40px;
  font-size: 16px;
}
/* Sub-object \`uk-button-group\`
 ========================================================================== */
/*
 * 1. Behave like buttons
 * 2. Create position context for dropdowns
 * 3. Remove whitespace between child elements when using \`inline-block\`
 * 4. Prevent buttons from wrapping
 * 5. Remove whitespace between child elements when using \`inline-block\`
 */
.uk-button-group {
  /* 1 */
  display: inline-block;
  vertical-align: middle;
  /* 2 */
  position: relative;
  /* 3 */
  font-size: 0.001px;
  /* 4 */
  white-space: nowrap;
}
.uk-button-group > * {
  display: inline-block;
}
/* 5 */
.uk-button-group .uk-button {
  vertical-align: top;
}
/* Sub-object: \`uk-button-dropdown\`
 ========================================================================== */
/*
 * 1. Behave like buttons
 * 2. Create position context for dropdowns
 */
.uk-button-dropdown {
  /* 1 */
  display: inline-block;
  vertical-align: middle;
  /* 2 */
  position: relative;
}
/* ========================================================================
   Component: Icon
 ========================================================================== */
@font-face {
  font-family: 'FontAwesome';
  src: url(${___CSS_LOADER_URL_REPLACEMENT_0___}) format('woff2'), url(${___CSS_LOADER_URL_REPLACEMENT_1___}) format("woff"), url(${___CSS_LOADER_URL_REPLACEMENT_2___}) format("truetype");
  font-weight: normal;
  font-style: normal;
}
/*
 * 1. Allow margin
 * 2. Prevent inherit font style
 * 4. Correct line-height
 * 5. Better font rendering
 * 6. Remove \`text-decoration\` for anchors
 */
[class*='uk-icon-'] {
  font-family: FontAwesome;
  /* 1 */
  display: inline-block;
  /* 2 */
  font-weight: normal;
  font-style: normal;
  /* 4 */
  line-height: 1;
  /* 5 */
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
/* 6 */
[class*='uk-icon-'],
[class*='uk-icon-']:hover,
[class*='uk-icon-']:focus {
  text-decoration: none;
}
/* Size modifiers
 ========================================================================== */
.uk-icon-small {
  font-size: 150%;
  vertical-align: -10%;
}
.uk-icon-medium {
  font-size: 200%;
  vertical-align: -16%;
}
.uk-icon-large {
  font-size: 250%;
  vertical-align: -22%;
}
/* Modifier: \`uk-icon-justify\`
 ========================================================================== */
.uk-icon-justify {
  width: 1em;
  text-align: center;
}
/* Modifier: \`uk-icon-spin\`
 ========================================================================== */
.uk-icon-spin {
  display: inline-block;
  -webkit-animation: uk-rotate 2s infinite linear;
  animation: uk-rotate 2s infinite linear;
}
/* Modifier: \`uk-icon-hover\`
 ========================================================================== */
.uk-icon-hover {
  color: #999;
}
/*
 * Hover
 */
.uk-icon-hover:hover {
  color: #444;
}
/* Modifier: \`uk-icon-button\`
 ========================================================================== */
.uk-icon-button {
  box-sizing: border-box;
  display: inline-block;
  width: 35px;
  height: 35px;
  border-radius: 100%;
  background: #eee;
  line-height: 35px;
  color: #444;
  font-size: 18px;
  text-align: center;
}
/*
 * Hover
 * 1. Apply hover style also to focus state
 * 2. Remove default focus style
 */
.uk-icon-button:hover,
.uk-icon-button:focus {
  background-color: #f5f5f5;
  color: #444;
  /* 2 */
  outline: none;
}
/* Active */
.uk-icon-button:active {
  background-color: #ddd;
  color: #444;
}
/* Icon mapping
 ========================================================================== */
.uk-icon-glass:before {
  content: "\\f000";
}
.uk-icon-music:before {
  content: "\\f001";
}
.uk-icon-search:before {
  content: "\\f002";
}
.uk-icon-envelope-o:before {
  content: "\\f003";
}
.uk-icon-heart:before {
  content: "\\f004";
}
.uk-icon-star:before {
  content: "\\f005";
}
.uk-icon-star-o:before {
  content: "\\f006";
}
.uk-icon-user:before {
  content: "\\f007";
}
.uk-icon-film:before {
  content: "\\f008";
}
.uk-icon-th-large:before {
  content: "\\f009";
}
.uk-icon-th:before {
  content: "\\f00a";
}
.uk-icon-th-list:before {
  content: "\\f00b";
}
.uk-icon-check:before {
  content: "\\f00c";
}
.uk-icon-remove:before,
.uk-icon-close:before,
.uk-icon-times:before {
  content: "\\f00d";
}
.uk-icon-search-plus:before {
  content: "\\f00e";
}
.uk-icon-search-minus:before {
  content: "\\f010";
}
.uk-icon-power-off:before {
  content: "\\f011";
}
.uk-icon-signal:before {
  content: "\\f012";
}
.uk-icon-gear:before,
.uk-icon-cog:before {
  content: "\\f013";
}
.uk-icon-trash-o:before {
  content: "\\f014";
}
.uk-icon-home:before {
  content: "\\f015";
}
.uk-icon-file-o:before {
  content: "\\f016";
}
.uk-icon-clock-o:before {
  content: "\\f017";
}
.uk-icon-road:before {
  content: "\\f018";
}
.uk-icon-download:before {
  content: "\\f019";
}
.uk-icon-arrow-circle-o-down:before {
  content: "\\f01a";
}
.uk-icon-arrow-circle-o-up:before {
  content: "\\f01b";
}
.uk-icon-inbox:before {
  content: "\\f01c";
}
.uk-icon-play-circle-o:before {
  content: "\\f01d";
}
.uk-icon-rotate-right:before,
.uk-icon-repeat:before {
  content: "\\f01e";
}
.uk-icon-refresh:before {
  content: "\\f021";
}
.uk-icon-list-alt:before {
  content: "\\f022";
}
.uk-icon-lock:before {
  content: "\\f023";
}
.uk-icon-flag:before {
  content: "\\f024";
}
.uk-icon-headphones:before {
  content: "\\f025";
}
.uk-icon-volume-off:before {
  content: "\\f026";
}
.uk-icon-volume-down:before {
  content: "\\f027";
}
.uk-icon-volume-up:before {
  content: "\\f028";
}
.uk-icon-qrcode:before {
  content: "\\f029";
}
.uk-icon-barcode:before {
  content: "\\f02a";
}
.uk-icon-tag:before {
  content: "\\f02b";
}
.uk-icon-tags:before {
  content: "\\f02c";
}
.uk-icon-book:before {
  content: "\\f02d";
}
.uk-icon-bookmark:before {
  content: "\\f02e";
}
.uk-icon-print:before {
  content: "\\f02f";
}
.uk-icon-camera:before {
  content: "\\f030";
}
.uk-icon-font:before {
  content: "\\f031";
}
.uk-icon-bold:before {
  content: "\\f032";
}
.uk-icon-italic:before {
  content: "\\f033";
}
.uk-icon-text-height:before {
  content: "\\f034";
}
.uk-icon-text-width:before {
  content: "\\f035";
}
.uk-icon-align-left:before {
  content: "\\f036";
}
.uk-icon-align-center:before {
  content: "\\f037";
}
.uk-icon-align-right:before {
  content: "\\f038";
}
.uk-icon-align-justify:before {
  content: "\\f039";
}
.uk-icon-list:before {
  content: "\\f03a";
}
.uk-icon-dedent:before,
.uk-icon-outdent:before {
  content: "\\f03b";
}
.uk-icon-indent:before {
  content: "\\f03c";
}
.uk-icon-video-camera:before {
  content: "\\f03d";
}
.uk-icon-photo:before,
.uk-icon-image:before,
.uk-icon-picture-o:before {
  content: "\\f03e";
}
.uk-icon-pencil:before {
  content: "\\f040";
}
.uk-icon-map-marker:before {
  content: "\\f041";
}
.uk-icon-adjust:before {
  content: "\\f042";
}
.uk-icon-tint:before {
  content: "\\f043";
}
.uk-icon-edit:before,
.uk-icon-pencil-square-o:before {
  content: "\\f044";
}
.uk-icon-share-square-o:before {
  content: "\\f045";
}
.uk-icon-check-square-o:before {
  content: "\\f046";
}
.uk-icon-arrows:before {
  content: "\\f047";
}
.uk-icon-step-backward:before {
  content: "\\f048";
}
.uk-icon-fast-backward:before {
  content: "\\f049";
}
.uk-icon-backward:before {
  content: "\\f04a";
}
.uk-icon-play:before {
  content: "\\f04b";
}
.uk-icon-pause:before {
  content: "\\f04c";
}
.uk-icon-stop:before {
  content: "\\f04d";
}
.uk-icon-forward:before {
  content: "\\f04e";
}
.uk-icon-fast-forward:before {
  content: "\\f050";
}
.uk-icon-step-forward:before {
  content: "\\f051";
}
.uk-icon-eject:before {
  content: "\\f052";
}
.uk-icon-chevron-left:before {
  content: "\\f053";
}
.uk-icon-chevron-right:before {
  content: "\\f054";
}
.uk-icon-plus-circle:before {
  content: "\\f055";
}
.uk-icon-minus-circle:before {
  content: "\\f056";
}
.uk-icon-times-circle:before {
  content: "\\f057";
}
.uk-icon-check-circle:before {
  content: "\\f058";
}
.uk-icon-question-circle:before {
  content: "\\f059";
}
.uk-icon-info-circle:before {
  content: "\\f05a";
}
.uk-icon-crosshairs:before {
  content: "\\f05b";
}
.uk-icon-times-circle-o:before {
  content: "\\f05c";
}
.uk-icon-check-circle-o:before {
  content: "\\f05d";
}
.uk-icon-ban:before {
  content: "\\f05e";
}
.uk-icon-arrow-left:before {
  content: "\\f060";
}
.uk-icon-arrow-right:before {
  content: "\\f061";
}
.uk-icon-arrow-up:before {
  content: "\\f062";
}
.uk-icon-arrow-down:before {
  content: "\\f063";
}
.uk-icon-mail-forward:before,
.uk-icon-share:before {
  content: "\\f064";
}
.uk-icon-expand:before {
  content: "\\f065";
}
.uk-icon-compress:before {
  content: "\\f066";
}
.uk-icon-plus:before {
  content: "\\f067";
}
.uk-icon-minus:before {
  content: "\\f068";
}
.uk-icon-asterisk:before {
  content: "\\f069";
}
.uk-icon-exclamation-circle:before {
  content: "\\f06a";
}
.uk-icon-gift:before {
  content: "\\f06b";
}
.uk-icon-leaf:before {
  content: "\\f06c";
}
.uk-icon-fire:before {
  content: "\\f06d";
}
.uk-icon-eye:before {
  content: "\\f06e";
}
.uk-icon-eye-slash:before {
  content: "\\f070";
}
.uk-icon-warning:before,
.uk-icon-exclamation-triangle:before {
  content: "\\f071";
}
.uk-icon-plane:before {
  content: "\\f072";
}
.uk-icon-calendar:before {
  content: "\\f073";
}
.uk-icon-random:before {
  content: "\\f074";
}
.uk-icon-comment:before {
  content: "\\f075";
}
.uk-icon-magnet:before {
  content: "\\f076";
}
.uk-icon-chevron-up:before {
  content: "\\f077";
}
.uk-icon-chevron-down:before {
  content: "\\f078";
}
.uk-icon-retweet:before {
  content: "\\f079";
}
.uk-icon-shopping-cart:before {
  content: "\\f07a";
}
.uk-icon-folder:before {
  content: "\\f07b";
}
.uk-icon-folder-open:before {
  content: "\\f07c";
}
.uk-icon-arrows-v:before {
  content: "\\f07d";
}
.uk-icon-arrows-h:before {
  content: "\\f07e";
}
.uk-icon-bar-chart-o:before,
.uk-icon-bar-chart:before {
  content: "\\f080";
}
.uk-icon-twitter-square:before {
  content: "\\f081";
}
.uk-icon-facebook-square:before {
  content: "\\f082";
}
.uk-icon-camera-retro:before {
  content: "\\f083";
}
.uk-icon-key:before {
  content: "\\f084";
}
.uk-icon-gears:before,
.uk-icon-cogs:before {
  content: "\\f085";
}
.uk-icon-comments:before {
  content: "\\f086";
}
.uk-icon-thumbs-o-up:before {
  content: "\\f087";
}
.uk-icon-thumbs-o-down:before {
  content: "\\f088";
}
.uk-icon-star-half:before {
  content: "\\f089";
}
.uk-icon-heart-o:before {
  content: "\\f08a";
}
.uk-icon-sign-out:before {
  content: "\\f08b";
}
.uk-icon-linkedin-square:before {
  content: "\\f08c";
}
.uk-icon-thumb-tack:before {
  content: "\\f08d";
}
.uk-icon-external-link:before {
  content: "\\f08e";
}
.uk-icon-sign-in:before {
  content: "\\f090";
}
.uk-icon-trophy:before {
  content: "\\f091";
}
.uk-icon-github-square:before {
  content: "\\f092";
}
.uk-icon-upload:before {
  content: "\\f093";
}
.uk-icon-lemon-o:before {
  content: "\\f094";
}
.uk-icon-phone:before {
  content: "\\f095";
}
.uk-icon-square-o:before {
  content: "\\f096";
}
.uk-icon-bookmark-o:before {
  content: "\\f097";
}
.uk-icon-phone-square:before {
  content: "\\f098";
}
.uk-icon-twitter:before {
  content: "\\f099";
}
.uk-icon-facebook-f:before,
.uk-icon-facebook:before {
  content: "\\f09a";
}
.uk-icon-github:before {
  content: "\\f09b";
}
.uk-icon-unlock:before {
  content: "\\f09c";
}
.uk-icon-credit-card:before {
  content: "\\f09d";
}
.uk-icon-rss:before {
  content: "\\f09e";
}
.uk-icon-hdd-o:before {
  content: "\\f0a0";
}
.uk-icon-bullhorn:before {
  content: "\\f0a1";
}
.uk-icon-bell:before {
  content: "\\f0f3";
}
.uk-icon-certificate:before {
  content: "\\f0a3";
}
.uk-icon-hand-o-right:before {
  content: "\\f0a4";
}
.uk-icon-hand-o-left:before {
  content: "\\f0a5";
}
.uk-icon-hand-o-up:before {
  content: "\\f0a6";
}
.uk-icon-hand-o-down:before {
  content: "\\f0a7";
}
.uk-icon-arrow-circle-left:before {
  content: "\\f0a8";
}
.uk-icon-arrow-circle-right:before {
  content: "\\f0a9";
}
.uk-icon-arrow-circle-up:before {
  content: "\\f0aa";
}
.uk-icon-arrow-circle-down:before {
  content: "\\f0ab";
}
.uk-icon-globe:before {
  content: "\\f0ac";
}
.uk-icon-wrench:before {
  content: "\\f0ad";
}
.uk-icon-tasks:before {
  content: "\\f0ae";
}
.uk-icon-filter:before {
  content: "\\f0b0";
}
.uk-icon-briefcase:before {
  content: "\\f0b1";
}
.uk-icon-arrows-alt:before {
  content: "\\f0b2";
}
.uk-icon-group:before,
.uk-icon-users:before {
  content: "\\f0c0";
}
.uk-icon-chain:before,
.uk-icon-link:before {
  content: "\\f0c1";
}
.uk-icon-cloud:before {
  content: "\\f0c2";
}
.uk-icon-flask:before {
  content: "\\f0c3";
}
.uk-icon-cut:before,
.uk-icon-scissors:before {
  content: "\\f0c4";
}
.uk-icon-copy:before,
.uk-icon-files-o:before {
  content: "\\f0c5";
}
.uk-icon-paperclip:before {
  content: "\\f0c6";
}
.uk-icon-save:before,
.uk-icon-floppy-o:before {
  content: "\\f0c7";
}
.uk-icon-square:before {
  content: "\\f0c8";
}
.uk-icon-navicon:before,
.uk-icon-reorder:before,
.uk-icon-bars:before {
  content: "\\f0c9";
}
.uk-icon-list-ul:before {
  content: "\\f0ca";
}
.uk-icon-list-ol:before {
  content: "\\f0cb";
}
.uk-icon-strikethrough:before {
  content: "\\f0cc";
}
.uk-icon-underline:before {
  content: "\\f0cd";
}
.uk-icon-table:before {
  content: "\\f0ce";
}
.uk-icon-magic:before {
  content: "\\f0d0";
}
.uk-icon-truck:before {
  content: "\\f0d1";
}
.uk-icon-pinterest:before {
  content: "\\f0d2";
}
.uk-icon-pinterest-square:before {
  content: "\\f0d3";
}
.uk-icon-google-plus-square:before {
  content: "\\f0d4";
}
.uk-icon-google-plus:before {
  content: "\\f0d5";
}
.uk-icon-money:before {
  content: "\\f0d6";
}
.uk-icon-caret-down:before {
  content: "\\f0d7";
}
.uk-icon-caret-up:before {
  content: "\\f0d8";
}
.uk-icon-caret-left:before {
  content: "\\f0d9";
}
.uk-icon-caret-right:before {
  content: "\\f0da";
}
.uk-icon-columns:before {
  content: "\\f0db";
}
.uk-icon-unsorted:before,
.uk-icon-sort:before {
  content: "\\f0dc";
}
.uk-icon-sort-down:before,
.uk-icon-sort-desc:before {
  content: "\\f0dd";
}
.uk-icon-sort-up:before,
.uk-icon-sort-asc:before {
  content: "\\f0de";
}
.uk-icon-envelope:before {
  content: "\\f0e0";
}
.uk-icon-linkedin:before {
  content: "\\f0e1";
}
.uk-icon-rotate-left:before,
.uk-icon-undo:before {
  content: "\\f0e2";
}
.uk-icon-legal:before,
.uk-icon-gavel:before {
  content: "\\f0e3";
}
.uk-icon-dashboard:before,
.uk-icon-tachometer:before {
  content: "\\f0e4";
}
.uk-icon-comment-o:before {
  content: "\\f0e5";
}
.uk-icon-comments-o:before {
  content: "\\f0e6";
}
.uk-icon-flash:before,
.uk-icon-bolt:before {
  content: "\\f0e7";
}
.uk-icon-sitemap:before {
  content: "\\f0e8";
}
.uk-icon-umbrella:before {
  content: "\\f0e9";
}
.uk-icon-paste:before,
.uk-icon-clipboard:before {
  content: "\\f0ea";
}
.uk-icon-lightbulb-o:before {
  content: "\\f0eb";
}
.uk-icon-exchange:before {
  content: "\\f0ec";
}
.uk-icon-cloud-download:before {
  content: "\\f0ed";
}
.uk-icon-cloud-upload:before {
  content: "\\f0ee";
}
.uk-icon-user-md:before {
  content: "\\f0f0";
}
.uk-icon-stethoscope:before {
  content: "\\f0f1";
}
.uk-icon-suitcase:before {
  content: "\\f0f2";
}
.uk-icon-bell-o:before {
  content: "\\f0a2";
}
.uk-icon-coffee:before {
  content: "\\f0f4";
}
.uk-icon-cutlery:before {
  content: "\\f0f5";
}
.uk-icon-file-text-o:before {
  content: "\\f0f6";
}
.uk-icon-building-o:before {
  content: "\\f0f7";
}
.uk-icon-hospital-o:before {
  content: "\\f0f8";
}
.uk-icon-ambulance:before {
  content: "\\f0f9";
}
.uk-icon-medkit:before {
  content: "\\f0fa";
}
.uk-icon-fighter-jet:before {
  content: "\\f0fb";
}
.uk-icon-beer:before {
  content: "\\f0fc";
}
.uk-icon-h-square:before {
  content: "\\f0fd";
}
.uk-icon-plus-square:before {
  content: "\\f0fe";
}
.uk-icon-angle-double-left:before {
  content: "\\f100";
}
.uk-icon-angle-double-right:before {
  content: "\\f101";
}
.uk-icon-angle-double-up:before {
  content: "\\f102";
}
.uk-icon-angle-double-down:before {
  content: "\\f103";
}
.uk-icon-angle-left:before {
  content: "\\f104";
}
.uk-icon-angle-right:before {
  content: "\\f105";
}
.uk-icon-angle-up:before {
  content: "\\f106";
}
.uk-icon-angle-down:before {
  content: "\\f107";
}
.uk-icon-desktop:before {
  content: "\\f108";
}
.uk-icon-laptop:before {
  content: "\\f109";
}
.uk-icon-tablet:before {
  content: "\\f10a";
}
.uk-icon-mobile-phone:before,
.uk-icon-mobile:before {
  content: "\\f10b";
}
.uk-icon-circle-o:before {
  content: "\\f10c";
}
.uk-icon-quote-left:before {
  content: "\\f10d";
}
.uk-icon-quote-right:before {
  content: "\\f10e";
}
.uk-icon-spinner:before {
  content: "\\f110";
}
.uk-icon-circle:before {
  content: "\\f111";
}
.uk-icon-mail-reply:before,
.uk-icon-reply:before {
  content: "\\f112";
}
.uk-icon-github-alt:before {
  content: "\\f113";
}
.uk-icon-folder-o:before {
  content: "\\f114";
}
.uk-icon-folder-open-o:before {
  content: "\\f115";
}
.uk-icon-smile-o:before {
  content: "\\f118";
}
.uk-icon-frown-o:before {
  content: "\\f119";
}
.uk-icon-meh-o:before {
  content: "\\f11a";
}
.uk-icon-gamepad:before {
  content: "\\f11b";
}
.uk-icon-keyboard-o:before {
  content: "\\f11c";
}
.uk-icon-flag-o:before {
  content: "\\f11d";
}
.uk-icon-flag-checkered:before {
  content: "\\f11e";
}
.uk-icon-terminal:before {
  content: "\\f120";
}
.uk-icon-code:before {
  content: "\\f121";
}
.uk-icon-mail-reply-all:before,
.uk-icon-reply-all:before {
  content: "\\f122";
}
.uk-icon-star-half-empty:before,
.uk-icon-star-half-full:before,
.uk-icon-star-half-o:before {
  content: "\\f123";
}
.uk-icon-location-arrow:before {
  content: "\\f124";
}
.uk-icon-crop:before {
  content: "\\f125";
}
.uk-icon-code-fork:before {
  content: "\\f126";
}
.uk-icon-unlink:before,
.uk-icon-chain-broken:before {
  content: "\\f127";
}
.uk-icon-question:before {
  content: "\\f128";
}
.uk-icon-info:before {
  content: "\\f129";
}
.uk-icon-exclamation:before {
  content: "\\f12a";
}
.uk-icon-superscript:before {
  content: "\\f12b";
}
.uk-icon-subscript:before {
  content: "\\f12c";
}
.uk-icon-eraser:before {
  content: "\\f12d";
}
.uk-icon-puzzle-piece:before {
  content: "\\f12e";
}
.uk-icon-microphone:before {
  content: "\\f130";
}
.uk-icon-microphone-slash:before {
  content: "\\f131";
}
.uk-icon-shield:before {
  content: "\\f132";
}
.uk-icon-calendar-o:before {
  content: "\\f133";
}
.uk-icon-fire-extinguisher:before {
  content: "\\f134";
}
.uk-icon-rocket:before {
  content: "\\f135";
}
.uk-icon-maxcdn:before {
  content: "\\f136";
}
.uk-icon-chevron-circle-left:before {
  content: "\\f137";
}
.uk-icon-chevron-circle-right:before {
  content: "\\f138";
}
.uk-icon-chevron-circle-up:before {
  content: "\\f139";
}
.uk-icon-chevron-circle-down:before {
  content: "\\f13a";
}
.uk-icon-html5:before {
  content: "\\f13b";
}
.uk-icon-css3:before {
  content: "\\f13c";
}
.uk-icon-anchor:before {
  content: "\\f13d";
}
.uk-icon-unlock-alt:before {
  content: "\\f13e";
}
.uk-icon-bullseye:before {
  content: "\\f140";
}
.uk-icon-ellipsis-h:before {
  content: "\\f141";
}
.uk-icon-ellipsis-v:before {
  content: "\\f142";
}
.uk-icon-rss-square:before {
  content: "\\f143";
}
.uk-icon-play-circle:before {
  content: "\\f144";
}
.uk-icon-ticket:before {
  content: "\\f145";
}
.uk-icon-minus-square:before {
  content: "\\f146";
}
.uk-icon-minus-square-o:before {
  content: "\\f147";
}
.uk-icon-level-up:before {
  content: "\\f148";
}
.uk-icon-level-down:before {
  content: "\\f149";
}
.uk-icon-check-square:before {
  content: "\\f14a";
}
.uk-icon-pencil-square:before {
  content: "\\f14b";
}
.uk-icon-external-link-square:before {
  content: "\\f14c";
}
.uk-icon-share-square:before {
  content: "\\f14d";
}
.uk-icon-compass:before {
  content: "\\f14e";
}
.uk-icon-toggle-down:before,
.uk-icon-caret-square-o-down:before {
  content: "\\f150";
}
.uk-icon-toggle-up:before,
.uk-icon-caret-square-o-up:before {
  content: "\\f151";
}
.uk-icon-toggle-right:before,
.uk-icon-caret-square-o-right:before {
  content: "\\f152";
}
.uk-icon-euro:before,
.uk-icon-eur:before {
  content: "\\f153";
}
.uk-icon-gbp:before {
  content: "\\f154";
}
.uk-icon-dollar:before,
.uk-icon-usd:before {
  content: "\\f155";
}
.uk-icon-rupee:before,
.uk-icon-inr:before {
  content: "\\f156";
}
.uk-icon-cny:before,
.uk-icon-rmb:before,
.uk-icon-yen:before,
.uk-icon-jpy:before {
  content: "\\f157";
}
.uk-icon-ruble:before,
.uk-icon-rouble:before,
.uk-icon-rub:before {
  content: "\\f158";
}
.uk-icon-won:before,
.uk-icon-krw:before {
  content: "\\f159";
}
.uk-icon-bitcoin:before,
.uk-icon-btc:before {
  content: "\\f15a";
}
.uk-icon-file:before {
  content: "\\f15b";
}
.uk-icon-file-text:before {
  content: "\\f15c";
}
.uk-icon-sort-alpha-asc:before {
  content: "\\f15d";
}
.uk-icon-sort-alpha-desc:before {
  content: "\\f15e";
}
.uk-icon-sort-amount-asc:before {
  content: "\\f160";
}
.uk-icon-sort-amount-desc:before {
  content: "\\f161";
}
.uk-icon-sort-numeric-asc:before {
  content: "\\f162";
}
.uk-icon-sort-numeric-desc:before {
  content: "\\f163";
}
.uk-icon-thumbs-up:before {
  content: "\\f164";
}
.uk-icon-thumbs-down:before {
  content: "\\f165";
}
.uk-icon-youtube-square:before {
  content: "\\f166";
}
.uk-icon-youtube:before {
  content: "\\f167";
}
.uk-icon-xing:before {
  content: "\\f168";
}
.uk-icon-xing-square:before {
  content: "\\f169";
}
.uk-icon-youtube-play:before {
  content: "\\f16a";
}
.uk-icon-dropbox:before {
  content: "\\f16b";
}
.uk-icon-stack-overflow:before {
  content: "\\f16c";
}
.uk-icon-instagram:before {
  content: "\\f16d";
}
.uk-icon-flickr:before {
  content: "\\f16e";
}
.uk-icon-adn:before {
  content: "\\f170";
}
.uk-icon-bitbucket:before {
  content: "\\f171";
}
.uk-icon-bitbucket-square:before {
  content: "\\f172";
}
.uk-icon-tumblr:before {
  content: "\\f173";
}
.uk-icon-tumblr-square:before {
  content: "\\f174";
}
.uk-icon-long-arrow-down:before {
  content: "\\f175";
}
.uk-icon-long-arrow-up:before {
  content: "\\f176";
}
.uk-icon-long-arrow-left:before {
  content: "\\f177";
}
.uk-icon-long-arrow-right:before {
  content: "\\f178";
}
.uk-icon-apple:before {
  content: "\\f179";
}
.uk-icon-windows:before {
  content: "\\f17a";
}
.uk-icon-android:before {
  content: "\\f17b";
}
.uk-icon-linux:before {
  content: "\\f17c";
}
.uk-icon-dribbble:before {
  content: "\\f17d";
}
.uk-icon-skype:before {
  content: "\\f17e";
}
.uk-icon-foursquare:before {
  content: "\\f180";
}
.uk-icon-trello:before {
  content: "\\f181";
}
.uk-icon-female:before {
  content: "\\f182";
}
.uk-icon-male:before {
  content: "\\f183";
}
.uk-icon-gittip:before,
.uk-icon-gratipay:before {
  content: "\\f184";
}
.uk-icon-sun-o:before {
  content: "\\f185";
}
.uk-icon-moon-o:before {
  content: "\\f186";
}
.uk-icon-archive:before {
  content: "\\f187";
}
.uk-icon-bug:before {
  content: "\\f188";
}
.uk-icon-vk:before {
  content: "\\f189";
}
.uk-icon-weibo:before {
  content: "\\f18a";
}
.uk-icon-renren:before {
  content: "\\f18b";
}
.uk-icon-pagelines:before {
  content: "\\f18c";
}
.uk-icon-stack-exchange:before {
  content: "\\f18d";
}
.uk-icon-arrow-circle-o-right:before {
  content: "\\f18e";
}
.uk-icon-arrow-circle-o-left:before {
  content: "\\f190";
}
.uk-icon-toggle-left:before,
.uk-icon-caret-square-o-left:before {
  content: "\\f191";
}
.uk-icon-dot-circle-o:before {
  content: "\\f192";
}
.uk-icon-wheelchair:before {
  content: "\\f193";
}
.uk-icon-vimeo-square:before {
  content: "\\f194";
}
.uk-icon-turkish-lira:before,
.uk-icon-try:before {
  content: "\\f195";
}
.uk-icon-plus-square-o:before {
  content: "\\f196";
}
.uk-icon-space-shuttle:before {
  content: "\\f197";
}
.uk-icon-slack:before {
  content: "\\f198";
}
.uk-icon-envelope-square:before {
  content: "\\f199";
}
.uk-icon-wordpress:before {
  content: "\\f19a";
}
.uk-icon-openid:before {
  content: "\\f19b";
}
.uk-icon-institution:before,
.uk-icon-bank:before,
.uk-icon-university:before {
  content: "\\f19c";
}
.uk-icon-mortar-board:before,
.uk-icon-graduation-cap:before {
  content: "\\f19d";
}
.uk-icon-yahoo:before {
  content: "\\f19e";
}
.uk-icon-google:before {
  content: "\\f1a0";
}
.uk-icon-reddit:before {
  content: "\\f1a1";
}
.uk-icon-reddit-square:before {
  content: "\\f1a2";
}
.uk-icon-stumbleupon-circle:before {
  content: "\\f1a3";
}
.uk-icon-stumbleupon:before {
  content: "\\f1a4";
}
.uk-icon-delicious:before {
  content: "\\f1a5";
}
.uk-icon-digg:before {
  content: "\\f1a6";
}
.uk-icon-pied-piper:before {
  content: "\\f1a7";
}
.uk-icon-pied-piper-alt:before {
  content: "\\f1a8";
}
.uk-icon-drupal:before {
  content: "\\f1a9";
}
.uk-icon-joomla:before {
  content: "\\f1aa";
}
.uk-icon-language:before {
  content: "\\f1ab";
}
.uk-icon-fax:before {
  content: "\\f1ac";
}
.uk-icon-building:before {
  content: "\\f1ad";
}
.uk-icon-child:before {
  content: "\\f1ae";
}
.uk-icon-paw:before {
  content: "\\f1b0";
}
.uk-icon-spoon:before {
  content: "\\f1b1";
}
.uk-icon-cube:before {
  content: "\\f1b2";
}
.uk-icon-cubes:before {
  content: "\\f1b3";
}
.uk-icon-behance:before {
  content: "\\f1b4";
}
.uk-icon-behance-square:before {
  content: "\\f1b5";
}
.uk-icon-steam:before {
  content: "\\f1b6";
}
.uk-icon-steam-square:before {
  content: "\\f1b7";
}
.uk-icon-recycle:before {
  content: "\\f1b8";
}
.uk-icon-automobile:before,
.uk-icon-car:before {
  content: "\\f1b9";
}
.uk-icon-cab:before,
.uk-icon-taxi:before {
  content: "\\f1ba";
}
.uk-icon-tree:before {
  content: "\\f1bb";
}
.uk-icon-spotify:before {
  content: "\\f1bc";
}
.uk-icon-deviantart:before {
  content: "\\f1bd";
}
.uk-icon-soundcloud:before {
  content: "\\f1be";
}
.uk-icon-database:before {
  content: "\\f1c0";
}
.uk-icon-file-pdf-o:before {
  content: "\\f1c1";
}
.uk-icon-file-word-o:before {
  content: "\\f1c2";
}
.uk-icon-file-excel-o:before {
  content: "\\f1c3";
}
.uk-icon-file-powerpoint-o:before {
  content: "\\f1c4";
}
.uk-icon-file-photo-o:before,
.uk-icon-file-picture-o:before,
.uk-icon-file-image-o:before {
  content: "\\f1c5";
}
.uk-icon-file-zip-o:before,
.uk-icon-file-archive-o:before {
  content: "\\f1c6";
}
.uk-icon-file-sound-o:before,
.uk-icon-file-audio-o:before {
  content: "\\f1c7";
}
.uk-icon-file-movie-o:before,
.uk-icon-file-video-o:before {
  content: "\\f1c8";
}
.uk-icon-file-code-o:before {
  content: "\\f1c9";
}
.uk-icon-vine:before {
  content: "\\f1ca";
}
.uk-icon-codepen:before {
  content: "\\f1cb";
}
.uk-icon-jsfiddle:before {
  content: "\\f1cc";
}
.uk-icon-life-bouy:before,
.uk-icon-life-buoy:before,
.uk-icon-life-saver:before,
.uk-icon-support:before,
.uk-icon-life-ring:before {
  content: "\\f1cd";
}
.uk-icon-circle-o-notch:before {
  content: "\\f1ce";
}
.uk-icon-ra:before,
.uk-icon-rebel:before {
  content: "\\f1d0";
}
.uk-icon-ge:before,
.uk-icon-empire:before {
  content: "\\f1d1";
}
.uk-icon-git-square:before {
  content: "\\f1d2";
}
.uk-icon-git:before {
  content: "\\f1d3";
}
.uk-icon-hacker-news:before {
  content: "\\f1d4";
}
.uk-icon-tencent-weibo:before {
  content: "\\f1d5";
}
.uk-icon-qq:before {
  content: "\\f1d6";
}
.uk-icon-wechat:before,
.uk-icon-weixin:before {
  content: "\\f1d7";
}
.uk-icon-send:before,
.uk-icon-paper-plane:before {
  content: "\\f1d8";
}
.uk-icon-send-o:before,
.uk-icon-paper-plane-o:before {
  content: "\\f1d9";
}
.uk-icon-history:before {
  content: "\\f1da";
}
.uk-icon-genderless:before,
.uk-icon-circle-thin:before {
  content: "\\f1db";
}
.uk-icon-header:before {
  content: "\\f1dc";
}
.uk-icon-paragraph:before {
  content: "\\f1dd";
}
.uk-icon-sliders:before {
  content: "\\f1de";
}
.uk-icon-share-alt:before {
  content: "\\f1e0";
}
.uk-icon-share-alt-square:before {
  content: "\\f1e1";
}
.uk-icon-bomb:before {
  content: "\\f1e2";
}
.uk-icon-soccer-ball-o:before,
.uk-icon-futbol-o:before {
  content: "\\f1e3";
}
.uk-icon-tty:before {
  content: "\\f1e4";
}
.uk-icon-binoculars:before {
  content: "\\f1e5";
}
.uk-icon-plug:before {
  content: "\\f1e6";
}
.uk-icon-slideshare:before {
  content: "\\f1e7";
}
.uk-icon-twitch:before {
  content: "\\f1e8";
}
.uk-icon-yelp:before {
  content: "\\f1e9";
}
.uk-icon-newspaper-o:before {
  content: "\\f1ea";
}
.uk-icon-wifi:before {
  content: "\\f1eb";
}
.uk-icon-calculator:before {
  content: "\\f1ec";
}
.uk-icon-paypal:before {
  content: "\\f1ed";
}
.uk-icon-google-wallet:before {
  content: "\\f1ee";
}
.uk-icon-cc-visa:before {
  content: "\\f1f0";
}
.uk-icon-cc-mastercard:before {
  content: "\\f1f1";
}
.uk-icon-cc-discover:before {
  content: "\\f1f2";
}
.uk-icon-cc-amex:before {
  content: "\\f1f3";
}
.uk-icon-cc-paypal:before {
  content: "\\f1f4";
}
.uk-icon-cc-stripe:before {
  content: "\\f1f5";
}
.uk-icon-bell-slash:before {
  content: "\\f1f6";
}
.uk-icon-bell-slash-o:before {
  content: "\\f1f7";
}
.uk-icon-trash:before {
  content: "\\f1f8";
}
.uk-icon-copyright:before {
  content: "\\f1f9";
}
.uk-icon-at:before {
  content: "\\f1fa";
}
.uk-icon-eyedropper:before {
  content: "\\f1fb";
}
.uk-icon-paint-brush:before {
  content: "\\f1fc";
}
.uk-icon-birthday-cake:before {
  content: "\\f1fd";
}
.uk-icon-area-chart:before {
  content: "\\f1fe";
}
.uk-icon-pie-chart:before {
  content: "\\f200";
}
.uk-icon-line-chart:before {
  content: "\\f201";
}
.uk-icon-lastfm:before {
  content: "\\f202";
}
.uk-icon-lastfm-square:before {
  content: "\\f203";
}
.uk-icon-toggle-off:before {
  content: "\\f204";
}
.uk-icon-toggle-on:before {
  content: "\\f205";
}
.uk-icon-bicycle:before {
  content: "\\f206";
}
.uk-icon-bus:before {
  content: "\\f207";
}
.uk-icon-ioxhost:before {
  content: "\\f208";
}
.uk-icon-angellist:before {
  content: "\\f209";
}
.uk-icon-cc:before {
  content: "\\f20a";
}
.uk-icon-shekel:before,
.uk-icon-sheqel:before,
.uk-icon-ils:before {
  content: "\\f20b";
}
.uk-icon-meanpath:before {
  content: "\\f20c";
}
.uk-icon-buysellads:before {
  content: "\\f20d";
}
.uk-icon-connectdevelop:before {
  content: "\\f20e";
}
.uk-icon-dashcube:before {
  content: "\\f210";
}
.uk-icon-forumbee:before {
  content: "\\f211";
}
.uk-icon-leanpub:before {
  content: "\\f212";
}
.uk-icon-sellsy:before {
  content: "\\f213";
}
.uk-icon-shirtsinbulk:before {
  content: "\\f214";
}
.uk-icon-simplybuilt:before {
  content: "\\f215";
}
.uk-icon-skyatlas:before {
  content: "\\f216";
}
.uk-icon-cart-plus:before {
  content: "\\f217";
}
.uk-icon-cart-arrow-down:before {
  content: "\\f218";
}
.uk-icon-diamond:before {
  content: "\\f219";
}
.uk-icon-ship:before {
  content: "\\f21a";
}
.uk-icon-user-secret:before {
  content: "\\f21b";
}
.uk-icon-motorcycle:before {
  content: "\\f21c";
}
.uk-icon-street-view:before {
  content: "\\f21d";
}
.uk-icon-heartbeat:before {
  content: "\\f21e";
}
.uk-icon-venus:before {
  content: "\\f221";
}
.uk-icon-mars:before {
  content: "\\f222";
}
.uk-icon-mercury:before {
  content: "\\f223";
}
.uk-icon-transgender:before {
  content: "\\f224";
}
.uk-icon-transgender-alt:before {
  content: "\\f225";
}
.uk-icon-venus-double:before {
  content: "\\f226";
}
.uk-icon-mars-double:before {
  content: "\\f227";
}
.uk-icon-venus-mars:before {
  content: "\\f228";
}
.uk-icon-mars-stroke:before {
  content: "\\f229";
}
.uk-icon-mars-stroke-v:before {
  content: "\\f22a";
}
.uk-icon-mars-stroke-h:before {
  content: "\\f22b";
}
.uk-icon-neuter:before {
  content: "\\f22c";
}
.uk-icon-facebook-official:before {
  content: "\\f230";
}
.uk-icon-pinterest-p:before {
  content: "\\f231";
}
.uk-icon-whatsapp:before {
  content: "\\f232";
}
.uk-icon-server:before {
  content: "\\f233";
}
.uk-icon-user-plus:before {
  content: "\\f234";
}
.uk-icon-user-times:before {
  content: "\\f235";
}
.uk-icon-hotel:before,
.uk-icon-bed:before {
  content: "\\f236";
}
.uk-icon-viacoin:before {
  content: "\\f237";
}
.uk-icon-train:before {
  content: "\\f238";
}
.uk-icon-subway:before {
  content: "\\f239";
}
.uk-icon-medium-logo:before {
  content: "\\f23a";
}
.uk-icon-500px:before {
  content: "\\f26e";
}
.uk-icon-amazon:before {
  content: "\\f270";
}
.uk-icon-balance-scale:before {
  content: "\\f24e";
}
.uk-icon-battery-empty:before,
.uk-icon-battery-0:before {
  content: "\\f244";
}
.uk-icon-battery-quarter:before,
.uk-icon-battery-1:before {
  content: "\\f243";
}
.uk-icon-battery-half:before,
.uk-icon-battery-2:before {
  content: "\\f242";
}
.uk-icon-battery-three-quarters:before,
.uk-icon-battery-3:before {
  content: "\\f241";
}
.uk-icon-battery-full:before,
.uk-icon-battery-4:before {
  content: "\\f240";
}
.uk-icon-black-tie:before {
  content: "\\f27e";
}
.uk-icon-calendar-check-o:before {
  content: "\\f274";
}
.uk-icon-calendar-minus-o:before {
  content: "\\f272";
}
.uk-icon-calendar-plus-o:before {
  content: "\\f271";
}
.uk-icon-calendar-times-o:before {
  content: "\\f273";
}
.uk-icon-cc-diners-club:before {
  content: "\\f24c";
}
.uk-icon-cc-jcb:before {
  content: "\\f24b";
}
.uk-icon-chrome:before {
  content: "\\f268";
}
.uk-icon-clone:before {
  content: "\\f24d";
}
.uk-icon-commenting:before {
  content: "\\f27a";
}
.uk-icon-commenting-o:before {
  content: "\\f27b";
}
.uk-icon-contao:before {
  content: "\\f26d";
}
.uk-icon-creative-commons:before {
  content: "\\f25e";
}
.uk-icon-expeditedssl:before {
  content: "\\f23e";
}
.uk-icon-firefox:before {
  content: "\\f269";
}
.uk-icon-fonticons:before {
  content: "\\f280";
}
.uk-icon-get-pocket:before {
  content: "\\f265";
}
.uk-icon-gg:before {
  content: "\\f260";
}
.uk-icon-gg-circle:before {
  content: "\\f261";
}
.uk-icon-hand-lizard-o:before {
  content: "\\f258";
}
.uk-icon-hand-stop-o:before,
.uk-icon-hand-paper-o:before {
  content: "\\f256";
}
.uk-icon-hand-peace-o:before {
  content: "\\f25b";
}
.uk-icon-hand-pointer-o:before {
  content: "\\f25a";
}
.uk-icon-hand-grab-o:before,
.uk-icon-hand-rock-o:before {
  content: "\\f255";
}
.uk-icon-hand-scissors-o:before {
  content: "\\f257";
}
.uk-icon-hand-spock-o:before {
  content: "\\f259";
}
.uk-icon-hourglass:before {
  content: "\\f254";
}
.uk-icon-hourglass-o:before {
  content: "\\f250";
}
.uk-icon-hourglass-1:before,
.uk-icon-hourglass-start:before {
  content: "\\f251";
}
.uk-icon-hourglass-2:before,
.uk-icon-hourglass-half:before {
  content: "\\f252";
}
.uk-icon-hourglass-3:before,
.uk-icon-hourglass-end:before {
  content: "\\f253";
}
.uk-icon-houzz:before {
  content: "\\f27c";
}
.uk-icon-i-cursor:before {
  content: "\\f246";
}
.uk-icon-industry:before {
  content: "\\f275";
}
.uk-icon-internet-explorer:before {
  content: "\\f26b";
}
.uk-icon-map:before {
  content: "\\f279";
}
.uk-icon-map-o:before {
  content: "\\f278";
}
.uk-icon-map-pin:before {
  content: "\\f276";
}
.uk-icon-map-signs:before {
  content: "\\f277";
}
.uk-icon-mouse-pointer:before {
  content: "\\f245";
}
.uk-icon-object-group:before {
  content: "\\f247";
}
.uk-icon-object-ungroup:before {
  content: "\\f248";
}
.uk-icon-odnoklassniki:before {
  content: "\\f263";
}
.uk-icon-odnoklassniki-square:before {
  content: "\\f264";
}
.uk-icon-opencart:before {
  content: "\\f23d";
}
.uk-icon-opera:before {
  content: "\\f26a";
}
.uk-icon-optin-monster:before {
  content: "\\f23c";
}
.uk-icon-registered:before {
  content: "\\f25d";
}
.uk-icon-safari:before {
  content: "\\f267";
}
.uk-icon-sticky-note:before {
  content: "\\f249";
}
.uk-icon-sticky-note-o:before {
  content: "\\f24a";
}
.uk-icon-tv:before,
.uk-icon-television:before {
  content: "\\f26c";
}
.uk-icon-trademark:before {
  content: "\\f25c";
}
.uk-icon-tripadvisor:before {
  content: "\\f262";
}
.uk-icon-vimeo:before {
  content: "\\f27d";
}
.uk-icon-wikipedia-w:before {
  content: "\\f266";
}
.uk-icon-yc:before,
.uk-icon-y-combinator:before {
  content: "\\f23b";
}
.uk-icon-yc-square:before,
.uk-icon-y-combinator-square:before {
  content: "\\f1d4";
}
.uk-icon-bluetooth:before {
  content: "\\f293";
}
.uk-icon-bluetooth-b:before {
  content: "\\f294";
}
.uk-icon-codiepie:before {
  content: "\\f284";
}
.uk-icon-credit-card-alt:before {
  content: "\\f283";
}
.uk-icon-edge:before {
  content: "\\f282";
}
.uk-icon-fort-awesome:before {
  content: "\\f286";
}
.uk-icon-hashtag:before {
  content: "\\f292";
}
.uk-icon-mixcloud:before {
  content: "\\f289";
}
.uk-icon-modx:before {
  content: "\\f285";
}
.uk-icon-pause-circle:before {
  content: "\\f28b";
}
.uk-icon-pause-circle-o:before {
  content: "\\f28c";
}
.uk-icon-percent:before {
  content: "\\f295";
}
.uk-icon-product-hunt:before {
  content: "\\f288";
}
.uk-icon-reddit-alien:before {
  content: "\\f281";
}
.uk-icon-scribd:before {
  content: "\\f28a";
}
.uk-icon-shopping-bag:before {
  content: "\\f290";
}
.uk-icon-shopping-basket:before {
  content: "\\f291";
}
.uk-icon-stop-circle:before {
  content: "\\f28d";
}
.uk-icon-stop-circle-o:before {
  content: "\\f28e";
}
.uk-icon-usb:before {
  content: "\\f287";
}
.uk-icon-american-sign-language-interpreting:before,
.uk-icon-asl-interpreting:before {
  content: "\\f2a3";
}
.uk-icon-assistive-listening-systems:before {
  content: "\\f2a2";
}
.uk-icon-audio-description:before {
  content: "\\f29e";
}
.uk-icon-blind:before {
  content: "\\f29d";
}
.uk-icon-braille:before {
  content: "\\f2a1";
}
.uk-icon-deaf:before,
.uk-icon-deafness:before {
  content: "\\f2a4";
}
.uk-icon-envira:before {
  content: "\\f299";
}
.uk-icon-font-awesome:before,
.uk-icon-fa:before {
  content: "\\f2b4";
}
.uk-icon-first-order:before {
  content: "\\f2b0";
}
.uk-icon-gitlab:before {
  content: "\\f296";
}
.uk-icon-glide:before {
  content: "\\f2a5";
}
.uk-icon-glide-g:before {
  content: "\\f2a6";
}
.uk-icon-hard-of-hearing:before {
  content: "\\f2a4";
}
.uk-icon-low-vision:before {
  content: "\\f2a8";
}
.uk-icon-question-circle-o:before {
  content: "\\f29c";
}
.uk-icon-sign-language:before,
.uk-icon-signing:before {
  content: "\\f2a7";
}
.uk-icon-snapchat:before {
  content: "\\f2ab";
}
.uk-icon-snapchat-ghost:before {
  content: "\\f2ac";
}
.uk-icon-snapchat-square:before {
  content: "\\f2ad";
}
.uk-icon-themeisle:before {
  content: "\\f2b2";
}
.uk-icon-universal-access:before {
  content: "\\f29a";
}
.uk-icon-viadeo:before {
  content: "\\f2a9";
}
.uk-icon-viadeo-square:before {
  content: "\\f2aa";
}
.uk-icon-volume-control-phone:before {
  content: "\\f2a0";
}
.uk-icon-wheelchair-alt:before {
  content: "\\f29b";
}
.uk-icon-wpbeginner:before {
  content: "\\f297";
}
.uk-icon-wpforms:before {
  content: "\\f298";
}
.uk-icon-yoast:before {
  content: "\\f2b1";
}
.uk-icon-adress-book:before {
  content: "\\f2b9";
}
.uk-icon-adress-book-o:before {
  content: "\\f2ba";
}
.uk-icon-adress-card:before {
  content: "\\f2bb";
}
.uk-icon-adress-card-o:before {
  content: "\\f2bc";
}
.uk-icon-bandcamp:before {
  content: "\\f2d5";
}
.uk-icon-bath:before {
  content: "\\f2cd";
}
.uk-icon-bathub:before {
  content: "\\f2cd";
}
.uk-icon-drivers-license:before {
  content: "\\f2c2";
}
.uk-icon-drivers-license-o:before {
  content: "\\f2c3";
}
.uk-icon-eercast:before {
  content: "\\f2da";
}
.uk-icon-envelope-open:before {
  content: "\\f2b6";
}
.uk-icon-envelope-open-o:before {
  content: "\\f2b7";
}
.uk-icon-etsy:before {
  content: "\\f2d7";
}
.uk-icon-free-code-camp:before {
  content: "\\f2c5";
}
.uk-icon-grav:before {
  content: "\\f2d6";
}
.uk-icon-handshake-o:before {
  content: "\\f2b5";
}
.uk-icon-id-badge:before {
  content: "\\f2c1";
}
.uk-icon-id-card:before {
  content: "\\f2c2";
}
.uk-icon-id-card-o:before {
  content: "\\f2c3";
}
.uk-icon-imdb:before {
  content: "\\f2d8";
}
.uk-icon-linode:before {
  content: "\\f2b8";
}
.uk-icon-meetup:before {
  content: "\\f2e0";
}
.uk-icon-microchip:before {
  content: "\\f2db";
}
.uk-icon-podcast:before {
  content: "\\f2ce";
}
.uk-icon-quora:before {
  content: "\\f2c4";
}
.uk-icon-ravelry:before {
  content: "\\f2d9";
}
.uk-icon-s15:before {
  content: "\\f2cd";
}
.uk-icon-shower:before {
  content: "\\f2cc";
}
.uk-icon-snowflake-o:before {
  content: "\\f2dc";
}
.uk-icon-superpowers:before {
  content: "\\f2dd";
}
.uk-icon-telegram:before {
  content: "\\f2c6";
}
.uk-icon-thermometer:before {
  content: "\\f2c7";
}
.uk-icon-thermometer-0:before {
  content: "\\f2cb";
}
.uk-icon-thermometer-1:before {
  content: "\\f2ca";
}
.uk-icon-thermometer-2:before {
  content: "\\f2c9";
}
.uk-icon-thermometer-3:before {
  content: "\\f2c8";
}
.uk-icon-thermometer-4:before {
  content: "\\f2c7";
}
.uk-icon-thermometer-empty:before {
  content: "\\f2cb";
}
.uk-icon-thermometer-full:before {
  content: "\\f2c7";
}
.uk-icon-thermometer-half:before {
  content: "\\f2c9";
}
.uk-icon-thermometer-quarter:before {
  content: "\\f2ca";
}
.uk-icon-thermometer-three-quarters:before {
  content: "\\f2c8";
}
.uk-icon-times-rectangle:before {
  content: "\\f2d3";
}
.uk-icon-times-rectangle-o:before {
  content: "\\f2d4";
}
.uk-icon-user-circle:before {
  content: "\\f2bd";
}
.uk-icon-user-circle-o:before {
  content: "\\f2be";
}
.uk-icon-user-o:before {
  content: "\\f2c0";
}
.uk-icon-vcard:before {
  content: "\\f2bb";
}
.uk-icon-vcard-o:before {
  content: "\\f2bc";
}
.uk-icon-widow-close:before {
  content: "\\f2d3";
}
.uk-icon-widow-close-o:before {
  content: "\\f2d4";
}
.uk-icon-window-maximize:before {
  content: "\\f2d0";
}
.uk-icon-window-minimize:before {
  content: "\\f2d1";
}
.uk-icon-window-restore:before {
  content: "\\f2d2";
}
.uk-icon-wpexplorer:before {
  content: "\\f2de";
}
/* ========================================================================
   Component: Close
 ========================================================================== */
/*
 * Removes inner padding and border in Firefox 4+.
 */
.uk-close::-moz-focus-inner {
  border: 0;
  padding: 0;
}
/*
 * 1. Correct inability to style clickable \`input\` types in iOS.
 * 2. Remove margins in Chrome, Safari and Opera.
 * 3. Remove borders for \`button\`.
 * 4. Address \`overflow\` set to \`hidden\` in IE 8/9/10/11.
 * 5. Correct \`font\` properties and \`color\` not being inherited for \`button\`.
 * 6. Address inconsistent \`text-transform\` inheritance which is only inherit in Firefox and IE
 * 7. Remove default \`button\` padding and background color
 * 8. Style
 */
.uk-close {
  /* 1 */
  -webkit-appearance: none;
  /* 2 */
  margin: 0;
  /* 3 */
  border: none;
  /* 4 */
  overflow: visible;
  /* 5 */
  font: inherit;
  color: inherit;
  /* 6 */
  text-transform: none;
  /* 7. */
  padding: 0;
  background: transparent;
  /* 8 */
  display: inline-block;
  box-sizing: content-box;
  width: 20px;
  line-height: 20px;
  text-align: center;
  vertical-align: middle;
  opacity: 0.3;
}
/* Icon */
.uk-close:after {
  display: block;
  content: "\\f00d";
  font-family: FontAwesome;
}
/*
 * Hover
 * 1. Apply hover style also to focus state
 * 2. Remove default focus style
 * 3. Required for \`a\` elements
 */
.uk-close:hover,
.uk-close:focus {
  opacity: 0.5;
  /* 2 */
  outline: none;
  /* 3 */
  color: inherit;
  text-decoration: none;
  cursor: pointer;
}
/* Modifier
 ========================================================================== */
.uk-close-alt {
  padding: 2px;
  border-radius: 50%;
  background: #eee;
  opacity: 1;
}
/* Hover */
.uk-close-alt:hover,
.uk-close-alt:focus {
  opacity: 1;
}
/* Icon */
.uk-close-alt:after {
  opacity: 0.5;
}
.uk-close-alt:hover:after,
.uk-close-alt:focus:after {
  opacity: 0.8;
}
/* ========================================================================
   Component: Badge
 ========================================================================== */
.uk-badge {
  display: inline-block;
  padding: 0 5px;
  background: #00a8e6;
  font-size: 10px;
  font-weight: bold;
  line-height: 14px;
  color: #fff;
  text-align: center;
  vertical-align: middle;
  text-transform: none;
}
/*
 * Keep color when badge is a link
 */
a.uk-badge:hover {
  color: #fff;
}
/* Modifier: \`uk-badge-notification\`;
 ========================================================================== */
.uk-badge-notification {
  box-sizing: border-box;
  min-width: 18px;
  border-radius: 500px;
  font-size: 12px;
  line-height: 18px;
}
/* Color modifier
 ========================================================================== */
/*
 * Modifier: \`uk-badge-success\`
 */
.uk-badge-success {
  background-color: #8cc14c;
}
/*
 * Modifier: \`uk-badge-warning\`
 */
.uk-badge-warning {
  background-color: #faa732;
}
/*
 * Modifier: \`uk-badge-danger\`
 */
.uk-badge-danger {
  background-color: #da314b;
}
/* ========================================================================
   Component: Alert
 ========================================================================== */
.uk-alert {
  margin-bottom: 15px;
  padding: 10px;
  background: #ebf7fd;
  color: #2d7091;
}
/*
 * Add margin if adjacent element
 */
* + .uk-alert {
  margin-top: 15px;
}
/*
 * Remove margin from the last-child
 */
.uk-alert > :last-child {
  margin-bottom: 0;
}
/*
 * Keep color for headings if the default heading color is changed
 */
.uk-alert h1,
.uk-alert h2,
.uk-alert h3,
.uk-alert h4,
.uk-alert h5,
.uk-alert h6 {
  color: inherit;
}
/* Close in alert
 ========================================================================== */
.uk-alert > .uk-close:first-child {
  float: right;
}
/*
 * Remove margin from adjacent element
 */
.uk-alert > .uk-close:first-child + * {
  margin-top: 0;
}
/* Modifier: \`uk-alert-success\`
 ========================================================================== */
.uk-alert-success {
  background: #f2fae3;
  color: #659f13;
}
/* Modifier: \`uk-alert-warning\`
 ========================================================================== */
.uk-alert-warning {
  background: #fffceb;
  color: #e28327;
}
/* Modifier: \`uk-alert-danger\`
 ========================================================================== */
.uk-alert-danger {
  background: #fff1f0;
  color: #d85030;
}
/* Modifier: \`uk-alert-large\`
 ========================================================================== */
.uk-alert-large {
  padding: 20px;
}
.uk-alert-large > .uk-close:first-child {
  margin: -10px -10px 0 0;
}
/* ========================================================================
   Component: Thumbnail
 ========================================================================== */
/*
 * 1. Container width fits its content
 * 2. Responsive behavior
 * 3. Corrects \`max-width\` behavior sed
 * 4. Required for \`figure\` element
 * 5. Style
 */
.uk-thumbnail {
  /* 1 */
  display: inline-block;
  /* 2 */
  max-width: 100%;
  /* 3 */
  box-sizing: border-box;
  /* 3 */
  margin: 0;
  /* 4 */
  padding: 4px;
  border: 1px solid #ddd;
  background: #fff;
}
/*
 * Hover state for \`a\` elements
 * 1. Apply hover style also to focus state
 * 2. Needed for caption
 * 3. Remove default focus style
 */
a.uk-thumbnail:hover,
a.uk-thumbnail:focus {
  border-color: #aaaaaa;
  background-color: #fff;
  /* 2 */
  text-decoration: none;
  /* 3 */
  outline: none;
}
/* Caption
 ========================================================================== */
.uk-thumbnail-caption {
  padding-top: 4px;
  text-align: center;
  color: #444;
}
/* Sizes
 ========================================================================== */
.uk-thumbnail-mini {
  width: 150px;
}
.uk-thumbnail-small {
  width: 200px;
}
.uk-thumbnail-medium {
  width: 300px;
}
.uk-thumbnail-large {
  width: 400px;
}
.uk-thumbnail-expand,
.uk-thumbnail-expand > img {
  width: 100%;
}
/* ========================================================================
   Component: Overlay
 ========================================================================== */
/*
 * 1. Container width fits its content
 * 2. Create position context
 * 3. Set max-width for responsive images to prevent \`inline-block\` consequences
 * 4. Remove the gap between the container and its child element
 * 5. Needed for transitions and to fixed wrong scaling calculation for images in Chrome
 * 6. Fixed \`overflow: hidden\` to be ignored with border-radius and CSS transforms in Webkit
 * 7. Reset margin
 */
.uk-overlay {
  /* 1 */
  display: inline-block;
  /* 2 */
  position: relative;
  /* 3 */
  max-width: 100%;
  /* 4 */
  vertical-align: middle;
  /* 5 */
  overflow: hidden;
  /* 6 */
  -webkit-transform: translateZ(0);
  /* 7 */
  margin: 0;
}
/* 6 for Safari */
.uk-overlay.uk-border-circle {
  -webkit-mask-image: -webkit-radial-gradient(circle, white 100%, black 100%);
}
/*
 * Remove margin from content
 */
.uk-overlay > :first-child {
  margin-bottom: 0;
}
/* Sub-object \`uk-overlay-panel\`
 ========================================================================== */
/*
 * 1. Position cover
 * 2. Style
 */
.uk-overlay-panel {
  /* 1 */
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  /* 2 */
  padding: 20px;
  color: #fff;
}
/*
 * Remove margin from the last-child
 */
.uk-overlay-panel > :last-child,
.uk-overlay-panel.uk-flex > * > :last-child {
  margin-bottom: 0;
}
/*
 * Keep color for headings if the default heading color is changed
 */
.uk-overlay-panel h1,
.uk-overlay-panel h2,
.uk-overlay-panel h3,
.uk-overlay-panel h4,
.uk-overlay-panel h5,
.uk-overlay-panel h6 {
  color: inherit;
}
.uk-overlay-panel a:not([class]) {
  color: inherit;
  text-decoration: underline;
}
.uk-overlay-panel a[class*='uk-icon-']:not(.uk-icon-button) {
  color: inherit;
}
/* Sub-object \`uk-overlay-hover\` and \`uk-overlay-active\`
 ========================================================================== */
.uk-overlay-hover:not(:hover):not(.uk-hover) .uk-overlay-panel:not(.uk-ignore) {
  opacity: 0;
}
.uk-overlay-active :not(.uk-active) > .uk-overlay-panel:not(.uk-ignore) {
  opacity: 0;
}
/* Modifier \`uk-overlay-background\`
 ========================================================================== */
.uk-overlay-background {
  background: rgba(0, 0, 0, 0.5);
}
/* Modifier \`uk-overlay-image\`
 ========================================================================== */
/*
 * Reset panel
 */
.uk-overlay-image {
  padding: 0;
}
/* Position modifiers
 ========================================================================== */
.uk-overlay-top {
  bottom: auto;
}
.uk-overlay-bottom {
  top: auto;
}
.uk-overlay-left {
  right: auto;
}
.uk-overlay-right {
  left: auto;
}
/* Sub-object \`uk-overlay-icon\`
 ========================================================================== */
.uk-overlay-icon:before {
  content: "\\f002";
  position: absolute;
  top: 50%;
  left: 50%;
  width: 50px;
  height: 50px;
  margin-top: -25px;
  margin-left: -25px;
  font-size: 50px;
  line-height: 1;
  font-family: FontAwesome;
  text-align: center;
  color: #fff;
}
/* Transitions
 ========================================================================== */
.uk-overlay-fade,
.uk-overlay-scale,
.uk-overlay-spin,
.uk-overlay-grayscale,
.uk-overlay-blur,
[class*='uk-overlay-slide'] {
  transition-duration: 0.3s;
  transition-timing-function: ease-out;
  transition-property: opacity, transform, filter;
}
.uk-overlay-active .uk-overlay-fade,
.uk-overlay-active .uk-overlay-scale,
.uk-overlay-active .uk-overlay-spin,
.uk-overlay-active [class*='uk-overlay-slide'] {
  transition-duration: 0.8s;
}
/*
 * Fade
 */
.uk-overlay-fade {
  opacity: 0.7;
}
.uk-overlay-hover:hover .uk-overlay-fade,
.uk-overlay-hover.uk-hover .uk-overlay-fade,
.uk-overlay-active .uk-active > .uk-overlay-fade {
  opacity: 1;
}
/*
 * Scale
 */
.uk-overlay-scale {
  -webkit-transform: scale(1);
  transform: scale(1);
}
.uk-overlay-hover:hover .uk-overlay-scale,
.uk-overlay-hover.uk-hover .uk-overlay-scale,
.uk-overlay-active .uk-active > .uk-overlay-scale {
  -webkit-transform: scale(1.1);
  transform: scale(1.1);
}
/*
 * Spin
 */
.uk-overlay-spin {
  -webkit-transform: scale(1) rotate(0deg);
  transform: scale(1) rotate(0deg);
}
.uk-overlay-hover:hover .uk-overlay-spin,
.uk-overlay-hover.uk-hover .uk-overlay-spin,
.uk-overlay-active .uk-active > .uk-overlay-spin {
  -webkit-transform: scale(1.1) rotate(3deg);
  transform: scale(1.1) rotate(3deg);
}
/*
 * Grayscale
 */
.uk-overlay-grayscale {
  -webkit-filter: grayscale(100%);
  filter: grayscale(100%);
}
.uk-overlay-hover:hover .uk-overlay-grayscale,
.uk-overlay-hover.uk-hover .uk-overlay-grayscale,
.uk-overlay-active .uk-active > .uk-overlay-grayscale {
  -webkit-filter: grayscale(0%);
  filter: grayscale(0%);
}
/*
 * Slide
 */
[class*='uk-overlay-slide'] {
  opacity: 0;
}
/* Top */
.uk-overlay-slide-top {
  -webkit-transform: translateY(-100%);
  transform: translateY(-100%);
}
/* Bottom */
.uk-overlay-slide-bottom {
  -webkit-transform: translateY(100%);
  transform: translateY(100%);
}
/* Left */
.uk-overlay-slide-left {
  -webkit-transform: translateX(-100%);
  transform: translateX(-100%);
}
/* Right */
.uk-overlay-slide-right {
  -webkit-transform: translateX(100%);
  transform: translateX(100%);
}
/* Hover */
.uk-overlay-hover:hover [class*='uk-overlay-slide'],
.uk-overlay-hover.uk-hover [class*='uk-overlay-slide'],
.uk-overlay-active .uk-active > [class*='uk-overlay-slide'] {
  opacity: 1;
  -webkit-transform: translateX(0) translateY(0);
  transform: translateX(0) translateY(0);
}
/* DEPRECATED
 * Sub-object \`uk-overlay-area\`
 ========================================================================== */
/*
 * 1. Set position
 * 2. Set style
 * 3. Fade-in transition
 */
.uk-overlay-area {
  /* 1 */
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  /* 2 */
  background: rgba(0, 0, 0, 0.3);
  /* 3 */
  opacity: 0;
  -webkit-transition: opacity 0.15s linear;
  transition: opacity 0.15s linear;
  -webkit-transform: translate3d(0, 0, 0);
}
/*
 * Hover
 * 1. \`uk-hover\` to support touch devices
 * 2. Use optional \`uk-overlay-toggle\` to trigger the overlay earlier
 */
.uk-overlay:hover .uk-overlay-area,
.uk-overlay.uk-hover .uk-overlay-area,
.uk-overlay-toggle:hover .uk-overlay-area,
.uk-overlay-toggle.uk-hover .uk-overlay-area {
  opacity: 1;
}
/*
 * Icon
 */
.uk-overlay-area:empty:before {
  content: "\\f002";
  position: absolute;
  top: 50%;
  left: 50%;
  width: 50px;
  height: 50px;
  margin-top: -25px;
  margin-left: -25px;
  font-size: 50px;
  line-height: 1;
  font-family: FontAwesome;
  text-align: center;
  color: #fff;
}
/* DEPRECATED
 * Sub-object \`uk-overlay-area-content\`
 ========================================================================== */
/*
 * Remove whitespace between child elements when using \`inline-block\`
 * Needed for Firefox
 */
.uk-overlay-area:not(:empty) {
  font-size: 0.001px;
}
/*
 * 1. Needed for vertical alignment
 */
.uk-overlay-area:not(:empty):before {
  content: '';
  display: inline-block;
  height: 100%;
  vertical-align: middle;
}
/*
 * 1. Set vertical alignment
 * 2. Reset whitespace hack
 * 3. Set horizontal alignment
 * 4. Set style
 */
.uk-overlay-area-content {
  /* 1 */
  display: inline-block;
  box-sizing: border-box;
  width: 100%;
  vertical-align: middle;
  /* 2 */
  font-size: 1rem;
  /* 3 */
  text-align: center;
  /* 4 */
  padding: 0 15px;
  color: #fff;
}
/*
 * Remove margin from the last-child
 */
.uk-overlay-area-content > :last-child {
  margin-bottom: 0;
}
/*
 * Links in overlay area
 */
.uk-overlay-area-content a:not([class]),
.uk-overlay-area-content a:not([class]):hover {
  color: inherit;
}
/* DEPRECATED
 * Sub-object \`uk-overlay-caption\`
 ========================================================================== */
/*
 * 1. Set position
 * 2. Set style
 * 3. Fade-in transition
 */
.uk-overlay-caption {
  /* 1 */
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  /* 2 */
  padding: 15px;
  background: rgba(0, 0, 0, 0.5);
  color: #fff;
  /* 3 */
  opacity: 0;
  -webkit-transition: opacity 0.15s linear;
  transition: opacity 0.15s linear;
  -webkit-transform: translate3d(0, 0, 0);
}
/*
 * Hover
 * 1. \`uk-hover\` to support touch devices
 * 2. Use optional \`uk-overlay-toggle\` to trigger the overlay earlier
 */
.uk-overlay:hover .uk-overlay-caption,
.uk-overlay.uk-hover .uk-overlay-caption,
.uk-overlay-toggle:hover .uk-overlay-caption,
.uk-overlay-toggle.uk-hover .uk-overlay-caption {
  opacity: 1;
}
/* ========================================================================
   Component: Column
 ========================================================================== */
[class*='uk-column-'] {
  -webkit-column-gap: 25px;
  -moz-column-gap: 25px;
  column-gap: 25px;
}
/* Width modifiers
 ========================================================================== */
.uk-column-1-2 {
  -webkit-column-count: 2;
  -moz-column-count: 2;
  column-count: 2;
}
.uk-column-1-3 {
  -webkit-column-count: 3;
  -moz-column-count: 3;
  column-count: 3;
}
.uk-column-1-4 {
  -webkit-column-count: 4;
  -moz-column-count: 4;
  column-count: 4;
}
.uk-column-1-5 {
  -webkit-column-count: 5;
  -moz-column-count: 5;
  column-count: 5;
}
.uk-column-1-6 {
  -webkit-column-count: 6;
  -moz-column-count: 6;
  column-count: 6;
}
/* Phone landscape and bigger */
@media (min-width: 480px) {
  .uk-column-small-1-2 {
    -webkit-column-count: 2;
    -moz-column-count: 2;
    column-count: 2;
  }
  .uk-column-small-1-3 {
    -webkit-column-count: 3;
    -moz-column-count: 3;
    column-count: 3;
  }
  .uk-column-small-1-4 {
    -webkit-column-count: 4;
    -moz-column-count: 4;
    column-count: 4;
  }
  .uk-column-small-1-5 {
    -webkit-column-count: 5;
    -moz-column-count: 5;
    column-count: 5;
  }
  .uk-column-small-1-6 {
    -webkit-column-count: 6;
    -moz-column-count: 6;
    column-count: 6;
  }
}
/* Tablet and bigger */
@media (min-width: 768px) {
  .uk-column-medium-1-2 {
    -webkit-column-count: 2;
    -moz-column-count: 2;
    column-count: 2;
  }
  .uk-column-medium-1-3 {
    -webkit-column-count: 3;
    -moz-column-count: 3;
    column-count: 3;
  }
  .uk-column-medium-1-4 {
    -webkit-column-count: 4;
    -moz-column-count: 4;
    column-count: 4;
  }
  .uk-column-medium-1-5 {
    -webkit-column-count: 5;
    -moz-column-count: 5;
    column-count: 5;
  }
  .uk-column-medium-1-6 {
    -webkit-column-count: 6;
    -moz-column-count: 6;
    column-count: 6;
  }
}
/* Desktop and bigger */
@media (min-width: 960px) {
  .uk-column-large-1-2 {
    -webkit-column-count: 2;
    -moz-column-count: 2;
    column-count: 2;
  }
  .uk-column-large-1-3 {
    -webkit-column-count: 3;
    -moz-column-count: 3;
    column-count: 3;
  }
  .uk-column-large-1-4 {
    -webkit-column-count: 4;
    -moz-column-count: 4;
    column-count: 4;
  }
  .uk-column-large-1-5 {
    -webkit-column-count: 5;
    -moz-column-count: 5;
    column-count: 5;
  }
  .uk-column-large-1-6 {
    -webkit-column-count: 6;
    -moz-column-count: 6;
    column-count: 6;
  }
}
/* Large screen and bigger */
@media (min-width: 1220px) {
  .uk-column-xlarge-1-2 {
    -webkit-column-count: 2;
    -moz-column-count: 2;
    column-count: 2;
  }
  .uk-column-xlarge-1-3 {
    -webkit-column-count: 3;
    -moz-column-count: 3;
    column-count: 3;
  }
  .uk-column-xlarge-1-4 {
    -webkit-column-count: 4;
    -moz-column-count: 4;
    column-count: 4;
  }
  .uk-column-xlarge-1-5 {
    -webkit-column-count: 5;
    -moz-column-count: 5;
    column-count: 5;
  }
  .uk-column-xlarge-1-6 {
    -webkit-column-count: 6;
    -moz-column-count: 6;
    column-count: 6;
  }
}
/* ========================================================================
   Component: Animation
 ========================================================================== */
[class*='uk-animation-'] {
  -webkit-animation-duration: 0.5s;
  animation-duration: 0.5s;
  -webkit-animation-timing-function: ease-out;
  animation-timing-function: ease-out;
  -webkit-animation-fill-mode: both;
  animation-fill-mode: both;
}
/* Hide animated element if scrollspy is used */
@media screen {
  [data-uk-scrollspy*='uk-animation-']:not([data-uk-scrollspy*='target']) {
    opacity: 0;
  }
}
/*
 * Fade
 * Higher specificity (!important) needed because of reverse modifier
 */
.uk-animation-fade {
  -webkit-animation-name: uk-fade;
  animation-name: uk-fade;
  -webkit-animation-duration: 0.8s;
  animation-duration: 0.8s;
  -webkit-animation-timing-function: linear !important;
  animation-timing-function: linear !important;
}
/*
 * Fade with scale
 */
.uk-animation-scale-up {
  -webkit-animation-name: uk-fade-scale-02;
  animation-name: uk-fade-scale-02;
}
.uk-animation-scale-down {
  -webkit-animation-name: uk-fade-scale-18;
  animation-name: uk-fade-scale-18;
}
/*
 * Fade with slide
 */
.uk-animation-slide-top {
  -webkit-animation-name: uk-fade-top;
  animation-name: uk-fade-top;
}
.uk-animation-slide-bottom {
  -webkit-animation-name: uk-fade-bottom;
  animation-name: uk-fade-bottom;
}
.uk-animation-slide-left {
  -webkit-animation-name: uk-fade-left;
  animation-name: uk-fade-left;
}
.uk-animation-slide-right {
  -webkit-animation-name: uk-fade-right;
  animation-name: uk-fade-right;
}
/*
 * Scale
 */
.uk-animation-scale {
  -webkit-animation-name: uk-scale-12;
  animation-name: uk-scale-12;
}
/*
 * Shake
 */
.uk-animation-shake {
  -webkit-animation-name: uk-shake;
  animation-name: uk-shake;
}
/* Direction modifiers
 ========================================================================== */
.uk-animation-reverse {
  -webkit-animation-direction: reverse;
  animation-direction: reverse;
  -webkit-animation-timing-function: ease-in;
  animation-timing-function: ease-in;
}
/* Duration modifiers
========================================================================== */
.uk-animation-15 {
  -webkit-animation-duration: 15s;
  animation-duration: 15s;
}
/* Origin modifiers
========================================================================== */
.uk-animation-top-left {
  -webkit-transform-origin: 0 0;
  transform-origin: 0 0;
}
.uk-animation-top-center {
  -webkit-transform-origin: 50% 0;
  transform-origin: 50% 0;
}
.uk-animation-top-right {
  -webkit-transform-origin: 100% 0;
  transform-origin: 100% 0;
}
.uk-animation-middle-left {
  -webkit-transform-origin: 0 50%;
  transform-origin: 0 50%;
}
.uk-animation-middle-right {
  -webkit-transform-origin: 100% 50%;
  transform-origin: 100% 50%;
}
.uk-animation-bottom-left {
  -webkit-transform-origin: 0 100%;
  transform-origin: 0 100%;
}
.uk-animation-bottom-center {
  -webkit-transform-origin: 50% 100%;
  transform-origin: 50% 100%;
}
.uk-animation-bottom-right {
  -webkit-transform-origin: 100% 100%;
  transform-origin: 100% 100%;
}
/* Sub-object: \`uk-animation-hover\`
========================================================================== */
/*
 * Enable animation only on hover
 * Note: Firefox also needs this because animations are not triggered when switching between display \`hidden\` and \`block\`
 */
.uk-animation-hover:not(:hover),
.uk-animation-hover:not(:hover) [class*='uk-animation-'],
.uk-touch .uk-animation-hover:not(.uk-hover),
.uk-touch .uk-animation-hover:not(.uk-hover) [class*='uk-animation-'] {
  -webkit-animation-name: none;
  animation-name: none;
}
/* Keyframes: Fade
 * Used by dropdown, datepicker and slideshow component
 ========================================================================== */
@-webkit-keyframes uk-fade {
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}
@keyframes uk-fade {
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}
/* Keyframes: Fade with slide
 ========================================================================== */
/*
 * Top
 */
@-webkit-keyframes uk-fade-top {
  0% {
    opacity: 0;
    -webkit-transform: translateY(-100%);
  }
  100% {
    opacity: 1;
    -webkit-transform: translateY(0);
  }
}
@keyframes uk-fade-top {
  0% {
    opacity: 0;
    transform: translateY(-100%);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
/*
 * Bottom
 */
@-webkit-keyframes uk-fade-bottom {
  0% {
    opacity: 0;
    -webkit-transform: translateY(100%);
  }
  100% {
    opacity: 1;
    -webkit-transform: translateY(0);
  }
}
@keyframes uk-fade-bottom {
  0% {
    opacity: 0;
    transform: translateY(100%);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
/*
 * Left
 */
@-webkit-keyframes uk-fade-left {
  0% {
    opacity: 0;
    -webkit-transform: translateX(-100%);
  }
  100% {
    opacity: 1;
    -webkit-transform: translateX(0);
  }
}
@keyframes uk-fade-left {
  0% {
    opacity: 0;
    transform: translateX(-100%);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
}
/*
 * Right
 */
@-webkit-keyframes uk-fade-right {
  0% {
    opacity: 0;
    -webkit-transform: translateX(100%);
  }
  100% {
    opacity: 1;
    -webkit-transform: translateX(0);
  }
}
@keyframes uk-fade-right {
  0% {
    opacity: 0;
    transform: translateX(100%);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
}
/* Keyframes: Fade with scale
 ========================================================================== */
/*
 * Scale by 0.2
 */
@-webkit-keyframes uk-fade-scale-02 {
  0% {
    opacity: 0;
    -webkit-transform: scale(0.2);
  }
  100% {
    opacity: 1;
    -webkit-transform: scale(1);
  }
}
@keyframes uk-fade-scale-02 {
  0% {
    opacity: 0;
    transform: scale(0.2);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
/*
 * Scale by 1.5
 * Used by slideshow component
 */
@-webkit-keyframes uk-fade-scale-15 {
  0% {
    opacity: 0;
    -webkit-transform: scale(1.5);
  }
  100% {
    opacity: 1;
    -webkit-transform: scale(1);
  }
}
@keyframes uk-fade-scale-15 {
  0% {
    opacity: 0;
    transform: scale(1.5);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
/*
 * Scale by 1.8
 */
@-webkit-keyframes uk-fade-scale-18 {
  0% {
    opacity: 0;
    -webkit-transform: scale(1.8);
  }
  100% {
    opacity: 1;
    -webkit-transform: scale(1);
  }
}
@keyframes uk-fade-scale-18 {
  0% {
    opacity: 0;
    transform: scale(1.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
/* Keyframes: Slide
 * Used by slideshow component
 ========================================================================== */
/*
 * Left
 */
@-webkit-keyframes uk-slide-left {
  0% {
    -webkit-transform: translateX(-100%);
  }
  100% {
    -webkit-transform: translateX(0);
  }
}
@keyframes uk-slide-left {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(0);
  }
}
/*
 * Right
 */
@-webkit-keyframes uk-slide-right {
  0% {
    -webkit-transform: translateX(100%);
  }
  100% {
    -webkit-transform: translateX(0);
  }
}
@keyframes uk-slide-right {
  0% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(0);
  }
}
/*
 * Left third
 */
@-webkit-keyframes uk-slide-left-33 {
  0% {
    -webkit-transform: translateX(33%);
  }
  100% {
    -webkit-transform: translateX(0);
  }
}
@keyframes uk-slide-left-33 {
  0% {
    transform: translateX(33%);
  }
  100% {
    transform: translateX(0);
  }
}
/*
 * Right third
 */
@-webkit-keyframes uk-slide-right-33 {
  0% {
    -webkit-transform: translateX(-33%);
  }
  100% {
    -webkit-transform: translateX(0);
  }
}
@keyframes uk-slide-right-33 {
  0% {
    transform: translateX(-33%);
  }
  100% {
    transform: translateX(0);
  }
}
/* Keyframes: Scale
 ========================================================================== */
@-webkit-keyframes uk-scale-12 {
  0% {
    -webkit-transform: scale(1.2);
  }
  100% {
    -webkit-transform: scale(1);
  }
}
@keyframes uk-scale-12 {
  0% {
    transform: scale(1.2);
  }
  100% {
    transform: scale(1);
  }
}
/* Keyframes: Rotate
 * Used by icon component
 ========================================================================== */
@-webkit-keyframes uk-rotate {
  0% {
    -webkit-transform: rotate(0deg);
  }
  100% {
    -webkit-transform: rotate(359deg);
  }
}
@keyframes uk-rotate {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(359deg);
  }
}
/* Keyframes: Shake
 ========================================================================== */
@-webkit-keyframes uk-shake {
  0%,
  100% {
    -webkit-transform: translateX(0);
  }
  10% {
    -webkit-transform: translateX(-9px);
  }
  20% {
    -webkit-transform: translateX(8px);
  }
  30% {
    -webkit-transform: translateX(-7px);
  }
  40% {
    -webkit-transform: translateX(6px);
  }
  50% {
    -webkit-transform: translateX(-5px);
  }
  60% {
    -webkit-transform: translateX(4px);
  }
  70% {
    -webkit-transform: translateX(-3px);
  }
  80% {
    -webkit-transform: translateX(2px);
  }
  90% {
    -webkit-transform: translateX(-1px);
  }
}
@keyframes uk-shake {
  0%,
  100% {
    transform: translateX(0);
  }
  10% {
    transform: translateX(-9px);
  }
  20% {
    transform: translateX(8px);
  }
  30% {
    transform: translateX(-7px);
  }
  40% {
    transform: translateX(6px);
  }
  50% {
    transform: translateX(-5px);
  }
  60% {
    transform: translateX(4px);
  }
  70% {
    transform: translateX(-3px);
  }
  80% {
    transform: translateX(2px);
  }
  90% {
    transform: translateX(-1px);
  }
}
/* Keyframes: Fade with slide fixed
 * Used by dropdown and search component
 ========================================================================== */
/*
 * Top fixed
 */
@-webkit-keyframes uk-slide-top-fixed {
  0% {
    opacity: 0;
    -webkit-transform: translateY(-10px);
  }
  100% {
    opacity: 1;
    -webkit-transform: translateY(0);
  }
}
@keyframes uk-slide-top-fixed {
  0% {
    opacity: 0;
    transform: translateY(-10px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
/*
 * Bottom fixed
 */
@-webkit-keyframes uk-slide-bottom-fixed {
  0% {
    opacity: 0;
    -webkit-transform: translateY(10px);
  }
  100% {
    opacity: 1;
    -webkit-transform: translateY(0);
  }
}
@keyframes uk-slide-bottom-fixed {
  0% {
    opacity: 0;
    transform: translateY(10px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
/* ========================================================================
   Component: Dropdown
 ========================================================================== */
/*
 * 1. Hide by default
 * 2. Set position
 * 3. Box-sizing is needed for \`uk-dropdown-justify\`
 * 4. Set width
 */
.uk-dropdown,
.uk-dropdown-blank {
  /* 1 */
  display: none;
  /* 2 */
  position: absolute;
  z-index: 1020;
  /* 3 */
  box-sizing: border-box;
  /* 4 */
  width: 200px;
}
/*
 * Dropdown style
 * 1. Reset button group whitespace hack
 */
.uk-dropdown {
  padding: 15px;
  background: #f5f5f5;
  color: #444;
  /* 1 */
  font-size: 1rem;
  vertical-align: top;
}
/* Focus */
.uk-dropdown:focus {
  outline: none;
}
/*
 * 1. Show dropdown
 * 2. Set animation
 * 3. Needed for scale animation
 */
.uk-open > .uk-dropdown,
.uk-open > .uk-dropdown-blank {
  /* 1 */
  display: block;
  /* 2 */
  -webkit-animation: uk-fade 0.2s ease-in-out;
  animation: uk-fade 0.2s ease-in-out;
  /* 3 */
  -webkit-transform-origin: 0 0;
  transform-origin: 0 0;
}
/* Alignment modifiers
 ========================================================================== */
/*
 * Modifier
 */
.uk-dropdown-top {
  margin-top: -5px;
}
.uk-dropdown-bottom {
  margin-top: 5px;
}
.uk-dropdown-left {
  margin-left: -5px;
}
.uk-dropdown-right {
  margin-left: 5px;
}
/* Nav in dropdown
 ========================================================================== */
.uk-dropdown .uk-nav {
  margin: 0 -15px;
}
/* Grid and panel in dropdown
 ========================================================================== */
/*
* Vertical gutter
*/
/*
 * Grid
 * Higher specificity to override large gutter
 */
.uk-grid .uk-dropdown-grid + .uk-dropdown-grid {
  margin-top: 15px;
}
/* Panels */
.uk-dropdown-grid > [class*='uk-width-'] > .uk-panel + .uk-panel {
  margin-top: 15px;
}
/* Tablet and bigger */
@media (min-width: 768px) {
  /*
     * Horizontal gutter
     */
  .uk-dropdown:not(.uk-dropdown-stack) > .uk-dropdown-grid {
    margin-left: -15px;
    margin-right: -15px;
  }
  .uk-dropdown:not(.uk-dropdown-stack) > .uk-dropdown-grid > [class*='uk-width-'] {
    padding-left: 15px;
    padding-right: 15px;
  }
  /*
     * Column divider
     */
  .uk-dropdown:not(.uk-dropdown-stack) > .uk-dropdown-grid > [class*='uk-width-']:nth-child(n+2) {
    border-left: 1px solid #ddd;
  }
  /*
     * Width multiplier for dropdown columns
     */
  .uk-dropdown-width-2:not(.uk-dropdown-stack) {
    width: 400px;
  }
  .uk-dropdown-width-3:not(.uk-dropdown-stack) {
    width: 600px;
  }
  .uk-dropdown-width-4:not(.uk-dropdown-stack) {
    width: 800px;
  }
  .uk-dropdown-width-5:not(.uk-dropdown-stack) {
    width: 1000px;
  }
}
/* Phone landscape and smaller */
@media (max-width: 767px) {
  /*
     * Stack columns and take full width
     */
  .uk-dropdown-grid > [class*='uk-width-'] {
    width: 100%;
  }
  /*
     * Vertical gutter
     */
  .uk-dropdown-grid > [class*='uk-width-']:nth-child(n+2) {
    margin-top: 15px;
  }
}
/*
* Stack grid columns
*/
.uk-dropdown-stack > .uk-dropdown-grid > [class*='uk-width-'] {
  width: 100%;
}
.uk-dropdown-stack > .uk-dropdown-grid > [class*='uk-width-']:nth-child(n+2) {
  margin-top: 15px;
}
/* Modifier \`uk-dropdown-small\`
 ========================================================================== */
/*
 * Set min-width and text expands dropdown if needed
 */
.uk-dropdown-small {
  min-width: 150px;
  width: auto;
  padding: 5px;
  white-space: nowrap;
}
/*
 * Nav in dropdown
 */
.uk-dropdown-small .uk-nav {
  margin: 0 -5px;
}
/* Modifier: \`uk-dropdown-navbar\`
 ========================================================================== */
.uk-dropdown-navbar {
  margin-top: 0;
  background: #f5f5f5;
  color: #444;
}
.uk-open > .uk-dropdown-navbar {
  -webkit-animation: uk-slide-top-fixed 0.2s ease-in-out;
  animation: uk-slide-top-fixed 0.2s ease-in-out;
}
/* Modifier \`uk-dropdown-scrollable\`
 ========================================================================== */
/*
 * Usefull for long lists
 */
.uk-dropdown-scrollable {
  overflow-y: auto;
  max-height: 200px;
}
/* Sub-object: \`uk-dropdown-overlay\`
 ========================================================================== */
/* ========================================================================
   Component: Modal
 ========================================================================== */
/*
 * This is the modal overlay and modal dialog container
 * 1. Hide by default
 * 2. Set fixed position
 * 3. Allow scrolling for the modal dialog
 * 4. Mask the background page
 * 5. Fade-in transition
 * 6. Deactivate browser history navigation in IE11
 * 7. force hardware acceleration to prevent browser rendering hiccups
 */
.uk-modal {
  /* 1 */
  display: none;
  /* 2 */
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 1010;
  /* 3 */
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  /* 4 */
  background: rgba(0, 0, 0, 0.6);
  /* 5 */
  opacity: 0;
  -webkit-transition: opacity 0.15s linear;
  transition: opacity 0.15s linear;
  /* 6 */
  touch-action: cross-slide-y pinch-zoom double-tap-zoom;
  /* 7 */
  -webkit-transform: translateZ(0);
  transform: translateZ(0);
}
/*
 * Open state
 */
.uk-modal.uk-open {
  opacity: 1;
}
/*
 * Prevents duplicated scrollbar caused by 4.
 */
.uk-modal-page,
.uk-modal-page body {
  overflow: hidden;
}
/* Sub-object: \`uk-modal-dialog\`
 ========================================================================== */
/*
 * 1. Create position context for caption, spinner and close button
 * 2. Set box sizing
 * 3. Set style
 * 4. Slide-in transition
 */
.uk-modal-dialog {
  /* 1 */
  position: relative;
  /* 2 */
  box-sizing: border-box;
  margin: 50px auto;
  padding: 20px;
  width: 600px;
  max-width: 100%;
  max-width: calc(100% - 20px);
  /* 3 */
  background: #fff;
  /* 4 */
  opacity: 0;
  -webkit-transform: translateY(-100px);
  transform: translateY(-100px);
  -webkit-transition: opacity 0.3s linear, -webkit-transform 0.3s ease-out;
  transition: opacity 0.3s linear, transform 0.3s ease-out;
}
/* Phone landscape and smaller */
@media (max-width: 767px) {
  /*
     * Fit in small screen
     */
  .uk-modal-dialog {
    width: auto;
    margin: 10px auto;
  }
}
/*
 * Open state
 */
.uk-open .uk-modal-dialog {
  /* 4 */
  opacity: 1;
  -webkit-transform: translateY(0);
  transform: translateY(0);
}
/*
 * Remove margin from the last-child
 */
.uk-modal-dialog > :not([class*='uk-modal-']):last-child {
  margin-bottom: 0;
}
/* Close in modal
 ========================================================================== */
.uk-modal-dialog > .uk-close:first-child {
  margin: -10px -10px 0 0;
  float: right;
}
/*
 * Remove margin from adjacent element
 */
.uk-modal-dialog > .uk-close:first-child + :not([class*='uk-modal-']) {
  margin-top: 0;
}
/* Modifier: \`uk-modal-dialog-lightbox\`
 ========================================================================== */
.uk-modal-dialog-lightbox {
  margin: 15px auto;
  padding: 0;
  max-width: 95%;
  max-width: calc(100% - 30px);
  min-height: 50px;
}
/*
 * Close button
 */
.uk-modal-dialog-lightbox > .uk-close:first-child {
  position: absolute;
  top: -12px;
  right: -12px;
  margin: 0;
  float: none;
}
/* Phone landscape and smaller */
@media (max-width: 767px) {
  .uk-modal-dialog-lightbox > .uk-close:first-child {
    top: -7px;
    right: -7px;
  }
}
/* Modifier: \`uk-modal-dialog-blank\`
 ========================================================================== */
.uk-modal-dialog-blank {
  margin: 0;
  padding: 0;
  width: 100%;
  max-width: 100%;
  -webkit-transition: opacity 0.3s linear;
  transition: opacity 0.3s linear;
}
/*
* Close button
*/
.uk-modal-dialog-blank > .uk-close:first-child {
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 1;
  margin: 0;
  float: none;
}
/* Modifier: \`uk-modal-dialog-large\`
 ========================================================================== */
/* Tablet and bigger */
@media (min-width: 768px) {
  .uk-modal-dialog-large {
    width: 930px;
  }
}
/* Large screen and bigger */
@media (min-width: 1220px) {
  .uk-modal-dialog-large {
    width: 1130px;
  }
}
/* Sub-Object: \`uk-modal-header\` and \`uk-modal-footer\`
 ========================================================================== */
.uk-modal-header {
  margin-bottom: 15px;
}
.uk-modal-footer {
  margin-top: 15px;
}
/*
 * Remove margin from the last-child
 */
.uk-modal-header > :last-child,
.uk-modal-footer > :last-child {
  margin-bottom: 0;
}
/* Sub-Object: \`uk-modal-caption\`
 ========================================================================== */
.uk-modal-caption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -20px;
  margin-bottom: -10px;
  color: #fff;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
/* Sub-Object: \`uk-modal-spinner\`
 ========================================================================== */
.uk-modal-spinner {
  position: absolute;
  top: 50%;
  left: 50%;
  -webkit-transform: translate(-50%, -50%);
  transform: translate(-50%, -50%);
  font-size: 25px;
  color: #ddd;
}
.uk-modal-spinner:after {
  content: "\\f110";
  display: block;
  font-family: FontAwesome;
  -webkit-animation: uk-rotate 2s infinite linear;
  animation: uk-rotate 2s infinite linear;
}
/* ========================================================================
   Component: Off-canvas
 ========================================================================== */
/*
 * This is the offcanvas overlay and bar container
 * 1. Hide by default
 * 2. Set fixed position
 * 3. Deactivate browser touch actions in IE11
 * 4. Mask the background page
 */
.uk-offcanvas {
  /* 1 */
  display: none;
  /* 2 */
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 1000;
  /* 3 */
  touch-action: none;
  /* 4 */
  background: rgba(0, 0, 0, 0.1);
}
.uk-offcanvas.uk-active {
  display: block;
}
/* Sub-object \`uk-offcanvas-page\`
 ========================================================================== */
/*
 * Prepares the whole HTML page to slide-out
 * 1. Fix the main page and disallow scrolling
 * 2. Side-out transition
 * 3. Needed for the transition to work instead of just letting it pop to the side
 */
.uk-offcanvas-page {
  /* 1 */
  position: fixed;
  /* 2 */
  -webkit-transition: margin-left 0.3s ease-in-out;
  transition: margin-left 0.3s ease-in-out;
  /* 3 */
  margin-left: 0;
}
/* Sub-object \`uk-offcanvas-bar\`
 ========================================================================== */
/*
 * This is the offcanvas bar
 * 1. Set fixed position
 * 2. Size and style
 * 3. Allow scrolling
 * 4. Side-out transition
 * 5. Deactivate scroll chaining in IE11
 */
.uk-offcanvas-bar {
  /* 1 */
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  -webkit-transform: translateX(-100%);
  transform: translateX(-100%);
  z-index: 1001;
  /* 2 */
  width: 270px;
  max-width: 100%;
  background: #333;
  /* 3 */
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  /* 4 */
  -webkit-transition: -webkit-transform 0.3s ease-in-out;
  transition: transform 0.3s ease-in-out;
  /* 5 */
  -ms-scroll-chaining: none;
}
.uk-offcanvas.uk-active .uk-offcanvas-bar.uk-offcanvas-bar-show {
  -webkit-transform: translateX(0%);
  transform: translateX(0%);
}
/* Modifier \`uk-offcanvas-bar-flip\`
 ========================================================================== */
.uk-offcanvas-bar-flip {
  left: auto;
  right: 0;
  -webkit-transform: translateX(100%);
  transform: translateX(100%);
}
/* Offcanvase modes
 ========================================================================== */
.uk-offcanvas-bar[mode='none'] {
  -webkit-transition: none;
  transition: none;
}
.uk-offcanvas-bar[mode='reveal'] {
  -webkit-transform: translateX(0%);
  transform: translateX(0%);
  clip: rect(0, 0, 100vh, 0);
  -webkit-transition: -webkit-transform 0.3s ease-in-out, clip 0.3s ease-in-out;
  transition: transform 0.3s ease-in-out, clip 0.3s ease-in-out;
}
.uk-offcanvas-bar-flip[mode='reveal'] {
  clip: none;
  -webkit-transform: translateX(100%);
  transform: translateX(100%);
}
.uk-offcanvas-bar-flip[mode='reveal'] > * {
  -webkit-transform: translateX(-100%);
  transform: translateX(-100%);
  -webkit-transition: -webkit-transform 0.3s ease-in-out;
  transition: transform 0.3s ease-in-out;
}
.uk-offcanvas.uk-active .uk-offcanvas-bar-flip[mode='reveal'].uk-offcanvas-bar-show > * {
  -webkit-transform: translateX(0%);
  transform: translateX(0%);
}
/* Panel in offcanvas
 ========================================================================== */
.uk-offcanvas .uk-panel {
  margin: 20px 15px;
  color: #777;
}
.uk-offcanvas .uk-panel-title {
  color: #ccc;
}
.uk-offcanvas .uk-panel a:not([class]) {
  color: #ccc;
}
.uk-offcanvas .uk-panel a:not([class]):hover {
  color: #fff;
}
/* ========================================================================
   Component: Switcher
 ========================================================================== */
/*
 * 1. Deactivate browser history navigation in IE11
 */
.uk-switcher {
  margin: 0;
  padding: 0;
  list-style: none;
  /* 1 */
  touch-action: cross-slide-y pinch-zoom double-tap-zoom;
}
/*
 * Items
 */
.uk-switcher > :not(.uk-active) {
  display: none;
}
/* ========================================================================
   Component: Text
 ========================================================================== */
/* Size modifiers
 ========================================================================== */
.uk-text-small {
  font-size: 11px;
  line-height: 16px;
}
.uk-text-large {
  font-size: 18px;
  line-height: 24px;
  font-weight: normal;
}
/* Weight modifiers
 ========================================================================== */
.uk-text-bold {
  font-weight: bold;
}
/* Color modifiers
 ========================================================================== */
.uk-text-muted {
  color: #999 !important;
}
.uk-text-primary {
  color: #2d7091 !important;
}
.uk-text-success {
  color: #659f13 !important;
}
.uk-text-warning {
  color: #e28327 !important;
}
.uk-text-danger {
  color: #d85030 !important;
}
.uk-text-contrast {
  color: #fff !important;
}
/* Alignment modifiers
 ========================================================================== */
.uk-text-left {
  text-align: left !important;
}
.uk-text-right {
  text-align: right !important;
}
.uk-text-center {
  text-align: center !important;
}
.uk-text-justify {
  text-align: justify !important;
}
.uk-text-top {
  vertical-align: top !important;
}
.uk-text-middle {
  vertical-align: middle !important;
}
.uk-text-bottom {
  vertical-align: bottom !important;
}
/* Only tablets portrait and smaller */
@media (max-width: 959px) {
  .uk-text-center-medium {
    text-align: center !important;
  }
  .uk-text-left-medium {
    text-align: left !important;
  }
}
/* Phone landscape and smaller */
@media (max-width: 767px) {
  .uk-text-center-small {
    text-align: center !important;
  }
  .uk-text-left-small {
    text-align: left !important;
  }
}
/* Wrap modifiers
 ========================================================================== */
/*
 * Prevent text from wrapping onto multiple lines
 */
.uk-text-nowrap {
  white-space: nowrap;
}
/*
 * Prevent text from wrapping onto multiple lines, and truncate with an ellipsis
 */
.uk-text-truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
/*
 * Break strings if their length exceeds the width of their container
 */
.uk-text-break {
  word-wrap: break-word;
  -webkit-hyphens: auto;
  -ms-hyphens: auto;
  -moz-hyphens: auto;
  hyphens: auto;
}
/* Transform modifiers
 ========================================================================== */
.uk-text-capitalize {
  text-transform: capitalize !important;
}
.uk-text-lowercase {
  text-transform: lowercase !important;
}
.uk-text-uppercase {
  text-transform: uppercase !important;
}
/* ========================================================================
   Component: Utility
 ========================================================================== */
/* Container
 ========================================================================== */
.uk-container {
  box-sizing: border-box;
  max-width: 980px;
  padding: 0 25px;
}
/* Large screen and bigger */
@media (min-width: 1220px) {
  .uk-container {
    max-width: 1200px;
    padding: 0 35px;
  }
}
/*
 * Micro clearfix
 */
.uk-container:before,
.uk-container:after {
  content: "";
  display: table;
}
.uk-container:after {
  clear: both;
}
/*
 * Center container
 */
.uk-container-center {
  margin-left: auto;
  margin-right: auto;
}
/* Clearing
 ========================================================================== */
/*
 * Micro clearfix
* \`table-cell\` is used with \`:before\` because \`table\` creates a 1px gap when it becomes a flex item, only in Webkit
 * \`table\` is used again with \`:after\` because \`clear\` only works with block elements.
 * Note: \`display: block\` with \`overflow: hidden\` is currently not working in the latest Safari
 */
.uk-clearfix:before {
  content: "";
  display: table-cell;
}
.uk-clearfix:after {
  content: "";
  display: table;
  clear: both;
}
/*
 *  Create a new block formatting context
 */
.uk-nbfc {
  overflow: hidden;
}
.uk-nbfc-alt {
  display: table-cell;
  width: 10000px;
}
/* Alignment of block elements
 ========================================================================== */
/*
 * Float blocks
 * 1. Prevent content overflow on small devices
 */
.uk-float-left {
  float: left;
}
.uk-float-right {
  float: right;
}
/* 1 */
[class*='uk-float-'] {
  max-width: 100%;
}
/* Alignment of images and objects
 ========================================================================== */
/*
 * Alignment
 */
[class*='uk-align-'] {
  display: block;
  margin-bottom: 15px;
}
.uk-align-left {
  margin-right: 15px;
  float: left;
}
.uk-align-right {
  margin-left: 15px;
  float: right;
}
/* Tablet and bigger */
@media (min-width: 768px) {
  .uk-align-medium-left {
    margin-right: 15px;
    float: left;
  }
  .uk-align-medium-right {
    margin-left: 15px;
    float: right;
  }
}
.uk-align-center {
  margin-left: auto;
  margin-right: auto;
}
/* Vertical alignment
 ========================================================================== */
/*
 * Remove whitespace between child elements when using \`inline-block\`
 */
.uk-vertical-align {
  font-size: 0.001px;
}
/*
 *  The \`uk-vertical-align\` container needs a specific height
 */
.uk-vertical-align:before {
  content: '';
  display: inline-block;
  height: 100%;
  vertical-align: middle;
}
/*
 * Sub-object which can have any height
 * 1. Reset whitespace hack
 */
.uk-vertical-align-middle,
.uk-vertical-align-bottom {
  display: inline-block;
  max-width: 100%;
  /* 1 */
  font-size: 1rem;
}
.uk-vertical-align-middle {
  vertical-align: middle;
}
.uk-vertical-align-bottom {
  vertical-align: bottom;
}
/* Height
 ========================================================================== */
/*
 * More robust if padding and border are used
 */
[class*='uk-height'] {
  box-sizing: border-box;
}
/*
 * Useful to extend the \`html\` and \`body\` element to the full height of the page.
 */
.uk-height-1-1 {
  height: 100%;
}
/*
 * Useful to create image teasers
 */
.uk-height-viewport {
  height: 100vh;
  min-height: 600px;
}
/* Responsive objects
 * Note: Images are already responsive by default, see Base component
 ========================================================================== */
/*
 * 1. Corrects \`max-width\` and \`max-height\` behavior if padding and border are used
 */
.uk-responsive-width,
.uk-responsive-height {
  box-sizing: border-box;
}
/*
 * Responsiveness: Sets a maximum width relative to the parent and auto scales the height
 * \`important\` needed to override \`uk-img-preserve img\`
 */
.uk-responsive-width {
  max-width: 100% !important;
  height: auto;
}
/*
 * Responsiveness: Sets a maximum height relative to the parent and auto scales the width
 * Only works if the parent element has a fixed height.
 */
.uk-responsive-height {
  max-height: 100%;
  width: auto;
}
/* Margin
 ========================================================================== */
/*
 * Create a block with the same margin of a paragraph
 * Add margin if adjacent element
 */
.uk-margin {
  margin-bottom: 15px;
}
* + .uk-margin {
  margin-top: 15px;
}
.uk-margin-top {
  margin-top: 15px !important;
}
.uk-margin-bottom {
  margin-bottom: 15px !important;
}
.uk-margin-left {
  margin-left: 15px !important;
}
.uk-margin-right {
  margin-right: 15px !important;
}
/*
 * Larger margins
 */
.uk-margin-large {
  margin-bottom: 50px;
}
* + .uk-margin-large {
  margin-top: 50px;
}
.uk-margin-large-top {
  margin-top: 50px !important;
}
.uk-margin-large-bottom {
  margin-bottom: 50px !important;
}
.uk-margin-large-left {
  margin-left: 50px !important;
}
.uk-margin-large-right {
  margin-right: 50px !important;
}
/*
 * Smaller margins
 */
.uk-margin-small {
  margin-bottom: 5px;
}
* + .uk-margin-small {
  margin-top: 5px;
}
.uk-margin-small-top {
  margin-top: 5px !important;
}
.uk-margin-small-bottom {
  margin-bottom: 5px !important;
}
.uk-margin-small-left {
  margin-left: 5px !important;
}
.uk-margin-small-right {
  margin-right: 5px !important;
}
/*
 * Remove margins
 */
.uk-margin-remove {
  margin: 0 !important;
}
.uk-margin-top-remove {
  margin-top: 0 !important;
}
.uk-margin-bottom-remove {
  margin-bottom: 0 !important;
}
/* Padding
 ========================================================================== */
.uk-padding-remove {
  padding: 0 !important;
}
.uk-padding-top-remove {
  padding-top: 0 !important;
}
.uk-padding-bottom-remove {
  padding-bottom: 0 !important;
}
.uk-padding-vertical-remove {
  padding-top: 0 !important;
  padding-bottom: 0 !important;
}
/* Border
 ========================================================================== */
.uk-border-circle {
  border-radius: 50%;
}
.uk-border-rounded {
  border-radius: 5px;
}
/* Headings
 ========================================================================== */
.uk-heading-large {
  font-size: 36px;
  line-height: 42px;
}
/* Tablet and bigger */
@media (min-width: 768px) {
  .uk-heading-large {
    font-size: 52px;
    line-height: 64px;
  }
}
/* Link
 ========================================================================== */
/*
 * Let links appear in default text color
 */
.uk-link-muted,
.uk-link-muted a {
  color: #444;
}
.uk-link-muted:hover,
.uk-link-muted a:hover {
  color: #444;
}
/*
 * Reset link style
 */
.uk-link-reset,
.uk-link-reset a,
.uk-link-reset:hover,
.uk-link-reset a:hover,
.uk-link-reset:focus,
.uk-link-reset a:focus {
  color: inherit;
  text-decoration: none;
}
/* Scrollable
 ========================================================================== */
/*
 * Enable scrolling for preformatted text
 */
.uk-scrollable-text {
  height: 300px;
  overflow-y: scroll;
  -webkit-overflow-scrolling: touch;
  resize: both;
}
/*
 * Box with scrolling enabled
 */
.uk-scrollable-box {
  box-sizing: border-box;
  height: 170px;
  padding: 10px;
  border: 1px solid #ddd;
  overflow: auto;
  -webkit-overflow-scrolling: touch;
  resize: both;
}
.uk-scrollable-box > :last-child {
  margin-bottom: 0;
}
/* Overflow
 ========================================================================== */
.uk-overflow-hidden {
  overflow: hidden;
}
/*
 * Enable scrollbars if content is clipped
 */
.uk-overflow-container {
  overflow: auto;
  -webkit-overflow-scrolling: touch;
}
.uk-overflow-container > :last-child {
  margin-bottom: 0;
}
/* Position
 ========================================================================== */
.uk-position-absolute,
[class*='uk-position-top'],
[class*='uk-position-bottom'] {
  position: absolute !important;
}
/* Don't use \`width: 100%\` because it is wrong if the parent has padding. */
.uk-position-top {
  top: 0;
  left: 0;
  right: 0;
}
.uk-position-bottom {
  bottom: 0;
  left: 0;
  right: 0;
}
.uk-position-top-left {
  top: 0;
  left: 0;
}
.uk-position-top-right {
  top: 0;
  right: 0;
}
.uk-position-bottom-left {
  bottom: 0;
  left: 0;
}
.uk-position-bottom-right {
  bottom: 0;
  right: 0;
}
/*
 * Cover
 */
.uk-position-cover {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
}
/*
 * Relative
 */
.uk-position-relative {
  position: relative !important;
}
/*
 * Z-index
 */
.uk-position-z-index {
  z-index: 1;
}
/* Display
 ========================================================================== */
/*
 * Display
 * 1. Required if child is a responsive image
 */
.uk-display-block {
  display: block !important;
}
.uk-display-inline {
  display: inline !important;
}
.uk-display-inline-block {
  display: inline-block !important;
  /* 1 */
  max-width: 100%;
}
/*
 * Visibility
 * Avoids setting display to \`block\` so it works also with \`inline-block\` and \`table\`
 */
/* Desktop and bigger */
@media (min-width: 960px) {
  .uk-visible-small {
    display: none !important;
  }
  .uk-visible-medium {
    display: none !important;
  }
  .uk-hidden-large {
    display: none !important;
  }
}
/* Tablets portrait */
@media (min-width: 768px) and (max-width: 959px) {
  .uk-visible-small {
    display: none !important;
  }
  .uk-visible-large {
    display: none !important ;
  }
  .uk-hidden-medium {
    display: none !important;
  }
}
/* Phone landscape and smaller*/
@media (max-width: 767px) {
  .uk-visible-medium {
    display: none !important;
  }
  .uk-visible-large {
    display: none !important;
  }
  .uk-hidden-small {
    display: none !important;
  }
}
/* Remove from the flow and screen readers on any device */
.uk-hidden {
  display: none !important;
  visibility: hidden !important;
}
/* It's hidden, but still affects layout */
.uk-invisible {
  visibility: hidden !important;
}
/* Show on hover */
.uk-visible-hover:hover .uk-hidden,
.uk-visible-hover:hover .uk-invisible {
  display: block !important;
  visibility: visible !important;
}
.uk-visible-hover-inline:hover .uk-hidden,
.uk-visible-hover-inline:hover .uk-invisible {
  display: inline-block !important;
  visibility: visible !important;
}
/* Hide on touch */
.uk-touch .uk-hidden-touch,
.uk-notouch .uk-hidden-notouch {
  display: none !important;
}
/* ========================================================================
   Component: Flex
 ========================================================================== */
.uk-flex {
  display: -ms-flexbox;
  display: -webkit-flex;
  display: flex;
}
.uk-flex-inline {
  display: -ms-inline-flexbox;
  display: -webkit-inline-flex;
  display: inline-flex;
}
/*
 * Fixes initial flex-shrink value in IE10
 */
.uk-flex > *,
.uk-flex-inline > * {
  -ms-flex-negative: 1;
}
/* Alignment
 ========================================================================== */
/*
 * Vertical alignment
 * Default value is \`stretch\`
 */
.uk-flex-top {
  -ms-flex-align: start;
  -webkit-align-items: flex-start;
  align-items: flex-start;
}
.uk-flex-middle {
  -ms-flex-align: center;
  -webkit-align-items: center;
  align-items: center;
}
.uk-flex-bottom {
  -ms-flex-align: end;
  -webkit-align-items: flex-end;
  align-items: flex-end;
}
/*
 * Horizontal alignment
 * Default value is \`flex-start\`
 */
.uk-flex-center {
  -ms-flex-pack: center;
  -webkit-justify-content: center;
  justify-content: center;
}
.uk-flex-right {
  -ms-flex-pack: end;
  -webkit-justify-content: flex-end;
  justify-content: flex-end;
}
.uk-flex-space-between {
  -ms-flex-pack: justify;
  -webkit-justify-content: space-between;
  justify-content: space-between;
}
.uk-flex-space-around {
  -ms-flex-pack: distribute;
  -webkit-justify-content: space-around;
  justify-content: space-around;
}
/* Direction
 ========================================================================== */
.uk-flex-row-reverse {
  -ms-flex-direction: row-reverse;
  -webkit-flex-direction: row-reverse;
  flex-direction: row-reverse;
}
.uk-flex-column {
  -ms-flex-direction: column;
  -webkit-flex-direction: column;
  flex-direction: column;
}
.uk-flex-column-reverse {
  -ms-flex-direction: column-reverse;
  -webkit-flex-direction: column-reverse;
  flex-direction: column-reverse;
}
/* Wrap
 ========================================================================== */
.uk-flex-nowrap {
  -ms-flex-wrap: nowrap;
  -webkit-flex-wrap: nowrap;
  flex-wrap: nowrap;
}
.uk-flex-wrap {
  -ms-flex-wrap: wrap;
  -webkit-flex-wrap: wrap;
  flex-wrap: wrap;
}
.uk-flex-wrap-reverse {
  -ms-flex-wrap: wrap-reverse;
  -webkit-flex-wrap: wrap-reverse;
  flex-wrap: wrap-reverse;
}
/*
 * Horizontal alignment
 * Default value is \`stretch\`
 */
.uk-flex-wrap-top {
  -ms-flex-line-pack: start;
  -webkit-align-content: flex-start;
  align-content: flex-start;
}
.uk-flex-wrap-middle {
  -ms-flex-line-pack: center;
  -webkit-align-content: center;
  align-content: center;
}
.uk-flex-wrap-bottom {
  -ms-flex-line-pack: end;
  -webkit-align-content: flex-end;
  align-content: flex-end;
}
.uk-flex-wrap-space-between {
  -ms-flex-line-pack: justify;
  -webkit-align-content: space-between;
  align-content: space-between;
}
.uk-flex-wrap-space-around {
  -ms-flex-line-pack: distribute;
  -webkit-align-content: space-around;
  align-content: space-around;
}
/* Item ordering
 ========================================================================== */
/*
 * Default is 0
 */
.uk-flex-order-first {
  -ms-flex-order: -1;
  -webkit-order: -1;
  order: -1;
}
.uk-flex-order-last {
  -ms-flex-order: 99;
  -webkit-order: 99;
  order: 99;
}
/* Phone landscape and bigger */
@media (min-width: 480px) {
  .uk-flex-order-first-small {
    -ms-flex-order: -1;
    -webkit-order: -1;
    order: -1;
  }
  .uk-flex-order-last-small {
    -ms-flex-order: 99;
    -webkit-order: 99;
    order: 99;
  }
}
/* Tablet and bigger */
@media (min-width: 768px) {
  .uk-flex-order-first-medium {
    -ms-flex-order: -1;
    -webkit-order: -1;
    order: -1;
  }
  .uk-flex-order-last-medium {
    -ms-flex-order: 99;
    -webkit-order: 99;
    order: 99;
  }
}
/* Desktop and bigger */
@media (min-width: 960px) {
  .uk-flex-order-first-large {
    -ms-flex-order: -1;
    -webkit-order: -1;
    order: -1;
  }
  .uk-flex-order-last-large {
    -ms-flex-order: 99;
    -webkit-order: 99;
    order: 99;
  }
}
/* Large screen and bigger */
@media (min-width: 1220px) {
  .uk-flex-order-first-xlarge {
    -ms-flex-order: -1;
    -webkit-order: -1;
    order: -1;
  }
  .uk-flex-order-last-xlarge {
    -ms-flex-order: 99;
    -webkit-order: 99;
    order: 99;
  }
}
/* Item dimensions
 ========================================================================== */
/*
 * Initial: 0 1 auto
 * Content dimensions, but shrinks
 */
/*
 * No Flex: 0 0 auto
 * Content dimensions
 */
.uk-flex-item-none {
  -ms-flex: none;
  -webkit-flex: none;
  flex: none;
}
/*
 * Relative Flex: 1 1 auto
 * Space is allocated considering content
 * 1. Fixes flex-shrink value in IE10
 */
.uk-flex-item-auto {
  -ms-flex: auto;
  -webkit-flex: auto;
  flex: auto;
  /* 1 */
  -ms-flex-negative: 1;
}
/*
 * Absolute Flex: 1 1 0%
 * Space is allocated solely based on flex
 */
.uk-flex-item-1 {
  -ms-flex: 1;
  -webkit-flex: 1;
  flex: 1;
}
/* ========================================================================
   Component: Contrast
 ========================================================================== */
.uk-contrast {
  color: #fff;
  /* Active */
}
.uk-contrast a:not([class]),
.uk-contrast .uk-link {
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
}
.uk-contrast a:not([class]):hover,
.uk-contrast .uk-link:hover {
  color: #fff;
  text-decoration: underline;
}
.uk-contrast :not(pre) > code,
.uk-contrast :not(pre) > kbd,
.uk-contrast :not(pre) > samp {
  color: #fff;
}
.uk-contrast em {
  color: #fff;
}
.uk-contrast h1,
.uk-contrast h2,
.uk-contrast h3,
.uk-contrast h4,
.uk-contrast h5,
.uk-contrast h6 {
  color: #fff;
}
.uk-contrast hr {
  border-top-color: rgba(255, 255, 255, 0.2);
}
.uk-contrast .uk-nav li > a,
.uk-contrast .uk-nav li > a:hover {
  text-decoration: none;
}
.uk-contrast .uk-nav-side > li > a {
  color: #fff;
}
.uk-contrast .uk-nav-side > li > a:hover,
.uk-contrast .uk-nav-side > li > a:focus {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}
.uk-contrast .uk-nav-side > li.uk-active > a {
  background: #fff;
  color: #444;
}
.uk-contrast .uk-nav-side .uk-nav-header {
  color: #fff;
}
.uk-contrast .uk-nav-side .uk-nav-divider {
  border-top-color: rgba(255, 255, 255, 0.2);
}
.uk-contrast .uk-nav-side ul a {
  color: rgba(255, 255, 255, 0.7);
}
.uk-contrast .uk-nav-side ul a:hover {
  color: #fff;
}
.uk-contrast .uk-subnav > * > a {
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
}
.uk-contrast .uk-subnav > * > a:hover,
.uk-contrast .uk-subnav > * > a:focus {
  color: #fff;
  text-decoration: none;
}
.uk-contrast .uk-subnav > .uk-active > a {
  color: #fff;
}
.uk-contrast .uk-subnav-line > :nth-child(n+2):before {
  border-left-color: rgba(255, 255, 255, 0.2);
}
.uk-contrast .uk-subnav-pill > * > a:hover,
.uk-contrast .uk-subnav-pill > * > a:focus {
  background: rgba(255, 255, 255, 0.7);
  color: #444;
  text-decoration: none;
}
.uk-contrast .uk-subnav-pill > .uk-active > a {
  background: #fff;
  color: #444;
}
.uk-contrast .uk-tab {
  border-bottom-color: rgba(255, 255, 255, 0.2);
}
.uk-contrast .uk-tab > li > a {
  border-color: transparent;
  color: rgba(255, 255, 255, 0.7);
}
.uk-contrast .uk-tab > li > a:hover,
.uk-contrast .uk-tab > li > a:focus,
.uk-contrast .uk-tab > li.uk-open > a {
  border-color: rgba(255, 255, 255, 0.7);
  background: rgba(255, 255, 255, 0.7);
  color: #444;
  text-decoration: none;
}
.uk-contrast .uk-tab > li.uk-active > a {
  border-color: rgba(255, 255, 255, 0.2);
  border-bottom-color: transparent;
  background: #fff;
  color: #444;
}
.uk-contrast .uk-tab-center {
  border-bottom-color: rgba(255, 255, 255, 0.2);
}
.uk-contrast .uk-tab-grid:before {
  border-top-color: rgba(255, 255, 255, 0.2);
}
.uk-contrast .uk-list-line > li:nth-child(n+2) {
  border-top-color: rgba(255, 255, 255, 0.2);
}
.uk-contrast .uk-form select,
.uk-contrast .uk-form textarea,
.uk-contrast .uk-form input:not([type]),
.uk-contrast .uk-form input[type="text"],
.uk-contrast .uk-form input[type="password"],
.uk-contrast .uk-form input[type="datetime"],
.uk-contrast .uk-form input[type="datetime-local"],
.uk-contrast .uk-form input[type="date"],
.uk-contrast .uk-form input[type="month"],
.uk-contrast .uk-form input[type="time"],
.uk-contrast .uk-form input[type="week"],
.uk-contrast .uk-form input[type="number"],
.uk-contrast .uk-form input[type="email"],
.uk-contrast .uk-form input[type="url"],
.uk-contrast .uk-form input[type="search"],
.uk-contrast .uk-form input[type="tel"],
.uk-contrast .uk-form input[type="color"] {
  border-color: rgba(255, 255, 255, 0.8);
  background: rgba(255, 255, 255, 0.8);
  color: #444;
  background-clip: padding-box;
}
.uk-contrast .uk-form select:focus,
.uk-contrast .uk-form textarea:focus,
.uk-contrast .uk-form input:not([type]):focus,
.uk-contrast .uk-form input[type="text"]:focus,
.uk-contrast .uk-form input[type="password"]:focus,
.uk-contrast .uk-form input[type="datetime"]:focus,
.uk-contrast .uk-form input[type="datetime-local"]:focus,
.uk-contrast .uk-form input[type="date"]:focus,
.uk-contrast .uk-form input[type="month"]:focus,
.uk-contrast .uk-form input[type="time"]:focus,
.uk-contrast .uk-form input[type="week"]:focus,
.uk-contrast .uk-form input[type="number"]:focus,
.uk-contrast .uk-form input[type="email"]:focus,
.uk-contrast .uk-form input[type="url"]:focus,
.uk-contrast .uk-form input[type="search"]:focus,
.uk-contrast .uk-form input[type="tel"]:focus,
.uk-contrast .uk-form input[type="color"]:focus {
  border-color: #fff;
  background: #fff;
  color: #444;
}
.uk-contrast .uk-form :-ms-input-placeholder {
  color: rgba(68, 68, 68, 0.7) !important;
}
.uk-contrast .uk-form ::-moz-placeholder {
  color: rgba(68, 68, 68, 0.7);
}
.uk-contrast .uk-form ::-webkit-input-placeholder {
  color: rgba(68, 68, 68, 0.7);
}
.uk-contrast .uk-button {
  color: #444;
  background: #fff;
}
.uk-contrast .uk-button:hover,
.uk-contrast .uk-button:focus {
  background-color: rgba(255, 255, 255, 0.8);
  color: #444;
}
.uk-contrast .uk-button:active,
.uk-contrast .uk-button.uk-active {
  background-color: rgba(255, 255, 255, 0.7);
  color: #444;
}
.uk-contrast .uk-button-primary {
  background-color: #00a8e6;
  color: #fff;
}
.uk-contrast .uk-button-primary:hover,
.uk-contrast .uk-button-primary:focus {
  background-color: #35b3ee;
  color: #fff;
}
.uk-contrast .uk-button-primary:active,
.uk-contrast .uk-button-primary.uk-active {
  background-color: #0091ca;
  color: #fff;
}
.uk-contrast .uk-icon-hover {
  color: rgba(255, 255, 255, 0.7);
}
.uk-contrast .uk-icon-hover:hover {
  color: #fff;
}
.uk-contrast .uk-icon-button {
  background: #fff;
  color: #444;
}
.uk-contrast .uk-icon-button:hover,
.uk-contrast .uk-icon-button:focus {
  background-color: rgba(255, 255, 255, 0.8);
  color: #444;
}
.uk-contrast .uk-icon-button:active {
  background-color: rgba(255, 255, 255, 0.7);
  color: #444;
}
.uk-contrast .uk-text-muted {
  color: rgba(255, 255, 255, 0.6) !important;
}
.uk-contrast .uk-text-primary {
  color: #2d7091 !important;
}
/* ========================================================================
   Component: Print
 ========================================================================== */
@media print {
  *,
  *:before,
  *:after {
    background: transparent !important;
    color: black !important;
    box-shadow: none !important;
    text-shadow: none !important;
  }
  a,
  a:visited {
    text-decoration: underline;
  }
  pre,
  blockquote {
    border: 1px solid #999;
    page-break-inside: avoid;
  }
  thead {
    display: table-header-group;
  }
  tr,
  img {
    page-break-inside: avoid;
  }
  img {
    max-width: 100% !important;
  }
  @page {
    margin: 0.5cm;
  }
  p,
  h2,
  h3 {
    orphans: 3;
    widows: 3;
  }
  h2,
  h3 {
    page-break-after: avoid;
  }
}
`, "",{"version":3,"sources":["webpack://./../node_modules/uikit/dist/css/uikit.css"],"names":[],"mappings":"AAAA,8EAA8E;AAC9E;;6EAE6E;AAC7E;;;;EAIE;AACF;EACE,MAAM;EACN,uEAAuE;EACvE,MAAM;EACN,8BAA8B;EAC9B,0BAA0B;EAC1B,MAAM;EACN,gBAAgB;EAChB,WAAW;AACb;AACA;;EAEE;AACF;EACE,SAAS;AACX;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,uBAAuB;AACzB;AACA;;EAEE;AACF;;EAEE,UAAU;AACZ;AACA;;EAEE;AACF;;EAEE,WAAW;EACX,qBAAqB;EACrB,eAAe;AACjB;AACA;;EAEE,WAAW;EACX,0BAA0B;AAC5B;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,yBAAyB;AAC3B;AACA;;EAEE;AACF;;EAEE,iBAAiB;AACnB;AACA;;;EAGE;AACF;;;EAGE,MAAM;EACN,eAAe;EACf,MAAM;EACN,uCAAuC;EACvC,MAAM;EACN,WAAW;EACX,mBAAmB;AACrB;AACA;;EAEE;AACF;EACE,WAAW;AACb;AACA;;EAEE;AACF;EACE,gBAAgB;EAChB,WAAW;EACX,qBAAqB;AACvB;AACA;;;EAGE;AACF;EACE,gBAAgB;EAChB,WAAW;AACb;AACA;;EAEE;AACF;EACE,kBAAkB;AACpB;AACA;;EAEE;AACF;EACE,cAAc;AAChB;AACA;;EAEE;AACF;;EAEE,cAAc;EACd,cAAc;EACd,kBAAkB;EAClB,wBAAwB;AAC1B;AACA;EACE,WAAW;AACb;AACA;EACE,eAAe;AACjB;AACA;6EAC6E;AAC7E;;EAEE;AACF;;;;;;EAME,sBAAsB;AACxB;AACA;;;;EAIE;AACF;;;;;EAKE,MAAM;EACN,eAAe;EACf,YAAY;EACZ,MAAM;EACN,sBAAsB;AACxB;AACA;;EAEE;AACF;;;;;;EAME,eAAe;AACjB;AACA;;EAEE;AACF;EACE,SAAS;AACX;AACA;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;6EAC6E;AAC7E;;EAEE;AACF;;EAEE,SAAS;AACX;AACA;;EAEE;AACF;;;;;;;;;EASE,kBAAkB;AACpB;AACA;;;;;;;;;EASE,gBAAgB;AAClB;AACA;6EAC6E;AAC7E;;;;;;EAME,kBAAkB;EAClB,2DAA2D;EAC3D,mBAAmB;EACnB,WAAW;EACX,oBAAoB;AACtB;AACA;;EAEE;AACF;;;;;;EAME,gBAAgB;AAClB;AACA;;EAEE;AACF;;EAEE,eAAe;EACf,iBAAiB;AACnB;AACA;;EAEE,eAAe;EACf,iBAAiB;AACnB;AACA;;EAEE,eAAe;EACf,iBAAiB;AACnB;AACA;;EAEE,eAAe;EACf,iBAAiB;AACnB;AACA;;EAEE,eAAe;EACf,iBAAiB;AACnB;AACA;;EAEE,eAAe;EACf,iBAAiB;AACnB;AACA;6EAC6E;AAC7E;;EAEE,kBAAkB;AACpB;AACA;;EAEE;AACF;;;;EAIE,SAAS;AACX;AACA;6EAC6E;AAC7E;EACE,iBAAiB;AACnB;AACA;EACE,cAAc;AAChB;AACA;6EAC6E;AAC7E;;;EAGE;AACF;EACE,MAAM;EACN,uBAAuB;EACvB,SAAS;EACT,MAAM;EACN,cAAc;EACd,SAAS;EACT,0BAA0B;AAC5B;AACA;6EAC6E;AAC7E;EACE,kBAAkB;AACpB;AACA;6EAC6E;AAC7E;EACE,kBAAkB;EAClB,2BAA2B;EAC3B,eAAe;EACf,iBAAiB;EACjB,kBAAkB;AACpB;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,aAAa;EACb,mBAAmB;EACnB,4CAA4C;EAC5C,WAAW;EACX,gBAAgB;EAChB,WAAW;EACX,MAAM;EACN,cAAc;AAChB;AACA;6EAC6E;AAC7E;EACE,gBAAgB;EAChB,WAAW;EACX,iBAAiB;AACnB;AACA;EACE,gBAAgB;EAChB,WAAW;EACX,iBAAiB;AACnB;AACA;6EAC6E;AAC7E;;;;EAIE;AACF;;;;;;;;;;;EAWE,cAAc;AAChB;AACA;;EAEE;AACF;EACE,wBAAwB;AAC1B;AACA;;EAEE;AACF;EACE,aAAa;AACf;AACA;;;EAGE;AACF;;EAEE,aAAa;AACf;AACA;6EAC6E;AAC7E;EACE,SAAS;AACX;AACA;6EAC6E;AAC7E;EACE;IACE,mBAAmB;EACrB;AACF;AACA;;6EAE6E;AAC7E;;EAEE;AACF;EACE,oBAAoB;EACpB,qBAAqB;EACrB,aAAa;EACb,mBAAmB;EACnB,uBAAuB;EACvB,eAAe;EACf,MAAM;EACN,SAAS;EACT,UAAU;EACV,gBAAgB;AAClB;AACA;;;;EAIE;AACF;;EAEE,WAAW;EACX,cAAc;EACd,gBAAgB;AAClB;AACA;EACE,WAAW;AACb;AACA;;;;;EAKE;AACF;EACE,MAAM;EACN,cAAc;EACd,kBAAkB;EAClB,UAAU;EACV,MAAM;EACN,SAAS;EACT,MAAM;EACN,WAAW;AACb;AACA;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;6EAC6E;AAC7E;;EAEE;AACF,eAAe;AACf;EACE,kBAAkB;AACpB;AACA;EACE,kBAAkB;AACpB;AACA,aAAa;AACb;;;EAGE,gBAAgB;AAClB;AACA,4BAA4B;AAC5B;EACE,eAAe;EACf;IACE,kBAAkB;EACpB;EACA;IACE,kBAAkB;EACpB;EACA,aAAa;EACb;;;IAGE,gBAAgB;EAClB;AACF;AACA;;EAEE;AACF,eAAe;AACf;EACE,cAAc;AAChB;AACA;EACE,eAAe;AACjB;AACA,aAAa;AACb;;;EAGE,aAAa;AACf;AACA;;EAEE;AACF,eAAe;AACf;EACE,kBAAkB;AACpB;AACA;EACE,kBAAkB;AACpB;AACA,aAAa;AACb;;;EAGE,gBAAgB;AAClB;AACA;;EAEE;AACF,eAAe;AACf;EACE,kBAAkB;AACpB;AACA;EACE,kBAAkB;AACpB;AACA,aAAa;AACb;;;EAGE,gBAAgB;AAClB;AACA;;EAEE;AACF,4BAA4B;AAC5B;EACE,eAAe;EACf;IACE,kBAAkB;EACpB;EACA;IACE,kBAAkB;EACpB;EACA,aAAa;EACb;;;IAGE,gBAAgB;EAClB;AACF;AACA,wBAAwB;AACxB;EACE,eAAe;EACf;IACE,kBAAkB;EACpB;EACA;IACE,kBAAkB;EACpB;EACA,aAAa;EACb;;;IAGE,gBAAgB;EAClB;AACF;AACA;6EAC6E;AAC7E;;;;EAIE;AACF;EACE,kBAAkB;EAClB,mBAAmB;AACrB;AACA;EACE,kBAAkB;EAClB,mBAAmB;AACrB;AACA;;;;;;;;;EASE,2BAA2B;AAC7B;AACA,sBAAsB;AACtB;EACE;IACE,2BAA2B;EAC7B;AACF;AACA,uBAAuB;AACvB;EACE;IACE,2BAA2B;EAC7B;AACF;AACA,4BAA4B;AAC5B;EACE;;MAEI;EACJ;IACE,kBAAkB;IAClB,mBAAmB;EACrB;EACA;IACE,kBAAkB;IAClB,mBAAmB;EACrB;EACA;IACE,gBAAgB;IAChB,mBAAmB;EACrB;AACF;AACA;;EAEE;AACF;EACE,gBAAgB;EAChB,mBAAmB;EACnB,0BAA0B;AAC5B;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,oBAAoB;EACpB,qBAAqB;EACrB,aAAa;EACb,MAAM;EACN,mBAAmB;EACnB,uBAAuB;EACvB,eAAe;AACjB;AACA;EACE,MAAM;EACN,cAAc;EACd,kBAAkB;EAClB,UAAU;EACV,sBAAsB;EACtB,WAAW;AACb;AACA;6EAC6E;AAC7E;EACE,sBAAsB;EACtB,WAAW;AACb;AACA;EACE,UAAU;AACZ;AACA;EACE,cAAc;AAChB;AACA;EACE,UAAU;AACZ;AACA;EACE,UAAU;AACZ;AACA;EACE,cAAc;AAChB;AACA;EACE,UAAU;AACZ;AACA;EACE,WAAW;AACb;AACA,+BAA+B;AAC/B;EACE;IACE,WAAW;EACb;EACA;IACE,UAAU;EACZ;EACA;IACE,cAAc;EAChB;EACA;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;EACA;IACE,cAAc;EAChB;EACA;IACE,UAAU;EACZ;AACF;AACA,sBAAsB;AACtB;EACE;IACE,WAAW;EACb;EACA;IACE,UAAU;EACZ;EACA;IACE,cAAc;EAChB;EACA;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;EACA;IACE,cAAc;EAChB;EACA;IACE,UAAU;EACZ;AACF;AACA,uBAAuB;AACvB;EACE;IACE,WAAW;EACb;EACA;IACE,UAAU;EACZ;EACA;IACE,cAAc;EAChB;EACA;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;EACA;IACE,cAAc;EAChB;EACA;IACE,UAAU;EACZ;AACF;AACA,4BAA4B;AAC5B;EACE;IACE,WAAW;EACb;EACA;IACE,UAAU;EACZ;EACA;IACE,cAAc;EAChB;EACA;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;EACA;IACE,cAAc;EAChB;EACA;IACE,UAAU;EACZ;AACF;AACA;6EAC6E;AAC7E;EACE,sBAAsB;EACtB,WAAW;AACb;AACA;;EAEE;AACF,UAAU;AACV;EACE,WAAW;AACb;AACA,WAAW;AACX;;;;EAIE,UAAU;AACZ;AACA,WAAW;AACX;;EAEE,cAAc;AAChB;AACA;;EAEE,cAAc;AAChB;AACA,aAAa;AACb;EACE,UAAU;AACZ;AACA;EACE,UAAU;AACZ;AACA,WAAW;AACX;;EAEE,UAAU;AACZ;AACA;;EAEE,UAAU;AACZ;AACA;;EAEE,UAAU;AACZ;AACA;;EAEE,UAAU;AACZ;AACA,WAAW;AACX;EACE,cAAc;AAChB;AACA;EACE,cAAc;AAChB;AACA,WAAW;AACX;EACE,UAAU;AACZ;AACA;EACE,UAAU;AACZ;AACA;EACE,UAAU;AACZ;AACA;EACE,UAAU;AACZ;AACA,+BAA+B;AAC/B;EACE,UAAU;EACV;IACE,WAAW;EACb;EACA,WAAW;EACX;;;;IAIE,UAAU;EACZ;EACA,WAAW;EACX;;IAEE,cAAc;EAChB;EACA;;IAEE,cAAc;EAChB;EACA,aAAa;EACb;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;EACA,WAAW;EACX;;IAEE,UAAU;EACZ;EACA;;IAEE,UAAU;EACZ;EACA;;IAEE,UAAU;EACZ;EACA;;IAEE,UAAU;EACZ;EACA,WAAW;EACX;IACE,cAAc;EAChB;EACA;IACE,cAAc;EAChB;EACA,WAAW;EACX;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;AACF;AACA,sBAAsB;AACtB;EACE,UAAU;EACV;IACE,WAAW;EACb;EACA,WAAW;EACX;;;;IAIE,UAAU;EACZ;EACA,WAAW;EACX;;IAEE,cAAc;EAChB;EACA;;IAEE,cAAc;EAChB;EACA,aAAa;EACb;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;EACA,WAAW;EACX;;IAEE,UAAU;EACZ;EACA;;IAEE,UAAU;EACZ;EACA;;IAEE,UAAU;EACZ;EACA;;IAEE,UAAU;EACZ;EACA,WAAW;EACX;IACE,cAAc;EAChB;EACA;IACE,cAAc;EAChB;EACA,WAAW;EACX;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;AACF;AACA,uBAAuB;AACvB;EACE,UAAU;EACV;IACE,WAAW;EACb;EACA,WAAW;EACX;;;;IAIE,UAAU;EACZ;EACA,WAAW;EACX;;IAEE,cAAc;EAChB;EACA;;IAEE,cAAc;EAChB;EACA,aAAa;EACb;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;EACA,WAAW;EACX;;IAEE,UAAU;EACZ;EACA;;IAEE,UAAU;EACZ;EACA;;IAEE,UAAU;EACZ;EACA;;IAEE,UAAU;EACZ;EACA,WAAW;EACX;IACE,cAAc;EAChB;EACA;IACE,cAAc;EAChB;EACA,WAAW;EACX;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;AACF;AACA,4BAA4B;AAC5B;EACE,UAAU;EACV;IACE,WAAW;EACb;EACA,WAAW;EACX;;;;IAIE,UAAU;EACZ;EACA,WAAW;EACX;;IAEE,cAAc;EAChB;EACA;;IAEE,cAAc;EAChB;EACA,aAAa;EACb;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;EACA,WAAW;EACX;;IAEE,UAAU;EACZ;EACA;;IAEE,UAAU;EACZ;EACA;;IAEE,UAAU;EACZ;EACA;;IAEE,UAAU;EACZ;EACA,WAAW;EACX;IACE,cAAc;EAChB;EACA;IACE,cAAc;EAChB;EACA,WAAW;EACX;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;AACF;AACA;6EAC6E;AAC7E;;;EAGE;AACF,sBAAsB;AACtB;EACE;;IAEE,kBAAkB;EACpB;EACA;;MAEI;EACJ,WAAW;EACX;;;;IAIE,SAAS;EACX;EACA,WAAW;EACX;;IAEE,aAAa;EACf;EACA;;IAEE,aAAa;EACf;EACA,aAAa;EACb;IACE,SAAS;EACX;EACA;IACE,SAAS;EACX;EACA,WAAW;EACX;;IAEE,SAAS;EACX;EACA;;IAEE,SAAS;EACX;EACA;;IAEE,SAAS;EACX;EACA;;IAEE,SAAS;EACX;EACA,WAAW;EACX;IACE,aAAa;EACf;EACA;IACE,aAAa;EACf;EACA,WAAW;EACX;IACE,SAAS;EACX;EACA;IACE,SAAS;EACX;EACA;IACE,SAAS;EACX;EACA;IACE,SAAS;EACX;EACA;;MAEI;EACJ,WAAW;EACX;;;;IAIE,UAAU;EACZ;EACA,WAAW;EACX;;IAEE,cAAc;EAChB;EACA;;IAEE,cAAc;EAChB;EACA,aAAa;EACb;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;EACA,WAAW;EACX;;IAEE,UAAU;EACZ;EACA;;IAEE,UAAU;EACZ;EACA;;IAEE,UAAU;EACZ;EACA;;IAEE,UAAU;EACZ;EACA,WAAW;EACX;IACE,cAAc;EAChB;EACA;IACE,cAAc;EAChB;EACA,WAAW;EACX;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;AACF;AACA;;6EAE6E;AAC7E;;;EAGE;AACF;EACE,MAAM;EACN,cAAc;EACd,MAAM;EACN,kBAAkB;AACpB;AACA;;EAEE;AACF;;EAEE,qBAAqB;AACvB;AACA;;EAEE;AACF;;EAEE,WAAW;EACX,cAAc;AAChB;AACA;EACE,WAAW;AACb;AACA;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;6EAC6E;AAC7E;EACE,aAAa;EACb,mBAAmB;EACnB,eAAe;EACf,iBAAiB;EACjB,mBAAmB;EACnB,oBAAoB;EACpB,WAAW;AACb;AACA;6EAC6E;AAC7E;EACE,kBAAkB;EAClB,MAAM;EACN,QAAQ;EACR,UAAU;AACZ;AACA;6EAC6E;AAC7E;EACE,mBAAmB;AACrB;AACA;6EAC6E;AAC7E;EACE,aAAa;AACf;AACA;6EAC6E;AAC7E;EACE,aAAa;EACb,mBAAmB;EACnB,WAAW;AACb;AACA;EACE,WAAW;AACb;AACA;EACE,WAAW;AACb;AACA;EACE,SAAS;EACT,WAAW;AACb;AACA;EACE,iBAAiB;EACjB,kBAAkB;EAClB,mBAAmB;AACrB;AACA;;EAEE;AACF;EACE,eAAe;AACjB;AACA;;EAEE;AACF;EACE,yBAAyB;EACzB,cAAc;AAChB;AACA;EACE,cAAc;AAChB;AACA;EACE,cAAc;AAChB;AACA;;EAEE;AACF;EACE,sBAAsB;EACtB,WAAW;AACb;AACA;EACE,WAAW;AACb;AACA;EACE,WAAW;AACb;AACA;6EAC6E;AAC7E;EACE,aAAa;EACb,WAAW;AACb;AACA;EACE,mBAAmB;EACnB,WAAW;AACb;AACA;EACE,SAAS;EACT,WAAW;AACb;AACA;EACE,iBAAiB;EACjB,kBAAkB;EAClB,mBAAmB;AACrB;AACA;6EAC6E;AAC7E;EACE,oBAAoB;EACpB,6BAA6B;EAC7B,WAAW;AACb;AACA;6EAC6E;AAC7E;EACE,aAAa;AACf;AACA;EACE,SAAS;EACT,WAAW;AACb;AACA;6EAC6E;AAC7E;EACE,2BAA2B;AAC7B;AACA;EACE,WAAW;EACX,cAAc;EACd,kBAAkB;EAClB,UAAU;EACV,OAAO;EACP,QAAQ;EACR,0BAA0B;AAC5B;AACA,4BAA4B;AAC5B;EACE;IACE,2BAA2B;EAC7B;EACA;IACE,UAAU;EACZ;AACF;AACA;;6EAE6E;AAC7E;EACE,kBAAkB;EAClB,sBAAsB;EACtB,iBAAiB;EACjB,oBAAoB;AACtB;AACA,+BAA+B;AAC/B;EACE;IACE,iBAAiB;IACjB,oBAAoB;EACtB;AACF;AACA;;EAEE;AACF;;EAEE,WAAW;EACX,cAAc;AAChB;AACA;EACE,WAAW;AACb;AACA;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,iBAAiB;EACjB,oBAAoB;AACtB;AACA,uBAAuB;AACvB;EACE;IACE,iBAAiB;IACjB,oBAAoB;EACtB;AACF;AACA,uBAAuB;AACvB;EACE;IACE,kBAAkB;IAClB,qBAAqB;EACvB;AACF;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;;EAEE;AACF;EACE,mBAAmB;AACrB;AACA;;EAEE;AACF;EACE,mBAAmB;AACrB;AACA;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;;MAEM;AACN;;;;EAIE,cAAc;AAChB;AACA;;6EAE6E;AAC7E;;EAEE;AACF;;EAEE,WAAW;EACX,cAAc;AAChB;AACA;EACE,WAAW;AACb;AACA;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;6EAC6E;AAC7E;EACE,eAAe;EACf,iBAAiB;EACjB,mBAAmB;EACnB,oBAAoB;AACtB;AACA;EACE,cAAc;EACd,qBAAqB;AACvB;AACA;6EAC6E;AAC7E;EACE,eAAe;EACf,iBAAiB;EACjB,WAAW;AACb;AACA;6EAC6E;AAC7E;EACE,WAAW;EACX,eAAe;EACf,iBAAiB;EACjB,mBAAmB;AACrB;AACA;6EAC6E;AAC7E;EACE,mBAAmB;EACnB,kBAAkB;AACpB;AACA;EACE,gBAAgB;AAClB;AACA;;6EAE6E;AAC7E;6EAC6E;AAC7E;EACE,mBAAmB;AACrB;AACA;;EAEE;AACF;;EAEE,WAAW;EACX,cAAc;AAChB;AACA;EACE,WAAW;AACb;AACA;6EAC6E;AAC7E;EACE,kBAAkB;EAClB,WAAW;AACb;AACA;6EAC6E;AAC7E;EACE,iBAAiB;EACjB,eAAe;EACf,iBAAiB;AACnB;AACA;6EAC6E;AAC7E;EACE,iBAAiB;EACjB,eAAe;EACf,iBAAiB;EACjB,WAAW;AACb;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;6EAC6E;AAC7E;EACE,UAAU;EACV,gBAAgB;AAClB;AACA;EACE,kBAAkB;EAClB,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA,sBAAsB;AACtB;EACE;IACE,mBAAmB;EACrB;AACF;AACA;6EAC6E;AAC7E;;6EAE6E;AAC7E;;EAEE;AACF;EACE,4BAA4B;EAC5B,sBAAsB;EACtB,4BAA4B;AAC9B;AACA;;;;;;EAME;AACF,MAAM;AACN;EACE,gBAAgB;AAClB;AACA;EACE,MAAM;EACN,WAAW;EACX,YAAY;EACZ,eAAe;EACf,gBAAgB;EAChB,MAAM;EACN,eAAe;EACf,MAAM;EACN,kBAAkB;EAClB,SAAS;EACT,QAAQ;EACR,wCAAwC;EACxC,gCAAgC;AAClC;AACA;;EAEE;AACF;EACE,kBAAkB;EAClB,SAAS;EACT,QAAQ;EACR,wCAAwC;EACxC,gCAAgC;AAClC;AACA;;6EAE6E;AAC7E;;EAEE,SAAS;EACT,UAAU;EACV,gBAAgB;AAClB;AACA;;EAEE;AACF;EACE,cAAc;EACd,qBAAqB;AACvB;AACA;EACE,iBAAiB;AACnB;AACA;;EAEE;AACF;EACE,kBAAkB;AACpB;AACA;EACE,cAAc;AAChB;AACA;;EAEE;AACF;EACE,eAAe;EACf,iBAAiB;AACnB;AACA;6EAC6E;AAC7E;EACE,iBAAiB;EACjB,yBAAyB;EACzB,iBAAiB;EACjB,eAAe;AACjB;AACA;EACE,gBAAgB;AAClB;AACA;6EAC6E;AAC7E;EACE,gBAAgB;AAClB;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,uBAAuB;AACzB;AACA;6EAC6E;AAC7E;EACE,gBAAgB;EAChB,WAAW;EACX,mBAAmB;EACnB,YAAY;EACZ,wBAAwB;EACxB,kBAAkB;AACpB;AACA;EACE,gBAAgB;AAClB;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,WAAW;AACb;AACA;;;;EAIE;AACF;;EAEE,+BAA+B;EAC/B,WAAW;EACX,MAAM;EACN,aAAa;AACf;AACA,WAAW;AACX;EACE,mBAAmB;EACnB,WAAW;AACb;AACA;;EAEE;AACF;EACE,WAAW;AACb;AACA;;EAEE;AACF;EACE,0BAA0B;AAC5B;AACA;;EAEE;AACF;EACE,WAAW;AACb;AACA;EACE,WAAW;AACb;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,WAAW;AACb;AACA;;;;EAIE;AACF;;EAEE,mBAAmB;EACnB,WAAW;EACX,MAAM;EACN,aAAa;AACf;AACA;;EAEE;AACF;EACE,WAAW;AACb;AACA;;EAEE;AACF;EACE,0BAA0B;AAC5B;AACA;;EAEE;AACF;EACE,WAAW;AACb;AACA;EACE,WAAW;AACb;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,WAAW;AACb;AACA;;;;EAIE;AACF;;EAEE,mBAAmB;EACnB,WAAW;EACX,MAAM;EACN,aAAa;AACf;AACA;;EAEE;AACF;EACE,WAAW;AACb;AACA;;EAEE;AACF;EACE,0BAA0B;AAC5B;AACA;;EAEE;AACF;EACE,WAAW;AACb;AACA;EACE,WAAW;AACb;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,WAAW;EACX,kBAAkB;AACpB;AACA;;;;;EAKE;AACF;;;EAGE,mBAAmB;EACnB,WAAW;EACX,MAAM;EACN,aAAa;AACf;AACA;;;EAGE;AACF;EACE,mBAAmB;EACnB,WAAW;AACb;AACA;;EAEE;AACF;EACE,WAAW;AACb;AACA;;EAEE;AACF;EACE,6BAA6B;AAC/B;AACA;;;EAGE;AACF;EACE,WAAW;AACb;AACA;EACE,WAAW;AACb;AACA;;6EAE6E;AAC7E;EACE,gBAAgB;EAChB,WAAW;AACb;AACA;;EAEE;AACF;;EAEE,WAAW;EACX,cAAc;AAChB;AACA;EACE,WAAW;AACb;AACA;6EAC6E;AAC7E;EACE,SAAS;EACT,UAAU;EACV,gBAAgB;EAChB,WAAW;AACb;AACA;;EAEE;AACF;EACE,WAAW;EACX,MAAM;EACN,kBAAkB;AACpB;AACA;;;EAGE;AACF;EACE,cAAc;EACd,sBAAsB;EACtB,qBAAqB;EACrB,MAAM;EACN,YAAY;EACZ,eAAe;EACf,iBAAiB;EACjB,MAAM;EACN,WAAW;EACX,eAAe;EACf,2DAA2D;EAC3D,mBAAmB;AACrB;AACA,uBAAuB;AACvB;EACE,YAAY;AACd;AACA;;;;;EAKE;AACF;;;EAGE,yBAAyB;EACzB,WAAW;EACX,MAAM;EACN,aAAa;AACf;AACA,YAAY;AACZ;EACE,sBAAsB;EACtB,WAAW;AACb;AACA,WAAW;AACX;EACE,yBAAyB;EACzB,WAAW;AACb;AACA;6EAC6E;AAC7E;EACE,iBAAiB;AACnB;AACA;EACE,gBAAgB;EAChB,eAAe;EACf,iBAAiB;AACnB;AACA;6EAC6E;AAC7E;;EAEE;AACF;;;EAGE,sBAAsB;EACtB,cAAc;EACd,YAAY;EACZ,eAAe;EACf,WAAW;AACb;AACA;;EAEE;AACF;;;EAGE,WAAW;EACX,qBAAqB;EACrB,YAAY;EACZ,sBAAsB;AACxB;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,eAAe;AACjB;AACA;;EAEE;AACF;EACE,WAAW;AACb;AACA;EACE,WAAW;AACb;AACA;6EAC6E;AAC7E;EACE,eAAe;EACf,WAAW;EACX,qBAAqB;AACvB;AACA;;;EAGE;AACF;;EAEE,WAAW;EACX,qBAAqB;EACrB,MAAM;EACN,aAAa;AACf;AACA;6EAC6E;AAC7E;EACE,eAAe;EACf,WAAW;EACX,qBAAqB;AACvB;AACA;;;EAGE;AACF;;EAEE,WAAW;EACX,qBAAqB;EACrB,MAAM;EACN,aAAa;AACf;AACA;;EAEE;AACF;EACE,gBAAgB;EAChB,wBAAwB;EACxB,MAAM;EACN,sBAAsB;AACxB;AACA;EACE,gBAAgB;AAClB;AACA;6EAC6E;AAC7E;;;EAGE;AACF;EACE,WAAW;EACX,kBAAkB;EAClB,MAAM;EACN,cAAc;EACd,iBAAiB;EACjB,kBAAkB;AACpB;AACA;6EAC6E;AAC7E;EACE,YAAY;AACd;AACA;;6EAE6E;AAC7E;;;EAGE;AACF;EACE,oBAAoB;EACpB,qBAAqB;EACrB,aAAa;EACb,mBAAmB;EACnB,uBAAuB;EACvB,eAAe;EACf,MAAM;EACN,kBAAkB;EAClB,iBAAiB;EACjB,MAAM;EACN,UAAU;EACV,gBAAgB;AAClB;AACA;;;;EAIE;AACF;EACE,MAAM;EACN,cAAc;EACd,kBAAkB;EAClB,UAAU;EACV,MAAM;EACN,kBAAkB;EAClB,gBAAgB;EAChB,MAAM;EACN,kBAAkB;AACpB;AACA;;EAEE;AACF;;EAEE,WAAW;EACX,cAAc;EACd,gBAAgB;AAClB;AACA;EACE,WAAW;AACb;AACA;EACE,WAAW;AACb;AACA;6EAC6E;AAC7E;EACE,qBAAqB;EACrB,WAAW;AACb;AACA;;;EAGE;AACF;;EAEE,WAAW;EACX,qBAAqB;AACvB;AACA;;EAEE;AACF;EACE,WAAW;AACb;AACA;6EAC6E;AAC7E;EACE,WAAW;EACX,qBAAqB;EACrB,YAAY;EACZ,sBAAsB;AACxB;AACA;EACE,kBAAkB;EAClB,2BAA2B;AAC7B;AACA;6EAC6E;AAC7E;EACE,gBAAgB;AAClB;AACA;;;;EAIE;AACF;;EAEE,gBAAgB;EAChB,WAAW;EACX,qBAAqB;EACrB,MAAM;EACN,aAAa;AACf;AACA;;;EAGE;AACF;EACE,mBAAmB;EACnB,WAAW;AACb;AACA;6EAC6E;AAC7E;EACE,gBAAgB;EAChB,WAAW;EACX,qBAAqB;EACrB,YAAY;AACd;AACA;;6EAE6E;AAC7E;;;EAGE;AACF;EACE,MAAM;EACN,UAAU;EACV,gBAAgB;EAChB,MAAM;EACN,kBAAkB;AACpB;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,eAAe;EACf,mBAAmB;AACrB;AACA;;;EAGE,qBAAqB;AACvB;AACA;EACE,YAAY;EACZ,qBAAqB;EACrB,aAAa;AACf;AACA;;EAEE;AACF;EACE,WAAW;AACb;AACA;;6EAE6E;AAC7E;;;;EAIE;AACF;EACE,MAAM;EACN,UAAU;EACV,gBAAgB;EAChB,MAAM;EACN,kBAAkB;EAClB,MAAM;EACN,kBAAkB;AACpB;AACA;;;EAGE;AACF;;EAEE,WAAW;EACX,cAAc;AAChB;AACA;EACE,WAAW;AACb;AACA;6EAC6E;AAC7E;;;EAGE;AACF;EACE,qBAAqB;EACrB,MAAM;EACN,eAAe;EACf,MAAM;EACN,mBAAmB;AACrB;AACA;EACE,gBAAgB;AAClB;AACA;;;EAGE;AACF;;EAEE,qBAAqB;EACrB,eAAe;EACf,gBAAgB;EAChB,iBAAiB;EACjB,qBAAqB;EACrB,MAAM;EACN,uBAAuB;EACvB,MAAM;EACN,kBAAkB;AACpB;AACA;;EAEE;AACF;EACE,gBAAgB;EAChB,WAAW;AACb;AACA;;;;EAIE;AACF;;EAEE,yBAAyB;EACzB,WAAW;EACX,MAAM;EACN,aAAa;AACf;AACA,YAAY;AACZ;EACE,sBAAsB;EACtB,WAAW;AACb;AACA;;EAEE;AACF;EACE,mBAAmB;EACnB,WAAW;AACb;AACA;;EAEE;AACF;EACE,yBAAyB;EACzB,WAAW;AACb;AACA;6EAC6E;AAC7E;EACE,WAAW;AACb;AACA;EACE,YAAY;AACd;AACA;6EAC6E;AAC7E;EACE,gBAAgB;AAClB;AACA;EACE,iBAAiB;AACnB;AACA;;6EAE6E;AAC7E;EACE,SAAS;EACT,UAAU;EACV,gBAAgB;EAChB,6BAA6B;AAC/B;AACA;;EAEE;AACF;;EAEE,WAAW;EACX,cAAc;AAChB;AACA;EACE,WAAW;AACb;AACA;;;EAGE;AACF;EACE,mBAAmB;EACnB,WAAW;EACX,MAAM;EACN,kBAAkB;AACpB;AACA;EACE,cAAc;EACd,0BAA0B;EAC1B,6BAA6B;EAC7B,sBAAsB;EACtB,WAAW;EACX,qBAAqB;AACvB;AACA;EACE,gBAAgB;AAClB;AACA;;;;;EAKE;AACF;;;EAGE,qBAAqB;EACrB,mBAAmB;EACnB,WAAW;EACX,MAAM;EACN,aAAa;AACf;AACA;;;EAGE,kBAAkB;EAClB,mBAAmB;AACrB;AACA,WAAW;AACX;EACE,kBAAkB;EAClB,gCAAgC;EAChC,gBAAgB;EAChB,WAAW;AACb;AACA,aAAa;AACb;EACE,WAAW;EACX,YAAY;AACd;AACA;;;EAGE,gBAAgB;EAChB,yBAAyB;AAC3B;AACA;6EAC6E;AAC7E;EACE,YAAY;AACd;AACA;EACE,cAAc;EACd,iBAAiB;AACnB;AACA;6EAC6E;AAC7E;EACE,cAAc;EACd,eAAe;AACjB;AACA;;EAEE;AACF;EACE,qBAAqB;EACrB,wBAAwB;AAC1B;AACA;6EAC6E;AAC7E;EACE,6BAA6B;AAC/B;AACA;EACE,mBAAmB;EACnB,0BAA0B;AAC5B;AACA;;EAEE,WAAW;EACX,cAAc;AAChB;AACA;EACE,WAAW;AACb;AACA;;EAEE;AACF;EACE,kBAAkB;EAClB,UAAU;EACV,YAAY;EACZ,YAAY;AACd;AACA;EACE,kBAAkB;EAClB,WAAW;AACb;AACA;EACE,kBAAkB;AACpB;AACA;6EAC6E;AAC7E;EACE,0BAA0B;EAC1B,mBAAmB;AACrB;AACA;EACE,gBAAgB;EAChB,gBAAgB;AAClB;AACA;EACE,gBAAgB;EAChB,mBAAmB;EACnB,wBAAwB;EACxB,mBAAmB;AACrB;AACA;;;EAGE,gBAAgB;EAChB,eAAe;EACf,mBAAmB;EACnB,gBAAgB;AAClB;AACA;EACE,6BAA6B;EAC7B,yBAAyB;AAC3B;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,iBAAiB;EACjB,mBAAmB;EACnB,MAAM;EACN,kBAAkB;EAClB,UAAU;AACZ;AACA;EACE,cAAc;EACd,kBAAkB;EAClB,SAAS;EACT,QAAQ;EACR,YAAY;EACZ,0BAA0B;EAC1B,MAAM;EACN,WAAW;AACb;AACA;EACE,gBAAgB;AAClB;AACA;EACE,kBAAkB;AACpB;AACA;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;EACE,SAAS;EACT,YAAY;AACd;AACA;6EAC6E;AAC7E,sBAAsB;AACtB;EACE;;IAEE,mBAAmB;EACrB;EACA;;IAEE,gBAAgB;IAChB,WAAW;EACb;EACA;;IAEE,gBAAgB;IAChB,mBAAmB;EACrB;EACA;;IAEE,cAAc;IACd,eAAe;EACjB;EACA;;IAEE,kBAAkB;EACpB;EACA;;MAEI;EACJ;IACE,4BAA4B;EAC9B;EACA;IACE,kBAAkB;EACpB;EACA;IACE,wBAAwB;IACxB,qBAAqB;EACvB;EACA;;IAEE,gBAAgB;IAChB,iBAAiB;IACjB,mBAAmB;IACnB,mBAAmB;EACrB;EACA;IACE,+BAA+B;EACjC;EACA;;MAEI;EACJ;IACE,2BAA2B;EAC7B;EACA;IACE,iBAAiB;EACnB;EACA;IACE,wBAAwB;IACxB,oBAAoB;EACtB;EACA;;IAEE,gBAAgB;IAChB,gBAAgB;IAChB,mBAAmB;IACnB,kBAAkB;EACpB;EACA;IACE,8BAA8B;EAChC;AACF;AACA;;6EAE6E;AAC7E;;;EAGE;AACF;EACE,oBAAoB;EACpB,qBAAqB;EACrB,aAAa;EACb,mBAAmB;EACnB,uBAAuB;EACvB,eAAe;EACf,MAAM;EACN,kBAAkB;EAClB,iBAAiB;EACjB,MAAM;EACN,UAAU;EACV,gBAAgB;AAClB;AACA;;;EAGE;AACF;EACE,MAAM;EACN,cAAc;EACd,kBAAkB;EAClB,UAAU;EACV,MAAM;EACN,kBAAkB;EAClB,gBAAgB;AAClB;AACA;;EAEE;AACF;;EAEE,WAAW;EACX,cAAc;EACd,gBAAgB;AAClB;AACA;EACE,WAAW;AACb;AACA;EACE,WAAW;AACb;AACA;6EAC6E;AAC7E;EACE,cAAc;EACd,gBAAgB;AAClB;AACA;EACE,YAAY;EACZ,wCAAwC;EACxC,gCAAgC;AAClC;AACA;;EAEE;AACF;;EAEE,UAAU;AACZ;AACA;;EAEE;AACF;EACE,UAAU;AACZ;AACA;;6EAE6E;AAC7E;EACE,UAAU;EACV,gBAAgB;AAClB;AACA;;EAEE;AACF;;EAEE,WAAW;EACX,cAAc;AAChB;AACA;EACE,WAAW;AACb;AACA;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;;EAEE;AACF;EACE,SAAS;EACT,kBAAkB;EAClB,gBAAgB;AAClB;AACA;6EAC6E;AAC7E;EACE,eAAe;EACf,gBAAgB;EAChB,0BAA0B;AAC5B;AACA;6EAC6E;AAC7E;EACE,gBAAgB;AAClB;AACA;EACE,mBAAmB;AACrB;AACA;6EAC6E;AAC7E;EACE,gBAAgB;AAClB;AACA;;6EAE6E;AAC7E;6EAC6E;AAC7E,sBAAsB;AACtB;EACE;IACE,gBAAgB;EAClB;EACA;IACE,YAAY;IACZ,WAAW;IACX,WAAW;IACX,gBAAgB;IAChB,uBAAuB;IACvB,mBAAmB;EACrB;EACA;IACE,kBAAkB;EACpB;AACF;AACA;6EAC6E;AAC7E;EACE,mBAAmB;AACrB;AACA;EACE,eAAe;EACf,gBAAgB;EAChB,0BAA0B;AAC5B;AACA;EACE,WAAW;AACb;AACA;;6EAE6E;AAC7E;;;;EAIE;AACF;EACE,MAAM;EACN,yBAAyB;EACzB,iBAAiB;EACjB,MAAM;EACN,WAAW;EACX,MAAM;EACN,mBAAmB;AACrB;AACA;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;EACE,mBAAmB;AACrB;AACA;EACE,sBAAsB;AACxB;AACA;;EAEE;AACF;;EAEE,eAAe;EACf,kBAAkB;AACpB;AACA;EACE,gBAAgB;EAChB,WAAW;AACb;AACA;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;6EAC6E;AAC7E;;EAEE,iCAAiC;AACnC;AACA;6EAC6E;AAC7E;EACE,mBAAmB;AACrB;AACA;6EAC6E;AAC7E;EACE,gBAAgB;AAClB;AACA;6EAC6E;AAC7E;EACE,gBAAgB;AAClB;AACA;;6EAE6E;AAC7E;;;;;;;;;EASE;AACF;;;EAGE,MAAM;EACN,sBAAsB;EACtB,MAAM;EACN,SAAS;EACT,MAAM;EACN,gBAAgB;EAChB,MAAM;EACN,aAAa;EACb,cAAc;AAChB;AACA;;EAEE;AACF;EACE,oBAAoB;AACtB;AACA;;;;EAIE;AACF;EACE,MAAM;EACN,aAAa;EACb,MAAM;EACN,iBAAiB;AACnB;AACA;;EAEE;AACF;EACE,SAAS;EACT,UAAU;AACZ;AACA;;EAEE;AACF;;EAEE,UAAU;AACZ;AACA;;EAEE;AACF;;EAEE,eAAe;AACjB;AACA;;EAEE;AACF;;;;;;;;;;EAUE,wBAAwB;AAC1B;AACA;;EAEE;AACF;;EAEE,wBAAwB;AAC1B;AACA;;;;EAIE;AACF;;EAEE,YAAY;AACd;AACA;;EAEE;AACF;EACE,YAAY;EACZ,SAAS;EACT,UAAU;AACZ;AACA;;;EAGE;AACF;EACE,MAAM;EACN,cAAc;EACd,MAAM;EACN,mBAAmB;AACrB;AACA;;EAEE;AACF;EACE,UAAU;AACZ;AACA;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;;EAEE;AACF;;EAEE,sBAAsB;AACxB;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;;;;;;;EAOE;AACF;;;;;;;;;;;;;;;;;EAiBE,MAAM;EACN,YAAY;EACZ,MAAM;EACN,eAAe;EACf,MAAM;EACN,gBAAgB;EAChB,MAAM;EACN,sBAAsB;EACtB,gBAAgB;EAChB,WAAW;EACX,mCAAmC;EACnC,2EAA2E;EAC3E,2BAA2B;EAC3B,mEAAmE;AACrE;AACA;;;;;;;;;;;;;;;;;EAiBE,qBAAqB;EACrB,UAAU;EACV,mBAAmB;EACnB,WAAW;AACb;AACA;;;;;;;;;;;;;;;;;EAiBE,kBAAkB;EAClB,yBAAyB;EACzB,WAAW;AACb;AACA;;EAEE;AACF;EACE,sBAAsB;AACxB;AACA;EACE,WAAW;AACb;AACA;EACE,WAAW;AACb;AACA;EACE,sBAAsB;AACxB;AACA;EACE,WAAW;AACb;AACA;EACE,WAAW;AACb;AACA;;;;;;;;EAQE;AACF;EACE,MAAM;EACN,WAAW;EACX,MAAM;EACN,SAAS;EACT,MAAM;EACN,UAAU;EACV,MAAM;EACN,oBAAoB;EACpB,MAAM;EACN,eAAe;EACf,iBAAiB;AACnB;AACA;;EAEE;AACF;EACE,WAAW;EACX,cAAc;EACd,6BAA6B;EAC7B,MAAM;EACN,WAAW;AACb;AACA;;6EAE6E;AAC7E;;;;EAIE,YAAY;EACZ,gBAAgB;EAChB,eAAe;AACjB;AACA;;;;EAIE,YAAY;EACZ,gBAAgB;EAChB,eAAe;AACjB;AACA;;6EAE6E;AAC7E;;;EAGE,YAAY;AACd;AACA;;6EAE6E;AAC7E;;EAEE;AACF;EACE,gCAAgC;EAChC,8BAA8B;EAC9B,yBAAyB;AAC3B;AACA;;EAEE;AACF;EACE,gCAAgC;EAChC,8BAA8B;EAC9B,yBAAyB;AAC3B;AACA;;6EAE6E;AAC7E;;EAEE;AACF;EACE,oCAAoC;EACpC,+BAA+B;EAC/B,2BAA2B;AAC7B;AACA;EACE,6BAA6B;AAC/B;AACA;6EAC6E;AAC7E;;;EAGE;AACF;EACE,WAAW;AACb;AACA;EACE,WAAW;AACb;AACA;EACE,YAAY;AACd;AACA;EACE,YAAY;AACd;AACA;EACE,YAAY;AACd;AACA;;6EAE6E;AAC7E;;;EAGE;AACF;;EAEE,WAAW;EACX,cAAc;AAChB;AACA;EACE,WAAW;AACb;AACA;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;;6EAE6E;AAC7E;EACE,qBAAqB;EACrB,kBAAkB;AACpB;AACA;EACE,iBAAiB;AACnB;AACA;;6EAE6E;AAC7E;;EAEE;AACF;EACE,aAAa;AACf;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE;AACF;EACE,aAAa;AACf;AACA;;6EAE6E;AAC7E;EACE,cAAc;EACd,kBAAkB;EAClB,iBAAiB;AACnB;AACA;;6EAE6E;AAC7E,gCAAgC;AAChC;EACE,kCAAkC;EAClC;IACE,cAAc;IACd,kBAAkB;IAClB,iBAAiB;EACnB;AACF;AACA,uBAAuB;AACvB;EACE;IACE,YAAY;IACZ,eAAe;IACf,WAAW;EACb;EACA;IACE,kBAAkB;EACpB;EACA,qFAAqF;EACrF;IACE,gBAAgB;EAClB;AACF;AACA;6EAC6E;AAC7E;;;;EAIE;AACF;EACE,MAAM;EACN,qBAAqB;EACrB,MAAM;EACN,kBAAkB;EAClB,MAAM;EACN,eAAe;AACjB;AACA;;EAEE;AACF;EACE,kBAAkB;EAClB,QAAQ;EACR,WAAW;EACX,gBAAgB;EAChB,eAAe;EACf,WAAW;EACX,kBAAkB;EAClB,MAAM;EACN,oBAAoB;AACtB;AACA;EACE,6BAA6B;AAC/B;AACA;;EAEE;AACF;EACE,QAAQ;AACV;AACA;EACE,8BAA8B;AAChC;AACA;;6EAE6E;AAC7E;;EAEE;AACF;EACE,SAAS;EACT,UAAU;AACZ;AACA;;;;;;;;;;;;EAYE;AACF;EACE,MAAM;EACN,wBAAwB;EACxB,MAAM;EACN,SAAS;EACT,MAAM;EACN,YAAY;EACZ,MAAM;EACN,iBAAiB;EACjB,MAAM;EACN,aAAa;EACb,WAAW;EACX,MAAM;EACN,oBAAoB;EACpB,MAAM;EACN,qBAAqB;EACrB,sBAAsB;EACtB,eAAe;EACf,gBAAgB;EAChB,sBAAsB;EACtB,MAAM;EACN,iBAAiB;EACjB,MAAM;EACN,gBAAgB;EAChB,OAAO;EACP,eAAe;EACf,OAAO;EACP,qBAAqB;EACrB,kBAAkB;AACpB;AACA;EACE,eAAe;AACjB;AACA;;;;;EAKE;AACF;;EAEE,yBAAyB;EACzB,WAAW;EACX,MAAM;EACN,aAAa;EACb,MAAM;EACN,qBAAqB;AACvB;AACA,WAAW;AACX;;EAEE,sBAAsB;EACtB,WAAW;AACb;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,yBAAyB;EACzB,WAAW;AACb;AACA,UAAU;AACV;;EAEE,yBAAyB;EACzB,WAAW;AACb;AACA,WAAW;AACX;;EAEE,yBAAyB;EACzB,WAAW;AACb;AACA;;EAEE;AACF;EACE,yBAAyB;EACzB,WAAW;AACb;AACA,UAAU;AACV;;EAEE,yBAAyB;EACzB,WAAW;AACb;AACA,WAAW;AACX;;EAEE,yBAAyB;EACzB,WAAW;AACb;AACA;;EAEE;AACF;EACE,yBAAyB;EACzB,WAAW;AACb;AACA,UAAU;AACV;;EAEE,yBAAyB;EACzB,WAAW;AACb;AACA,WAAW;AACX;;EAEE,yBAAyB;EACzB,WAAW;AACb;AACA;;6EAE6E;AAC7E,+BAA+B;AAC/B;EACE,yBAAyB;EACzB,WAAW;AACb;AACA;6EAC6E;AAC7E,UAAU;AACV;;;;;;EAME,yBAAyB;EACzB,gBAAgB;AAClB;AACA,UAAU;AACV;EACE,WAAW;AACb;AACA;;;;EAIE,WAAW;EACX,0BAA0B;AAC5B;AACA;EACE,WAAW;AACb;AACA,UAAU;AACV;EACE,mBAAmB;AACrB;AACA;6EAC6E;AAC7E;EACE,gBAAgB;EAChB,cAAc;EACd,iBAAiB;EACjB,eAAe;AACjB;AACA;EACE,gBAAgB;EAChB,eAAe;EACf,iBAAiB;EACjB,eAAe;AACjB;AACA;EACE,gBAAgB;EAChB,eAAe;EACf,iBAAiB;EACjB,eAAe;AACjB;AACA;6EAC6E;AAC7E;;;;;;EAME;AACF;EACE,MAAM;EACN,qBAAqB;EACrB,sBAAsB;EACtB,MAAM;EACN,kBAAkB;EAClB,MAAM;EACN,kBAAkB;EAClB,MAAM;EACN,mBAAmB;AACrB;AACA;EACE,qBAAqB;AACvB;AACA,MAAM;AACN;EACE,mBAAmB;AACrB;AACA;6EAC6E;AAC7E;;;EAGE;AACF;EACE,MAAM;EACN,qBAAqB;EACrB,sBAAsB;EACtB,MAAM;EACN,kBAAkB;AACpB;AACA;;6EAE6E;AAC7E;EACE,0BAA0B;EAC1B,gLAAmL;EACnL,mBAAmB;EACnB,kBAAkB;AACpB;AACA;;;;;;EAME;AACF;EACE,wBAAwB;EACxB,MAAM;EACN,qBAAqB;EACrB,MAAM;EACN,mBAAmB;EACnB,kBAAkB;EAClB,MAAM;EACN,cAAc;EACd,MAAM;EACN,mCAAmC;EACnC,kCAAkC;AACpC;AACA,MAAM;AACN;;;EAGE,qBAAqB;AACvB;AACA;6EAC6E;AAC7E;EACE,eAAe;EACf,oBAAoB;AACtB;AACA;EACE,eAAe;EACf,oBAAoB;AACtB;AACA;EACE,eAAe;EACf,oBAAoB;AACtB;AACA;6EAC6E;AAC7E;EACE,UAAU;EACV,kBAAkB;AACpB;AACA;6EAC6E;AAC7E;EACE,qBAAqB;EACrB,+CAA+C;EAC/C,uCAAuC;AACzC;AACA;6EAC6E;AAC7E;EACE,WAAW;AACb;AACA;;EAEE;AACF;EACE,WAAW;AACb;AACA;6EAC6E;AAC7E;EACE,sBAAsB;EACtB,qBAAqB;EACrB,WAAW;EACX,YAAY;EACZ,mBAAmB;EACnB,gBAAgB;EAChB,iBAAiB;EACjB,WAAW;EACX,eAAe;EACf,kBAAkB;AACpB;AACA;;;;EAIE;AACF;;EAEE,yBAAyB;EACzB,WAAW;EACX,MAAM;EACN,aAAa;AACf;AACA,WAAW;AACX;EACE,sBAAsB;EACtB,WAAW;AACb;AACA;6EAC6E;AAC7E;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;;EAGE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;;EAGE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;;EAGE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;;EAGE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;;;EAIE,gBAAgB;AAClB;AACA;;;EAGE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;;EAGE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;;EAGE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;;;;EAKE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;;EAGE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;6EAE6E;AAC7E;;EAEE;AACF;EACE,SAAS;EACT,UAAU;AACZ;AACA;;;;;;;;;EASE;AACF;EACE,MAAM;EACN,wBAAwB;EACxB,MAAM;EACN,SAAS;EACT,MAAM;EACN,YAAY;EACZ,MAAM;EACN,iBAAiB;EACjB,MAAM;EACN,aAAa;EACb,cAAc;EACd,MAAM;EACN,oBAAoB;EACpB,OAAO;EACP,UAAU;EACV,uBAAuB;EACvB,MAAM;EACN,qBAAqB;EACrB,uBAAuB;EACvB,WAAW;EACX,iBAAiB;EACjB,kBAAkB;EAClB,sBAAsB;EACtB,YAAY;AACd;AACA,SAAS;AACT;EACE,cAAc;EACd,gBAAgB;EAChB,wBAAwB;AAC1B;AACA;;;;;EAKE;AACF;;EAEE,YAAY;EACZ,MAAM;EACN,aAAa;EACb,MAAM;EACN,cAAc;EACd,qBAAqB;EACrB,eAAe;AACjB;AACA;6EAC6E;AAC7E;EACE,YAAY;EACZ,kBAAkB;EAClB,gBAAgB;EAChB,UAAU;AACZ;AACA,UAAU;AACV;;EAEE,UAAU;AACZ;AACA,SAAS;AACT;EACE,YAAY;AACd;AACA;;EAEE,YAAY;AACd;AACA;;6EAE6E;AAC7E;EACE,qBAAqB;EACrB,cAAc;EACd,mBAAmB;EACnB,eAAe;EACf,iBAAiB;EACjB,iBAAiB;EACjB,WAAW;EACX,kBAAkB;EAClB,sBAAsB;EACtB,oBAAoB;AACtB;AACA;;EAEE;AACF;EACE,WAAW;AACb;AACA;6EAC6E;AAC7E;EACE,sBAAsB;EACtB,eAAe;EACf,oBAAoB;EACpB,eAAe;EACf,iBAAiB;AACnB;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,yBAAyB;AAC3B;AACA;;EAEE;AACF;EACE,yBAAyB;AAC3B;AACA;;EAEE;AACF;EACE,yBAAyB;AAC3B;AACA;;6EAE6E;AAC7E;EACE,mBAAmB;EACnB,aAAa;EACb,mBAAmB;EACnB,cAAc;AAChB;AACA;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;;EAEE;AACF;;;;;;EAME,cAAc;AAChB;AACA;6EAC6E;AAC7E;EACE,YAAY;AACd;AACA;;EAEE;AACF;EACE,aAAa;AACf;AACA;6EAC6E;AAC7E;EACE,mBAAmB;EACnB,cAAc;AAChB;AACA;6EAC6E;AAC7E;EACE,mBAAmB;EACnB,cAAc;AAChB;AACA;6EAC6E;AAC7E;EACE,mBAAmB;EACnB,cAAc;AAChB;AACA;6EAC6E;AAC7E;EACE,aAAa;AACf;AACA;EACE,uBAAuB;AACzB;AACA;;6EAE6E;AAC7E;;;;;;EAME;AACF;EACE,MAAM;EACN,qBAAqB;EACrB,MAAM;EACN,eAAe;EACf,MAAM;EACN,sBAAsB;EACtB,MAAM;EACN,SAAS;EACT,MAAM;EACN,YAAY;EACZ,sBAAsB;EACtB,gBAAgB;AAClB;AACA;;;;;EAKE;AACF;;EAEE,qBAAqB;EACrB,sBAAsB;EACtB,MAAM;EACN,qBAAqB;EACrB,MAAM;EACN,aAAa;AACf;AACA;6EAC6E;AAC7E;EACE,gBAAgB;EAChB,kBAAkB;EAClB,WAAW;AACb;AACA;6EAC6E;AAC7E;EACE,YAAY;AACd;AACA;EACE,YAAY;AACd;AACA;EACE,YAAY;AACd;AACA;EACE,YAAY;AACd;AACA;;EAEE,WAAW;AACb;AACA;;6EAE6E;AAC7E;;;;;;;;EAQE;AACF;EACE,MAAM;EACN,qBAAqB;EACrB,MAAM;EACN,kBAAkB;EAClB,MAAM;EACN,eAAe;EACf,MAAM;EACN,sBAAsB;EACtB,MAAM;EACN,gBAAgB;EAChB,MAAM;EACN,gCAAgC;EAChC,MAAM;EACN,SAAS;AACX;AACA,iBAAiB;AACjB;EACE,2EAA2E;AAC7E;AACA;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;6EAC6E;AAC7E;;;EAGE;AACF;EACE,MAAM;EACN,kBAAkB;EAClB,MAAM;EACN,SAAS;EACT,OAAO;EACP,QAAQ;EACR,MAAM;EACN,aAAa;EACb,WAAW;AACb;AACA;;EAEE;AACF;;EAEE,gBAAgB;AAClB;AACA;;EAEE;AACF;;;;;;EAME,cAAc;AAChB;AACA;EACE,cAAc;EACd,0BAA0B;AAC5B;AACA;EACE,cAAc;AAChB;AACA;6EAC6E;AAC7E;EACE,UAAU;AACZ;AACA;EACE,UAAU;AACZ;AACA;6EAC6E;AAC7E;EACE,8BAA8B;AAChC;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,UAAU;AACZ;AACA;6EAC6E;AAC7E;EACE,YAAY;AACd;AACA;EACE,SAAS;AACX;AACA;EACE,WAAW;AACb;AACA;EACE,UAAU;AACZ;AACA;6EAC6E;AAC7E;EACE,gBAAgB;EAChB,kBAAkB;EAClB,QAAQ;EACR,SAAS;EACT,WAAW;EACX,YAAY;EACZ,iBAAiB;EACjB,kBAAkB;EAClB,eAAe;EACf,cAAc;EACd,wBAAwB;EACxB,kBAAkB;EAClB,WAAW;AACb;AACA;6EAC6E;AAC7E;;;;;;EAME,yBAAyB;EACzB,oCAAoC;EACpC,+CAA+C;AACjD;AACA;;;;EAIE,yBAAyB;AAC3B;AACA;;EAEE;AACF;EACE,YAAY;AACd;AACA;;;EAGE,UAAU;AACZ;AACA;;EAEE;AACF;EACE,2BAA2B;EAC3B,mBAAmB;AACrB;AACA;;;EAGE,6BAA6B;EAC7B,qBAAqB;AACvB;AACA;;EAEE;AACF;EACE,wCAAwC;EACxC,gCAAgC;AAClC;AACA;;;EAGE,0CAA0C;EAC1C,kCAAkC;AACpC;AACA;;EAEE;AACF;EACE,+BAA+B;EAC/B,uBAAuB;AACzB;AACA;;;EAGE,6BAA6B;EAC7B,qBAAqB;AACvB;AACA;;EAEE;AACF;EACE,UAAU;AACZ;AACA,QAAQ;AACR;EACE,oCAAoC;EACpC,4BAA4B;AAC9B;AACA,WAAW;AACX;EACE,mCAAmC;EACnC,2BAA2B;AAC7B;AACA,SAAS;AACT;EACE,oCAAoC;EACpC,4BAA4B;AAC9B;AACA,UAAU;AACV;EACE,mCAAmC;EACnC,2BAA2B;AAC7B;AACA,UAAU;AACV;;;EAGE,UAAU;EACV,8CAA8C;EAC9C,sCAAsC;AACxC;AACA;;6EAE6E;AAC7E;;;;EAIE;AACF;EACE,MAAM;EACN,kBAAkB;EAClB,MAAM;EACN,SAAS;EACT,OAAO;EACP,QAAQ;EACR,MAAM;EACN,8BAA8B;EAC9B,MAAM;EACN,UAAU;EACV,wCAAwC;EACxC,gCAAgC;EAChC,uCAAuC;AACzC;AACA;;;;EAIE;AACF;;;;EAIE,UAAU;AACZ;AACA;;EAEE;AACF;EACE,gBAAgB;EAChB,kBAAkB;EAClB,QAAQ;EACR,SAAS;EACT,WAAW;EACX,YAAY;EACZ,iBAAiB;EACjB,kBAAkB;EAClB,eAAe;EACf,cAAc;EACd,wBAAwB;EACxB,kBAAkB;EAClB,WAAW;AACb;AACA;;6EAE6E;AAC7E;;;EAGE;AACF;EACE,kBAAkB;AACpB;AACA;;EAEE;AACF;EACE,WAAW;EACX,qBAAqB;EACrB,YAAY;EACZ,sBAAsB;AACxB;AACA;;;;;EAKE;AACF;EACE,MAAM;EACN,qBAAqB;EACrB,sBAAsB;EACtB,WAAW;EACX,sBAAsB;EACtB,MAAM;EACN,eAAe;EACf,MAAM;EACN,kBAAkB;EAClB,MAAM;EACN,eAAe;EACf,WAAW;AACb;AACA;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;;EAEE;AACF;;EAEE,cAAc;AAChB;AACA;;6EAE6E;AAC7E;;;;EAIE;AACF;EACE,MAAM;EACN,kBAAkB;EAClB,SAAS;EACT,OAAO;EACP,QAAQ;EACR,MAAM;EACN,aAAa;EACb,8BAA8B;EAC9B,WAAW;EACX,MAAM;EACN,UAAU;EACV,wCAAwC;EACxC,gCAAgC;EAChC,uCAAuC;AACzC;AACA;;;;EAIE;AACF;;;;EAIE,UAAU;AACZ;AACA;;6EAE6E;AAC7E;EACE,wBAAwB;EACxB,qBAAqB;EACrB,gBAAgB;AAClB;AACA;6EAC6E;AAC7E;EACE,uBAAuB;EACvB,oBAAoB;EACpB,eAAe;AACjB;AACA;EACE,uBAAuB;EACvB,oBAAoB;EACpB,eAAe;AACjB;AACA;EACE,uBAAuB;EACvB,oBAAoB;EACpB,eAAe;AACjB;AACA;EACE,uBAAuB;EACvB,oBAAoB;EACpB,eAAe;AACjB;AACA;EACE,uBAAuB;EACvB,oBAAoB;EACpB,eAAe;AACjB;AACA,+BAA+B;AAC/B;EACE;IACE,uBAAuB;IACvB,oBAAoB;IACpB,eAAe;EACjB;EACA;IACE,uBAAuB;IACvB,oBAAoB;IACpB,eAAe;EACjB;EACA;IACE,uBAAuB;IACvB,oBAAoB;IACpB,eAAe;EACjB;EACA;IACE,uBAAuB;IACvB,oBAAoB;IACpB,eAAe;EACjB;EACA;IACE,uBAAuB;IACvB,oBAAoB;IACpB,eAAe;EACjB;AACF;AACA,sBAAsB;AACtB;EACE;IACE,uBAAuB;IACvB,oBAAoB;IACpB,eAAe;EACjB;EACA;IACE,uBAAuB;IACvB,oBAAoB;IACpB,eAAe;EACjB;EACA;IACE,uBAAuB;IACvB,oBAAoB;IACpB,eAAe;EACjB;EACA;IACE,uBAAuB;IACvB,oBAAoB;IACpB,eAAe;EACjB;EACA;IACE,uBAAuB;IACvB,oBAAoB;IACpB,eAAe;EACjB;AACF;AACA,uBAAuB;AACvB;EACE;IACE,uBAAuB;IACvB,oBAAoB;IACpB,eAAe;EACjB;EACA;IACE,uBAAuB;IACvB,oBAAoB;IACpB,eAAe;EACjB;EACA;IACE,uBAAuB;IACvB,oBAAoB;IACpB,eAAe;EACjB;EACA;IACE,uBAAuB;IACvB,oBAAoB;IACpB,eAAe;EACjB;EACA;IACE,uBAAuB;IACvB,oBAAoB;IACpB,eAAe;EACjB;AACF;AACA,4BAA4B;AAC5B;EACE;IACE,uBAAuB;IACvB,oBAAoB;IACpB,eAAe;EACjB;EACA;IACE,uBAAuB;IACvB,oBAAoB;IACpB,eAAe;EACjB;EACA;IACE,uBAAuB;IACvB,oBAAoB;IACpB,eAAe;EACjB;EACA;IACE,uBAAuB;IACvB,oBAAoB;IACpB,eAAe;EACjB;EACA;IACE,uBAAuB;IACvB,oBAAoB;IACpB,eAAe;EACjB;AACF;AACA;;6EAE6E;AAC7E;EACE,gCAAgC;EAChC,wBAAwB;EACxB,2CAA2C;EAC3C,mCAAmC;EACnC,iCAAiC;EACjC,yBAAyB;AAC3B;AACA,+CAA+C;AAC/C;EACE;IACE,UAAU;EACZ;AACF;AACA;;;EAGE;AACF;EACE,+BAA+B;EAC/B,uBAAuB;EACvB,gCAAgC;EAChC,wBAAwB;EACxB,oDAAoD;EACpD,4CAA4C;AAC9C;AACA;;EAEE;AACF;EACE,wCAAwC;EACxC,gCAAgC;AAClC;AACA;EACE,wCAAwC;EACxC,gCAAgC;AAClC;AACA;;EAEE;AACF;EACE,mCAAmC;EACnC,2BAA2B;AAC7B;AACA;EACE,sCAAsC;EACtC,8BAA8B;AAChC;AACA;EACE,oCAAoC;EACpC,4BAA4B;AAC9B;AACA;EACE,qCAAqC;EACrC,6BAA6B;AAC/B;AACA;;EAEE;AACF;EACE,mCAAmC;EACnC,2BAA2B;AAC7B;AACA;;EAEE;AACF;EACE,gCAAgC;EAChC,wBAAwB;AAC1B;AACA;6EAC6E;AAC7E;EACE,oCAAoC;EACpC,4BAA4B;EAC5B,0CAA0C;EAC1C,kCAAkC;AACpC;AACA;4EAC4E;AAC5E;EACE,+BAA+B;EAC/B,uBAAuB;AACzB;AACA;4EAC4E;AAC5E;EACE,6BAA6B;EAC7B,qBAAqB;AACvB;AACA;EACE,+BAA+B;EAC/B,uBAAuB;AACzB;AACA;EACE,gCAAgC;EAChC,wBAAwB;AAC1B;AACA;EACE,+BAA+B;EAC/B,uBAAuB;AACzB;AACA;EACE,kCAAkC;EAClC,0BAA0B;AAC5B;AACA;EACE,gCAAgC;EAChC,wBAAwB;AAC1B;AACA;EACE,kCAAkC;EAClC,0BAA0B;AAC5B;AACA;EACE,mCAAmC;EACnC,2BAA2B;AAC7B;AACA;4EAC4E;AAC5E;;;EAGE;AACF;;;;EAIE,4BAA4B;EAC5B,oBAAoB;AACtB;AACA;;6EAE6E;AAC7E;EACE;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;AACF;AACA;EACE;IACE,UAAU;EACZ;EACA;IACE,UAAU;EACZ;AACF;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE;IACE,UAAU;IACV,oCAAoC;EACtC;EACA;IACE,UAAU;IACV,gCAAgC;EAClC;AACF;AACA;EACE;IACE,UAAU;IACV,4BAA4B;EAC9B;EACA;IACE,UAAU;IACV,wBAAwB;EAC1B;AACF;AACA;;EAEE;AACF;EACE;IACE,UAAU;IACV,mCAAmC;EACrC;EACA;IACE,UAAU;IACV,gCAAgC;EAClC;AACF;AACA;EACE;IACE,UAAU;IACV,2BAA2B;EAC7B;EACA;IACE,UAAU;IACV,wBAAwB;EAC1B;AACF;AACA;;EAEE;AACF;EACE;IACE,UAAU;IACV,oCAAoC;EACtC;EACA;IACE,UAAU;IACV,gCAAgC;EAClC;AACF;AACA;EACE;IACE,UAAU;IACV,4BAA4B;EAC9B;EACA;IACE,UAAU;IACV,wBAAwB;EAC1B;AACF;AACA;;EAEE;AACF;EACE;IACE,UAAU;IACV,mCAAmC;EACrC;EACA;IACE,UAAU;IACV,gCAAgC;EAClC;AACF;AACA;EACE;IACE,UAAU;IACV,2BAA2B;EAC7B;EACA;IACE,UAAU;IACV,wBAAwB;EAC1B;AACF;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE;IACE,UAAU;IACV,6BAA6B;EAC/B;EACA;IACE,UAAU;IACV,2BAA2B;EAC7B;AACF;AACA;EACE;IACE,UAAU;IACV,qBAAqB;EACvB;EACA;IACE,UAAU;IACV,mBAAmB;EACrB;AACF;AACA;;;EAGE;AACF;EACE;IACE,UAAU;IACV,6BAA6B;EAC/B;EACA;IACE,UAAU;IACV,2BAA2B;EAC7B;AACF;AACA;EACE;IACE,UAAU;IACV,qBAAqB;EACvB;EACA;IACE,UAAU;IACV,mBAAmB;EACrB;AACF;AACA;;EAEE;AACF;EACE;IACE,UAAU;IACV,6BAA6B;EAC/B;EACA;IACE,UAAU;IACV,2BAA2B;EAC7B;AACF;AACA;EACE;IACE,UAAU;IACV,qBAAqB;EACvB;EACA;IACE,UAAU;IACV,mBAAmB;EACrB;AACF;AACA;;6EAE6E;AAC7E;;EAEE;AACF;EACE;IACE,oCAAoC;EACtC;EACA;IACE,gCAAgC;EAClC;AACF;AACA;EACE;IACE,4BAA4B;EAC9B;EACA;IACE,wBAAwB;EAC1B;AACF;AACA;;EAEE;AACF;EACE;IACE,mCAAmC;EACrC;EACA;IACE,gCAAgC;EAClC;AACF;AACA;EACE;IACE,2BAA2B;EAC7B;EACA;IACE,wBAAwB;EAC1B;AACF;AACA;;EAEE;AACF;EACE;IACE,kCAAkC;EACpC;EACA;IACE,gCAAgC;EAClC;AACF;AACA;EACE;IACE,0BAA0B;EAC5B;EACA;IACE,wBAAwB;EAC1B;AACF;AACA;;EAEE;AACF;EACE;IACE,mCAAmC;EACrC;EACA;IACE,gCAAgC;EAClC;AACF;AACA;EACE;IACE,2BAA2B;EAC7B;EACA;IACE,wBAAwB;EAC1B;AACF;AACA;6EAC6E;AAC7E;EACE;IACE,6BAA6B;EAC/B;EACA;IACE,2BAA2B;EAC7B;AACF;AACA;EACE;IACE,qBAAqB;EACvB;EACA;IACE,mBAAmB;EACrB;AACF;AACA;;6EAE6E;AAC7E;EACE;IACE,+BAA+B;EACjC;EACA;IACE,iCAAiC;EACnC;AACF;AACA;EACE;IACE,uBAAuB;EACzB;EACA;IACE,yBAAyB;EAC3B;AACF;AACA;6EAC6E;AAC7E;EACE;;IAEE,gCAAgC;EAClC;EACA;IACE,mCAAmC;EACrC;EACA;IACE,kCAAkC;EACpC;EACA;IACE,mCAAmC;EACrC;EACA;IACE,kCAAkC;EACpC;EACA;IACE,mCAAmC;EACrC;EACA;IACE,kCAAkC;EACpC;EACA;IACE,mCAAmC;EACrC;EACA;IACE,kCAAkC;EACpC;EACA;IACE,mCAAmC;EACrC;AACF;AACA;EACE;;IAEE,wBAAwB;EAC1B;EACA;IACE,2BAA2B;EAC7B;EACA;IACE,0BAA0B;EAC5B;EACA;IACE,2BAA2B;EAC7B;EACA;IACE,0BAA0B;EAC5B;EACA;IACE,2BAA2B;EAC7B;EACA;IACE,0BAA0B;EAC5B;EACA;IACE,2BAA2B;EAC7B;EACA;IACE,0BAA0B;EAC5B;EACA;IACE,2BAA2B;EAC7B;AACF;AACA;;6EAE6E;AAC7E;;EAEE;AACF;EACE;IACE,UAAU;IACV,oCAAoC;EACtC;EACA;IACE,UAAU;IACV,gCAAgC;EAClC;AACF;AACA;EACE;IACE,UAAU;IACV,4BAA4B;EAC9B;EACA;IACE,UAAU;IACV,wBAAwB;EAC1B;AACF;AACA;;EAEE;AACF;EACE;IACE,UAAU;IACV,mCAAmC;EACrC;EACA;IACE,UAAU;IACV,gCAAgC;EAClC;AACF;AACA;EACE;IACE,UAAU;IACV,2BAA2B;EAC7B;EACA;IACE,UAAU;IACV,wBAAwB;EAC1B;AACF;AACA;;6EAE6E;AAC7E;;;;;EAKE;AACF;;EAEE,MAAM;EACN,aAAa;EACb,MAAM;EACN,kBAAkB;EAClB,aAAa;EACb,MAAM;EACN,sBAAsB;EACtB,MAAM;EACN,YAAY;AACd;AACA;;;EAGE;AACF;EACE,aAAa;EACb,mBAAmB;EACnB,WAAW;EACX,MAAM;EACN,eAAe;EACf,mBAAmB;AACrB;AACA,UAAU;AACV;EACE,aAAa;AACf;AACA;;;;EAIE;AACF;;EAEE,MAAM;EACN,cAAc;EACd,MAAM;EACN,2CAA2C;EAC3C,mCAAmC;EACnC,MAAM;EACN,6BAA6B;EAC7B,qBAAqB;AACvB;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;EACE,eAAe;AACjB;AACA;EACE,iBAAiB;AACnB;AACA;EACE,gBAAgB;AAClB;AACA;6EAC6E;AAC7E;EACE,eAAe;AACjB;AACA;6EAC6E;AAC7E;;CAEC;AACD;;;EAGE;AACF;EACE,gBAAgB;AAClB;AACA,WAAW;AACX;EACE,gBAAgB;AAClB;AACA,sBAAsB;AACtB;EACE;;MAEI;EACJ;IACE,kBAAkB;IAClB,mBAAmB;EACrB;EACA;IACE,kBAAkB;IAClB,mBAAmB;EACrB;EACA;;MAEI;EACJ;IACE,2BAA2B;EAC7B;EACA;;MAEI;EACJ;IACE,YAAY;EACd;EACA;IACE,YAAY;EACd;EACA;IACE,YAAY;EACd;EACA;IACE,aAAa;EACf;AACF;AACA,gCAAgC;AAChC;EACE;;MAEI;EACJ;IACE,WAAW;EACb;EACA;;MAEI;EACJ;IACE,gBAAgB;EAClB;AACF;AACA;;CAEC;AACD;EACE,WAAW;AACb;AACA;EACE,gBAAgB;AAClB;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,gBAAgB;EAChB,WAAW;EACX,YAAY;EACZ,mBAAmB;AACrB;AACA;;EAEE;AACF;EACE,cAAc;AAChB;AACA;6EAC6E;AAC7E;EACE,aAAa;EACb,mBAAmB;EACnB,WAAW;AACb;AACA;EACE,sDAAsD;EACtD,8CAA8C;AAChD;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,gBAAgB;EAChB,iBAAiB;AACnB;AACA;6EAC6E;AAC7E;;6EAE6E;AAC7E;;;;;;;;;EASE;AACF;EACE,MAAM;EACN,aAAa;EACb,MAAM;EACN,eAAe;EACf,MAAM;EACN,QAAQ;EACR,SAAS;EACT,OAAO;EACP,aAAa;EACb,MAAM;EACN,gBAAgB;EAChB,iCAAiC;EACjC,MAAM;EACN,8BAA8B;EAC9B,MAAM;EACN,UAAU;EACV,wCAAwC;EACxC,gCAAgC;EAChC,MAAM;EACN,sDAAsD;EACtD,MAAM;EACN,gCAAgC;EAChC,wBAAwB;AAC1B;AACA;;EAEE;AACF;EACE,UAAU;AACZ;AACA;;EAEE;AACF;;EAEE,gBAAgB;AAClB;AACA;6EAC6E;AAC7E;;;;;EAKE;AACF;EACE,MAAM;EACN,kBAAkB;EAClB,MAAM;EACN,sBAAsB;EACtB,iBAAiB;EACjB,aAAa;EACb,YAAY;EACZ,eAAe;EACf,4BAA4B;EAC5B,MAAM;EACN,gBAAgB;EAChB,MAAM;EACN,UAAU;EACV,qCAAqC;EACrC,6BAA6B;EAC7B,wEAAwE;EACxE,wDAAwD;AAC1D;AACA,gCAAgC;AAChC;EACE;;MAEI;EACJ;IACE,WAAW;IACX,iBAAiB;EACnB;AACF;AACA;;EAEE;AACF;EACE,MAAM;EACN,UAAU;EACV,gCAAgC;EAChC,wBAAwB;AAC1B;AACA;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;6EAC6E;AAC7E;EACE,uBAAuB;EACvB,YAAY;AACd;AACA;;EAEE;AACF;EACE,aAAa;AACf;AACA;6EAC6E;AAC7E;EACE,iBAAiB;EACjB,UAAU;EACV,cAAc;EACd,4BAA4B;EAC5B,gBAAgB;AAClB;AACA;;EAEE;AACF;EACE,kBAAkB;EAClB,UAAU;EACV,YAAY;EACZ,SAAS;EACT,WAAW;AACb;AACA,gCAAgC;AAChC;EACE;IACE,SAAS;IACT,WAAW;EACb;AACF;AACA;6EAC6E;AAC7E;EACE,SAAS;EACT,UAAU;EACV,WAAW;EACX,eAAe;EACf,uCAAuC;EACvC,+BAA+B;AACjC;AACA;;CAEC;AACD;EACE,kBAAkB;EAClB,SAAS;EACT,WAAW;EACX,UAAU;EACV,SAAS;EACT,WAAW;AACb;AACA;6EAC6E;AAC7E,sBAAsB;AACtB;EACE;IACE,YAAY;EACd;AACF;AACA,4BAA4B;AAC5B;EACE;IACE,aAAa;EACf;AACF;AACA;6EAC6E;AAC7E;EACE,mBAAmB;AACrB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE;AACF;;EAEE,gBAAgB;AAClB;AACA;6EAC6E;AAC7E;EACE,kBAAkB;EAClB,OAAO;EACP,QAAQ;EACR,aAAa;EACb,oBAAoB;EACpB,WAAW;EACX,kBAAkB;EAClB,gBAAgB;EAChB,uBAAuB;EACvB,mBAAmB;AACrB;AACA;6EAC6E;AAC7E;EACE,kBAAkB;EAClB,QAAQ;EACR,SAAS;EACT,wCAAwC;EACxC,gCAAgC;EAChC,eAAe;EACf,WAAW;AACb;AACA;EACE,gBAAgB;EAChB,cAAc;EACd,wBAAwB;EACxB,+CAA+C;EAC/C,uCAAuC;AACzC;AACA;;6EAE6E;AAC7E;;;;;;EAME;AACF;EACE,MAAM;EACN,aAAa;EACb,MAAM;EACN,eAAe;EACf,MAAM;EACN,QAAQ;EACR,SAAS;EACT,OAAO;EACP,aAAa;EACb,MAAM;EACN,kBAAkB;EAClB,MAAM;EACN,8BAA8B;AAChC;AACA;EACE,cAAc;AAChB;AACA;6EAC6E;AAC7E;;;;;EAKE;AACF;EACE,MAAM;EACN,eAAe;EACf,MAAM;EACN,gDAAgD;EAChD,wCAAwC;EACxC,MAAM;EACN,cAAc;AAChB;AACA;6EAC6E;AAC7E;;;;;;;EAOE;AACF;EACE,MAAM;EACN,eAAe;EACf,MAAM;EACN,SAAS;EACT,OAAO;EACP,oCAAoC;EACpC,4BAA4B;EAC5B,aAAa;EACb,MAAM;EACN,YAAY;EACZ,eAAe;EACf,gBAAgB;EAChB,MAAM;EACN,gBAAgB;EAChB,iCAAiC;EACjC,MAAM;EACN,sDAAsD;EACtD,sCAAsC;EACtC,MAAM;EACN,yBAAyB;AAC3B;AACA;EACE,iCAAiC;EACjC,yBAAyB;AAC3B;AACA;6EAC6E;AAC7E;EACE,UAAU;EACV,QAAQ;EACR,mCAAmC;EACnC,2BAA2B;AAC7B;AACA;6EAC6E;AAC7E;EACE,wBAAwB;EACxB,gBAAgB;AAClB;AACA;EACE,iCAAiC;EACjC,yBAAyB;EACzB,0BAA0B;EAC1B,6EAA6E;EAC7E,6DAA6D;AAC/D;AACA;EACE,UAAU;EACV,mCAAmC;EACnC,2BAA2B;AAC7B;AACA;EACE,oCAAoC;EACpC,4BAA4B;EAC5B,sDAAsD;EACtD,sCAAsC;AACxC;AACA;EACE,iCAAiC;EACjC,yBAAyB;AAC3B;AACA;6EAC6E;AAC7E;EACE,iBAAiB;EACjB,WAAW;AACb;AACA;EACE,WAAW;AACb;AACA;EACE,WAAW;AACb;AACA;EACE,WAAW;AACb;AACA;;6EAE6E;AAC7E;;EAEE;AACF;EACE,SAAS;EACT,UAAU;EACV,gBAAgB;EAChB,MAAM;EACN,sDAAsD;AACxD;AACA;;EAEE;AACF;EACE,aAAa;AACf;AACA;;6EAE6E;AAC7E;6EAC6E;AAC7E;EACE,eAAe;EACf,iBAAiB;AACnB;AACA;EACE,eAAe;EACf,iBAAiB;EACjB,mBAAmB;AACrB;AACA;6EAC6E;AAC7E;EACE,iBAAiB;AACnB;AACA;6EAC6E;AAC7E;EACE,sBAAsB;AACxB;AACA;EACE,yBAAyB;AAC3B;AACA;EACE,yBAAyB;AAC3B;AACA;EACE,yBAAyB;AAC3B;AACA;EACE,yBAAyB;AAC3B;AACA;EACE,sBAAsB;AACxB;AACA;6EAC6E;AAC7E;EACE,2BAA2B;AAC7B;AACA;EACE,4BAA4B;AAC9B;AACA;EACE,6BAA6B;AAC/B;AACA;EACE,8BAA8B;AAChC;AACA;EACE,8BAA8B;AAChC;AACA;EACE,iCAAiC;AACnC;AACA;EACE,iCAAiC;AACnC;AACA,sCAAsC;AACtC;EACE;IACE,6BAA6B;EAC/B;EACA;IACE,2BAA2B;EAC7B;AACF;AACA,gCAAgC;AAChC;EACE;IACE,6BAA6B;EAC/B;EACA;IACE,2BAA2B;EAC7B;AACF;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,mBAAmB;AACrB;AACA;;EAEE;AACF;EACE,gBAAgB;EAChB,uBAAuB;EACvB,mBAAmB;AACrB;AACA;;EAEE;AACF;EACE,qBAAqB;EACrB,qBAAqB;EACrB,iBAAiB;EACjB,kBAAkB;EAClB,aAAa;AACf;AACA;6EAC6E;AAC7E;EACE,qCAAqC;AACvC;AACA;EACE,oCAAoC;AACtC;AACA;EACE,oCAAoC;AACtC;AACA;;6EAE6E;AAC7E;6EAC6E;AAC7E;EACE,sBAAsB;EACtB,gBAAgB;EAChB,eAAe;AACjB;AACA,4BAA4B;AAC5B;EACE;IACE,iBAAiB;IACjB,eAAe;EACjB;AACF;AACA;;EAEE;AACF;;EAEE,WAAW;EACX,cAAc;AAChB;AACA;EACE,WAAW;AACb;AACA;;EAEE;AACF;EACE,iBAAiB;EACjB,kBAAkB;AACpB;AACA;6EAC6E;AAC7E;;;;;EAKE;AACF;EACE,WAAW;EACX,mBAAmB;AACrB;AACA;EACE,WAAW;EACX,cAAc;EACd,WAAW;AACb;AACA;;EAEE;AACF;EACE,gBAAgB;AAClB;AACA;EACE,mBAAmB;EACnB,cAAc;AAChB;AACA;6EAC6E;AAC7E;;;EAGE;AACF;EACE,WAAW;AACb;AACA;EACE,YAAY;AACd;AACA,MAAM;AACN;EACE,eAAe;AACjB;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,cAAc;EACd,mBAAmB;AACrB;AACA;EACE,kBAAkB;EAClB,WAAW;AACb;AACA;EACE,iBAAiB;EACjB,YAAY;AACd;AACA,sBAAsB;AACtB;EACE;IACE,kBAAkB;IAClB,WAAW;EACb;EACA;IACE,iBAAiB;IACjB,YAAY;EACd;AACF;AACA;EACE,iBAAiB;EACjB,kBAAkB;AACpB;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,kBAAkB;AACpB;AACA;;EAEE;AACF;EACE,WAAW;EACX,qBAAqB;EACrB,YAAY;EACZ,sBAAsB;AACxB;AACA;;;EAGE;AACF;;EAEE,qBAAqB;EACrB,eAAe;EACf,MAAM;EACN,eAAe;AACjB;AACA;EACE,sBAAsB;AACxB;AACA;EACE,sBAAsB;AACxB;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,sBAAsB;AACxB;AACA;;EAEE;AACF;EACE,YAAY;AACd;AACA;;EAEE;AACF;EACE,aAAa;EACb,iBAAiB;AACnB;AACA;;6EAE6E;AAC7E;;EAEE;AACF;;EAEE,sBAAsB;AACxB;AACA;;;EAGE;AACF;EACE,0BAA0B;EAC1B,YAAY;AACd;AACA;;;EAGE;AACF;EACE,gBAAgB;EAChB,WAAW;AACb;AACA;6EAC6E;AAC7E;;;EAGE;AACF;EACE,mBAAmB;AACrB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,2BAA2B;AAC7B;AACA;EACE,8BAA8B;AAChC;AACA;EACE,4BAA4B;AAC9B;AACA;EACE,6BAA6B;AAC/B;AACA;;EAEE;AACF;EACE,mBAAmB;AACrB;AACA;EACE,gBAAgB;AAClB;AACA;EACE,2BAA2B;AAC7B;AACA;EACE,8BAA8B;AAChC;AACA;EACE,4BAA4B;AAC9B;AACA;EACE,6BAA6B;AAC/B;AACA;;EAEE;AACF;EACE,kBAAkB;AACpB;AACA;EACE,eAAe;AACjB;AACA;EACE,0BAA0B;AAC5B;AACA;EACE,6BAA6B;AAC/B;AACA;EACE,2BAA2B;AAC7B;AACA;EACE,4BAA4B;AAC9B;AACA;;EAEE;AACF;EACE,oBAAoB;AACtB;AACA;EACE,wBAAwB;AAC1B;AACA;EACE,2BAA2B;AAC7B;AACA;6EAC6E;AAC7E;EACE,qBAAqB;AACvB;AACA;EACE,yBAAyB;AAC3B;AACA;EACE,4BAA4B;AAC9B;AACA;EACE,yBAAyB;EACzB,4BAA4B;AAC9B;AACA;6EAC6E;AAC7E;EACE,kBAAkB;AACpB;AACA;EACE,kBAAkB;AACpB;AACA;6EAC6E;AAC7E;EACE,eAAe;EACf,iBAAiB;AACnB;AACA,sBAAsB;AACtB;EACE;IACE,eAAe;IACf,iBAAiB;EACnB;AACF;AACA;6EAC6E;AAC7E;;EAEE;AACF;;EAEE,WAAW;AACb;AACA;;EAEE,WAAW;AACb;AACA;;EAEE;AACF;;;;;;EAME,cAAc;EACd,qBAAqB;AACvB;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,aAAa;EACb,kBAAkB;EAClB,iCAAiC;EACjC,YAAY;AACd;AACA;;EAEE;AACF;EACE,sBAAsB;EACtB,aAAa;EACb,aAAa;EACb,sBAAsB;EACtB,cAAc;EACd,iCAAiC;EACjC,YAAY;AACd;AACA;EACE,gBAAgB;AAClB;AACA;6EAC6E;AAC7E;EACE,gBAAgB;AAClB;AACA;;EAEE;AACF;EACE,cAAc;EACd,iCAAiC;AACnC;AACA;EACE,gBAAgB;AAClB;AACA;6EAC6E;AAC7E;;;EAGE,6BAA6B;AAC/B;AACA,2EAA2E;AAC3E;EACE,MAAM;EACN,OAAO;EACP,QAAQ;AACV;AACA;EACE,SAAS;EACT,OAAO;EACP,QAAQ;AACV;AACA;EACE,MAAM;EACN,OAAO;AACT;AACA;EACE,MAAM;EACN,QAAQ;AACV;AACA;EACE,SAAS;EACT,OAAO;AACT;AACA;EACE,SAAS;EACT,QAAQ;AACV;AACA;;EAEE;AACF;EACE,kBAAkB;EAClB,MAAM;EACN,SAAS;EACT,OAAO;EACP,QAAQ;AACV;AACA;;EAEE;AACF;EACE,6BAA6B;AAC/B;AACA;;EAEE;AACF;EACE,UAAU;AACZ;AACA;6EAC6E;AAC7E;;;EAGE;AACF;EACE,yBAAyB;AAC3B;AACA;EACE,0BAA0B;AAC5B;AACA;EACE,gCAAgC;EAChC,MAAM;EACN,eAAe;AACjB;AACA;;;EAGE;AACF,uBAAuB;AACvB;EACE;IACE,wBAAwB;EAC1B;EACA;IACE,wBAAwB;EAC1B;EACA;IACE,wBAAwB;EAC1B;AACF;AACA,qBAAqB;AACrB;EACE;IACE,wBAAwB;EAC1B;EACA;IACE,yBAAyB;EAC3B;EACA;IACE,wBAAwB;EAC1B;AACF;AACA,+BAA+B;AAC/B;EACE;IACE,wBAAwB;EAC1B;EACA;IACE,wBAAwB;EAC1B;EACA;IACE,wBAAwB;EAC1B;AACF;AACA,0DAA0D;AAC1D;EACE,wBAAwB;EACxB,6BAA6B;AAC/B;AACA,0CAA0C;AAC1C;EACE,6BAA6B;AAC/B;AACA,kBAAkB;AAClB;;EAEE,yBAAyB;EACzB,8BAA8B;AAChC;AACA;;EAEE,gCAAgC;EAChC,8BAA8B;AAChC;AACA,kBAAkB;AAClB;;EAEE,wBAAwB;AAC1B;AACA;;6EAE6E;AAC7E;EACE,oBAAoB;EACpB,qBAAqB;EACrB,aAAa;AACf;AACA;EACE,2BAA2B;EAC3B,4BAA4B;EAC5B,oBAAoB;AACtB;AACA;;EAEE;AACF;;EAEE,oBAAoB;AACtB;AACA;6EAC6E;AAC7E;;;EAGE;AACF;EACE,qBAAqB;EACrB,+BAA+B;EAC/B,uBAAuB;AACzB;AACA;EACE,sBAAsB;EACtB,2BAA2B;EAC3B,mBAAmB;AACrB;AACA;EACE,mBAAmB;EACnB,6BAA6B;EAC7B,qBAAqB;AACvB;AACA;;;EAGE;AACF;EACE,qBAAqB;EACrB,+BAA+B;EAC/B,uBAAuB;AACzB;AACA;EACE,kBAAkB;EAClB,iCAAiC;EACjC,yBAAyB;AAC3B;AACA;EACE,sBAAsB;EACtB,sCAAsC;EACtC,8BAA8B;AAChC;AACA;EACE,yBAAyB;EACzB,qCAAqC;EACrC,6BAA6B;AAC/B;AACA;6EAC6E;AAC7E;EACE,+BAA+B;EAC/B,mCAAmC;EACnC,2BAA2B;AAC7B;AACA;EACE,0BAA0B;EAC1B,8BAA8B;EAC9B,sBAAsB;AACxB;AACA;EACE,kCAAkC;EAClC,sCAAsC;EACtC,8BAA8B;AAChC;AACA;6EAC6E;AAC7E;EACE,qBAAqB;EACrB,yBAAyB;EACzB,iBAAiB;AACnB;AACA;EACE,mBAAmB;EACnB,uBAAuB;EACvB,eAAe;AACjB;AACA;EACE,2BAA2B;EAC3B,+BAA+B;EAC/B,uBAAuB;AACzB;AACA;;;EAGE;AACF;EACE,yBAAyB;EACzB,iCAAiC;EACjC,yBAAyB;AAC3B;AACA;EACE,0BAA0B;EAC1B,6BAA6B;EAC7B,qBAAqB;AACvB;AACA;EACE,uBAAuB;EACvB,+BAA+B;EAC/B,uBAAuB;AACzB;AACA;EACE,2BAA2B;EAC3B,oCAAoC;EACpC,4BAA4B;AAC9B;AACA;EACE,8BAA8B;EAC9B,mCAAmC;EACnC,2BAA2B;AAC7B;AACA;6EAC6E;AAC7E;;EAEE;AACF;EACE,kBAAkB;EAClB,iBAAiB;EACjB,SAAS;AACX;AACA;EACE,kBAAkB;EAClB,iBAAiB;EACjB,SAAS;AACX;AACA,+BAA+B;AAC/B;EACE;IACE,kBAAkB;IAClB,iBAAiB;IACjB,SAAS;EACX;EACA;IACE,kBAAkB;IAClB,iBAAiB;IACjB,SAAS;EACX;AACF;AACA,sBAAsB;AACtB;EACE;IACE,kBAAkB;IAClB,iBAAiB;IACjB,SAAS;EACX;EACA;IACE,kBAAkB;IAClB,iBAAiB;IACjB,SAAS;EACX;AACF;AACA,uBAAuB;AACvB;EACE;IACE,kBAAkB;IAClB,iBAAiB;IACjB,SAAS;EACX;EACA;IACE,kBAAkB;IAClB,iBAAiB;IACjB,SAAS;EACX;AACF;AACA,4BAA4B;AAC5B;EACE;IACE,kBAAkB;IAClB,iBAAiB;IACjB,SAAS;EACX;EACA;IACE,kBAAkB;IAClB,iBAAiB;IACjB,SAAS;EACX;AACF;AACA;6EAC6E;AAC7E;;;EAGE;AACF;;;EAGE;AACF;EACE,cAAc;EACd,kBAAkB;EAClB,UAAU;AACZ;AACA;;;;EAIE;AACF;EACE,cAAc;EACd,kBAAkB;EAClB,UAAU;EACV,MAAM;EACN,oBAAoB;AACtB;AACA;;;EAGE;AACF;EACE,WAAW;EACX,eAAe;EACf,OAAO;AACT;AACA;;6EAE6E;AAC7E;EACE,WAAW;EACX,WAAW;AACb;AACA;;EAEE,+BAA+B;EAC/B,qBAAqB;AACvB;AACA;;EAEE,WAAW;EACX,0BAA0B;AAC5B;AACA;;;EAGE,WAAW;AACb;AACA;EACE,WAAW;AACb;AACA;;;;;;EAME,WAAW;AACb;AACA;EACE,0CAA0C;AAC5C;AACA;;EAEE,qBAAqB;AACvB;AACA;EACE,WAAW;AACb;AACA;;EAEE,oCAAoC;EACpC,WAAW;AACb;AACA;EACE,gBAAgB;EAChB,WAAW;AACb;AACA;EACE,WAAW;AACb;AACA;EACE,0CAA0C;AAC5C;AACA;EACE,+BAA+B;AACjC;AACA;EACE,WAAW;AACb;AACA;EACE,+BAA+B;EAC/B,qBAAqB;AACvB;AACA;;EAEE,WAAW;EACX,qBAAqB;AACvB;AACA;EACE,WAAW;AACb;AACA;EACE,2CAA2C;AAC7C;AACA;;EAEE,oCAAoC;EACpC,WAAW;EACX,qBAAqB;AACvB;AACA;EACE,gBAAgB;EAChB,WAAW;AACb;AACA;EACE,6CAA6C;AAC/C;AACA;EACE,yBAAyB;EACzB,+BAA+B;AACjC;AACA;;;EAGE,sCAAsC;EACtC,oCAAoC;EACpC,WAAW;EACX,qBAAqB;AACvB;AACA;EACE,sCAAsC;EACtC,gCAAgC;EAChC,gBAAgB;EAChB,WAAW;AACb;AACA;EACE,6CAA6C;AAC/C;AACA;EACE,0CAA0C;AAC5C;AACA;EACE,0CAA0C;AAC5C;AACA;;;;;;;;;;;;;;;;;EAiBE,sCAAsC;EACtC,oCAAoC;EACpC,WAAW;EACX,4BAA4B;AAC9B;AACA;;;;;;;;;;;;;;;;;EAiBE,kBAAkB;EAClB,gBAAgB;EAChB,WAAW;AACb;AACA;EACE,uCAAuC;AACzC;AACA;EACE,4BAA4B;AAC9B;AACA;EACE,4BAA4B;AAC9B;AACA;EACE,WAAW;EACX,gBAAgB;AAClB;AACA;;EAEE,0CAA0C;EAC1C,WAAW;AACb;AACA;;EAEE,0CAA0C;EAC1C,WAAW;AACb;AACA;EACE,yBAAyB;EACzB,WAAW;AACb;AACA;;EAEE,yBAAyB;EACzB,WAAW;AACb;AACA;;EAEE,yBAAyB;EACzB,WAAW;AACb;AACA;EACE,+BAA+B;AACjC;AACA;EACE,WAAW;AACb;AACA;EACE,gBAAgB;EAChB,WAAW;AACb;AACA;;EAEE,0CAA0C;EAC1C,WAAW;AACb;AACA;EACE,0CAA0C;EAC1C,WAAW;AACb;AACA;EACE,0CAA0C;AAC5C;AACA;EACE,yBAAyB;AAC3B;AACA;;6EAE6E;AAC7E;EACE;;;IAGE,kCAAkC;IAClC,uBAAuB;IACvB,2BAA2B;IAC3B,4BAA4B;EAC9B;EACA;;IAEE,0BAA0B;EAC5B;EACA;;IAEE,sBAAsB;IACtB,wBAAwB;EAC1B;EACA;IACE,2BAA2B;EAC7B;EACA;;IAEE,wBAAwB;EAC1B;EACA;IACE,0BAA0B;EAC5B;EACA;IACE,aAAa;EACf;EACA;;;IAGE,UAAU;IACV,SAAS;EACX;EACA;;IAEE,uBAAuB;EACzB;AACF","sourcesContent":["/*! UIkit 2.27.4 | http://www.getuikit.com | (c) 2014 YOOtheme | MIT License */\n/* ========================================================================\n   Component: Base\n ========================================================================== */\n/*\n * 1. Normalize default `font-family` and set `font-size` to support `rem` units\n * 2. Prevents iOS text size adjust after orientation change, without disabling user zoom\n * 3. Style\n */\nhtml {\n  /* 1 */\n  font: normal 14px / 20px \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n  /* 2 */\n  -webkit-text-size-adjust: 100%;\n  -ms-text-size-adjust: 100%;\n  /* 3 */\n  background: #fff;\n  color: #444;\n}\n/*\n * Removes default margin.\n */\nbody {\n  margin: 0;\n}\n/* Links\n ========================================================================== */\n/*\n * Remove the gray background color from active links in IE 10.\n */\na {\n  background: transparent;\n}\n/*\n * Improve readability of focused elements when they are also in an active/hover state.\n */\na:active,\na:hover {\n  outline: 0;\n}\n/*\n * Style\n */\na,\n.uk-link {\n  color: #07D;\n  text-decoration: none;\n  cursor: pointer;\n}\na:hover,\n.uk-link:hover {\n  color: #059;\n  text-decoration: underline;\n}\n/* Text-level semantics\n ========================================================================== */\n/*\n * Address styling not present in IE 8/9/10/11, Safari, and Chrome.\n */\nabbr[title] {\n  border-bottom: 1px dotted;\n}\n/*\n * Address style set to `bolder` in Firefox 4+, Safari, and Chrome.\n */\nb,\nstrong {\n  font-weight: bold;\n}\n/*\n * 1. Address odd `em`-unit font size rendering in all browsers.\n * 2. Consolas has a better baseline in running text compared to `Courier`\n */\n:not(pre) > code,\n:not(pre) > kbd,\n:not(pre) > samp {\n  /* 1 */\n  font-size: 12px;\n  /* 2 */\n  font-family: Consolas, monospace, serif;\n  /* 3 */\n  color: #D05;\n  white-space: nowrap;\n}\n/*\n * Emphasize\n */\nem {\n  color: #D05;\n}\n/*\n * Insert\n */\nins {\n  background: #ffa;\n  color: #444;\n  text-decoration: none;\n}\n/*\n * Mark\n * Note: Addresses styling not present in IE 8/9.\n */\nmark {\n  background: #ffa;\n  color: #444;\n}\n/*\n * Quote\n */\nq {\n  font-style: italic;\n}\n/*\n * Addresses inconsistent and variable font size in all browsers.\n */\nsmall {\n  font-size: 80%;\n}\n/*\n * Prevents `sub` and `sup` affecting `line-height` in all browsers.\n */\nsub,\nsup {\n  font-size: 75%;\n  line-height: 0;\n  position: relative;\n  vertical-align: baseline;\n}\nsup {\n  top: -0.5em;\n}\nsub {\n  bottom: -0.25em;\n}\n/* Embedded content\n ========================================================================== */\n/*\n * Remove the gap between embedded content and the bottom of their containers.\n */\naudio,\ncanvas,\niframe,\nimg,\nsvg,\nvideo {\n  vertical-align: middle;\n}\n/*\n * Responsiveness\n * 1. Sets a maximum width relative to the parent and auto scales the height\n * 2. Corrects `max-width` behavior if padding and border are used\n */\naudio,\ncanvas,\nimg,\nsvg,\nvideo {\n  /* 1 */\n  max-width: 100%;\n  height: auto;\n  /* 2 */\n  box-sizing: border-box;\n}\n/*\n * Preserve original dimensions\n */\n.uk-img-preserve,\n.uk-img-preserve audio,\n.uk-img-preserve canvas,\n.uk-img-preserve img,\n.uk-img-preserve svg,\n.uk-img-preserve video {\n  max-width: none;\n}\n/*\n * Remove border when inside `a` element in IE 8/9/10.\n */\nimg {\n  border: 0;\n}\n/*\n * Correct overflow not hidden in IE 9/10/11.\n */\nsvg:not(:root) {\n  overflow: hidden;\n}\n/* Block elements\n ========================================================================== */\n/*\n * Reset margin\n */\nblockquote,\nfigure {\n  margin: 0;\n}\n/*\n * Margins\n */\np,\nul,\nol,\ndl,\nblockquote,\npre,\naddress,\nfieldset,\nfigure {\n  margin: 0 0 15px 0;\n}\n* + p,\n* + ul,\n* + ol,\n* + dl,\n* + blockquote,\n* + pre,\n* + address,\n* + fieldset,\n* + figure {\n  margin-top: 15px;\n}\n/* Headings\n ========================================================================== */\nh1,\nh2,\nh3,\nh4,\nh5,\nh6 {\n  margin: 0 0 15px 0;\n  font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n  font-weight: normal;\n  color: #444;\n  text-transform: none;\n}\n/*\n * Margins\n */\n* + h1,\n* + h2,\n* + h3,\n* + h4,\n* + h5,\n* + h6 {\n  margin-top: 25px;\n}\n/*\n * Sizes\n */\nh1,\n.uk-h1 {\n  font-size: 36px;\n  line-height: 42px;\n}\nh2,\n.uk-h2 {\n  font-size: 24px;\n  line-height: 30px;\n}\nh3,\n.uk-h3 {\n  font-size: 18px;\n  line-height: 24px;\n}\nh4,\n.uk-h4 {\n  font-size: 16px;\n  line-height: 22px;\n}\nh5,\n.uk-h5 {\n  font-size: 14px;\n  line-height: 20px;\n}\nh6,\n.uk-h6 {\n  font-size: 12px;\n  line-height: 18px;\n}\n/* Lists\n ========================================================================== */\nul,\nol {\n  padding-left: 30px;\n}\n/*\n * Reset margin for nested lists\n */\nul > li > ul,\nul > li > ol,\nol > li > ol,\nol > li > ul {\n  margin: 0;\n}\n/* Description lists\n ========================================================================== */\ndt {\n  font-weight: bold;\n}\ndd {\n  margin-left: 0;\n}\n/* Horizontal rules\n ========================================================================== */\n/*\n * 1. Address differences between Firefox and other browsers.\n * 2. Style\n */\nhr {\n  /* 1 */\n  box-sizing: content-box;\n  height: 0;\n  /* 2 */\n  margin: 15px 0;\n  border: 0;\n  border-top: 1px solid #ddd;\n}\n/* Address\n ========================================================================== */\naddress {\n  font-style: normal;\n}\n/* Blockquotes\n ========================================================================== */\nblockquote {\n  padding-left: 15px;\n  border-left: 5px solid #ddd;\n  font-size: 16px;\n  line-height: 22px;\n  font-style: italic;\n}\n/* Preformatted text\n ========================================================================== */\n/*\n * 1. Contain overflow in all browsers.\n */\npre {\n  padding: 10px;\n  background: #f5f5f5;\n  font: 12px / 18px Consolas, monospace, serif;\n  color: #444;\n  -moz-tab-size: 4;\n  tab-size: 4;\n  /* 1 */\n  overflow: auto;\n}\n/* Selection pseudo-element\n ========================================================================== */\n::-moz-selection {\n  background: #39f;\n  color: #fff;\n  text-shadow: none;\n}\n::selection {\n  background: #39f;\n  color: #fff;\n  text-shadow: none;\n}\n/* HTML5 elements\n ========================================================================== */\n/*\n * Correct `block` display not defined for any HTML5 element in IE 8/9.\n * Correct `block` display not defined for `details` or `summary` in IE 10/11 and Firefox.\n * Correct `block` display not defined for `main` in IE 11.\n */\narticle,\naside,\ndetails,\nfigcaption,\nfigure,\nfooter,\nheader,\nmain,\nnav,\nsection,\nsummary {\n  display: block;\n}\n/*\n * Normalize vertical alignment of `progress` in Chrome, Firefox, and Opera.\n */\nprogress {\n  vertical-align: baseline;\n}\n/*\n * Prevent displaying `audio` without controls in Chrome, Safari and Opera\n */\naudio:not([controls]) {\n  display: none;\n}\n/*\n * Address `[hidden]` styling not present in IE 8/9/10.\n * Hide the `template` element in IE 8/9/10/11, Safari, and Firefox < 22.\n */\n[hidden],\ntemplate {\n  display: none;\n}\n/* Iframe\n ========================================================================== */\niframe {\n  border: 0;\n}\n/* Fix viewport for IE10 snap mode\n ========================================================================== */\n@media screen and (max-width: 400px) {\n  @-ms-viewport {\n    width: device-width;\n  }\n}\n/* ========================================================================\n   Component: Grid\n ========================================================================== */\n/*\n * 1. Makes grid more robust so that it can be used with other block elements like lists\n */\n.uk-grid {\n  display: -ms-flexbox;\n  display: -webkit-flex;\n  display: flex;\n  -ms-flex-wrap: wrap;\n  -webkit-flex-wrap: wrap;\n  flex-wrap: wrap;\n  /* 1 */\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n/*\n * DEPRECATED\n * Micro clearfix\n * Can't use `table` because it creates a 1px gap when it becomes a flex item, only in Webkit\n */\n.uk-grid:before,\n.uk-grid:after {\n  content: \"\";\n  display: block;\n  overflow: hidden;\n}\n.uk-grid:after {\n  clear: both;\n}\n/*\n * Grid cell\n * 1. Space is allocated solely based on content dimensions\n * 2. Makes grid more robust so that it can be used with other block elements\n * 3. DEPRECATED Using `float` to support IE9\n */\n.uk-grid > * {\n  /* 1 */\n  -ms-flex: none;\n  -webkit-flex: none;\n  flex: none;\n  /* 2 */\n  margin: 0;\n  /* 3 */\n  float: left;\n}\n/*\n * Remove margin from the last-child\n */\n.uk-grid > * > :last-child {\n  margin-bottom: 0;\n}\n/* Grid gutter\n ========================================================================== */\n/*\n * Default gutter\n */\n/* Horizontal */\n.uk-grid {\n  margin-left: -25px;\n}\n.uk-grid > * {\n  padding-left: 25px;\n}\n/* Vertical */\n.uk-grid + .uk-grid,\n.uk-grid-margin,\n.uk-grid > * > .uk-panel + .uk-panel {\n  margin-top: 25px;\n}\n/* Large screen and bigger */\n@media (min-width: 1220px) {\n  /* Horizontal */\n  .uk-grid {\n    margin-left: -35px;\n  }\n  .uk-grid > * {\n    padding-left: 35px;\n  }\n  /* Vertical */\n  .uk-grid + .uk-grid,\n  .uk-grid-margin,\n  .uk-grid > * > .uk-panel + .uk-panel {\n    margin-top: 35px;\n  }\n}\n/*\n * Collapse gutter\n */\n/* Horizontal */\n.uk-grid-collapse {\n  margin-left: 0;\n}\n.uk-grid-collapse > * {\n  padding-left: 0;\n}\n/* Vertical */\n.uk-grid-collapse + .uk-grid-collapse,\n.uk-grid-collapse > .uk-grid-margin,\n.uk-grid-collapse > * > .uk-panel + .uk-panel {\n  margin-top: 0;\n}\n/*\n * Small gutter\n */\n/* Horizontal */\n.uk-grid-small {\n  margin-left: -10px;\n}\n.uk-grid-small > * {\n  padding-left: 10px;\n}\n/* Vertical */\n.uk-grid-small + .uk-grid-small,\n.uk-grid-small > .uk-grid-margin,\n.uk-grid-small > * > .uk-panel + .uk-panel {\n  margin-top: 10px;\n}\n/*\n * Medium gutter\n */\n/* Horizontal */\n.uk-grid-medium {\n  margin-left: -25px;\n}\n.uk-grid-medium > * {\n  padding-left: 25px;\n}\n/* Vertical */\n.uk-grid-medium + .uk-grid-medium,\n.uk-grid-medium > .uk-grid-margin,\n.uk-grid-medium > * > .uk-panel + .uk-panel {\n  margin-top: 25px;\n}\n/*\n * Large gutter\n */\n/* Large screen and bigger */\n@media (min-width: 960px) {\n  /* Horizontal */\n  .uk-grid-large {\n    margin-left: -35px;\n  }\n  .uk-grid-large > * {\n    padding-left: 35px;\n  }\n  /* Vertical */\n  .uk-grid-large + .uk-grid-large,\n  .uk-grid-large-margin,\n  .uk-grid-large > * > .uk-panel + .uk-panel {\n    margin-top: 35px;\n  }\n}\n/* Extra Large screens */\n@media (min-width: 1220px) {\n  /* Horizontal */\n  .uk-grid-large {\n    margin-left: -50px;\n  }\n  .uk-grid-large > * {\n    padding-left: 50px;\n  }\n  /* Vertical */\n  .uk-grid-large + .uk-grid-large,\n  .uk-grid-large-margin,\n  .uk-grid-large > * > .uk-panel + .uk-panel {\n    margin-top: 50px;\n  }\n}\n/* Modifier: `uk-grid-divider`\n ========================================================================== */\n/*\n * Horizontal divider\n * Only works with the default gutter. Does not work with gutter collapse, small or large.\n * Does not work with `uk-push-*`, `uk-pull-*` and not if the columns float into the next row.\n */\n.uk-grid-divider:not(:empty) {\n  margin-left: -25px;\n  margin-right: -25px;\n}\n.uk-grid-divider > * {\n  padding-left: 25px;\n  padding-right: 25px;\n}\n.uk-grid-divider > [class*='uk-width-1-']:not(.uk-width-1-1):nth-child(n+2),\n.uk-grid-divider > [class*='uk-width-2-']:nth-child(n+2),\n.uk-grid-divider > [class*='uk-width-3-']:nth-child(n+2),\n.uk-grid-divider > [class*='uk-width-4-']:nth-child(n+2),\n.uk-grid-divider > [class*='uk-width-5-']:nth-child(n+2),\n.uk-grid-divider > [class*='uk-width-6-']:nth-child(n+2),\n.uk-grid-divider > [class*='uk-width-7-']:nth-child(n+2),\n.uk-grid-divider > [class*='uk-width-8-']:nth-child(n+2),\n.uk-grid-divider > [class*='uk-width-9-']:nth-child(n+2) {\n  border-left: 1px solid #ddd;\n}\n/* Tablet and bigger */\n@media (min-width: 768px) {\n  .uk-grid-divider > [class*='uk-width-medium-']:not(.uk-width-medium-1-1):nth-child(n+2) {\n    border-left: 1px solid #ddd;\n  }\n}\n/* Desktop and bigger */\n@media (min-width: 960px) {\n  .uk-grid-divider > [class*='uk-width-large-']:not(.uk-width-large-1-1):nth-child(n+2) {\n    border-left: 1px solid #ddd;\n  }\n}\n/* Large screen and bigger */\n@media (min-width: 1220px) {\n  /*\n     * Large gutter\n     */\n  .uk-grid-divider:not(:empty) {\n    margin-left: -35px;\n    margin-right: -35px;\n  }\n  .uk-grid-divider > * {\n    padding-left: 35px;\n    padding-right: 35px;\n  }\n  .uk-grid-divider:empty {\n    margin-top: 35px;\n    margin-bottom: 35px;\n  }\n}\n/*\n * Vertical divider\n */\n.uk-grid-divider:empty {\n  margin-top: 25px;\n  margin-bottom: 25px;\n  border-top: 1px solid #ddd;\n}\n/* Match panels in grids\n ========================================================================== */\n/*\n * 1. Behave like a block element\n */\n.uk-grid-match > * {\n  display: -ms-flexbox;\n  display: -webkit-flex;\n  display: flex;\n  /* 1 */\n  -ms-flex-wrap: wrap;\n  -webkit-flex-wrap: wrap;\n  flex-wrap: wrap;\n}\n.uk-grid-match > * > * {\n  /* 1 */\n  -ms-flex: none;\n  -webkit-flex: none;\n  flex: none;\n  box-sizing: border-box;\n  width: 100%;\n}\n/* Even grid cell widths\n ========================================================================== */\n[class*='uk-grid-width'] > * {\n  box-sizing: border-box;\n  width: 100%;\n}\n.uk-grid-width-1-2 > * {\n  width: 50%;\n}\n.uk-grid-width-1-3 > * {\n  width: 33.333%;\n}\n.uk-grid-width-1-4 > * {\n  width: 25%;\n}\n.uk-grid-width-1-5 > * {\n  width: 20%;\n}\n.uk-grid-width-1-6 > * {\n  width: 16.666%;\n}\n.uk-grid-width-1-10 > * {\n  width: 10%;\n}\n.uk-grid-width-auto > * {\n  width: auto;\n}\n/* Phone landscape and bigger */\n@media (min-width: 480px) {\n  .uk-grid-width-small-1-1 > * {\n    width: 100%;\n  }\n  .uk-grid-width-small-1-2 > * {\n    width: 50%;\n  }\n  .uk-grid-width-small-1-3 > * {\n    width: 33.333%;\n  }\n  .uk-grid-width-small-1-4 > * {\n    width: 25%;\n  }\n  .uk-grid-width-small-1-5 > * {\n    width: 20%;\n  }\n  .uk-grid-width-small-1-6 > * {\n    width: 16.666%;\n  }\n  .uk-grid-width-small-1-10 > * {\n    width: 10%;\n  }\n}\n/* Tablet and bigger */\n@media (min-width: 768px) {\n  .uk-grid-width-medium-1-1 > * {\n    width: 100%;\n  }\n  .uk-grid-width-medium-1-2 > * {\n    width: 50%;\n  }\n  .uk-grid-width-medium-1-3 > * {\n    width: 33.333%;\n  }\n  .uk-grid-width-medium-1-4 > * {\n    width: 25%;\n  }\n  .uk-grid-width-medium-1-5 > * {\n    width: 20%;\n  }\n  .uk-grid-width-medium-1-6 > * {\n    width: 16.666%;\n  }\n  .uk-grid-width-medium-1-10 > * {\n    width: 10%;\n  }\n}\n/* Desktop and bigger */\n@media (min-width: 960px) {\n  .uk-grid-width-large-1-1 > * {\n    width: 100%;\n  }\n  .uk-grid-width-large-1-2 > * {\n    width: 50%;\n  }\n  .uk-grid-width-large-1-3 > * {\n    width: 33.333%;\n  }\n  .uk-grid-width-large-1-4 > * {\n    width: 25%;\n  }\n  .uk-grid-width-large-1-5 > * {\n    width: 20%;\n  }\n  .uk-grid-width-large-1-6 > * {\n    width: 16.666%;\n  }\n  .uk-grid-width-large-1-10 > * {\n    width: 10%;\n  }\n}\n/* Large screen and bigger */\n@media (min-width: 1220px) {\n  .uk-grid-width-xlarge-1-1 > * {\n    width: 100%;\n  }\n  .uk-grid-width-xlarge-1-2 > * {\n    width: 50%;\n  }\n  .uk-grid-width-xlarge-1-3 > * {\n    width: 33.333%;\n  }\n  .uk-grid-width-xlarge-1-4 > * {\n    width: 25%;\n  }\n  .uk-grid-width-xlarge-1-5 > * {\n    width: 20%;\n  }\n  .uk-grid-width-xlarge-1-6 > * {\n    width: 16.666%;\n  }\n  .uk-grid-width-xlarge-1-10 > * {\n    width: 10%;\n  }\n}\n/* Sub-objects: `uk-width-*`\n ========================================================================== */\n[class*='uk-width'] {\n  box-sizing: border-box;\n  width: 100%;\n}\n/*\n * Widths\n */\n/* Whole */\n.uk-width-1-1 {\n  width: 100%;\n}\n/* Halves */\n.uk-width-1-2,\n.uk-width-2-4,\n.uk-width-3-6,\n.uk-width-5-10 {\n  width: 50%;\n}\n/* Thirds */\n.uk-width-1-3,\n.uk-width-2-6 {\n  width: 33.333%;\n}\n.uk-width-2-3,\n.uk-width-4-6 {\n  width: 66.666%;\n}\n/* Quarters */\n.uk-width-1-4 {\n  width: 25%;\n}\n.uk-width-3-4 {\n  width: 75%;\n}\n/* Fifths */\n.uk-width-1-5,\n.uk-width-2-10 {\n  width: 20%;\n}\n.uk-width-2-5,\n.uk-width-4-10 {\n  width: 40%;\n}\n.uk-width-3-5,\n.uk-width-6-10 {\n  width: 60%;\n}\n.uk-width-4-5,\n.uk-width-8-10 {\n  width: 80%;\n}\n/* Sixths */\n.uk-width-1-6 {\n  width: 16.666%;\n}\n.uk-width-5-6 {\n  width: 83.333%;\n}\n/* Tenths */\n.uk-width-1-10 {\n  width: 10%;\n}\n.uk-width-3-10 {\n  width: 30%;\n}\n.uk-width-7-10 {\n  width: 70%;\n}\n.uk-width-9-10 {\n  width: 90%;\n}\n/* Phone landscape and bigger */\n@media (min-width: 480px) {\n  /* Whole */\n  .uk-width-small-1-1 {\n    width: 100%;\n  }\n  /* Halves */\n  .uk-width-small-1-2,\n  .uk-width-small-2-4,\n  .uk-width-small-3-6,\n  .uk-width-small-5-10 {\n    width: 50%;\n  }\n  /* Thirds */\n  .uk-width-small-1-3,\n  .uk-width-small-2-6 {\n    width: 33.333%;\n  }\n  .uk-width-small-2-3,\n  .uk-width-small-4-6 {\n    width: 66.666%;\n  }\n  /* Quarters */\n  .uk-width-small-1-4 {\n    width: 25%;\n  }\n  .uk-width-small-3-4 {\n    width: 75%;\n  }\n  /* Fifths */\n  .uk-width-small-1-5,\n  .uk-width-small-2-10 {\n    width: 20%;\n  }\n  .uk-width-small-2-5,\n  .uk-width-small-4-10 {\n    width: 40%;\n  }\n  .uk-width-small-3-5,\n  .uk-width-small-6-10 {\n    width: 60%;\n  }\n  .uk-width-small-4-5,\n  .uk-width-small-8-10 {\n    width: 80%;\n  }\n  /* Sixths */\n  .uk-width-small-1-6 {\n    width: 16.666%;\n  }\n  .uk-width-small-5-6 {\n    width: 83.333%;\n  }\n  /* Tenths */\n  .uk-width-small-1-10 {\n    width: 10%;\n  }\n  .uk-width-small-3-10 {\n    width: 30%;\n  }\n  .uk-width-small-7-10 {\n    width: 70%;\n  }\n  .uk-width-small-9-10 {\n    width: 90%;\n  }\n}\n/* Tablet and bigger */\n@media (min-width: 768px) {\n  /* Whole */\n  .uk-width-medium-1-1 {\n    width: 100%;\n  }\n  /* Halves */\n  .uk-width-medium-1-2,\n  .uk-width-medium-2-4,\n  .uk-width-medium-3-6,\n  .uk-width-medium-5-10 {\n    width: 50%;\n  }\n  /* Thirds */\n  .uk-width-medium-1-3,\n  .uk-width-medium-2-6 {\n    width: 33.333%;\n  }\n  .uk-width-medium-2-3,\n  .uk-width-medium-4-6 {\n    width: 66.666%;\n  }\n  /* Quarters */\n  .uk-width-medium-1-4 {\n    width: 25%;\n  }\n  .uk-width-medium-3-4 {\n    width: 75%;\n  }\n  /* Fifths */\n  .uk-width-medium-1-5,\n  .uk-width-medium-2-10 {\n    width: 20%;\n  }\n  .uk-width-medium-2-5,\n  .uk-width-medium-4-10 {\n    width: 40%;\n  }\n  .uk-width-medium-3-5,\n  .uk-width-medium-6-10 {\n    width: 60%;\n  }\n  .uk-width-medium-4-5,\n  .uk-width-medium-8-10 {\n    width: 80%;\n  }\n  /* Sixths */\n  .uk-width-medium-1-6 {\n    width: 16.666%;\n  }\n  .uk-width-medium-5-6 {\n    width: 83.333%;\n  }\n  /* Tenths */\n  .uk-width-medium-1-10 {\n    width: 10%;\n  }\n  .uk-width-medium-3-10 {\n    width: 30%;\n  }\n  .uk-width-medium-7-10 {\n    width: 70%;\n  }\n  .uk-width-medium-9-10 {\n    width: 90%;\n  }\n}\n/* Desktop and bigger */\n@media (min-width: 960px) {\n  /* Whole */\n  .uk-width-large-1-1 {\n    width: 100%;\n  }\n  /* Halves */\n  .uk-width-large-1-2,\n  .uk-width-large-2-4,\n  .uk-width-large-3-6,\n  .uk-width-large-5-10 {\n    width: 50%;\n  }\n  /* Thirds */\n  .uk-width-large-1-3,\n  .uk-width-large-2-6 {\n    width: 33.333%;\n  }\n  .uk-width-large-2-3,\n  .uk-width-large-4-6 {\n    width: 66.666%;\n  }\n  /* Quarters */\n  .uk-width-large-1-4 {\n    width: 25%;\n  }\n  .uk-width-large-3-4 {\n    width: 75%;\n  }\n  /* Fifths */\n  .uk-width-large-1-5,\n  .uk-width-large-2-10 {\n    width: 20%;\n  }\n  .uk-width-large-2-5,\n  .uk-width-large-4-10 {\n    width: 40%;\n  }\n  .uk-width-large-3-5,\n  .uk-width-large-6-10 {\n    width: 60%;\n  }\n  .uk-width-large-4-5,\n  .uk-width-large-8-10 {\n    width: 80%;\n  }\n  /* Sixths */\n  .uk-width-large-1-6 {\n    width: 16.666%;\n  }\n  .uk-width-large-5-6 {\n    width: 83.333%;\n  }\n  /* Tenths */\n  .uk-width-large-1-10 {\n    width: 10%;\n  }\n  .uk-width-large-3-10 {\n    width: 30%;\n  }\n  .uk-width-large-7-10 {\n    width: 70%;\n  }\n  .uk-width-large-9-10 {\n    width: 90%;\n  }\n}\n/* Large screen and bigger */\n@media (min-width: 1220px) {\n  /* Whole */\n  .uk-width-xlarge-1-1 {\n    width: 100%;\n  }\n  /* Halves */\n  .uk-width-xlarge-1-2,\n  .uk-width-xlarge-2-4,\n  .uk-width-xlarge-3-6,\n  .uk-width-xlarge-5-10 {\n    width: 50%;\n  }\n  /* Thirds */\n  .uk-width-xlarge-1-3,\n  .uk-width-xlarge-2-6 {\n    width: 33.333%;\n  }\n  .uk-width-xlarge-2-3,\n  .uk-width-xlarge-4-6 {\n    width: 66.666%;\n  }\n  /* Quarters */\n  .uk-width-xlarge-1-4 {\n    width: 25%;\n  }\n  .uk-width-xlarge-3-4 {\n    width: 75%;\n  }\n  /* Fifths */\n  .uk-width-xlarge-1-5,\n  .uk-width-xlarge-2-10 {\n    width: 20%;\n  }\n  .uk-width-xlarge-2-5,\n  .uk-width-xlarge-4-10 {\n    width: 40%;\n  }\n  .uk-width-xlarge-3-5,\n  .uk-width-xlarge-6-10 {\n    width: 60%;\n  }\n  .uk-width-xlarge-4-5,\n  .uk-width-xlarge-8-10 {\n    width: 80%;\n  }\n  /* Sixths */\n  .uk-width-xlarge-1-6 {\n    width: 16.666%;\n  }\n  .uk-width-xlarge-5-6 {\n    width: 83.333%;\n  }\n  /* Tenths */\n  .uk-width-xlarge-1-10 {\n    width: 10%;\n  }\n  .uk-width-xlarge-3-10 {\n    width: 30%;\n  }\n  .uk-width-xlarge-7-10 {\n    width: 70%;\n  }\n  .uk-width-xlarge-9-10 {\n    width: 90%;\n  }\n}\n/* Sub-object: `uk-push-*` and `uk-pull-*`\n ========================================================================== */\n/*\n * Source ordering\n * Works only with `uk-width-medium-*`\n */\n/* Tablet and bigger */\n@media (min-width: 768px) {\n  [class*='uk-push-'],\n  [class*='uk-pull-'] {\n    position: relative;\n  }\n  /*\n     * Push\n     */\n  /* Halves */\n  .uk-push-1-2,\n  .uk-push-2-4,\n  .uk-push-3-6,\n  .uk-push-5-10 {\n    left: 50%;\n  }\n  /* Thirds */\n  .uk-push-1-3,\n  .uk-push-2-6 {\n    left: 33.333%;\n  }\n  .uk-push-2-3,\n  .uk-push-4-6 {\n    left: 66.666%;\n  }\n  /* Quarters */\n  .uk-push-1-4 {\n    left: 25%;\n  }\n  .uk-push-3-4 {\n    left: 75%;\n  }\n  /* Fifths */\n  .uk-push-1-5,\n  .uk-push-2-10 {\n    left: 20%;\n  }\n  .uk-push-2-5,\n  .uk-push-4-10 {\n    left: 40%;\n  }\n  .uk-push-3-5,\n  .uk-push-6-10 {\n    left: 60%;\n  }\n  .uk-push-4-5,\n  .uk-push-8-10 {\n    left: 80%;\n  }\n  /* Sixths */\n  .uk-push-1-6 {\n    left: 16.666%;\n  }\n  .uk-push-5-6 {\n    left: 83.333%;\n  }\n  /* Tenths */\n  .uk-push-1-10 {\n    left: 10%;\n  }\n  .uk-push-3-10 {\n    left: 30%;\n  }\n  .uk-push-7-10 {\n    left: 70%;\n  }\n  .uk-push-9-10 {\n    left: 90%;\n  }\n  /*\n     * Pull\n     */\n  /* Halves */\n  .uk-pull-1-2,\n  .uk-pull-2-4,\n  .uk-pull-3-6,\n  .uk-pull-5-10 {\n    left: -50%;\n  }\n  /* Thirds */\n  .uk-pull-1-3,\n  .uk-pull-2-6 {\n    left: -33.333%;\n  }\n  .uk-pull-2-3,\n  .uk-pull-4-6 {\n    left: -66.666%;\n  }\n  /* Quarters */\n  .uk-pull-1-4 {\n    left: -25%;\n  }\n  .uk-pull-3-4 {\n    left: -75%;\n  }\n  /* Fifths */\n  .uk-pull-1-5,\n  .uk-pull-2-10 {\n    left: -20%;\n  }\n  .uk-pull-2-5,\n  .uk-pull-4-10 {\n    left: -40%;\n  }\n  .uk-pull-3-5,\n  .uk-pull-6-10 {\n    left: -60%;\n  }\n  .uk-pull-4-5,\n  .uk-pull-8-10 {\n    left: -80%;\n  }\n  /* Sixths */\n  .uk-pull-1-6 {\n    left: -16.666%;\n  }\n  .uk-pull-5-6 {\n    left: -83.333%;\n  }\n  /* Tenths */\n  .uk-pull-1-10 {\n    left: -10%;\n  }\n  .uk-pull-3-10 {\n    left: -30%;\n  }\n  .uk-pull-7-10 {\n    left: -70%;\n  }\n  .uk-pull-9-10 {\n    left: -90%;\n  }\n}\n/* ========================================================================\n   Component: Panel\n ========================================================================== */\n/*\n * 1. Needed for `a` elements\n * 2. Create position context for badges\n */\n.uk-panel {\n  /* 1 */\n  display: block;\n  /* 2 */\n  position: relative;\n}\n/*\n * Allow panels to be anchors\n */\n.uk-panel,\n.uk-panel:hover {\n  text-decoration: none;\n}\n/*\n * Micro clearfix to make panels more robust\n */\n.uk-panel:before,\n.uk-panel:after {\n  content: \"\";\n  display: table;\n}\n.uk-panel:after {\n  clear: both;\n}\n/*\n * Remove margin from the last-child if not `uk-widget-title`\n */\n.uk-panel > :not(.uk-panel-title):last-child {\n  margin-bottom: 0;\n}\n/* Sub-object: `uk-panel-title`\n ========================================================================== */\n.uk-panel-title {\n  margin-top: 0;\n  margin-bottom: 15px;\n  font-size: 18px;\n  line-height: 24px;\n  font-weight: normal;\n  text-transform: none;\n  color: #444;\n}\n/* Sub-object: `uk-panel-badge`\n ========================================================================== */\n.uk-panel-badge {\n  position: absolute;\n  top: 0;\n  right: 0;\n  z-index: 1;\n}\n/* Sub-object: `uk-panel-teaser`\n ========================================================================== */\n.uk-panel-teaser {\n  margin-bottom: 15px;\n}\n/* Sub-object: `uk-panel-body`\n ========================================================================== */\n.uk-panel-body {\n  padding: 15px;\n}\n/* Modifier: `uk-panel-box`\n ========================================================================== */\n.uk-panel-box {\n  padding: 15px;\n  background: #f5f5f5;\n  color: #444;\n}\n.uk-panel-box-hover:hover {\n  color: #444;\n}\n.uk-panel-box .uk-panel-title {\n  color: #444;\n}\n.uk-panel-box .uk-panel-badge {\n  top: 10px;\n  right: 10px;\n}\n.uk-panel-box > .uk-panel-teaser {\n  margin-top: -15px;\n  margin-left: -15px;\n  margin-right: -15px;\n}\n/*\n * Nav in panel\n */\n.uk-panel-box > .uk-nav-side {\n  margin: 0 -15px;\n}\n/*\n * Sub-modifier: `uk-panel-box-primary`\n */\n.uk-panel-box-primary {\n  background-color: #ebf7fd;\n  color: #2d7091;\n}\n.uk-panel-box-primary-hover:hover {\n  color: #2d7091;\n}\n.uk-panel-box-primary .uk-panel-title {\n  color: #2d7091;\n}\n/*\n * Sub-modifier: `uk-panel-box-secondary`\n */\n.uk-panel-box-secondary {\n  background-color: #eee;\n  color: #444;\n}\n.uk-panel-box-secondary-hover:hover {\n  color: #444;\n}\n.uk-panel-box-secondary .uk-panel-title {\n  color: #444;\n}\n/* Modifier: `uk-panel-hover`\n ========================================================================== */\n.uk-panel-hover {\n  padding: 15px;\n  color: #444;\n}\n.uk-panel-hover:hover {\n  background: #f5f5f5;\n  color: #444;\n}\n.uk-panel-hover .uk-panel-badge {\n  top: 10px;\n  right: 10px;\n}\n.uk-panel-hover > .uk-panel-teaser {\n  margin-top: -15px;\n  margin-left: -15px;\n  margin-right: -15px;\n}\n/* Modifier: `uk-panel-header`\n ========================================================================== */\n.uk-panel-header .uk-panel-title {\n  padding-bottom: 10px;\n  border-bottom: 1px solid #ddd;\n  color: #444;\n}\n/* Modifier: `uk-panel-space`\n ========================================================================== */\n.uk-panel-space {\n  padding: 30px;\n}\n.uk-panel-space .uk-panel-badge {\n  top: 30px;\n  right: 30px;\n}\n/* Modifier: `uk-panel-divider`\n ========================================================================== */\n.uk-panel + .uk-panel-divider {\n  margin-top: 50px !important;\n}\n.uk-panel + .uk-panel-divider:before {\n  content: \"\";\n  display: block;\n  position: absolute;\n  top: -25px;\n  left: 0;\n  right: 0;\n  border-top: 1px solid #ddd;\n}\n/* Large screen and bigger */\n@media (min-width: 1220px) {\n  .uk-panel + .uk-panel-divider {\n    margin-top: 70px !important;\n  }\n  .uk-panel + .uk-panel-divider:before {\n    top: -35px;\n  }\n}\n/* ========================================================================\n   Component: Block\n ========================================================================== */\n.uk-block {\n  position: relative;\n  box-sizing: border-box;\n  padding-top: 20px;\n  padding-bottom: 20px;\n}\n/* Phone landscape and bigger */\n@media (min-width: 768px) {\n  .uk-block {\n    padding-top: 50px;\n    padding-bottom: 50px;\n  }\n}\n/*\n * Micro clearfix to make blocks more robust\n */\n.uk-block:before,\n.uk-block:after {\n  content: \"\";\n  display: table;\n}\n.uk-block:after {\n  clear: both;\n}\n/*\n * Remove margin from the last-child\n */\n.uk-block > :last-child {\n  margin-bottom: 0;\n}\n/* Padding Modifier\n ========================================================================== */\n/*\n * Large padding\n */\n.uk-block-large {\n  padding-top: 20px;\n  padding-bottom: 20px;\n}\n/* Tablets and bigger */\n@media (min-width: 768px) {\n  .uk-block-large {\n    padding-top: 50px;\n    padding-bottom: 50px;\n  }\n}\n/* Desktop and bigger */\n@media (min-width: 960px) {\n  .uk-block-large {\n    padding-top: 100px;\n    padding-bottom: 100px;\n  }\n}\n/* Color Modifier\n ========================================================================== */\n/*\n * Default\n */\n.uk-block-default {\n  background: #fff;\n}\n/*\n * Muted\n */\n.uk-block-muted {\n  background: #f9f9f9;\n}\n/*\n * Primary\n */\n.uk-block-primary {\n  background: #00a8e6;\n}\n/*\n * Secondary\n */\n.uk-block-secondary {\n  background: #222;\n}\n/*\n     * Adjust padding between equal colored blocks\n     */\n.uk-block-default + .uk-block-default,\n.uk-block-muted + .uk-block-muted,\n.uk-block-primary + .uk-block-primary,\n.uk-block-secondary + .uk-block-secondary {\n  padding-top: 0;\n}\n/* ========================================================================\n   Component: Article\n ========================================================================== */\n/*\n * Micro clearfix to make articles more robust\n */\n.uk-article:before,\n.uk-article:after {\n  content: \"\";\n  display: table;\n}\n.uk-article:after {\n  clear: both;\n}\n/*\n * Remove margin from the last-child\n */\n.uk-article > :last-child {\n  margin-bottom: 0;\n}\n/*\n * Vertical gutter for articles\n */\n.uk-article + .uk-article {\n  margin-top: 25px;\n}\n/* Sub-object `uk-article-title`\n ========================================================================== */\n.uk-article-title {\n  font-size: 36px;\n  line-height: 42px;\n  font-weight: normal;\n  text-transform: none;\n}\n.uk-article-title a {\n  color: inherit;\n  text-decoration: none;\n}\n/* Sub-object `uk-article-meta`\n ========================================================================== */\n.uk-article-meta {\n  font-size: 12px;\n  line-height: 18px;\n  color: #999;\n}\n/* Sub-object `uk-article-lead`\n ========================================================================== */\n.uk-article-lead {\n  color: #444;\n  font-size: 18px;\n  line-height: 24px;\n  font-weight: normal;\n}\n/* Sub-object `uk-article-divider`\n ========================================================================== */\n.uk-article-divider {\n  margin-bottom: 25px;\n  border-color: #ddd;\n}\n* + .uk-article-divider {\n  margin-top: 25px;\n}\n/* ========================================================================\n   Component: Comment\n ========================================================================== */\n/* Sub-object `uk-comment-header`\n ========================================================================== */\n.uk-comment-header {\n  margin-bottom: 15px;\n}\n/*\n * Micro clearfix\n */\n.uk-comment-header:before,\n.uk-comment-header:after {\n  content: \"\";\n  display: table;\n}\n.uk-comment-header:after {\n  clear: both;\n}\n/* Sub-object `uk-comment-avatar`\n ========================================================================== */\n.uk-comment-avatar {\n  margin-right: 15px;\n  float: left;\n}\n/* Sub-object `uk-comment-title`\n ========================================================================== */\n.uk-comment-title {\n  margin: 5px 0 0 0;\n  font-size: 16px;\n  line-height: 22px;\n}\n/* Sub-object `uk-comment-meta`\n ========================================================================== */\n.uk-comment-meta {\n  margin: 2px 0 0 0;\n  font-size: 11px;\n  line-height: 16px;\n  color: #999;\n}\n/* Sub-object `uk-comment-body`\n ========================================================================== */\n/*\n * Remove margin from the last-child\n */\n.uk-comment-body > :last-child {\n  margin-bottom: 0;\n}\n/* Sub-object `uk-comment-list`\n ========================================================================== */\n.uk-comment-list {\n  padding: 0;\n  list-style: none;\n}\n.uk-comment-list .uk-comment + ul {\n  margin: 15px 0 0 0;\n  list-style: none;\n}\n.uk-comment-list > li:nth-child(n+2),\n.uk-comment-list .uk-comment + ul > li:nth-child(n+2) {\n  margin-top: 15px;\n}\n/* Tablet and bigger */\n@media (min-width: 768px) {\n  .uk-comment-list .uk-comment + ul {\n    padding-left: 100px;\n  }\n}\n/* Modifier `uk-comment-primary`\n ========================================================================== */\n/* ========================================================================\n   Component: Cover\n ========================================================================== */\n/*\n * Background image always covers and centers its element\n */\n.uk-cover-background {\n  background-position: 50% 50%;\n  background-size: cover;\n  background-repeat: no-repeat;\n}\n/*\n * Emulates image cover, works with video and image elements\n * 1. Parent container which clips resized object\n * 2. Resizes the object to always covers its container\n * 3. Reset the responsive image CSS\n * 4. Center object\n */\n/* 1 */\n.uk-cover {\n  overflow: hidden;\n}\n.uk-cover-object {\n  /* 2 */\n  width: auto;\n  height: auto;\n  min-width: 100%;\n  min-height: 100%;\n  /* 3 */\n  max-width: none;\n  /* 4 */\n  position: relative;\n  left: 50%;\n  top: 50%;\n  -webkit-transform: translate(-50%, -50%);\n  transform: translate(-50%, -50%);\n}\n/*\n * To center iframes use `data-uk-cover` JavaScript\n */\n[data-uk-cover] {\n  position: relative;\n  left: 50%;\n  top: 50%;\n  -webkit-transform: translate(-50%, -50%);\n  transform: translate(-50%, -50%);\n}\n/* ========================================================================\n   Component: Nav\n ========================================================================== */\n.uk-nav,\n.uk-nav ul {\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n/*\n * Items\n */\n.uk-nav li > a {\n  display: block;\n  text-decoration: none;\n}\n.uk-nav > li > a {\n  padding: 5px 15px;\n}\n/*\n * Nested items\n */\n.uk-nav ul {\n  padding-left: 15px;\n}\n.uk-nav ul a {\n  padding: 2px 0;\n}\n/*\n * Item subtitle\n */\n.uk-nav li > a > div {\n  font-size: 12px;\n  line-height: 18px;\n}\n/* Sub-object: `uk-nav-header`\n ========================================================================== */\n.uk-nav-header {\n  padding: 5px 15px;\n  text-transform: uppercase;\n  font-weight: bold;\n  font-size: 12px;\n}\n.uk-nav-header:not(:first-child) {\n  margin-top: 15px;\n}\n/* Sub-object: `uk-nav-divider`\n ========================================================================== */\n.uk-nav-divider {\n  margin: 9px 15px;\n}\n/* Sub-object: `uk-nav-sub`\n ========================================================================== */\n/*\n * `ul` needed for higher specificity to override padding\n */\nul.uk-nav-sub {\n  padding: 5px 0 5px 15px;\n}\n/* Modifier: `uk-nav-parent-icon`\n ========================================================================== */\n.uk-nav-parent-icon > .uk-parent > a:after {\n  content: \"\\f104\";\n  width: 20px;\n  margin-right: -10px;\n  float: right;\n  font-family: FontAwesome;\n  text-align: center;\n}\n.uk-nav-parent-icon > .uk-parent.uk-open > a:after {\n  content: \"\\f107\";\n}\n/* Modifier `uk-nav-side`\n ========================================================================== */\n/*\n * Items\n */\n.uk-nav-side > li > a {\n  color: #444;\n}\n/*\n * Hover\n * 1. Apply hover style also to focus state\n * 2. Remove default focus style\n */\n.uk-nav-side > li > a:hover,\n.uk-nav-side > li > a:focus {\n  background: rgba(0, 0, 0, 0.05);\n  color: #444;\n  /* 2 */\n  outline: none;\n}\n/* Active */\n.uk-nav-side > li.uk-active > a {\n  background: #00a8e6;\n  color: #fff;\n}\n/*\n * Sub-object: `uk-nav-header`\n */\n.uk-nav-side .uk-nav-header {\n  color: #444;\n}\n/*\n * Sub-object: `uk-nav-divider`\n */\n.uk-nav-side .uk-nav-divider {\n  border-top: 1px solid #ddd;\n}\n/*\n * Nested items\n */\n.uk-nav-side ul a {\n  color: #07D;\n}\n.uk-nav-side ul a:hover {\n  color: #059;\n}\n/* Modifier `uk-nav-dropdown`\n ========================================================================== */\n/*\n * Items\n */\n.uk-nav-dropdown > li > a {\n  color: #444;\n}\n/*\n * Hover\n * 1. Apply hover style also to focus state\n * 2. Remove default focus style\n */\n.uk-nav-dropdown > li > a:hover,\n.uk-nav-dropdown > li > a:focus {\n  background: #00a8e6;\n  color: #fff;\n  /* 2 */\n  outline: none;\n}\n/*\n * Sub-object: `uk-nav-header`\n */\n.uk-nav-dropdown .uk-nav-header {\n  color: #999;\n}\n/*\n * Sub-object: `uk-nav-divider`\n */\n.uk-nav-dropdown .uk-nav-divider {\n  border-top: 1px solid #ddd;\n}\n/*\n * Nested items\n */\n.uk-nav-dropdown ul a {\n  color: #07D;\n}\n.uk-nav-dropdown ul a:hover {\n  color: #059;\n}\n/* Modifier `uk-nav-navbar`\n ========================================================================== */\n/*\n * Items\n */\n.uk-nav-navbar > li > a {\n  color: #444;\n}\n/*\n * Hover\n * 1. Apply hover style also to focus state\n * 2. Remove default focus style\n */\n.uk-nav-navbar > li > a:hover,\n.uk-nav-navbar > li > a:focus {\n  background: #00a8e6;\n  color: #fff;\n  /* 2 */\n  outline: none;\n}\n/*\n * Sub-object: `uk-nav-header`\n */\n.uk-nav-navbar .uk-nav-header {\n  color: #999;\n}\n/*\n * Sub-object: `uk-nav-divider`\n */\n.uk-nav-navbar .uk-nav-divider {\n  border-top: 1px solid #ddd;\n}\n/*\n * Nested items\n */\n.uk-nav-navbar ul a {\n  color: #07D;\n}\n.uk-nav-navbar ul a:hover {\n  color: #059;\n}\n/* Modifier `uk-nav-offcanvas`\n ========================================================================== */\n/*\n * Items\n */\n.uk-nav-offcanvas > li > a {\n  color: #ccc;\n  padding: 10px 15px;\n}\n/*\n * Hover\n * No hover on touch devices because it behaves buggy in fixed offcanvas\n * 1. Apply hover style also to focus state\n * 2. Remove default focus style\n */\n.uk-nav-offcanvas > .uk-open > a,\nhtml:not(.uk-touch) .uk-nav-offcanvas > li > a:hover,\nhtml:not(.uk-touch) .uk-nav-offcanvas > li > a:focus {\n  background: #404040;\n  color: #fff;\n  /* 2 */\n  outline: none;\n}\n/*\n * Active\n * `html .uk-nav` needed for higher specificity to override hover\n */\nhtml .uk-nav.uk-nav-offcanvas > li.uk-active > a {\n  background: #1a1a1a;\n  color: #fff;\n}\n/*\n * Sub-object: `uk-nav-header`\n */\n.uk-nav-offcanvas .uk-nav-header {\n  color: #777;\n}\n/*\n * Sub-object: `uk-nav-divider`\n */\n.uk-nav-offcanvas .uk-nav-divider {\n  border-top: 1px solid #1a1a1a;\n}\n/*\n * Nested items\n * No hover on touch devices because it behaves buggy in fixed offcanvas\n */\n.uk-nav-offcanvas ul a {\n  color: #ccc;\n}\nhtml:not(.uk-touch) .uk-nav-offcanvas ul a:hover {\n  color: #fff;\n}\n/* ========================================================================\n   Component: Navbar\n ========================================================================== */\n.uk-navbar {\n  background: #eee;\n  color: #444;\n}\n/*\n * Micro clearfix\n */\n.uk-navbar:before,\n.uk-navbar:after {\n  content: \"\";\n  display: table;\n}\n.uk-navbar:after {\n  clear: both;\n}\n/* Sub-object: `uk-navbar-nav`\n ========================================================================== */\n.uk-navbar-nav {\n  margin: 0;\n  padding: 0;\n  list-style: none;\n  float: left;\n}\n/*\n * 1. Create position context for dropdowns\n */\n.uk-navbar-nav > li {\n  float: left;\n  /* 1 */\n  position: relative;\n}\n/*\n * 1. Dimensions\n * 2. Style\n */\n.uk-navbar-nav > li > a {\n  display: block;\n  box-sizing: border-box;\n  text-decoration: none;\n  /* 1 */\n  height: 40px;\n  padding: 0 15px;\n  line-height: 40px;\n  /* 2 */\n  color: #444;\n  font-size: 14px;\n  font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n  font-weight: normal;\n}\n/* Appear not as link */\n.uk-navbar-nav > li > a[href='#'] {\n  cursor: text;\n}\n/*\n * Hover\n * 1. Apply hover style also to focus state\n * 2. Also apply if dropdown is opened\n * 3. Remove default focus style\n */\n.uk-navbar-nav > li:hover > a,\n.uk-navbar-nav > li > a:focus,\n.uk-navbar-nav > li.uk-open > a {\n  background-color: #f5f5f5;\n  color: #444;\n  /* 3 */\n  outline: none;\n}\n/* OnClick */\n.uk-navbar-nav > li > a:active {\n  background-color: #ddd;\n  color: #444;\n}\n/* Active */\n.uk-navbar-nav > li.uk-active > a {\n  background-color: #f5f5f5;\n  color: #444;\n}\n/* Sub-objects: `uk-navbar-nav-subtitle`\n ========================================================================== */\n.uk-navbar-nav .uk-navbar-nav-subtitle {\n  line-height: 28px;\n}\n.uk-navbar-nav-subtitle > div {\n  margin-top: -6px;\n  font-size: 10px;\n  line-height: 12px;\n}\n/* Sub-objects: `uk-navbar-content`, `uk-navbar-brand`, `uk-navbar-toggle`\n ========================================================================== */\n/*\n * Imitate navbar items\n */\n.uk-navbar-content,\n.uk-navbar-brand,\n.uk-navbar-toggle {\n  box-sizing: border-box;\n  display: block;\n  height: 40px;\n  padding: 0 15px;\n  float: left;\n}\n/*\n * Helper to center all child elements vertically\n */\n.uk-navbar-content:before,\n.uk-navbar-brand:before,\n.uk-navbar-toggle:before {\n  content: '';\n  display: inline-block;\n  height: 100%;\n  vertical-align: middle;\n}\n/* Sub-objects: `uk-navbar-content`\n ========================================================================== */\n/*\n * Better sibling spacing\n */\n.uk-navbar-content + .uk-navbar-content:not(.uk-navbar-center) {\n  padding-left: 0;\n}\n/*\n * Link colors\n */\n.uk-navbar-content > a:not([class]) {\n  color: #07D;\n}\n.uk-navbar-content > a:not([class]):hover {\n  color: #059;\n}\n/* Sub-objects: `uk-navbar-brand`\n ========================================================================== */\n.uk-navbar-brand {\n  font-size: 18px;\n  color: #444;\n  text-decoration: none;\n}\n/*\n * 1. Apply hover style also to focus state\n * 2. Remove default focus style\n */\n.uk-navbar-brand:hover,\n.uk-navbar-brand:focus {\n  color: #444;\n  text-decoration: none;\n  /* 2 */\n  outline: none;\n}\n/* Sub-object: `uk-navbar-toggle`\n ========================================================================== */\n.uk-navbar-toggle {\n  font-size: 18px;\n  color: #444;\n  text-decoration: none;\n}\n/*\n * 1. Apply hover style also to focus state\n * 2. Remove default focus style\n */\n.uk-navbar-toggle:hover,\n.uk-navbar-toggle:focus {\n  color: #444;\n  text-decoration: none;\n  /* 2 */\n  outline: none;\n}\n/*\n * 1. Center icon vertically\n */\n.uk-navbar-toggle:after {\n  content: \"\\f0c9\";\n  font-family: FontAwesome;\n  /* 1 */\n  vertical-align: middle;\n}\n.uk-navbar-toggle-alt:after {\n  content: \"\\f002\";\n}\n/* Sub-object: `uk-navbar-center`\n ========================================================================== */\n/*\n * The element with this class needs to be last child in the navbar\n * 1. This hack is needed because other float elements shift centered text\n */\n.uk-navbar-center {\n  float: none;\n  text-align: center;\n  /* 1 */\n  max-width: 50%;\n  margin-left: auto;\n  margin-right: auto;\n}\n/* Sub-object: `uk-navbar-flip`\n ========================================================================== */\n.uk-navbar-flip {\n  float: right;\n}\n/* ========================================================================\n   Component: Subnav\n ========================================================================== */\n/*\n * 1. Gutter\n * 2. Remove default list style\n */\n.uk-subnav {\n  display: -ms-flexbox;\n  display: -webkit-flex;\n  display: flex;\n  -ms-flex-wrap: wrap;\n  -webkit-flex-wrap: wrap;\n  flex-wrap: wrap;\n  /* 1 */\n  margin-left: -10px;\n  margin-top: -10px;\n  /* 2 */\n  padding: 0;\n  list-style: none;\n}\n/*\n * 1. Space is allocated solely based on content dimensions\n * 2. Horizontal gutter is using `padding` so `uk-width-*` classes can be applied\n * 3. Create position context for dropdowns\n */\n.uk-subnav > * {\n  /* 1 */\n  -ms-flex: none;\n  -webkit-flex: none;\n  flex: none;\n  /* 2 */\n  padding-left: 10px;\n  margin-top: 10px;\n  /* 3 */\n  position: relative;\n}\n/*\n * DEPRECATED IE9 Support\n */\n.uk-subnav:before,\n.uk-subnav:after {\n  content: \"\";\n  display: block;\n  overflow: hidden;\n}\n.uk-subnav:after {\n  clear: both;\n}\n.uk-subnav > * {\n  float: left;\n}\n/* Items\n ========================================================================== */\n.uk-subnav > * > * {\n  display: inline-block;\n  color: #444;\n}\n/*\n * Hover\n * 1. Apply hover style also to focus state\n */\n.uk-subnav > * > :hover,\n.uk-subnav > * > :focus {\n  color: #07D;\n  text-decoration: none;\n}\n/*\n * Active\n */\n.uk-subnav > .uk-active > * {\n  color: #07D;\n}\n/* Modifier: 'subnav-line'\n ========================================================================== */\n.uk-subnav-line > :before {\n  content: \"\";\n  display: inline-block;\n  height: 10px;\n  vertical-align: middle;\n}\n.uk-subnav-line > :nth-child(n+2):before {\n  margin-right: 10px;\n  border-left: 1px solid #ddd;\n}\n/* Modifier: 'subnav-pill'\n ========================================================================== */\n.uk-subnav-pill > * > * {\n  padding: 3px 9px;\n}\n/*\n * Hover\n * 1. Apply hover style also to focus state\n * 2. Remove default focus style\n */\n.uk-subnav-pill > * > :hover,\n.uk-subnav-pill > * > :focus {\n  background: #eee;\n  color: #444;\n  text-decoration: none;\n  /* 2 */\n  outline: none;\n}\n/*\n * Active\n * `li` needed for higher specificity to override hover\n */\n.uk-subnav-pill > .uk-active > * {\n  background: #00a8e6;\n  color: #fff;\n}\n/* Disabled state\n ========================================================================== */\n.uk-subnav > .uk-disabled > * {\n  background: none;\n  color: #999;\n  text-decoration: none;\n  cursor: text;\n}\n/* ========================================================================\n   Component: Breadcrumb\n ========================================================================== */\n/*\n * 1. Remove default list style\n * 2. Remove whitespace between child elements when using `inline-block`\n */\n.uk-breadcrumb {\n  /* 1 */\n  padding: 0;\n  list-style: none;\n  /* 2 */\n  font-size: 0.001px;\n}\n/* Items\n ========================================================================== */\n/*\n * Reset whitespace hack\n */\n.uk-breadcrumb > li {\n  font-size: 1rem;\n  vertical-align: top;\n}\n.uk-breadcrumb > li,\n.uk-breadcrumb > li > a,\n.uk-breadcrumb > li > span {\n  display: inline-block;\n}\n.uk-breadcrumb > li:nth-child(n+2):before {\n  content: \"/\";\n  display: inline-block;\n  margin: 0 8px;\n}\n/*\n * Disabled\n */\n.uk-breadcrumb > li:not(.uk-active) > span {\n  color: #999;\n}\n/* ========================================================================\n   Component: Pagination\n ========================================================================== */\n/*\n * 1. Remove default list style\n * 2. Center pagination by default\n * 3. Remove whitespace between child elements when using `inline-block`\n */\n.uk-pagination {\n  /* 1 */\n  padding: 0;\n  list-style: none;\n  /* 2 */\n  text-align: center;\n  /* 3 */\n  font-size: 0.001px;\n}\n/*\n * Micro clearfix\n * Needed if `uk-pagination-previous` or `uk-pagination-next` sub-objects are used\n */\n.uk-pagination:before,\n.uk-pagination:after {\n  content: \"\";\n  display: table;\n}\n.uk-pagination:after {\n  clear: both;\n}\n/* Items\n ========================================================================== */\n/*\n * 1. Reset whitespace hack\n * 2. Remove the gap at the bottom of it container\n */\n.uk-pagination > li {\n  display: inline-block;\n  /* 1 */\n  font-size: 1rem;\n  /* 2 */\n  vertical-align: top;\n}\n.uk-pagination > li:nth-child(n+2) {\n  margin-left: 5px;\n}\n/*\n * 1. Makes pagination more robust against different box-sizing use\n * 2. Reset text-align to center if alignment modifier is used\n */\n.uk-pagination > li > a,\n.uk-pagination > li > span {\n  display: inline-block;\n  min-width: 16px;\n  padding: 3px 5px;\n  line-height: 20px;\n  text-decoration: none;\n  /* 1 */\n  box-sizing: content-box;\n  /* 2 */\n  text-align: center;\n}\n/*\n * Links\n */\n.uk-pagination > li > a {\n  background: #eee;\n  color: #444;\n}\n/*\n * Hover\n * 1. Apply hover style also to focus state\n * 2. Remove default focus style\n */\n.uk-pagination > li > a:hover,\n.uk-pagination > li > a:focus {\n  background-color: #f5f5f5;\n  color: #444;\n  /* 2 */\n  outline: none;\n}\n/* OnClick */\n.uk-pagination > li > a:active {\n  background-color: #ddd;\n  color: #444;\n}\n/*\n * Active\n */\n.uk-pagination > .uk-active > span {\n  background: #00a8e6;\n  color: #fff;\n}\n/*\n * Disabled\n */\n.uk-pagination > .uk-disabled > span {\n  background-color: #f5f5f5;\n  color: #999;\n}\n/* Previous and next navigation\n ========================================================================== */\n.uk-pagination-previous {\n  float: left;\n}\n.uk-pagination-next {\n  float: right;\n}\n/* Alignment modifiers\n ========================================================================== */\n.uk-pagination-left {\n  text-align: left;\n}\n.uk-pagination-right {\n  text-align: right;\n}\n/* ========================================================================\n   Component: Tab\n ========================================================================== */\n.uk-tab {\n  margin: 0;\n  padding: 0;\n  list-style: none;\n  border-bottom: 1px solid #ddd;\n}\n/*\n * Micro clearfix on the deepest container\n */\n.uk-tab:before,\n.uk-tab:after {\n  content: \"\";\n  display: table;\n}\n.uk-tab:after {\n  clear: both;\n}\n/*\n * Items\n * 1. Create position context for dropdowns\n */\n.uk-tab > li {\n  margin-bottom: -1px;\n  float: left;\n  /* 1 */\n  position: relative;\n}\n.uk-tab > li > a {\n  display: block;\n  padding: 8px 12px 8px 12px;\n  border: 1px solid transparent;\n  border-bottom-width: 0;\n  color: #07D;\n  text-decoration: none;\n}\n.uk-tab > li:nth-child(n+2) > a {\n  margin-left: 5px;\n}\n/*\n * Hover\n * 1. Apply hover style also to focus state\n * 2. Also apply if dropdown is opened\n * 3. Remove default focus style\n */\n.uk-tab > li > a:hover,\n.uk-tab > li > a:focus,\n.uk-tab > li.uk-open > a {\n  border-color: #f5f5f5;\n  background: #f5f5f5;\n  color: #059;\n  /* 2 */\n  outline: none;\n}\n.uk-tab > li:not(.uk-active) > a:hover,\n.uk-tab > li:not(.uk-active) > a:focus,\n.uk-tab > li.uk-open:not(.uk-active) > a {\n  margin-bottom: 1px;\n  padding-bottom: 7px;\n}\n/* Active */\n.uk-tab > li.uk-active > a {\n  border-color: #ddd;\n  border-bottom-color: transparent;\n  background: #fff;\n  color: #444;\n}\n/* Disabled */\n.uk-tab > li.uk-disabled > a {\n  color: #999;\n  cursor: text;\n}\n.uk-tab > li.uk-disabled > a:hover,\n.uk-tab > li.uk-disabled > a:focus,\n.uk-tab > li.uk-disabled.uk-active > a {\n  background: none;\n  border-color: transparent;\n}\n/* Modifier: 'tab-flip'\n ========================================================================== */\n.uk-tab-flip > li {\n  float: right;\n}\n.uk-tab-flip > li:nth-child(n+2) > a {\n  margin-left: 0;\n  margin-right: 5px;\n}\n/* Modifier: 'tab-responsive'\n ========================================================================== */\n.uk-tab > li.uk-tab-responsive > a {\n  margin-left: 0;\n  margin-right: 0;\n}\n/*\n * Icon\n */\n.uk-tab-responsive > a:before {\n  content: \"\\f0c9\\00a0\";\n  font-family: FontAwesome;\n}\n/* Modifier: 'tab-center'\n ========================================================================== */\n.uk-tab-center {\n  border-bottom: 1px solid #ddd;\n}\n.uk-tab-center-bottom {\n  border-bottom: none;\n  border-top: 1px solid #ddd;\n}\n.uk-tab-center:before,\n.uk-tab-center:after {\n  content: \"\";\n  display: table;\n}\n.uk-tab-center:after {\n  clear: both;\n}\n/*\n * 1. Using `right` to prevent vertical scrollbar caused by centering if to many tabs\n */\n.uk-tab-center .uk-tab {\n  position: relative;\n  right: 50%;\n  border: none;\n  float: right;\n}\n.uk-tab-center .uk-tab > li {\n  position: relative;\n  right: -50%;\n}\n.uk-tab-center .uk-tab > li > a {\n  text-align: center;\n}\n/* Modifier: 'tab-bottom'\n ========================================================================== */\n.uk-tab-bottom {\n  border-top: 1px solid #ddd;\n  border-bottom: none;\n}\n.uk-tab-bottom > li {\n  margin-top: -1px;\n  margin-bottom: 0;\n}\n.uk-tab-bottom > li > a {\n  padding-top: 8px;\n  padding-bottom: 8px;\n  border-bottom-width: 1px;\n  border-top-width: 0;\n}\n.uk-tab-bottom > li:not(.uk-active) > a:hover,\n.uk-tab-bottom > li:not(.uk-active) > a:focus,\n.uk-tab-bottom > li.uk-open:not(.uk-active) > a {\n  margin-bottom: 0;\n  margin-top: 1px;\n  padding-bottom: 8px;\n  padding-top: 7px;\n}\n.uk-tab-bottom > li.uk-active > a {\n  border-top-color: transparent;\n  border-bottom-color: #ddd;\n}\n/* Modifier: 'tab-grid'\n ========================================================================== */\n/*\n * 1. Create position context to prevent hidden border because of negative `z-index`\n */\n.uk-tab-grid {\n  margin-left: -5px;\n  border-bottom: none;\n  /* 1 */\n  position: relative;\n  z-index: 0;\n}\n.uk-tab-grid:before {\n  display: block;\n  position: absolute;\n  left: 5px;\n  right: 0;\n  bottom: -1px;\n  border-top: 1px solid #ddd;\n  /* 1 */\n  z-index: -1;\n}\n.uk-tab-grid > li:first-child > a {\n  margin-left: 5px;\n}\n.uk-tab-grid > li > a {\n  text-align: center;\n}\n/*\n * If `uk-tab-bottom`\n */\n.uk-tab-grid.uk-tab-bottom {\n  border-top: none;\n}\n.uk-tab-grid.uk-tab-bottom:before {\n  top: -1px;\n  bottom: auto;\n}\n/* Modifier: 'tab-left', 'tab-right'\n ========================================================================== */\n/* Tablet and bigger */\n@media (min-width: 768px) {\n  .uk-tab-left,\n  .uk-tab-right {\n    border-bottom: none;\n  }\n  .uk-tab-left > li,\n  .uk-tab-right > li {\n    margin-bottom: 0;\n    float: none;\n  }\n  .uk-tab-left > li > a,\n  .uk-tab-right > li > a {\n    padding-top: 8px;\n    padding-bottom: 8px;\n  }\n  .uk-tab-left > li:nth-child(n+2) > a,\n  .uk-tab-right > li:nth-child(n+2) > a {\n    margin-left: 0;\n    margin-top: 5px;\n  }\n  .uk-tab-left > li.uk-active > a,\n  .uk-tab-right > li.uk-active > a {\n    border-color: #ddd;\n  }\n  /*\n     * Modifier: 'tab-left'\n     */\n  .uk-tab-left {\n    border-right: 1px solid #ddd;\n  }\n  .uk-tab-left > li {\n    margin-right: -1px;\n  }\n  .uk-tab-left > li > a {\n    border-bottom-width: 1px;\n    border-right-width: 0;\n  }\n  .uk-tab-left > li:not(.uk-active) > a:hover,\n  .uk-tab-left > li:not(.uk-active) > a:focus {\n    margin-bottom: 0;\n    margin-right: 1px;\n    padding-bottom: 8px;\n    padding-right: 11px;\n  }\n  .uk-tab-left > li.uk-active > a {\n    border-right-color: transparent;\n  }\n  /*\n     * Modifier: 'tab-right'\n     */\n  .uk-tab-right {\n    border-left: 1px solid #ddd;\n  }\n  .uk-tab-right > li {\n    margin-left: -1px;\n  }\n  .uk-tab-right > li > a {\n    border-bottom-width: 1px;\n    border-left-width: 0;\n  }\n  .uk-tab-right > li:not(.uk-active) > a:hover,\n  .uk-tab-right > li:not(.uk-active) > a:focus {\n    margin-bottom: 0;\n    margin-left: 1px;\n    padding-bottom: 8px;\n    padding-left: 11px;\n  }\n  .uk-tab-right > li.uk-active > a {\n    border-left-color: transparent;\n  }\n}\n/* ========================================================================\n   Component: Thumbnav\n ========================================================================== */\n/*\n * 1. Gutter\n * 2. Remove default list style\n */\n.uk-thumbnav {\n  display: -ms-flexbox;\n  display: -webkit-flex;\n  display: flex;\n  -ms-flex-wrap: wrap;\n  -webkit-flex-wrap: wrap;\n  flex-wrap: wrap;\n  /* 1 */\n  margin-left: -10px;\n  margin-top: -10px;\n  /* 2 */\n  padding: 0;\n  list-style: none;\n}\n/*\n * 1. Space is allocated solely based on content dimensions\n * 2. Horizontal gutter is using `padding` so `uk-width-*` classes can be applied\n */\n.uk-thumbnav > * {\n  /* 1 */\n  -ms-flex: none;\n  -webkit-flex: none;\n  flex: none;\n  /* 2 */\n  padding-left: 10px;\n  margin-top: 10px;\n}\n/*\n * DEPRECATED IE9 Support\n */\n.uk-thumbnav:before,\n.uk-thumbnav:after {\n  content: \"\";\n  display: block;\n  overflow: hidden;\n}\n.uk-thumbnav:after {\n  clear: both;\n}\n.uk-thumbnav > * {\n  float: left;\n}\n/* Items\n ========================================================================== */\n.uk-thumbnav > * > * {\n  display: block;\n  background: #fff;\n}\n.uk-thumbnav > * > * > img {\n  opacity: 0.7;\n  -webkit-transition: opacity 0.15s linear;\n  transition: opacity 0.15s linear;\n}\n/*\n * Hover\n */\n.uk-thumbnav > * > :hover > img,\n.uk-thumbnav > * > :focus > img {\n  opacity: 1;\n}\n/*\n * Active\n */\n.uk-thumbnav > .uk-active > * > img {\n  opacity: 1;\n}\n/* ========================================================================\n   Component: List\n ========================================================================== */\n.uk-list {\n  padding: 0;\n  list-style: none;\n}\n/*\n * Micro clearfix to make list more robust\n */\n.uk-list > li:before,\n.uk-list > li:after {\n  content: \"\";\n  display: table;\n}\n.uk-list > li:after {\n  clear: both;\n}\n/*\n * Remove margin from the last-child\n */\n.uk-list > li > :last-child {\n  margin-bottom: 0;\n}\n/*\n * Nested lists\n */\n.uk-list ul {\n  margin: 0;\n  padding-left: 20px;\n  list-style: none;\n}\n/* Modifier: `uk-list-line`\n ========================================================================== */\n.uk-list-line > li:nth-child(n+2) {\n  margin-top: 5px;\n  padding-top: 5px;\n  border-top: 1px solid #ddd;\n}\n/* Modifier: `uk-list-striped`\n ========================================================================== */\n.uk-list-striped > li {\n  padding: 5px 5px;\n}\n.uk-list-striped > li:nth-of-type(odd) {\n  background: #f5f5f5;\n}\n/* Modifier: `uk-list-space`\n ========================================================================== */\n.uk-list-space > li:nth-child(n+2) {\n  margin-top: 10px;\n}\n/* ========================================================================\n   Component: Description list\n ========================================================================== */\n/* Modifier: `uk-description-list-horizontal`\n ========================================================================== */\n/* Tablet and bigger */\n@media (min-width: 768px) {\n  .uk-description-list-horizontal {\n    overflow: hidden;\n  }\n  .uk-description-list-horizontal > dt {\n    width: 160px;\n    float: left;\n    clear: both;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n  }\n  .uk-description-list-horizontal > dd {\n    margin-left: 180px;\n  }\n}\n/* Modifier: `uk-description-list-line`\n ========================================================================== */\n.uk-description-list-line > dt {\n  font-weight: normal;\n}\n.uk-description-list-line > dt:nth-child(n+2) {\n  margin-top: 5px;\n  padding-top: 5px;\n  border-top: 1px solid #ddd;\n}\n.uk-description-list-line > dd {\n  color: #999;\n}\n/* ========================================================================\n   Component: Table\n ========================================================================== */\n/*\n * 1. Remove most spacing between table cells.\n * 2. Block element behavior\n * 3. Style\n */\n.uk-table {\n  /* 1 */\n  border-collapse: collapse;\n  border-spacing: 0;\n  /* 2 */\n  width: 100%;\n  /* 3 */\n  margin-bottom: 15px;\n}\n/*\n * Add margin if adjacent element\n */\n* + .uk-table {\n  margin-top: 15px;\n}\n.uk-table th,\n.uk-table td {\n  padding: 8px 8px;\n}\n/*\n * Set alignment\n */\n.uk-table th {\n  text-align: left;\n}\n.uk-table td {\n  vertical-align: top;\n}\n.uk-table thead th {\n  vertical-align: bottom;\n}\n/*\n * Caption and footer\n */\n.uk-table caption,\n.uk-table tfoot {\n  font-size: 12px;\n  font-style: italic;\n}\n.uk-table caption {\n  text-align: left;\n  color: #999;\n}\n/*\n * Active State\n */\n.uk-table tbody tr.uk-active {\n  background: #EEE;\n}\n/* Sub-modifier: `uk-table-middle`\n ========================================================================== */\n.uk-table-middle,\n.uk-table-middle td {\n  vertical-align: middle !important;\n}\n/* Modifier: `uk-table-striped`\n ========================================================================== */\n.uk-table-striped tbody tr:nth-of-type(odd) {\n  background: #f5f5f5;\n}\n/* Modifier: `uk-table-condensed`\n ========================================================================== */\n.uk-table-condensed td {\n  padding: 4px 8px;\n}\n/* Modifier: `uk-table-hover`\n ========================================================================== */\n.uk-table-hover tbody tr:hover {\n  background: #EEE;\n}\n/* ========================================================================\n   Component: Form\n ========================================================================== */\n/*\n * 1. Define consistent box sizing.\n *    Default is `content-box` with following exceptions set to `border-box`\n *    `button`, `select`, `input[type=\"checkbox\"]` and `input[type=\"radio\"]`\n *    `input[type=\"search\"]` in Chrome, Safari and Opera\n *    `input[type=\"color\"]` in Firefox\n * 2. Address margins set differently in Firefox/IE and Chrome/Safari/Opera.\n * 3. Remove `border-radius` in iOS.\n * 4. Correct `font` properties and `color` not being inherited.\n */\n.uk-form input,\n.uk-form select,\n.uk-form textarea {\n  /* 1 */\n  box-sizing: border-box;\n  /* 2 */\n  margin: 0;\n  /* 3 */\n  border-radius: 0;\n  /* 4 */\n  font: inherit;\n  color: inherit;\n}\n/*\n * Address inconsistent `text-transform` inheritance which is only inherit in Firefox\n */\n.uk-form select {\n  text-transform: none;\n}\n/*\n * 1. Correct `font` properties not being inherited.\n * 2. Don't inherit the `font-weight` and use `bold` instead.\n * NOTE: Both declarations don't work in Chrome, Safari and Opera.\n */\n.uk-form optgroup {\n  /* 1 */\n  font: inherit;\n  /* 2 */\n  font-weight: bold;\n}\n/*\n * Removes inner padding and border in Firefox 4+.\n */\n.uk-form input::-moz-focus-inner {\n  border: 0;\n  padding: 0;\n}\n/*\n * Removes excess padding in IE 8/9/10.\n */\n.uk-form input[type=\"checkbox\"],\n.uk-form input[type=\"radio\"] {\n  padding: 0;\n}\n/*\n * Improves consistency of cursor style for clickable elements\n */\n.uk-form input[type=\"checkbox\"]:not(:disabled),\n.uk-form input[type=\"radio\"]:not(:disabled) {\n  cursor: pointer;\n}\n/*\n * Remove default style in iOS.\n */\n.uk-form textarea,\n.uk-form input:not([type]),\n.uk-form input[type=\"text\"],\n.uk-form input[type=\"password\"],\n.uk-form input[type=\"email\"],\n.uk-form input[type=\"url\"],\n.uk-form input[type=\"search\"],\n.uk-form input[type=\"tel\"],\n.uk-form input[type=\"number\"],\n.uk-form input[type=\"datetime\"] {\n  -webkit-appearance: none;\n}\n/*\n * Remove inner padding and search cancel button in Chrome, Safari and Opera on OS X.\n */\n.uk-form input[type=\"search\"]::-webkit-search-cancel-button,\n.uk-form input[type=\"search\"]::-webkit-search-decoration {\n  -webkit-appearance: none;\n}\n/*\n * Fix the cursor style for Chrome's increment/decrement buttons. For certain\n * `font-size` values of the `input`, it causes the cursor style of the\n * decrement button to change from `default` to `text`.\n */\n.uk-form input[type=\"number\"]::-webkit-inner-spin-button,\n.uk-form input[type=\"number\"]::-webkit-outer-spin-button {\n  height: auto;\n}\n/*\n * Define consistent border, margin, and padding.\n */\n.uk-form fieldset {\n  border: none;\n  margin: 0;\n  padding: 0;\n}\n/*\n * 1. Remove default vertical scrollbar in IE 8/9/10/11.\n * 2. Improve readability and alignment in all browsers.\n */\n.uk-form textarea {\n  /* 1 */\n  overflow: auto;\n  /* 2 */\n  vertical-align: top;\n}\n/*\n * Removes placeholder transparency in Firefox.\n */\n.uk-form ::-moz-placeholder {\n  opacity: 1;\n}\n/*\n * Removes `box-shadow` for invalid controls in Firefox.\n */\n.uk-form :invalid {\n  box-shadow: none;\n}\n/*\n * Vertical alignment\n */\n.uk-form input:not([type=\"radio\"]):not([type=\"checkbox\"]),\n.uk-form select {\n  vertical-align: middle;\n}\n/* Style\n ========================================================================== */\n/*\n * Remove margin from the last-child\n */\n.uk-form > :last-child {\n  margin-bottom: 0;\n}\n/*\n * Controls\n * Except for `range`, `radio`, `checkbox`, `file`, `submit`, `reset`, `button` and `image`\n * 1. Must be `height` because `min-height` is not working in OSX\n * 2. Responsiveness: Sets a maximum width relative to the parent to scale on narrower viewports\n * 3. Vertical `padding` needed for `select` elements in Firefox\n * 4. Style\n */\n.uk-form select,\n.uk-form textarea,\n.uk-form input:not([type]),\n.uk-form input[type=\"text\"],\n.uk-form input[type=\"password\"],\n.uk-form input[type=\"datetime\"],\n.uk-form input[type=\"datetime-local\"],\n.uk-form input[type=\"date\"],\n.uk-form input[type=\"month\"],\n.uk-form input[type=\"time\"],\n.uk-form input[type=\"week\"],\n.uk-form input[type=\"number\"],\n.uk-form input[type=\"email\"],\n.uk-form input[type=\"url\"],\n.uk-form input[type=\"search\"],\n.uk-form input[type=\"tel\"],\n.uk-form input[type=\"color\"] {\n  /* 1 */\n  height: 30px;\n  /* 2 */\n  max-width: 100%;\n  /* 3 */\n  padding: 4px 6px;\n  /* 4 */\n  border: 1px solid #ddd;\n  background: #fff;\n  color: #444;\n  -webkit-transition: all 0.2s linear;\n  -webkit-transition-property: border, background, color, box-shadow, padding;\n  transition: all 0.2s linear;\n  transition-property: border, background, color, box-shadow, padding;\n}\n.uk-form select:focus,\n.uk-form textarea:focus,\n.uk-form input:not([type]):focus,\n.uk-form input[type=\"text\"]:focus,\n.uk-form input[type=\"password\"]:focus,\n.uk-form input[type=\"datetime\"]:focus,\n.uk-form input[type=\"datetime-local\"]:focus,\n.uk-form input[type=\"date\"]:focus,\n.uk-form input[type=\"month\"]:focus,\n.uk-form input[type=\"time\"]:focus,\n.uk-form input[type=\"week\"]:focus,\n.uk-form input[type=\"number\"]:focus,\n.uk-form input[type=\"email\"]:focus,\n.uk-form input[type=\"url\"]:focus,\n.uk-form input[type=\"search\"]:focus,\n.uk-form input[type=\"tel\"]:focus,\n.uk-form input[type=\"color\"]:focus {\n  border-color: #99baca;\n  outline: 0;\n  background: #f5fbfe;\n  color: #444;\n}\n.uk-form select:disabled,\n.uk-form textarea:disabled,\n.uk-form input:not([type]):disabled,\n.uk-form input[type=\"text\"]:disabled,\n.uk-form input[type=\"password\"]:disabled,\n.uk-form input[type=\"datetime\"]:disabled,\n.uk-form input[type=\"datetime-local\"]:disabled,\n.uk-form input[type=\"date\"]:disabled,\n.uk-form input[type=\"month\"]:disabled,\n.uk-form input[type=\"time\"]:disabled,\n.uk-form input[type=\"week\"]:disabled,\n.uk-form input[type=\"number\"]:disabled,\n.uk-form input[type=\"email\"]:disabled,\n.uk-form input[type=\"url\"]:disabled,\n.uk-form input[type=\"search\"]:disabled,\n.uk-form input[type=\"tel\"]:disabled,\n.uk-form input[type=\"color\"]:disabled {\n  border-color: #ddd;\n  background-color: #f5f5f5;\n  color: #999;\n}\n/*\n * Placeholder\n */\n.uk-form :-ms-input-placeholder {\n  color: #999 !important;\n}\n.uk-form ::-moz-placeholder {\n  color: #999;\n}\n.uk-form ::-webkit-input-placeholder {\n  color: #999;\n}\n.uk-form :disabled:-ms-input-placeholder {\n  color: #999 !important;\n}\n.uk-form :disabled::-moz-placeholder {\n  color: #999;\n}\n.uk-form :disabled::-webkit-input-placeholder {\n  color: #999;\n}\n/*\n * Legend\n * 1. Behave like block element\n * 2. Correct `color` not being inherited in IE 8/9/10/11.\n * 3. Remove padding\n * 4. `margin-bottom` is not working in Safari and Opera.\n *    Using `padding` and :after instead to create the border\n * 5. Style\n */\n.uk-form legend {\n  /* 1 */\n  width: 100%;\n  /* 2 */\n  border: 0;\n  /* 3 */\n  padding: 0;\n  /* 4 */\n  padding-bottom: 15px;\n  /* 5 */\n  font-size: 18px;\n  line-height: 30px;\n}\n/*\n * 1. Fixes IE9\n */\n.uk-form legend:after {\n  content: \"\";\n  display: block;\n  border-bottom: 1px solid #ddd;\n  /* 1 */\n  width: 100%;\n}\n/* Size modifiers\n * Higher specificity needed to override defaults\n ========================================================================== */\nselect.uk-form-small,\ntextarea.uk-form-small,\ninput[type].uk-form-small,\ninput:not([type]).uk-form-small {\n  height: 25px;\n  padding: 3px 3px;\n  font-size: 12px;\n}\nselect.uk-form-large,\ntextarea.uk-form-large,\ninput[type].uk-form-large,\ninput:not([type]).uk-form-large {\n  height: 40px;\n  padding: 8px 6px;\n  font-size: 16px;\n}\n/* Reset height\n * Must be after size modifiers\n ========================================================================== */\n.uk-form textarea,\n.uk-form select[multiple],\n.uk-form select[size] {\n  height: auto;\n}\n/* Validation states\n * Using !important to keep the selector simple\n ========================================================================== */\n/*\n * Error state\n */\n.uk-form-danger {\n  border-color: #dc8d99 !important;\n  background: #fff7f8 !important;\n  color: #d85030 !important;\n}\n/*\n * Success state\n */\n.uk-form-success {\n  border-color: #8ec73b !important;\n  background: #fafff2 !important;\n  color: #659f13 !important;\n}\n/* Style modifiers\n * Using !important to keep the selector simple\n ========================================================================== */\n/*\n * Blank form\n */\n.uk-form-blank {\n  border-color: transparent !important;\n  border-style: dashed !important;\n  background: none !important;\n}\n.uk-form-blank:focus {\n  border-color: #ddd !important;\n}\n/* Size sub-modifiers\n ========================================================================== */\n/*\n * Fixed widths\n * Different widths for mini sized `input` and `select` elements\n */\ninput.uk-form-width-mini {\n  width: 40px;\n}\nselect.uk-form-width-mini {\n  width: 65px;\n}\n.uk-form-width-small {\n  width: 130px;\n}\n.uk-form-width-medium {\n  width: 200px;\n}\n.uk-form-width-large {\n  width: 500px;\n}\n/* Sub-objects: `uk-form-row`\n * Groups labels and controls in rows\n ========================================================================== */\n/*\n * Micro clearfix\n * Needed for `uk-form-horizontal` modifier\n */\n.uk-form-row:before,\n.uk-form-row:after {\n  content: \"\";\n  display: table;\n}\n.uk-form-row:after {\n  clear: both;\n}\n/*\n * Vertical gutter\n */\n.uk-form-row + .uk-form-row {\n  margin-top: 15px;\n}\n/* Help text\n * Sub-object: `uk-form-help-inline`, `uk-form-help-block`\n ========================================================================== */\n.uk-form-help-inline {\n  display: inline-block;\n  margin: 0 0 0 10px;\n}\n.uk-form-help-block {\n  margin: 5px 0 0 0;\n}\n/* Controls content\n * Sub-object: `uk-form-controls`, `uk-form-controls-condensed`\n ========================================================================== */\n/*\n * Remove margins\n */\n.uk-form-controls > :first-child {\n  margin-top: 0;\n}\n.uk-form-controls > :last-child {\n  margin-bottom: 0;\n}\n/*\n * Group controls and text into blocks with a small spacing between blocks\n */\n.uk-form-controls-condensed {\n  margin: 5px 0;\n}\n/* Modifier: `uk-form-stacked`\n * Requires sub-object: `uk-form-label`\n ========================================================================== */\n.uk-form-stacked .uk-form-label {\n  display: block;\n  margin-bottom: 5px;\n  font-weight: bold;\n}\n/* Modifier: `uk-form-horizontal`\n * Requires sub-objects: `uk-form-label`, `uk-form-controls`\n ========================================================================== */\n/* Tablet portrait and smaller */\n@media (max-width: 959px) {\n  /* Behave like `uk-form-stacked` */\n  .uk-form-horizontal .uk-form-label {\n    display: block;\n    margin-bottom: 5px;\n    font-weight: bold;\n  }\n}\n/* Desktop and bigger */\n@media (min-width: 960px) {\n  .uk-form-horizontal .uk-form-label {\n    width: 200px;\n    margin-top: 5px;\n    float: left;\n  }\n  .uk-form-horizontal .uk-form-controls {\n    margin-left: 215px;\n  }\n  /* Better vertical alignment if controls are checkboxes and radio buttons with text */\n  .uk-form-horizontal .uk-form-controls-text {\n    padding-top: 5px;\n  }\n}\n/* Sub-object: `uk-form-icon`\n ========================================================================== */\n/*\n * 1. Container width fits its content\n * 2. Create position context\n * 3. Prevent `inline-block` consequences\n */\n.uk-form-icon {\n  /* 1 */\n  display: inline-block;\n  /* 2 */\n  position: relative;\n  /* 3 */\n  max-width: 100%;\n}\n/*\n * 1. Make form element clickable through icon\n */\n.uk-form-icon > [class*='uk-icon-'] {\n  position: absolute;\n  top: 50%;\n  width: 30px;\n  margin-top: -7px;\n  font-size: 14px;\n  color: #999;\n  text-align: center;\n  /* 1 */\n  pointer-events: none;\n}\n.uk-form-icon:not(.uk-form-icon-flip) > input {\n  padding-left: 30px !important;\n}\n/*\n * Sub-modifier: `uk-form-icon-flip`\n */\n.uk-form-icon-flip > [class*='uk-icon-'] {\n  right: 0;\n}\n.uk-form-icon-flip > input {\n  padding-right: 30px !important;\n}\n/* ========================================================================\n   Component: Button\n ========================================================================== */\n/*\n * Removes inner padding and border in Firefox 4+.\n */\n.uk-button::-moz-focus-inner {\n  border: 0;\n  padding: 0;\n}\n/*\n * 1. Correct inability to style clickable `input` types in iOS.\n * 2. Remove margins in Chrome, Safari and Opera.\n * 3. Remove borders for `button`.\n * 4. Address `overflow` set to `hidden` in IE 8/9/10/11.\n * 5. Correct `font` properties and `color` not being inherited for `button`.\n * 6. Address inconsistent `text-transform` inheritance which is only inherit in Firefox and IE\n * 7. Style\n * 8. `line-height` is used to create a height\n * 9. `min-height` is necessary for `input` elements in Firefox and Opera because `line-height` is not working.\n * 10. Reset button group whitespace hack\n * 11. Required for `a`.\n */\n.uk-button {\n  /* 1 */\n  -webkit-appearance: none;\n  /* 2 */\n  margin: 0;\n  /* 3 */\n  border: none;\n  /* 4 */\n  overflow: visible;\n  /* 5 */\n  font: inherit;\n  color: #444;\n  /* 6 */\n  text-transform: none;\n  /* 7 */\n  display: inline-block;\n  box-sizing: border-box;\n  padding: 0 12px;\n  background: #eee;\n  vertical-align: middle;\n  /* 8 */\n  line-height: 30px;\n  /* 9 */\n  min-height: 30px;\n  /* 10 */\n  font-size: 1rem;\n  /* 11 */\n  text-decoration: none;\n  text-align: center;\n}\n.uk-button:not(:disabled) {\n  cursor: pointer;\n}\n/*\n * Hover\n * 1. Apply hover style also to focus state\n * 2. Remove default focus style\n * 3. Required for `a` elements\n */\n.uk-button:hover,\n.uk-button:focus {\n  background-color: #f5f5f5;\n  color: #444;\n  /* 2 */\n  outline: none;\n  /* 3 */\n  text-decoration: none;\n}\n/* Active */\n.uk-button:active,\n.uk-button.uk-active {\n  background-color: #ddd;\n  color: #444;\n}\n/* Color modifiers\n ========================================================================== */\n/*\n * Modifier: `uk-button-primary`\n */\n.uk-button-primary {\n  background-color: #00a8e6;\n  color: #fff;\n}\n/* Hover */\n.uk-button-primary:hover,\n.uk-button-primary:focus {\n  background-color: #35b3ee;\n  color: #fff;\n}\n/* Active */\n.uk-button-primary:active,\n.uk-button-primary.uk-active {\n  background-color: #0091ca;\n  color: #fff;\n}\n/*\n * Modifier: `uk-button-success`\n */\n.uk-button-success {\n  background-color: #8cc14c;\n  color: #fff;\n}\n/* Hover */\n.uk-button-success:hover,\n.uk-button-success:focus {\n  background-color: #8ec73b;\n  color: #fff;\n}\n/* Active */\n.uk-button-success:active,\n.uk-button-success.uk-active {\n  background-color: #72ae41;\n  color: #fff;\n}\n/*\n * Modifier: `uk-button-danger`\n */\n.uk-button-danger {\n  background-color: #da314b;\n  color: #fff;\n}\n/* Hover */\n.uk-button-danger:hover,\n.uk-button-danger:focus {\n  background-color: #e4354f;\n  color: #fff;\n}\n/* Active */\n.uk-button-danger:active,\n.uk-button-danger.uk-active {\n  background-color: #c91032;\n  color: #fff;\n}\n/* Disabled state\n * Overrides also the color modifiers\n ========================================================================== */\n/* Equal for all button types */\n.uk-button:disabled {\n  background-color: #f5f5f5;\n  color: #999;\n}\n/* Modifier: `uk-button-link`\n ========================================================================== */\n/* Reset */\n.uk-button-link,\n.uk-button-link:hover,\n.uk-button-link:focus,\n.uk-button-link:active,\n.uk-button-link.uk-active,\n.uk-button-link:disabled {\n  border-color: transparent;\n  background: none;\n}\n/* Color */\n.uk-button-link {\n  color: #07D;\n}\n.uk-button-link:hover,\n.uk-button-link:focus,\n.uk-button-link:active,\n.uk-button-link.uk-active {\n  color: #059;\n  text-decoration: underline;\n}\n.uk-button-link:disabled {\n  color: #999;\n}\n/* Focus */\n.uk-button-link:focus {\n  outline: 1px dotted;\n}\n/* Size modifiers\n ========================================================================== */\n.uk-button-mini {\n  min-height: 20px;\n  padding: 0 6px;\n  line-height: 20px;\n  font-size: 11px;\n}\n.uk-button-small {\n  min-height: 25px;\n  padding: 0 10px;\n  line-height: 25px;\n  font-size: 12px;\n}\n.uk-button-large {\n  min-height: 40px;\n  padding: 0 15px;\n  line-height: 40px;\n  font-size: 16px;\n}\n/* Sub-object `uk-button-group`\n ========================================================================== */\n/*\n * 1. Behave like buttons\n * 2. Create position context for dropdowns\n * 3. Remove whitespace between child elements when using `inline-block`\n * 4. Prevent buttons from wrapping\n * 5. Remove whitespace between child elements when using `inline-block`\n */\n.uk-button-group {\n  /* 1 */\n  display: inline-block;\n  vertical-align: middle;\n  /* 2 */\n  position: relative;\n  /* 3 */\n  font-size: 0.001px;\n  /* 4 */\n  white-space: nowrap;\n}\n.uk-button-group > * {\n  display: inline-block;\n}\n/* 5 */\n.uk-button-group .uk-button {\n  vertical-align: top;\n}\n/* Sub-object: `uk-button-dropdown`\n ========================================================================== */\n/*\n * 1. Behave like buttons\n * 2. Create position context for dropdowns\n */\n.uk-button-dropdown {\n  /* 1 */\n  display: inline-block;\n  vertical-align: middle;\n  /* 2 */\n  position: relative;\n}\n/* ========================================================================\n   Component: Icon\n ========================================================================== */\n@font-face {\n  font-family: 'FontAwesome';\n  src: url(\"../fonts/fontawesome-webfont.woff2\") format('woff2'), url(\"../fonts/fontawesome-webfont.woff\") format(\"woff\"), url(\"../fonts/fontawesome-webfont.ttf\") format(\"truetype\");\n  font-weight: normal;\n  font-style: normal;\n}\n/*\n * 1. Allow margin\n * 2. Prevent inherit font style\n * 4. Correct line-height\n * 5. Better font rendering\n * 6. Remove `text-decoration` for anchors\n */\n[class*='uk-icon-'] {\n  font-family: FontAwesome;\n  /* 1 */\n  display: inline-block;\n  /* 2 */\n  font-weight: normal;\n  font-style: normal;\n  /* 4 */\n  line-height: 1;\n  /* 5 */\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n}\n/* 6 */\n[class*='uk-icon-'],\n[class*='uk-icon-']:hover,\n[class*='uk-icon-']:focus {\n  text-decoration: none;\n}\n/* Size modifiers\n ========================================================================== */\n.uk-icon-small {\n  font-size: 150%;\n  vertical-align: -10%;\n}\n.uk-icon-medium {\n  font-size: 200%;\n  vertical-align: -16%;\n}\n.uk-icon-large {\n  font-size: 250%;\n  vertical-align: -22%;\n}\n/* Modifier: `uk-icon-justify`\n ========================================================================== */\n.uk-icon-justify {\n  width: 1em;\n  text-align: center;\n}\n/* Modifier: `uk-icon-spin`\n ========================================================================== */\n.uk-icon-spin {\n  display: inline-block;\n  -webkit-animation: uk-rotate 2s infinite linear;\n  animation: uk-rotate 2s infinite linear;\n}\n/* Modifier: `uk-icon-hover`\n ========================================================================== */\n.uk-icon-hover {\n  color: #999;\n}\n/*\n * Hover\n */\n.uk-icon-hover:hover {\n  color: #444;\n}\n/* Modifier: `uk-icon-button`\n ========================================================================== */\n.uk-icon-button {\n  box-sizing: border-box;\n  display: inline-block;\n  width: 35px;\n  height: 35px;\n  border-radius: 100%;\n  background: #eee;\n  line-height: 35px;\n  color: #444;\n  font-size: 18px;\n  text-align: center;\n}\n/*\n * Hover\n * 1. Apply hover style also to focus state\n * 2. Remove default focus style\n */\n.uk-icon-button:hover,\n.uk-icon-button:focus {\n  background-color: #f5f5f5;\n  color: #444;\n  /* 2 */\n  outline: none;\n}\n/* Active */\n.uk-icon-button:active {\n  background-color: #ddd;\n  color: #444;\n}\n/* Icon mapping\n ========================================================================== */\n.uk-icon-glass:before {\n  content: \"\\f000\";\n}\n.uk-icon-music:before {\n  content: \"\\f001\";\n}\n.uk-icon-search:before {\n  content: \"\\f002\";\n}\n.uk-icon-envelope-o:before {\n  content: \"\\f003\";\n}\n.uk-icon-heart:before {\n  content: \"\\f004\";\n}\n.uk-icon-star:before {\n  content: \"\\f005\";\n}\n.uk-icon-star-o:before {\n  content: \"\\f006\";\n}\n.uk-icon-user:before {\n  content: \"\\f007\";\n}\n.uk-icon-film:before {\n  content: \"\\f008\";\n}\n.uk-icon-th-large:before {\n  content: \"\\f009\";\n}\n.uk-icon-th:before {\n  content: \"\\f00a\";\n}\n.uk-icon-th-list:before {\n  content: \"\\f00b\";\n}\n.uk-icon-check:before {\n  content: \"\\f00c\";\n}\n.uk-icon-remove:before,\n.uk-icon-close:before,\n.uk-icon-times:before {\n  content: \"\\f00d\";\n}\n.uk-icon-search-plus:before {\n  content: \"\\f00e\";\n}\n.uk-icon-search-minus:before {\n  content: \"\\f010\";\n}\n.uk-icon-power-off:before {\n  content: \"\\f011\";\n}\n.uk-icon-signal:before {\n  content: \"\\f012\";\n}\n.uk-icon-gear:before,\n.uk-icon-cog:before {\n  content: \"\\f013\";\n}\n.uk-icon-trash-o:before {\n  content: \"\\f014\";\n}\n.uk-icon-home:before {\n  content: \"\\f015\";\n}\n.uk-icon-file-o:before {\n  content: \"\\f016\";\n}\n.uk-icon-clock-o:before {\n  content: \"\\f017\";\n}\n.uk-icon-road:before {\n  content: \"\\f018\";\n}\n.uk-icon-download:before {\n  content: \"\\f019\";\n}\n.uk-icon-arrow-circle-o-down:before {\n  content: \"\\f01a\";\n}\n.uk-icon-arrow-circle-o-up:before {\n  content: \"\\f01b\";\n}\n.uk-icon-inbox:before {\n  content: \"\\f01c\";\n}\n.uk-icon-play-circle-o:before {\n  content: \"\\f01d\";\n}\n.uk-icon-rotate-right:before,\n.uk-icon-repeat:before {\n  content: \"\\f01e\";\n}\n.uk-icon-refresh:before {\n  content: \"\\f021\";\n}\n.uk-icon-list-alt:before {\n  content: \"\\f022\";\n}\n.uk-icon-lock:before {\n  content: \"\\f023\";\n}\n.uk-icon-flag:before {\n  content: \"\\f024\";\n}\n.uk-icon-headphones:before {\n  content: \"\\f025\";\n}\n.uk-icon-volume-off:before {\n  content: \"\\f026\";\n}\n.uk-icon-volume-down:before {\n  content: \"\\f027\";\n}\n.uk-icon-volume-up:before {\n  content: \"\\f028\";\n}\n.uk-icon-qrcode:before {\n  content: \"\\f029\";\n}\n.uk-icon-barcode:before {\n  content: \"\\f02a\";\n}\n.uk-icon-tag:before {\n  content: \"\\f02b\";\n}\n.uk-icon-tags:before {\n  content: \"\\f02c\";\n}\n.uk-icon-book:before {\n  content: \"\\f02d\";\n}\n.uk-icon-bookmark:before {\n  content: \"\\f02e\";\n}\n.uk-icon-print:before {\n  content: \"\\f02f\";\n}\n.uk-icon-camera:before {\n  content: \"\\f030\";\n}\n.uk-icon-font:before {\n  content: \"\\f031\";\n}\n.uk-icon-bold:before {\n  content: \"\\f032\";\n}\n.uk-icon-italic:before {\n  content: \"\\f033\";\n}\n.uk-icon-text-height:before {\n  content: \"\\f034\";\n}\n.uk-icon-text-width:before {\n  content: \"\\f035\";\n}\n.uk-icon-align-left:before {\n  content: \"\\f036\";\n}\n.uk-icon-align-center:before {\n  content: \"\\f037\";\n}\n.uk-icon-align-right:before {\n  content: \"\\f038\";\n}\n.uk-icon-align-justify:before {\n  content: \"\\f039\";\n}\n.uk-icon-list:before {\n  content: \"\\f03a\";\n}\n.uk-icon-dedent:before,\n.uk-icon-outdent:before {\n  content: \"\\f03b\";\n}\n.uk-icon-indent:before {\n  content: \"\\f03c\";\n}\n.uk-icon-video-camera:before {\n  content: \"\\f03d\";\n}\n.uk-icon-photo:before,\n.uk-icon-image:before,\n.uk-icon-picture-o:before {\n  content: \"\\f03e\";\n}\n.uk-icon-pencil:before {\n  content: \"\\f040\";\n}\n.uk-icon-map-marker:before {\n  content: \"\\f041\";\n}\n.uk-icon-adjust:before {\n  content: \"\\f042\";\n}\n.uk-icon-tint:before {\n  content: \"\\f043\";\n}\n.uk-icon-edit:before,\n.uk-icon-pencil-square-o:before {\n  content: \"\\f044\";\n}\n.uk-icon-share-square-o:before {\n  content: \"\\f045\";\n}\n.uk-icon-check-square-o:before {\n  content: \"\\f046\";\n}\n.uk-icon-arrows:before {\n  content: \"\\f047\";\n}\n.uk-icon-step-backward:before {\n  content: \"\\f048\";\n}\n.uk-icon-fast-backward:before {\n  content: \"\\f049\";\n}\n.uk-icon-backward:before {\n  content: \"\\f04a\";\n}\n.uk-icon-play:before {\n  content: \"\\f04b\";\n}\n.uk-icon-pause:before {\n  content: \"\\f04c\";\n}\n.uk-icon-stop:before {\n  content: \"\\f04d\";\n}\n.uk-icon-forward:before {\n  content: \"\\f04e\";\n}\n.uk-icon-fast-forward:before {\n  content: \"\\f050\";\n}\n.uk-icon-step-forward:before {\n  content: \"\\f051\";\n}\n.uk-icon-eject:before {\n  content: \"\\f052\";\n}\n.uk-icon-chevron-left:before {\n  content: \"\\f053\";\n}\n.uk-icon-chevron-right:before {\n  content: \"\\f054\";\n}\n.uk-icon-plus-circle:before {\n  content: \"\\f055\";\n}\n.uk-icon-minus-circle:before {\n  content: \"\\f056\";\n}\n.uk-icon-times-circle:before {\n  content: \"\\f057\";\n}\n.uk-icon-check-circle:before {\n  content: \"\\f058\";\n}\n.uk-icon-question-circle:before {\n  content: \"\\f059\";\n}\n.uk-icon-info-circle:before {\n  content: \"\\f05a\";\n}\n.uk-icon-crosshairs:before {\n  content: \"\\f05b\";\n}\n.uk-icon-times-circle-o:before {\n  content: \"\\f05c\";\n}\n.uk-icon-check-circle-o:before {\n  content: \"\\f05d\";\n}\n.uk-icon-ban:before {\n  content: \"\\f05e\";\n}\n.uk-icon-arrow-left:before {\n  content: \"\\f060\";\n}\n.uk-icon-arrow-right:before {\n  content: \"\\f061\";\n}\n.uk-icon-arrow-up:before {\n  content: \"\\f062\";\n}\n.uk-icon-arrow-down:before {\n  content: \"\\f063\";\n}\n.uk-icon-mail-forward:before,\n.uk-icon-share:before {\n  content: \"\\f064\";\n}\n.uk-icon-expand:before {\n  content: \"\\f065\";\n}\n.uk-icon-compress:before {\n  content: \"\\f066\";\n}\n.uk-icon-plus:before {\n  content: \"\\f067\";\n}\n.uk-icon-minus:before {\n  content: \"\\f068\";\n}\n.uk-icon-asterisk:before {\n  content: \"\\f069\";\n}\n.uk-icon-exclamation-circle:before {\n  content: \"\\f06a\";\n}\n.uk-icon-gift:before {\n  content: \"\\f06b\";\n}\n.uk-icon-leaf:before {\n  content: \"\\f06c\";\n}\n.uk-icon-fire:before {\n  content: \"\\f06d\";\n}\n.uk-icon-eye:before {\n  content: \"\\f06e\";\n}\n.uk-icon-eye-slash:before {\n  content: \"\\f070\";\n}\n.uk-icon-warning:before,\n.uk-icon-exclamation-triangle:before {\n  content: \"\\f071\";\n}\n.uk-icon-plane:before {\n  content: \"\\f072\";\n}\n.uk-icon-calendar:before {\n  content: \"\\f073\";\n}\n.uk-icon-random:before {\n  content: \"\\f074\";\n}\n.uk-icon-comment:before {\n  content: \"\\f075\";\n}\n.uk-icon-magnet:before {\n  content: \"\\f076\";\n}\n.uk-icon-chevron-up:before {\n  content: \"\\f077\";\n}\n.uk-icon-chevron-down:before {\n  content: \"\\f078\";\n}\n.uk-icon-retweet:before {\n  content: \"\\f079\";\n}\n.uk-icon-shopping-cart:before {\n  content: \"\\f07a\";\n}\n.uk-icon-folder:before {\n  content: \"\\f07b\";\n}\n.uk-icon-folder-open:before {\n  content: \"\\f07c\";\n}\n.uk-icon-arrows-v:before {\n  content: \"\\f07d\";\n}\n.uk-icon-arrows-h:before {\n  content: \"\\f07e\";\n}\n.uk-icon-bar-chart-o:before,\n.uk-icon-bar-chart:before {\n  content: \"\\f080\";\n}\n.uk-icon-twitter-square:before {\n  content: \"\\f081\";\n}\n.uk-icon-facebook-square:before {\n  content: \"\\f082\";\n}\n.uk-icon-camera-retro:before {\n  content: \"\\f083\";\n}\n.uk-icon-key:before {\n  content: \"\\f084\";\n}\n.uk-icon-gears:before,\n.uk-icon-cogs:before {\n  content: \"\\f085\";\n}\n.uk-icon-comments:before {\n  content: \"\\f086\";\n}\n.uk-icon-thumbs-o-up:before {\n  content: \"\\f087\";\n}\n.uk-icon-thumbs-o-down:before {\n  content: \"\\f088\";\n}\n.uk-icon-star-half:before {\n  content: \"\\f089\";\n}\n.uk-icon-heart-o:before {\n  content: \"\\f08a\";\n}\n.uk-icon-sign-out:before {\n  content: \"\\f08b\";\n}\n.uk-icon-linkedin-square:before {\n  content: \"\\f08c\";\n}\n.uk-icon-thumb-tack:before {\n  content: \"\\f08d\";\n}\n.uk-icon-external-link:before {\n  content: \"\\f08e\";\n}\n.uk-icon-sign-in:before {\n  content: \"\\f090\";\n}\n.uk-icon-trophy:before {\n  content: \"\\f091\";\n}\n.uk-icon-github-square:before {\n  content: \"\\f092\";\n}\n.uk-icon-upload:before {\n  content: \"\\f093\";\n}\n.uk-icon-lemon-o:before {\n  content: \"\\f094\";\n}\n.uk-icon-phone:before {\n  content: \"\\f095\";\n}\n.uk-icon-square-o:before {\n  content: \"\\f096\";\n}\n.uk-icon-bookmark-o:before {\n  content: \"\\f097\";\n}\n.uk-icon-phone-square:before {\n  content: \"\\f098\";\n}\n.uk-icon-twitter:before {\n  content: \"\\f099\";\n}\n.uk-icon-facebook-f:before,\n.uk-icon-facebook:before {\n  content: \"\\f09a\";\n}\n.uk-icon-github:before {\n  content: \"\\f09b\";\n}\n.uk-icon-unlock:before {\n  content: \"\\f09c\";\n}\n.uk-icon-credit-card:before {\n  content: \"\\f09d\";\n}\n.uk-icon-rss:before {\n  content: \"\\f09e\";\n}\n.uk-icon-hdd-o:before {\n  content: \"\\f0a0\";\n}\n.uk-icon-bullhorn:before {\n  content: \"\\f0a1\";\n}\n.uk-icon-bell:before {\n  content: \"\\f0f3\";\n}\n.uk-icon-certificate:before {\n  content: \"\\f0a3\";\n}\n.uk-icon-hand-o-right:before {\n  content: \"\\f0a4\";\n}\n.uk-icon-hand-o-left:before {\n  content: \"\\f0a5\";\n}\n.uk-icon-hand-o-up:before {\n  content: \"\\f0a6\";\n}\n.uk-icon-hand-o-down:before {\n  content: \"\\f0a7\";\n}\n.uk-icon-arrow-circle-left:before {\n  content: \"\\f0a8\";\n}\n.uk-icon-arrow-circle-right:before {\n  content: \"\\f0a9\";\n}\n.uk-icon-arrow-circle-up:before {\n  content: \"\\f0aa\";\n}\n.uk-icon-arrow-circle-down:before {\n  content: \"\\f0ab\";\n}\n.uk-icon-globe:before {\n  content: \"\\f0ac\";\n}\n.uk-icon-wrench:before {\n  content: \"\\f0ad\";\n}\n.uk-icon-tasks:before {\n  content: \"\\f0ae\";\n}\n.uk-icon-filter:before {\n  content: \"\\f0b0\";\n}\n.uk-icon-briefcase:before {\n  content: \"\\f0b1\";\n}\n.uk-icon-arrows-alt:before {\n  content: \"\\f0b2\";\n}\n.uk-icon-group:before,\n.uk-icon-users:before {\n  content: \"\\f0c0\";\n}\n.uk-icon-chain:before,\n.uk-icon-link:before {\n  content: \"\\f0c1\";\n}\n.uk-icon-cloud:before {\n  content: \"\\f0c2\";\n}\n.uk-icon-flask:before {\n  content: \"\\f0c3\";\n}\n.uk-icon-cut:before,\n.uk-icon-scissors:before {\n  content: \"\\f0c4\";\n}\n.uk-icon-copy:before,\n.uk-icon-files-o:before {\n  content: \"\\f0c5\";\n}\n.uk-icon-paperclip:before {\n  content: \"\\f0c6\";\n}\n.uk-icon-save:before,\n.uk-icon-floppy-o:before {\n  content: \"\\f0c7\";\n}\n.uk-icon-square:before {\n  content: \"\\f0c8\";\n}\n.uk-icon-navicon:before,\n.uk-icon-reorder:before,\n.uk-icon-bars:before {\n  content: \"\\f0c9\";\n}\n.uk-icon-list-ul:before {\n  content: \"\\f0ca\";\n}\n.uk-icon-list-ol:before {\n  content: \"\\f0cb\";\n}\n.uk-icon-strikethrough:before {\n  content: \"\\f0cc\";\n}\n.uk-icon-underline:before {\n  content: \"\\f0cd\";\n}\n.uk-icon-table:before {\n  content: \"\\f0ce\";\n}\n.uk-icon-magic:before {\n  content: \"\\f0d0\";\n}\n.uk-icon-truck:before {\n  content: \"\\f0d1\";\n}\n.uk-icon-pinterest:before {\n  content: \"\\f0d2\";\n}\n.uk-icon-pinterest-square:before {\n  content: \"\\f0d3\";\n}\n.uk-icon-google-plus-square:before {\n  content: \"\\f0d4\";\n}\n.uk-icon-google-plus:before {\n  content: \"\\f0d5\";\n}\n.uk-icon-money:before {\n  content: \"\\f0d6\";\n}\n.uk-icon-caret-down:before {\n  content: \"\\f0d7\";\n}\n.uk-icon-caret-up:before {\n  content: \"\\f0d8\";\n}\n.uk-icon-caret-left:before {\n  content: \"\\f0d9\";\n}\n.uk-icon-caret-right:before {\n  content: \"\\f0da\";\n}\n.uk-icon-columns:before {\n  content: \"\\f0db\";\n}\n.uk-icon-unsorted:before,\n.uk-icon-sort:before {\n  content: \"\\f0dc\";\n}\n.uk-icon-sort-down:before,\n.uk-icon-sort-desc:before {\n  content: \"\\f0dd\";\n}\n.uk-icon-sort-up:before,\n.uk-icon-sort-asc:before {\n  content: \"\\f0de\";\n}\n.uk-icon-envelope:before {\n  content: \"\\f0e0\";\n}\n.uk-icon-linkedin:before {\n  content: \"\\f0e1\";\n}\n.uk-icon-rotate-left:before,\n.uk-icon-undo:before {\n  content: \"\\f0e2\";\n}\n.uk-icon-legal:before,\n.uk-icon-gavel:before {\n  content: \"\\f0e3\";\n}\n.uk-icon-dashboard:before,\n.uk-icon-tachometer:before {\n  content: \"\\f0e4\";\n}\n.uk-icon-comment-o:before {\n  content: \"\\f0e5\";\n}\n.uk-icon-comments-o:before {\n  content: \"\\f0e6\";\n}\n.uk-icon-flash:before,\n.uk-icon-bolt:before {\n  content: \"\\f0e7\";\n}\n.uk-icon-sitemap:before {\n  content: \"\\f0e8\";\n}\n.uk-icon-umbrella:before {\n  content: \"\\f0e9\";\n}\n.uk-icon-paste:before,\n.uk-icon-clipboard:before {\n  content: \"\\f0ea\";\n}\n.uk-icon-lightbulb-o:before {\n  content: \"\\f0eb\";\n}\n.uk-icon-exchange:before {\n  content: \"\\f0ec\";\n}\n.uk-icon-cloud-download:before {\n  content: \"\\f0ed\";\n}\n.uk-icon-cloud-upload:before {\n  content: \"\\f0ee\";\n}\n.uk-icon-user-md:before {\n  content: \"\\f0f0\";\n}\n.uk-icon-stethoscope:before {\n  content: \"\\f0f1\";\n}\n.uk-icon-suitcase:before {\n  content: \"\\f0f2\";\n}\n.uk-icon-bell-o:before {\n  content: \"\\f0a2\";\n}\n.uk-icon-coffee:before {\n  content: \"\\f0f4\";\n}\n.uk-icon-cutlery:before {\n  content: \"\\f0f5\";\n}\n.uk-icon-file-text-o:before {\n  content: \"\\f0f6\";\n}\n.uk-icon-building-o:before {\n  content: \"\\f0f7\";\n}\n.uk-icon-hospital-o:before {\n  content: \"\\f0f8\";\n}\n.uk-icon-ambulance:before {\n  content: \"\\f0f9\";\n}\n.uk-icon-medkit:before {\n  content: \"\\f0fa\";\n}\n.uk-icon-fighter-jet:before {\n  content: \"\\f0fb\";\n}\n.uk-icon-beer:before {\n  content: \"\\f0fc\";\n}\n.uk-icon-h-square:before {\n  content: \"\\f0fd\";\n}\n.uk-icon-plus-square:before {\n  content: \"\\f0fe\";\n}\n.uk-icon-angle-double-left:before {\n  content: \"\\f100\";\n}\n.uk-icon-angle-double-right:before {\n  content: \"\\f101\";\n}\n.uk-icon-angle-double-up:before {\n  content: \"\\f102\";\n}\n.uk-icon-angle-double-down:before {\n  content: \"\\f103\";\n}\n.uk-icon-angle-left:before {\n  content: \"\\f104\";\n}\n.uk-icon-angle-right:before {\n  content: \"\\f105\";\n}\n.uk-icon-angle-up:before {\n  content: \"\\f106\";\n}\n.uk-icon-angle-down:before {\n  content: \"\\f107\";\n}\n.uk-icon-desktop:before {\n  content: \"\\f108\";\n}\n.uk-icon-laptop:before {\n  content: \"\\f109\";\n}\n.uk-icon-tablet:before {\n  content: \"\\f10a\";\n}\n.uk-icon-mobile-phone:before,\n.uk-icon-mobile:before {\n  content: \"\\f10b\";\n}\n.uk-icon-circle-o:before {\n  content: \"\\f10c\";\n}\n.uk-icon-quote-left:before {\n  content: \"\\f10d\";\n}\n.uk-icon-quote-right:before {\n  content: \"\\f10e\";\n}\n.uk-icon-spinner:before {\n  content: \"\\f110\";\n}\n.uk-icon-circle:before {\n  content: \"\\f111\";\n}\n.uk-icon-mail-reply:before,\n.uk-icon-reply:before {\n  content: \"\\f112\";\n}\n.uk-icon-github-alt:before {\n  content: \"\\f113\";\n}\n.uk-icon-folder-o:before {\n  content: \"\\f114\";\n}\n.uk-icon-folder-open-o:before {\n  content: \"\\f115\";\n}\n.uk-icon-smile-o:before {\n  content: \"\\f118\";\n}\n.uk-icon-frown-o:before {\n  content: \"\\f119\";\n}\n.uk-icon-meh-o:before {\n  content: \"\\f11a\";\n}\n.uk-icon-gamepad:before {\n  content: \"\\f11b\";\n}\n.uk-icon-keyboard-o:before {\n  content: \"\\f11c\";\n}\n.uk-icon-flag-o:before {\n  content: \"\\f11d\";\n}\n.uk-icon-flag-checkered:before {\n  content: \"\\f11e\";\n}\n.uk-icon-terminal:before {\n  content: \"\\f120\";\n}\n.uk-icon-code:before {\n  content: \"\\f121\";\n}\n.uk-icon-mail-reply-all:before,\n.uk-icon-reply-all:before {\n  content: \"\\f122\";\n}\n.uk-icon-star-half-empty:before,\n.uk-icon-star-half-full:before,\n.uk-icon-star-half-o:before {\n  content: \"\\f123\";\n}\n.uk-icon-location-arrow:before {\n  content: \"\\f124\";\n}\n.uk-icon-crop:before {\n  content: \"\\f125\";\n}\n.uk-icon-code-fork:before {\n  content: \"\\f126\";\n}\n.uk-icon-unlink:before,\n.uk-icon-chain-broken:before {\n  content: \"\\f127\";\n}\n.uk-icon-question:before {\n  content: \"\\f128\";\n}\n.uk-icon-info:before {\n  content: \"\\f129\";\n}\n.uk-icon-exclamation:before {\n  content: \"\\f12a\";\n}\n.uk-icon-superscript:before {\n  content: \"\\f12b\";\n}\n.uk-icon-subscript:before {\n  content: \"\\f12c\";\n}\n.uk-icon-eraser:before {\n  content: \"\\f12d\";\n}\n.uk-icon-puzzle-piece:before {\n  content: \"\\f12e\";\n}\n.uk-icon-microphone:before {\n  content: \"\\f130\";\n}\n.uk-icon-microphone-slash:before {\n  content: \"\\f131\";\n}\n.uk-icon-shield:before {\n  content: \"\\f132\";\n}\n.uk-icon-calendar-o:before {\n  content: \"\\f133\";\n}\n.uk-icon-fire-extinguisher:before {\n  content: \"\\f134\";\n}\n.uk-icon-rocket:before {\n  content: \"\\f135\";\n}\n.uk-icon-maxcdn:before {\n  content: \"\\f136\";\n}\n.uk-icon-chevron-circle-left:before {\n  content: \"\\f137\";\n}\n.uk-icon-chevron-circle-right:before {\n  content: \"\\f138\";\n}\n.uk-icon-chevron-circle-up:before {\n  content: \"\\f139\";\n}\n.uk-icon-chevron-circle-down:before {\n  content: \"\\f13a\";\n}\n.uk-icon-html5:before {\n  content: \"\\f13b\";\n}\n.uk-icon-css3:before {\n  content: \"\\f13c\";\n}\n.uk-icon-anchor:before {\n  content: \"\\f13d\";\n}\n.uk-icon-unlock-alt:before {\n  content: \"\\f13e\";\n}\n.uk-icon-bullseye:before {\n  content: \"\\f140\";\n}\n.uk-icon-ellipsis-h:before {\n  content: \"\\f141\";\n}\n.uk-icon-ellipsis-v:before {\n  content: \"\\f142\";\n}\n.uk-icon-rss-square:before {\n  content: \"\\f143\";\n}\n.uk-icon-play-circle:before {\n  content: \"\\f144\";\n}\n.uk-icon-ticket:before {\n  content: \"\\f145\";\n}\n.uk-icon-minus-square:before {\n  content: \"\\f146\";\n}\n.uk-icon-minus-square-o:before {\n  content: \"\\f147\";\n}\n.uk-icon-level-up:before {\n  content: \"\\f148\";\n}\n.uk-icon-level-down:before {\n  content: \"\\f149\";\n}\n.uk-icon-check-square:before {\n  content: \"\\f14a\";\n}\n.uk-icon-pencil-square:before {\n  content: \"\\f14b\";\n}\n.uk-icon-external-link-square:before {\n  content: \"\\f14c\";\n}\n.uk-icon-share-square:before {\n  content: \"\\f14d\";\n}\n.uk-icon-compass:before {\n  content: \"\\f14e\";\n}\n.uk-icon-toggle-down:before,\n.uk-icon-caret-square-o-down:before {\n  content: \"\\f150\";\n}\n.uk-icon-toggle-up:before,\n.uk-icon-caret-square-o-up:before {\n  content: \"\\f151\";\n}\n.uk-icon-toggle-right:before,\n.uk-icon-caret-square-o-right:before {\n  content: \"\\f152\";\n}\n.uk-icon-euro:before,\n.uk-icon-eur:before {\n  content: \"\\f153\";\n}\n.uk-icon-gbp:before {\n  content: \"\\f154\";\n}\n.uk-icon-dollar:before,\n.uk-icon-usd:before {\n  content: \"\\f155\";\n}\n.uk-icon-rupee:before,\n.uk-icon-inr:before {\n  content: \"\\f156\";\n}\n.uk-icon-cny:before,\n.uk-icon-rmb:before,\n.uk-icon-yen:before,\n.uk-icon-jpy:before {\n  content: \"\\f157\";\n}\n.uk-icon-ruble:before,\n.uk-icon-rouble:before,\n.uk-icon-rub:before {\n  content: \"\\f158\";\n}\n.uk-icon-won:before,\n.uk-icon-krw:before {\n  content: \"\\f159\";\n}\n.uk-icon-bitcoin:before,\n.uk-icon-btc:before {\n  content: \"\\f15a\";\n}\n.uk-icon-file:before {\n  content: \"\\f15b\";\n}\n.uk-icon-file-text:before {\n  content: \"\\f15c\";\n}\n.uk-icon-sort-alpha-asc:before {\n  content: \"\\f15d\";\n}\n.uk-icon-sort-alpha-desc:before {\n  content: \"\\f15e\";\n}\n.uk-icon-sort-amount-asc:before {\n  content: \"\\f160\";\n}\n.uk-icon-sort-amount-desc:before {\n  content: \"\\f161\";\n}\n.uk-icon-sort-numeric-asc:before {\n  content: \"\\f162\";\n}\n.uk-icon-sort-numeric-desc:before {\n  content: \"\\f163\";\n}\n.uk-icon-thumbs-up:before {\n  content: \"\\f164\";\n}\n.uk-icon-thumbs-down:before {\n  content: \"\\f165\";\n}\n.uk-icon-youtube-square:before {\n  content: \"\\f166\";\n}\n.uk-icon-youtube:before {\n  content: \"\\f167\";\n}\n.uk-icon-xing:before {\n  content: \"\\f168\";\n}\n.uk-icon-xing-square:before {\n  content: \"\\f169\";\n}\n.uk-icon-youtube-play:before {\n  content: \"\\f16a\";\n}\n.uk-icon-dropbox:before {\n  content: \"\\f16b\";\n}\n.uk-icon-stack-overflow:before {\n  content: \"\\f16c\";\n}\n.uk-icon-instagram:before {\n  content: \"\\f16d\";\n}\n.uk-icon-flickr:before {\n  content: \"\\f16e\";\n}\n.uk-icon-adn:before {\n  content: \"\\f170\";\n}\n.uk-icon-bitbucket:before {\n  content: \"\\f171\";\n}\n.uk-icon-bitbucket-square:before {\n  content: \"\\f172\";\n}\n.uk-icon-tumblr:before {\n  content: \"\\f173\";\n}\n.uk-icon-tumblr-square:before {\n  content: \"\\f174\";\n}\n.uk-icon-long-arrow-down:before {\n  content: \"\\f175\";\n}\n.uk-icon-long-arrow-up:before {\n  content: \"\\f176\";\n}\n.uk-icon-long-arrow-left:before {\n  content: \"\\f177\";\n}\n.uk-icon-long-arrow-right:before {\n  content: \"\\f178\";\n}\n.uk-icon-apple:before {\n  content: \"\\f179\";\n}\n.uk-icon-windows:before {\n  content: \"\\f17a\";\n}\n.uk-icon-android:before {\n  content: \"\\f17b\";\n}\n.uk-icon-linux:before {\n  content: \"\\f17c\";\n}\n.uk-icon-dribbble:before {\n  content: \"\\f17d\";\n}\n.uk-icon-skype:before {\n  content: \"\\f17e\";\n}\n.uk-icon-foursquare:before {\n  content: \"\\f180\";\n}\n.uk-icon-trello:before {\n  content: \"\\f181\";\n}\n.uk-icon-female:before {\n  content: \"\\f182\";\n}\n.uk-icon-male:before {\n  content: \"\\f183\";\n}\n.uk-icon-gittip:before,\n.uk-icon-gratipay:before {\n  content: \"\\f184\";\n}\n.uk-icon-sun-o:before {\n  content: \"\\f185\";\n}\n.uk-icon-moon-o:before {\n  content: \"\\f186\";\n}\n.uk-icon-archive:before {\n  content: \"\\f187\";\n}\n.uk-icon-bug:before {\n  content: \"\\f188\";\n}\n.uk-icon-vk:before {\n  content: \"\\f189\";\n}\n.uk-icon-weibo:before {\n  content: \"\\f18a\";\n}\n.uk-icon-renren:before {\n  content: \"\\f18b\";\n}\n.uk-icon-pagelines:before {\n  content: \"\\f18c\";\n}\n.uk-icon-stack-exchange:before {\n  content: \"\\f18d\";\n}\n.uk-icon-arrow-circle-o-right:before {\n  content: \"\\f18e\";\n}\n.uk-icon-arrow-circle-o-left:before {\n  content: \"\\f190\";\n}\n.uk-icon-toggle-left:before,\n.uk-icon-caret-square-o-left:before {\n  content: \"\\f191\";\n}\n.uk-icon-dot-circle-o:before {\n  content: \"\\f192\";\n}\n.uk-icon-wheelchair:before {\n  content: \"\\f193\";\n}\n.uk-icon-vimeo-square:before {\n  content: \"\\f194\";\n}\n.uk-icon-turkish-lira:before,\n.uk-icon-try:before {\n  content: \"\\f195\";\n}\n.uk-icon-plus-square-o:before {\n  content: \"\\f196\";\n}\n.uk-icon-space-shuttle:before {\n  content: \"\\f197\";\n}\n.uk-icon-slack:before {\n  content: \"\\f198\";\n}\n.uk-icon-envelope-square:before {\n  content: \"\\f199\";\n}\n.uk-icon-wordpress:before {\n  content: \"\\f19a\";\n}\n.uk-icon-openid:before {\n  content: \"\\f19b\";\n}\n.uk-icon-institution:before,\n.uk-icon-bank:before,\n.uk-icon-university:before {\n  content: \"\\f19c\";\n}\n.uk-icon-mortar-board:before,\n.uk-icon-graduation-cap:before {\n  content: \"\\f19d\";\n}\n.uk-icon-yahoo:before {\n  content: \"\\f19e\";\n}\n.uk-icon-google:before {\n  content: \"\\f1a0\";\n}\n.uk-icon-reddit:before {\n  content: \"\\f1a1\";\n}\n.uk-icon-reddit-square:before {\n  content: \"\\f1a2\";\n}\n.uk-icon-stumbleupon-circle:before {\n  content: \"\\f1a3\";\n}\n.uk-icon-stumbleupon:before {\n  content: \"\\f1a4\";\n}\n.uk-icon-delicious:before {\n  content: \"\\f1a5\";\n}\n.uk-icon-digg:before {\n  content: \"\\f1a6\";\n}\n.uk-icon-pied-piper:before {\n  content: \"\\f1a7\";\n}\n.uk-icon-pied-piper-alt:before {\n  content: \"\\f1a8\";\n}\n.uk-icon-drupal:before {\n  content: \"\\f1a9\";\n}\n.uk-icon-joomla:before {\n  content: \"\\f1aa\";\n}\n.uk-icon-language:before {\n  content: \"\\f1ab\";\n}\n.uk-icon-fax:before {\n  content: \"\\f1ac\";\n}\n.uk-icon-building:before {\n  content: \"\\f1ad\";\n}\n.uk-icon-child:before {\n  content: \"\\f1ae\";\n}\n.uk-icon-paw:before {\n  content: \"\\f1b0\";\n}\n.uk-icon-spoon:before {\n  content: \"\\f1b1\";\n}\n.uk-icon-cube:before {\n  content: \"\\f1b2\";\n}\n.uk-icon-cubes:before {\n  content: \"\\f1b3\";\n}\n.uk-icon-behance:before {\n  content: \"\\f1b4\";\n}\n.uk-icon-behance-square:before {\n  content: \"\\f1b5\";\n}\n.uk-icon-steam:before {\n  content: \"\\f1b6\";\n}\n.uk-icon-steam-square:before {\n  content: \"\\f1b7\";\n}\n.uk-icon-recycle:before {\n  content: \"\\f1b8\";\n}\n.uk-icon-automobile:before,\n.uk-icon-car:before {\n  content: \"\\f1b9\";\n}\n.uk-icon-cab:before,\n.uk-icon-taxi:before {\n  content: \"\\f1ba\";\n}\n.uk-icon-tree:before {\n  content: \"\\f1bb\";\n}\n.uk-icon-spotify:before {\n  content: \"\\f1bc\";\n}\n.uk-icon-deviantart:before {\n  content: \"\\f1bd\";\n}\n.uk-icon-soundcloud:before {\n  content: \"\\f1be\";\n}\n.uk-icon-database:before {\n  content: \"\\f1c0\";\n}\n.uk-icon-file-pdf-o:before {\n  content: \"\\f1c1\";\n}\n.uk-icon-file-word-o:before {\n  content: \"\\f1c2\";\n}\n.uk-icon-file-excel-o:before {\n  content: \"\\f1c3\";\n}\n.uk-icon-file-powerpoint-o:before {\n  content: \"\\f1c4\";\n}\n.uk-icon-file-photo-o:before,\n.uk-icon-file-picture-o:before,\n.uk-icon-file-image-o:before {\n  content: \"\\f1c5\";\n}\n.uk-icon-file-zip-o:before,\n.uk-icon-file-archive-o:before {\n  content: \"\\f1c6\";\n}\n.uk-icon-file-sound-o:before,\n.uk-icon-file-audio-o:before {\n  content: \"\\f1c7\";\n}\n.uk-icon-file-movie-o:before,\n.uk-icon-file-video-o:before {\n  content: \"\\f1c8\";\n}\n.uk-icon-file-code-o:before {\n  content: \"\\f1c9\";\n}\n.uk-icon-vine:before {\n  content: \"\\f1ca\";\n}\n.uk-icon-codepen:before {\n  content: \"\\f1cb\";\n}\n.uk-icon-jsfiddle:before {\n  content: \"\\f1cc\";\n}\n.uk-icon-life-bouy:before,\n.uk-icon-life-buoy:before,\n.uk-icon-life-saver:before,\n.uk-icon-support:before,\n.uk-icon-life-ring:before {\n  content: \"\\f1cd\";\n}\n.uk-icon-circle-o-notch:before {\n  content: \"\\f1ce\";\n}\n.uk-icon-ra:before,\n.uk-icon-rebel:before {\n  content: \"\\f1d0\";\n}\n.uk-icon-ge:before,\n.uk-icon-empire:before {\n  content: \"\\f1d1\";\n}\n.uk-icon-git-square:before {\n  content: \"\\f1d2\";\n}\n.uk-icon-git:before {\n  content: \"\\f1d3\";\n}\n.uk-icon-hacker-news:before {\n  content: \"\\f1d4\";\n}\n.uk-icon-tencent-weibo:before {\n  content: \"\\f1d5\";\n}\n.uk-icon-qq:before {\n  content: \"\\f1d6\";\n}\n.uk-icon-wechat:before,\n.uk-icon-weixin:before {\n  content: \"\\f1d7\";\n}\n.uk-icon-send:before,\n.uk-icon-paper-plane:before {\n  content: \"\\f1d8\";\n}\n.uk-icon-send-o:before,\n.uk-icon-paper-plane-o:before {\n  content: \"\\f1d9\";\n}\n.uk-icon-history:before {\n  content: \"\\f1da\";\n}\n.uk-icon-genderless:before,\n.uk-icon-circle-thin:before {\n  content: \"\\f1db\";\n}\n.uk-icon-header:before {\n  content: \"\\f1dc\";\n}\n.uk-icon-paragraph:before {\n  content: \"\\f1dd\";\n}\n.uk-icon-sliders:before {\n  content: \"\\f1de\";\n}\n.uk-icon-share-alt:before {\n  content: \"\\f1e0\";\n}\n.uk-icon-share-alt-square:before {\n  content: \"\\f1e1\";\n}\n.uk-icon-bomb:before {\n  content: \"\\f1e2\";\n}\n.uk-icon-soccer-ball-o:before,\n.uk-icon-futbol-o:before {\n  content: \"\\f1e3\";\n}\n.uk-icon-tty:before {\n  content: \"\\f1e4\";\n}\n.uk-icon-binoculars:before {\n  content: \"\\f1e5\";\n}\n.uk-icon-plug:before {\n  content: \"\\f1e6\";\n}\n.uk-icon-slideshare:before {\n  content: \"\\f1e7\";\n}\n.uk-icon-twitch:before {\n  content: \"\\f1e8\";\n}\n.uk-icon-yelp:before {\n  content: \"\\f1e9\";\n}\n.uk-icon-newspaper-o:before {\n  content: \"\\f1ea\";\n}\n.uk-icon-wifi:before {\n  content: \"\\f1eb\";\n}\n.uk-icon-calculator:before {\n  content: \"\\f1ec\";\n}\n.uk-icon-paypal:before {\n  content: \"\\f1ed\";\n}\n.uk-icon-google-wallet:before {\n  content: \"\\f1ee\";\n}\n.uk-icon-cc-visa:before {\n  content: \"\\f1f0\";\n}\n.uk-icon-cc-mastercard:before {\n  content: \"\\f1f1\";\n}\n.uk-icon-cc-discover:before {\n  content: \"\\f1f2\";\n}\n.uk-icon-cc-amex:before {\n  content: \"\\f1f3\";\n}\n.uk-icon-cc-paypal:before {\n  content: \"\\f1f4\";\n}\n.uk-icon-cc-stripe:before {\n  content: \"\\f1f5\";\n}\n.uk-icon-bell-slash:before {\n  content: \"\\f1f6\";\n}\n.uk-icon-bell-slash-o:before {\n  content: \"\\f1f7\";\n}\n.uk-icon-trash:before {\n  content: \"\\f1f8\";\n}\n.uk-icon-copyright:before {\n  content: \"\\f1f9\";\n}\n.uk-icon-at:before {\n  content: \"\\f1fa\";\n}\n.uk-icon-eyedropper:before {\n  content: \"\\f1fb\";\n}\n.uk-icon-paint-brush:before {\n  content: \"\\f1fc\";\n}\n.uk-icon-birthday-cake:before {\n  content: \"\\f1fd\";\n}\n.uk-icon-area-chart:before {\n  content: \"\\f1fe\";\n}\n.uk-icon-pie-chart:before {\n  content: \"\\f200\";\n}\n.uk-icon-line-chart:before {\n  content: \"\\f201\";\n}\n.uk-icon-lastfm:before {\n  content: \"\\f202\";\n}\n.uk-icon-lastfm-square:before {\n  content: \"\\f203\";\n}\n.uk-icon-toggle-off:before {\n  content: \"\\f204\";\n}\n.uk-icon-toggle-on:before {\n  content: \"\\f205\";\n}\n.uk-icon-bicycle:before {\n  content: \"\\f206\";\n}\n.uk-icon-bus:before {\n  content: \"\\f207\";\n}\n.uk-icon-ioxhost:before {\n  content: \"\\f208\";\n}\n.uk-icon-angellist:before {\n  content: \"\\f209\";\n}\n.uk-icon-cc:before {\n  content: \"\\f20a\";\n}\n.uk-icon-shekel:before,\n.uk-icon-sheqel:before,\n.uk-icon-ils:before {\n  content: \"\\f20b\";\n}\n.uk-icon-meanpath:before {\n  content: \"\\f20c\";\n}\n.uk-icon-buysellads:before {\n  content: \"\\f20d\";\n}\n.uk-icon-connectdevelop:before {\n  content: \"\\f20e\";\n}\n.uk-icon-dashcube:before {\n  content: \"\\f210\";\n}\n.uk-icon-forumbee:before {\n  content: \"\\f211\";\n}\n.uk-icon-leanpub:before {\n  content: \"\\f212\";\n}\n.uk-icon-sellsy:before {\n  content: \"\\f213\";\n}\n.uk-icon-shirtsinbulk:before {\n  content: \"\\f214\";\n}\n.uk-icon-simplybuilt:before {\n  content: \"\\f215\";\n}\n.uk-icon-skyatlas:before {\n  content: \"\\f216\";\n}\n.uk-icon-cart-plus:before {\n  content: \"\\f217\";\n}\n.uk-icon-cart-arrow-down:before {\n  content: \"\\f218\";\n}\n.uk-icon-diamond:before {\n  content: \"\\f219\";\n}\n.uk-icon-ship:before {\n  content: \"\\f21a\";\n}\n.uk-icon-user-secret:before {\n  content: \"\\f21b\";\n}\n.uk-icon-motorcycle:before {\n  content: \"\\f21c\";\n}\n.uk-icon-street-view:before {\n  content: \"\\f21d\";\n}\n.uk-icon-heartbeat:before {\n  content: \"\\f21e\";\n}\n.uk-icon-venus:before {\n  content: \"\\f221\";\n}\n.uk-icon-mars:before {\n  content: \"\\f222\";\n}\n.uk-icon-mercury:before {\n  content: \"\\f223\";\n}\n.uk-icon-transgender:before {\n  content: \"\\f224\";\n}\n.uk-icon-transgender-alt:before {\n  content: \"\\f225\";\n}\n.uk-icon-venus-double:before {\n  content: \"\\f226\";\n}\n.uk-icon-mars-double:before {\n  content: \"\\f227\";\n}\n.uk-icon-venus-mars:before {\n  content: \"\\f228\";\n}\n.uk-icon-mars-stroke:before {\n  content: \"\\f229\";\n}\n.uk-icon-mars-stroke-v:before {\n  content: \"\\f22a\";\n}\n.uk-icon-mars-stroke-h:before {\n  content: \"\\f22b\";\n}\n.uk-icon-neuter:before {\n  content: \"\\f22c\";\n}\n.uk-icon-facebook-official:before {\n  content: \"\\f230\";\n}\n.uk-icon-pinterest-p:before {\n  content: \"\\f231\";\n}\n.uk-icon-whatsapp:before {\n  content: \"\\f232\";\n}\n.uk-icon-server:before {\n  content: \"\\f233\";\n}\n.uk-icon-user-plus:before {\n  content: \"\\f234\";\n}\n.uk-icon-user-times:before {\n  content: \"\\f235\";\n}\n.uk-icon-hotel:before,\n.uk-icon-bed:before {\n  content: \"\\f236\";\n}\n.uk-icon-viacoin:before {\n  content: \"\\f237\";\n}\n.uk-icon-train:before {\n  content: \"\\f238\";\n}\n.uk-icon-subway:before {\n  content: \"\\f239\";\n}\n.uk-icon-medium-logo:before {\n  content: \"\\f23a\";\n}\n.uk-icon-500px:before {\n  content: \"\\f26e\";\n}\n.uk-icon-amazon:before {\n  content: \"\\f270\";\n}\n.uk-icon-balance-scale:before {\n  content: \"\\f24e\";\n}\n.uk-icon-battery-empty:before,\n.uk-icon-battery-0:before {\n  content: \"\\f244\";\n}\n.uk-icon-battery-quarter:before,\n.uk-icon-battery-1:before {\n  content: \"\\f243\";\n}\n.uk-icon-battery-half:before,\n.uk-icon-battery-2:before {\n  content: \"\\f242\";\n}\n.uk-icon-battery-three-quarters:before,\n.uk-icon-battery-3:before {\n  content: \"\\f241\";\n}\n.uk-icon-battery-full:before,\n.uk-icon-battery-4:before {\n  content: \"\\f240\";\n}\n.uk-icon-black-tie:before {\n  content: \"\\f27e\";\n}\n.uk-icon-calendar-check-o:before {\n  content: \"\\f274\";\n}\n.uk-icon-calendar-minus-o:before {\n  content: \"\\f272\";\n}\n.uk-icon-calendar-plus-o:before {\n  content: \"\\f271\";\n}\n.uk-icon-calendar-times-o:before {\n  content: \"\\f273\";\n}\n.uk-icon-cc-diners-club:before {\n  content: \"\\f24c\";\n}\n.uk-icon-cc-jcb:before {\n  content: \"\\f24b\";\n}\n.uk-icon-chrome:before {\n  content: \"\\f268\";\n}\n.uk-icon-clone:before {\n  content: \"\\f24d\";\n}\n.uk-icon-commenting:before {\n  content: \"\\f27a\";\n}\n.uk-icon-commenting-o:before {\n  content: \"\\f27b\";\n}\n.uk-icon-contao:before {\n  content: \"\\f26d\";\n}\n.uk-icon-creative-commons:before {\n  content: \"\\f25e\";\n}\n.uk-icon-expeditedssl:before {\n  content: \"\\f23e\";\n}\n.uk-icon-firefox:before {\n  content: \"\\f269\";\n}\n.uk-icon-fonticons:before {\n  content: \"\\f280\";\n}\n.uk-icon-get-pocket:before {\n  content: \"\\f265\";\n}\n.uk-icon-gg:before {\n  content: \"\\f260\";\n}\n.uk-icon-gg-circle:before {\n  content: \"\\f261\";\n}\n.uk-icon-hand-lizard-o:before {\n  content: \"\\f258\";\n}\n.uk-icon-hand-stop-o:before,\n.uk-icon-hand-paper-o:before {\n  content: \"\\f256\";\n}\n.uk-icon-hand-peace-o:before {\n  content: \"\\f25b\";\n}\n.uk-icon-hand-pointer-o:before {\n  content: \"\\f25a\";\n}\n.uk-icon-hand-grab-o:before,\n.uk-icon-hand-rock-o:before {\n  content: \"\\f255\";\n}\n.uk-icon-hand-scissors-o:before {\n  content: \"\\f257\";\n}\n.uk-icon-hand-spock-o:before {\n  content: \"\\f259\";\n}\n.uk-icon-hourglass:before {\n  content: \"\\f254\";\n}\n.uk-icon-hourglass-o:before {\n  content: \"\\f250\";\n}\n.uk-icon-hourglass-1:before,\n.uk-icon-hourglass-start:before {\n  content: \"\\f251\";\n}\n.uk-icon-hourglass-2:before,\n.uk-icon-hourglass-half:before {\n  content: \"\\f252\";\n}\n.uk-icon-hourglass-3:before,\n.uk-icon-hourglass-end:before {\n  content: \"\\f253\";\n}\n.uk-icon-houzz:before {\n  content: \"\\f27c\";\n}\n.uk-icon-i-cursor:before {\n  content: \"\\f246\";\n}\n.uk-icon-industry:before {\n  content: \"\\f275\";\n}\n.uk-icon-internet-explorer:before {\n  content: \"\\f26b\";\n}\n.uk-icon-map:before {\n  content: \"\\f279\";\n}\n.uk-icon-map-o:before {\n  content: \"\\f278\";\n}\n.uk-icon-map-pin:before {\n  content: \"\\f276\";\n}\n.uk-icon-map-signs:before {\n  content: \"\\f277\";\n}\n.uk-icon-mouse-pointer:before {\n  content: \"\\f245\";\n}\n.uk-icon-object-group:before {\n  content: \"\\f247\";\n}\n.uk-icon-object-ungroup:before {\n  content: \"\\f248\";\n}\n.uk-icon-odnoklassniki:before {\n  content: \"\\f263\";\n}\n.uk-icon-odnoklassniki-square:before {\n  content: \"\\f264\";\n}\n.uk-icon-opencart:before {\n  content: \"\\f23d\";\n}\n.uk-icon-opera:before {\n  content: \"\\f26a\";\n}\n.uk-icon-optin-monster:before {\n  content: \"\\f23c\";\n}\n.uk-icon-registered:before {\n  content: \"\\f25d\";\n}\n.uk-icon-safari:before {\n  content: \"\\f267\";\n}\n.uk-icon-sticky-note:before {\n  content: \"\\f249\";\n}\n.uk-icon-sticky-note-o:before {\n  content: \"\\f24a\";\n}\n.uk-icon-tv:before,\n.uk-icon-television:before {\n  content: \"\\f26c\";\n}\n.uk-icon-trademark:before {\n  content: \"\\f25c\";\n}\n.uk-icon-tripadvisor:before {\n  content: \"\\f262\";\n}\n.uk-icon-vimeo:before {\n  content: \"\\f27d\";\n}\n.uk-icon-wikipedia-w:before {\n  content: \"\\f266\";\n}\n.uk-icon-yc:before,\n.uk-icon-y-combinator:before {\n  content: \"\\f23b\";\n}\n.uk-icon-yc-square:before,\n.uk-icon-y-combinator-square:before {\n  content: \"\\f1d4\";\n}\n.uk-icon-bluetooth:before {\n  content: \"\\f293\";\n}\n.uk-icon-bluetooth-b:before {\n  content: \"\\f294\";\n}\n.uk-icon-codiepie:before {\n  content: \"\\f284\";\n}\n.uk-icon-credit-card-alt:before {\n  content: \"\\f283\";\n}\n.uk-icon-edge:before {\n  content: \"\\f282\";\n}\n.uk-icon-fort-awesome:before {\n  content: \"\\f286\";\n}\n.uk-icon-hashtag:before {\n  content: \"\\f292\";\n}\n.uk-icon-mixcloud:before {\n  content: \"\\f289\";\n}\n.uk-icon-modx:before {\n  content: \"\\f285\";\n}\n.uk-icon-pause-circle:before {\n  content: \"\\f28b\";\n}\n.uk-icon-pause-circle-o:before {\n  content: \"\\f28c\";\n}\n.uk-icon-percent:before {\n  content: \"\\f295\";\n}\n.uk-icon-product-hunt:before {\n  content: \"\\f288\";\n}\n.uk-icon-reddit-alien:before {\n  content: \"\\f281\";\n}\n.uk-icon-scribd:before {\n  content: \"\\f28a\";\n}\n.uk-icon-shopping-bag:before {\n  content: \"\\f290\";\n}\n.uk-icon-shopping-basket:before {\n  content: \"\\f291\";\n}\n.uk-icon-stop-circle:before {\n  content: \"\\f28d\";\n}\n.uk-icon-stop-circle-o:before {\n  content: \"\\f28e\";\n}\n.uk-icon-usb:before {\n  content: \"\\f287\";\n}\n.uk-icon-american-sign-language-interpreting:before,\n.uk-icon-asl-interpreting:before {\n  content: \"\\f2a3\";\n}\n.uk-icon-assistive-listening-systems:before {\n  content: \"\\f2a2\";\n}\n.uk-icon-audio-description:before {\n  content: \"\\f29e\";\n}\n.uk-icon-blind:before {\n  content: \"\\f29d\";\n}\n.uk-icon-braille:before {\n  content: \"\\f2a1\";\n}\n.uk-icon-deaf:before,\n.uk-icon-deafness:before {\n  content: \"\\f2a4\";\n}\n.uk-icon-envira:before {\n  content: \"\\f299\";\n}\n.uk-icon-font-awesome:before,\n.uk-icon-fa:before {\n  content: \"\\f2b4\";\n}\n.uk-icon-first-order:before {\n  content: \"\\f2b0\";\n}\n.uk-icon-gitlab:before {\n  content: \"\\f296\";\n}\n.uk-icon-glide:before {\n  content: \"\\f2a5\";\n}\n.uk-icon-glide-g:before {\n  content: \"\\f2a6\";\n}\n.uk-icon-hard-of-hearing:before {\n  content: \"\\f2a4\";\n}\n.uk-icon-low-vision:before {\n  content: \"\\f2a8\";\n}\n.uk-icon-question-circle-o:before {\n  content: \"\\f29c\";\n}\n.uk-icon-sign-language:before,\n.uk-icon-signing:before {\n  content: \"\\f2a7\";\n}\n.uk-icon-snapchat:before {\n  content: \"\\f2ab\";\n}\n.uk-icon-snapchat-ghost:before {\n  content: \"\\f2ac\";\n}\n.uk-icon-snapchat-square:before {\n  content: \"\\f2ad\";\n}\n.uk-icon-themeisle:before {\n  content: \"\\f2b2\";\n}\n.uk-icon-universal-access:before {\n  content: \"\\f29a\";\n}\n.uk-icon-viadeo:before {\n  content: \"\\f2a9\";\n}\n.uk-icon-viadeo-square:before {\n  content: \"\\f2aa\";\n}\n.uk-icon-volume-control-phone:before {\n  content: \"\\f2a0\";\n}\n.uk-icon-wheelchair-alt:before {\n  content: \"\\f29b\";\n}\n.uk-icon-wpbeginner:before {\n  content: \"\\f297\";\n}\n.uk-icon-wpforms:before {\n  content: \"\\f298\";\n}\n.uk-icon-yoast:before {\n  content: \"\\f2b1\";\n}\n.uk-icon-adress-book:before {\n  content: \"\\f2b9\";\n}\n.uk-icon-adress-book-o:before {\n  content: \"\\f2ba\";\n}\n.uk-icon-adress-card:before {\n  content: \"\\f2bb\";\n}\n.uk-icon-adress-card-o:before {\n  content: \"\\f2bc\";\n}\n.uk-icon-bandcamp:before {\n  content: \"\\f2d5\";\n}\n.uk-icon-bath:before {\n  content: \"\\f2cd\";\n}\n.uk-icon-bathub:before {\n  content: \"\\f2cd\";\n}\n.uk-icon-drivers-license:before {\n  content: \"\\f2c2\";\n}\n.uk-icon-drivers-license-o:before {\n  content: \"\\f2c3\";\n}\n.uk-icon-eercast:before {\n  content: \"\\f2da\";\n}\n.uk-icon-envelope-open:before {\n  content: \"\\f2b6\";\n}\n.uk-icon-envelope-open-o:before {\n  content: \"\\f2b7\";\n}\n.uk-icon-etsy:before {\n  content: \"\\f2d7\";\n}\n.uk-icon-free-code-camp:before {\n  content: \"\\f2c5\";\n}\n.uk-icon-grav:before {\n  content: \"\\f2d6\";\n}\n.uk-icon-handshake-o:before {\n  content: \"\\f2b5\";\n}\n.uk-icon-id-badge:before {\n  content: \"\\f2c1\";\n}\n.uk-icon-id-card:before {\n  content: \"\\f2c2\";\n}\n.uk-icon-id-card-o:before {\n  content: \"\\f2c3\";\n}\n.uk-icon-imdb:before {\n  content: \"\\f2d8\";\n}\n.uk-icon-linode:before {\n  content: \"\\f2b8\";\n}\n.uk-icon-meetup:before {\n  content: \"\\f2e0\";\n}\n.uk-icon-microchip:before {\n  content: \"\\f2db\";\n}\n.uk-icon-podcast:before {\n  content: \"\\f2ce\";\n}\n.uk-icon-quora:before {\n  content: \"\\f2c4\";\n}\n.uk-icon-ravelry:before {\n  content: \"\\f2d9\";\n}\n.uk-icon-s15:before {\n  content: \"\\f2cd\";\n}\n.uk-icon-shower:before {\n  content: \"\\f2cc\";\n}\n.uk-icon-snowflake-o:before {\n  content: \"\\f2dc\";\n}\n.uk-icon-superpowers:before {\n  content: \"\\f2dd\";\n}\n.uk-icon-telegram:before {\n  content: \"\\f2c6\";\n}\n.uk-icon-thermometer:before {\n  content: \"\\f2c7\";\n}\n.uk-icon-thermometer-0:before {\n  content: \"\\f2cb\";\n}\n.uk-icon-thermometer-1:before {\n  content: \"\\f2ca\";\n}\n.uk-icon-thermometer-2:before {\n  content: \"\\f2c9\";\n}\n.uk-icon-thermometer-3:before {\n  content: \"\\f2c8\";\n}\n.uk-icon-thermometer-4:before {\n  content: \"\\f2c7\";\n}\n.uk-icon-thermometer-empty:before {\n  content: \"\\f2cb\";\n}\n.uk-icon-thermometer-full:before {\n  content: \"\\f2c7\";\n}\n.uk-icon-thermometer-half:before {\n  content: \"\\f2c9\";\n}\n.uk-icon-thermometer-quarter:before {\n  content: \"\\f2ca\";\n}\n.uk-icon-thermometer-three-quarters:before {\n  content: \"\\f2c8\";\n}\n.uk-icon-times-rectangle:before {\n  content: \"\\f2d3\";\n}\n.uk-icon-times-rectangle-o:before {\n  content: \"\\f2d4\";\n}\n.uk-icon-user-circle:before {\n  content: \"\\f2bd\";\n}\n.uk-icon-user-circle-o:before {\n  content: \"\\f2be\";\n}\n.uk-icon-user-o:before {\n  content: \"\\f2c0\";\n}\n.uk-icon-vcard:before {\n  content: \"\\f2bb\";\n}\n.uk-icon-vcard-o:before {\n  content: \"\\f2bc\";\n}\n.uk-icon-widow-close:before {\n  content: \"\\f2d3\";\n}\n.uk-icon-widow-close-o:before {\n  content: \"\\f2d4\";\n}\n.uk-icon-window-maximize:before {\n  content: \"\\f2d0\";\n}\n.uk-icon-window-minimize:before {\n  content: \"\\f2d1\";\n}\n.uk-icon-window-restore:before {\n  content: \"\\f2d2\";\n}\n.uk-icon-wpexplorer:before {\n  content: \"\\f2de\";\n}\n/* ========================================================================\n   Component: Close\n ========================================================================== */\n/*\n * Removes inner padding and border in Firefox 4+.\n */\n.uk-close::-moz-focus-inner {\n  border: 0;\n  padding: 0;\n}\n/*\n * 1. Correct inability to style clickable `input` types in iOS.\n * 2. Remove margins in Chrome, Safari and Opera.\n * 3. Remove borders for `button`.\n * 4. Address `overflow` set to `hidden` in IE 8/9/10/11.\n * 5. Correct `font` properties and `color` not being inherited for `button`.\n * 6. Address inconsistent `text-transform` inheritance which is only inherit in Firefox and IE\n * 7. Remove default `button` padding and background color\n * 8. Style\n */\n.uk-close {\n  /* 1 */\n  -webkit-appearance: none;\n  /* 2 */\n  margin: 0;\n  /* 3 */\n  border: none;\n  /* 4 */\n  overflow: visible;\n  /* 5 */\n  font: inherit;\n  color: inherit;\n  /* 6 */\n  text-transform: none;\n  /* 7. */\n  padding: 0;\n  background: transparent;\n  /* 8 */\n  display: inline-block;\n  box-sizing: content-box;\n  width: 20px;\n  line-height: 20px;\n  text-align: center;\n  vertical-align: middle;\n  opacity: 0.3;\n}\n/* Icon */\n.uk-close:after {\n  display: block;\n  content: \"\\f00d\";\n  font-family: FontAwesome;\n}\n/*\n * Hover\n * 1. Apply hover style also to focus state\n * 2. Remove default focus style\n * 3. Required for `a` elements\n */\n.uk-close:hover,\n.uk-close:focus {\n  opacity: 0.5;\n  /* 2 */\n  outline: none;\n  /* 3 */\n  color: inherit;\n  text-decoration: none;\n  cursor: pointer;\n}\n/* Modifier\n ========================================================================== */\n.uk-close-alt {\n  padding: 2px;\n  border-radius: 50%;\n  background: #eee;\n  opacity: 1;\n}\n/* Hover */\n.uk-close-alt:hover,\n.uk-close-alt:focus {\n  opacity: 1;\n}\n/* Icon */\n.uk-close-alt:after {\n  opacity: 0.5;\n}\n.uk-close-alt:hover:after,\n.uk-close-alt:focus:after {\n  opacity: 0.8;\n}\n/* ========================================================================\n   Component: Badge\n ========================================================================== */\n.uk-badge {\n  display: inline-block;\n  padding: 0 5px;\n  background: #00a8e6;\n  font-size: 10px;\n  font-weight: bold;\n  line-height: 14px;\n  color: #fff;\n  text-align: center;\n  vertical-align: middle;\n  text-transform: none;\n}\n/*\n * Keep color when badge is a link\n */\na.uk-badge:hover {\n  color: #fff;\n}\n/* Modifier: `uk-badge-notification`;\n ========================================================================== */\n.uk-badge-notification {\n  box-sizing: border-box;\n  min-width: 18px;\n  border-radius: 500px;\n  font-size: 12px;\n  line-height: 18px;\n}\n/* Color modifier\n ========================================================================== */\n/*\n * Modifier: `uk-badge-success`\n */\n.uk-badge-success {\n  background-color: #8cc14c;\n}\n/*\n * Modifier: `uk-badge-warning`\n */\n.uk-badge-warning {\n  background-color: #faa732;\n}\n/*\n * Modifier: `uk-badge-danger`\n */\n.uk-badge-danger {\n  background-color: #da314b;\n}\n/* ========================================================================\n   Component: Alert\n ========================================================================== */\n.uk-alert {\n  margin-bottom: 15px;\n  padding: 10px;\n  background: #ebf7fd;\n  color: #2d7091;\n}\n/*\n * Add margin if adjacent element\n */\n* + .uk-alert {\n  margin-top: 15px;\n}\n/*\n * Remove margin from the last-child\n */\n.uk-alert > :last-child {\n  margin-bottom: 0;\n}\n/*\n * Keep color for headings if the default heading color is changed\n */\n.uk-alert h1,\n.uk-alert h2,\n.uk-alert h3,\n.uk-alert h4,\n.uk-alert h5,\n.uk-alert h6 {\n  color: inherit;\n}\n/* Close in alert\n ========================================================================== */\n.uk-alert > .uk-close:first-child {\n  float: right;\n}\n/*\n * Remove margin from adjacent element\n */\n.uk-alert > .uk-close:first-child + * {\n  margin-top: 0;\n}\n/* Modifier: `uk-alert-success`\n ========================================================================== */\n.uk-alert-success {\n  background: #f2fae3;\n  color: #659f13;\n}\n/* Modifier: `uk-alert-warning`\n ========================================================================== */\n.uk-alert-warning {\n  background: #fffceb;\n  color: #e28327;\n}\n/* Modifier: `uk-alert-danger`\n ========================================================================== */\n.uk-alert-danger {\n  background: #fff1f0;\n  color: #d85030;\n}\n/* Modifier: `uk-alert-large`\n ========================================================================== */\n.uk-alert-large {\n  padding: 20px;\n}\n.uk-alert-large > .uk-close:first-child {\n  margin: -10px -10px 0 0;\n}\n/* ========================================================================\n   Component: Thumbnail\n ========================================================================== */\n/*\n * 1. Container width fits its content\n * 2. Responsive behavior\n * 3. Corrects `max-width` behavior sed\n * 4. Required for `figure` element\n * 5. Style\n */\n.uk-thumbnail {\n  /* 1 */\n  display: inline-block;\n  /* 2 */\n  max-width: 100%;\n  /* 3 */\n  box-sizing: border-box;\n  /* 3 */\n  margin: 0;\n  /* 4 */\n  padding: 4px;\n  border: 1px solid #ddd;\n  background: #fff;\n}\n/*\n * Hover state for `a` elements\n * 1. Apply hover style also to focus state\n * 2. Needed for caption\n * 3. Remove default focus style\n */\na.uk-thumbnail:hover,\na.uk-thumbnail:focus {\n  border-color: #aaaaaa;\n  background-color: #fff;\n  /* 2 */\n  text-decoration: none;\n  /* 3 */\n  outline: none;\n}\n/* Caption\n ========================================================================== */\n.uk-thumbnail-caption {\n  padding-top: 4px;\n  text-align: center;\n  color: #444;\n}\n/* Sizes\n ========================================================================== */\n.uk-thumbnail-mini {\n  width: 150px;\n}\n.uk-thumbnail-small {\n  width: 200px;\n}\n.uk-thumbnail-medium {\n  width: 300px;\n}\n.uk-thumbnail-large {\n  width: 400px;\n}\n.uk-thumbnail-expand,\n.uk-thumbnail-expand > img {\n  width: 100%;\n}\n/* ========================================================================\n   Component: Overlay\n ========================================================================== */\n/*\n * 1. Container width fits its content\n * 2. Create position context\n * 3. Set max-width for responsive images to prevent `inline-block` consequences\n * 4. Remove the gap between the container and its child element\n * 5. Needed for transitions and to fixed wrong scaling calculation for images in Chrome\n * 6. Fixed `overflow: hidden` to be ignored with border-radius and CSS transforms in Webkit\n * 7. Reset margin\n */\n.uk-overlay {\n  /* 1 */\n  display: inline-block;\n  /* 2 */\n  position: relative;\n  /* 3 */\n  max-width: 100%;\n  /* 4 */\n  vertical-align: middle;\n  /* 5 */\n  overflow: hidden;\n  /* 6 */\n  -webkit-transform: translateZ(0);\n  /* 7 */\n  margin: 0;\n}\n/* 6 for Safari */\n.uk-overlay.uk-border-circle {\n  -webkit-mask-image: -webkit-radial-gradient(circle, white 100%, black 100%);\n}\n/*\n * Remove margin from content\n */\n.uk-overlay > :first-child {\n  margin-bottom: 0;\n}\n/* Sub-object `uk-overlay-panel`\n ========================================================================== */\n/*\n * 1. Position cover\n * 2. Style\n */\n.uk-overlay-panel {\n  /* 1 */\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  /* 2 */\n  padding: 20px;\n  color: #fff;\n}\n/*\n * Remove margin from the last-child\n */\n.uk-overlay-panel > :last-child,\n.uk-overlay-panel.uk-flex > * > :last-child {\n  margin-bottom: 0;\n}\n/*\n * Keep color for headings if the default heading color is changed\n */\n.uk-overlay-panel h1,\n.uk-overlay-panel h2,\n.uk-overlay-panel h3,\n.uk-overlay-panel h4,\n.uk-overlay-panel h5,\n.uk-overlay-panel h6 {\n  color: inherit;\n}\n.uk-overlay-panel a:not([class]) {\n  color: inherit;\n  text-decoration: underline;\n}\n.uk-overlay-panel a[class*='uk-icon-']:not(.uk-icon-button) {\n  color: inherit;\n}\n/* Sub-object `uk-overlay-hover` and `uk-overlay-active`\n ========================================================================== */\n.uk-overlay-hover:not(:hover):not(.uk-hover) .uk-overlay-panel:not(.uk-ignore) {\n  opacity: 0;\n}\n.uk-overlay-active :not(.uk-active) > .uk-overlay-panel:not(.uk-ignore) {\n  opacity: 0;\n}\n/* Modifier `uk-overlay-background`\n ========================================================================== */\n.uk-overlay-background {\n  background: rgba(0, 0, 0, 0.5);\n}\n/* Modifier `uk-overlay-image`\n ========================================================================== */\n/*\n * Reset panel\n */\n.uk-overlay-image {\n  padding: 0;\n}\n/* Position modifiers\n ========================================================================== */\n.uk-overlay-top {\n  bottom: auto;\n}\n.uk-overlay-bottom {\n  top: auto;\n}\n.uk-overlay-left {\n  right: auto;\n}\n.uk-overlay-right {\n  left: auto;\n}\n/* Sub-object `uk-overlay-icon`\n ========================================================================== */\n.uk-overlay-icon:before {\n  content: \"\\f002\";\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 50px;\n  height: 50px;\n  margin-top: -25px;\n  margin-left: -25px;\n  font-size: 50px;\n  line-height: 1;\n  font-family: FontAwesome;\n  text-align: center;\n  color: #fff;\n}\n/* Transitions\n ========================================================================== */\n.uk-overlay-fade,\n.uk-overlay-scale,\n.uk-overlay-spin,\n.uk-overlay-grayscale,\n.uk-overlay-blur,\n[class*='uk-overlay-slide'] {\n  transition-duration: 0.3s;\n  transition-timing-function: ease-out;\n  transition-property: opacity, transform, filter;\n}\n.uk-overlay-active .uk-overlay-fade,\n.uk-overlay-active .uk-overlay-scale,\n.uk-overlay-active .uk-overlay-spin,\n.uk-overlay-active [class*='uk-overlay-slide'] {\n  transition-duration: 0.8s;\n}\n/*\n * Fade\n */\n.uk-overlay-fade {\n  opacity: 0.7;\n}\n.uk-overlay-hover:hover .uk-overlay-fade,\n.uk-overlay-hover.uk-hover .uk-overlay-fade,\n.uk-overlay-active .uk-active > .uk-overlay-fade {\n  opacity: 1;\n}\n/*\n * Scale\n */\n.uk-overlay-scale {\n  -webkit-transform: scale(1);\n  transform: scale(1);\n}\n.uk-overlay-hover:hover .uk-overlay-scale,\n.uk-overlay-hover.uk-hover .uk-overlay-scale,\n.uk-overlay-active .uk-active > .uk-overlay-scale {\n  -webkit-transform: scale(1.1);\n  transform: scale(1.1);\n}\n/*\n * Spin\n */\n.uk-overlay-spin {\n  -webkit-transform: scale(1) rotate(0deg);\n  transform: scale(1) rotate(0deg);\n}\n.uk-overlay-hover:hover .uk-overlay-spin,\n.uk-overlay-hover.uk-hover .uk-overlay-spin,\n.uk-overlay-active .uk-active > .uk-overlay-spin {\n  -webkit-transform: scale(1.1) rotate(3deg);\n  transform: scale(1.1) rotate(3deg);\n}\n/*\n * Grayscale\n */\n.uk-overlay-grayscale {\n  -webkit-filter: grayscale(100%);\n  filter: grayscale(100%);\n}\n.uk-overlay-hover:hover .uk-overlay-grayscale,\n.uk-overlay-hover.uk-hover .uk-overlay-grayscale,\n.uk-overlay-active .uk-active > .uk-overlay-grayscale {\n  -webkit-filter: grayscale(0%);\n  filter: grayscale(0%);\n}\n/*\n * Slide\n */\n[class*='uk-overlay-slide'] {\n  opacity: 0;\n}\n/* Top */\n.uk-overlay-slide-top {\n  -webkit-transform: translateY(-100%);\n  transform: translateY(-100%);\n}\n/* Bottom */\n.uk-overlay-slide-bottom {\n  -webkit-transform: translateY(100%);\n  transform: translateY(100%);\n}\n/* Left */\n.uk-overlay-slide-left {\n  -webkit-transform: translateX(-100%);\n  transform: translateX(-100%);\n}\n/* Right */\n.uk-overlay-slide-right {\n  -webkit-transform: translateX(100%);\n  transform: translateX(100%);\n}\n/* Hover */\n.uk-overlay-hover:hover [class*='uk-overlay-slide'],\n.uk-overlay-hover.uk-hover [class*='uk-overlay-slide'],\n.uk-overlay-active .uk-active > [class*='uk-overlay-slide'] {\n  opacity: 1;\n  -webkit-transform: translateX(0) translateY(0);\n  transform: translateX(0) translateY(0);\n}\n/* DEPRECATED\n * Sub-object `uk-overlay-area`\n ========================================================================== */\n/*\n * 1. Set position\n * 2. Set style\n * 3. Fade-in transition\n */\n.uk-overlay-area {\n  /* 1 */\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  /* 2 */\n  background: rgba(0, 0, 0, 0.3);\n  /* 3 */\n  opacity: 0;\n  -webkit-transition: opacity 0.15s linear;\n  transition: opacity 0.15s linear;\n  -webkit-transform: translate3d(0, 0, 0);\n}\n/*\n * Hover\n * 1. `uk-hover` to support touch devices\n * 2. Use optional `uk-overlay-toggle` to trigger the overlay earlier\n */\n.uk-overlay:hover .uk-overlay-area,\n.uk-overlay.uk-hover .uk-overlay-area,\n.uk-overlay-toggle:hover .uk-overlay-area,\n.uk-overlay-toggle.uk-hover .uk-overlay-area {\n  opacity: 1;\n}\n/*\n * Icon\n */\n.uk-overlay-area:empty:before {\n  content: \"\\f002\";\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 50px;\n  height: 50px;\n  margin-top: -25px;\n  margin-left: -25px;\n  font-size: 50px;\n  line-height: 1;\n  font-family: FontAwesome;\n  text-align: center;\n  color: #fff;\n}\n/* DEPRECATED\n * Sub-object `uk-overlay-area-content`\n ========================================================================== */\n/*\n * Remove whitespace between child elements when using `inline-block`\n * Needed for Firefox\n */\n.uk-overlay-area:not(:empty) {\n  font-size: 0.001px;\n}\n/*\n * 1. Needed for vertical alignment\n */\n.uk-overlay-area:not(:empty):before {\n  content: '';\n  display: inline-block;\n  height: 100%;\n  vertical-align: middle;\n}\n/*\n * 1. Set vertical alignment\n * 2. Reset whitespace hack\n * 3. Set horizontal alignment\n * 4. Set style\n */\n.uk-overlay-area-content {\n  /* 1 */\n  display: inline-block;\n  box-sizing: border-box;\n  width: 100%;\n  vertical-align: middle;\n  /* 2 */\n  font-size: 1rem;\n  /* 3 */\n  text-align: center;\n  /* 4 */\n  padding: 0 15px;\n  color: #fff;\n}\n/*\n * Remove margin from the last-child\n */\n.uk-overlay-area-content > :last-child {\n  margin-bottom: 0;\n}\n/*\n * Links in overlay area\n */\n.uk-overlay-area-content a:not([class]),\n.uk-overlay-area-content a:not([class]):hover {\n  color: inherit;\n}\n/* DEPRECATED\n * Sub-object `uk-overlay-caption`\n ========================================================================== */\n/*\n * 1. Set position\n * 2. Set style\n * 3. Fade-in transition\n */\n.uk-overlay-caption {\n  /* 1 */\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  /* 2 */\n  padding: 15px;\n  background: rgba(0, 0, 0, 0.5);\n  color: #fff;\n  /* 3 */\n  opacity: 0;\n  -webkit-transition: opacity 0.15s linear;\n  transition: opacity 0.15s linear;\n  -webkit-transform: translate3d(0, 0, 0);\n}\n/*\n * Hover\n * 1. `uk-hover` to support touch devices\n * 2. Use optional `uk-overlay-toggle` to trigger the overlay earlier\n */\n.uk-overlay:hover .uk-overlay-caption,\n.uk-overlay.uk-hover .uk-overlay-caption,\n.uk-overlay-toggle:hover .uk-overlay-caption,\n.uk-overlay-toggle.uk-hover .uk-overlay-caption {\n  opacity: 1;\n}\n/* ========================================================================\n   Component: Column\n ========================================================================== */\n[class*='uk-column-'] {\n  -webkit-column-gap: 25px;\n  -moz-column-gap: 25px;\n  column-gap: 25px;\n}\n/* Width modifiers\n ========================================================================== */\n.uk-column-1-2 {\n  -webkit-column-count: 2;\n  -moz-column-count: 2;\n  column-count: 2;\n}\n.uk-column-1-3 {\n  -webkit-column-count: 3;\n  -moz-column-count: 3;\n  column-count: 3;\n}\n.uk-column-1-4 {\n  -webkit-column-count: 4;\n  -moz-column-count: 4;\n  column-count: 4;\n}\n.uk-column-1-5 {\n  -webkit-column-count: 5;\n  -moz-column-count: 5;\n  column-count: 5;\n}\n.uk-column-1-6 {\n  -webkit-column-count: 6;\n  -moz-column-count: 6;\n  column-count: 6;\n}\n/* Phone landscape and bigger */\n@media (min-width: 480px) {\n  .uk-column-small-1-2 {\n    -webkit-column-count: 2;\n    -moz-column-count: 2;\n    column-count: 2;\n  }\n  .uk-column-small-1-3 {\n    -webkit-column-count: 3;\n    -moz-column-count: 3;\n    column-count: 3;\n  }\n  .uk-column-small-1-4 {\n    -webkit-column-count: 4;\n    -moz-column-count: 4;\n    column-count: 4;\n  }\n  .uk-column-small-1-5 {\n    -webkit-column-count: 5;\n    -moz-column-count: 5;\n    column-count: 5;\n  }\n  .uk-column-small-1-6 {\n    -webkit-column-count: 6;\n    -moz-column-count: 6;\n    column-count: 6;\n  }\n}\n/* Tablet and bigger */\n@media (min-width: 768px) {\n  .uk-column-medium-1-2 {\n    -webkit-column-count: 2;\n    -moz-column-count: 2;\n    column-count: 2;\n  }\n  .uk-column-medium-1-3 {\n    -webkit-column-count: 3;\n    -moz-column-count: 3;\n    column-count: 3;\n  }\n  .uk-column-medium-1-4 {\n    -webkit-column-count: 4;\n    -moz-column-count: 4;\n    column-count: 4;\n  }\n  .uk-column-medium-1-5 {\n    -webkit-column-count: 5;\n    -moz-column-count: 5;\n    column-count: 5;\n  }\n  .uk-column-medium-1-6 {\n    -webkit-column-count: 6;\n    -moz-column-count: 6;\n    column-count: 6;\n  }\n}\n/* Desktop and bigger */\n@media (min-width: 960px) {\n  .uk-column-large-1-2 {\n    -webkit-column-count: 2;\n    -moz-column-count: 2;\n    column-count: 2;\n  }\n  .uk-column-large-1-3 {\n    -webkit-column-count: 3;\n    -moz-column-count: 3;\n    column-count: 3;\n  }\n  .uk-column-large-1-4 {\n    -webkit-column-count: 4;\n    -moz-column-count: 4;\n    column-count: 4;\n  }\n  .uk-column-large-1-5 {\n    -webkit-column-count: 5;\n    -moz-column-count: 5;\n    column-count: 5;\n  }\n  .uk-column-large-1-6 {\n    -webkit-column-count: 6;\n    -moz-column-count: 6;\n    column-count: 6;\n  }\n}\n/* Large screen and bigger */\n@media (min-width: 1220px) {\n  .uk-column-xlarge-1-2 {\n    -webkit-column-count: 2;\n    -moz-column-count: 2;\n    column-count: 2;\n  }\n  .uk-column-xlarge-1-3 {\n    -webkit-column-count: 3;\n    -moz-column-count: 3;\n    column-count: 3;\n  }\n  .uk-column-xlarge-1-4 {\n    -webkit-column-count: 4;\n    -moz-column-count: 4;\n    column-count: 4;\n  }\n  .uk-column-xlarge-1-5 {\n    -webkit-column-count: 5;\n    -moz-column-count: 5;\n    column-count: 5;\n  }\n  .uk-column-xlarge-1-6 {\n    -webkit-column-count: 6;\n    -moz-column-count: 6;\n    column-count: 6;\n  }\n}\n/* ========================================================================\n   Component: Animation\n ========================================================================== */\n[class*='uk-animation-'] {\n  -webkit-animation-duration: 0.5s;\n  animation-duration: 0.5s;\n  -webkit-animation-timing-function: ease-out;\n  animation-timing-function: ease-out;\n  -webkit-animation-fill-mode: both;\n  animation-fill-mode: both;\n}\n/* Hide animated element if scrollspy is used */\n@media screen {\n  [data-uk-scrollspy*='uk-animation-']:not([data-uk-scrollspy*='target']) {\n    opacity: 0;\n  }\n}\n/*\n * Fade\n * Higher specificity (!important) needed because of reverse modifier\n */\n.uk-animation-fade {\n  -webkit-animation-name: uk-fade;\n  animation-name: uk-fade;\n  -webkit-animation-duration: 0.8s;\n  animation-duration: 0.8s;\n  -webkit-animation-timing-function: linear !important;\n  animation-timing-function: linear !important;\n}\n/*\n * Fade with scale\n */\n.uk-animation-scale-up {\n  -webkit-animation-name: uk-fade-scale-02;\n  animation-name: uk-fade-scale-02;\n}\n.uk-animation-scale-down {\n  -webkit-animation-name: uk-fade-scale-18;\n  animation-name: uk-fade-scale-18;\n}\n/*\n * Fade with slide\n */\n.uk-animation-slide-top {\n  -webkit-animation-name: uk-fade-top;\n  animation-name: uk-fade-top;\n}\n.uk-animation-slide-bottom {\n  -webkit-animation-name: uk-fade-bottom;\n  animation-name: uk-fade-bottom;\n}\n.uk-animation-slide-left {\n  -webkit-animation-name: uk-fade-left;\n  animation-name: uk-fade-left;\n}\n.uk-animation-slide-right {\n  -webkit-animation-name: uk-fade-right;\n  animation-name: uk-fade-right;\n}\n/*\n * Scale\n */\n.uk-animation-scale {\n  -webkit-animation-name: uk-scale-12;\n  animation-name: uk-scale-12;\n}\n/*\n * Shake\n */\n.uk-animation-shake {\n  -webkit-animation-name: uk-shake;\n  animation-name: uk-shake;\n}\n/* Direction modifiers\n ========================================================================== */\n.uk-animation-reverse {\n  -webkit-animation-direction: reverse;\n  animation-direction: reverse;\n  -webkit-animation-timing-function: ease-in;\n  animation-timing-function: ease-in;\n}\n/* Duration modifiers\n========================================================================== */\n.uk-animation-15 {\n  -webkit-animation-duration: 15s;\n  animation-duration: 15s;\n}\n/* Origin modifiers\n========================================================================== */\n.uk-animation-top-left {\n  -webkit-transform-origin: 0 0;\n  transform-origin: 0 0;\n}\n.uk-animation-top-center {\n  -webkit-transform-origin: 50% 0;\n  transform-origin: 50% 0;\n}\n.uk-animation-top-right {\n  -webkit-transform-origin: 100% 0;\n  transform-origin: 100% 0;\n}\n.uk-animation-middle-left {\n  -webkit-transform-origin: 0 50%;\n  transform-origin: 0 50%;\n}\n.uk-animation-middle-right {\n  -webkit-transform-origin: 100% 50%;\n  transform-origin: 100% 50%;\n}\n.uk-animation-bottom-left {\n  -webkit-transform-origin: 0 100%;\n  transform-origin: 0 100%;\n}\n.uk-animation-bottom-center {\n  -webkit-transform-origin: 50% 100%;\n  transform-origin: 50% 100%;\n}\n.uk-animation-bottom-right {\n  -webkit-transform-origin: 100% 100%;\n  transform-origin: 100% 100%;\n}\n/* Sub-object: `uk-animation-hover`\n========================================================================== */\n/*\n * Enable animation only on hover\n * Note: Firefox also needs this because animations are not triggered when switching between display `hidden` and `block`\n */\n.uk-animation-hover:not(:hover),\n.uk-animation-hover:not(:hover) [class*='uk-animation-'],\n.uk-touch .uk-animation-hover:not(.uk-hover),\n.uk-touch .uk-animation-hover:not(.uk-hover) [class*='uk-animation-'] {\n  -webkit-animation-name: none;\n  animation-name: none;\n}\n/* Keyframes: Fade\n * Used by dropdown, datepicker and slideshow component\n ========================================================================== */\n@-webkit-keyframes uk-fade {\n  0% {\n    opacity: 0;\n  }\n  100% {\n    opacity: 1;\n  }\n}\n@keyframes uk-fade {\n  0% {\n    opacity: 0;\n  }\n  100% {\n    opacity: 1;\n  }\n}\n/* Keyframes: Fade with slide\n ========================================================================== */\n/*\n * Top\n */\n@-webkit-keyframes uk-fade-top {\n  0% {\n    opacity: 0;\n    -webkit-transform: translateY(-100%);\n  }\n  100% {\n    opacity: 1;\n    -webkit-transform: translateY(0);\n  }\n}\n@keyframes uk-fade-top {\n  0% {\n    opacity: 0;\n    transform: translateY(-100%);\n  }\n  100% {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*\n * Bottom\n */\n@-webkit-keyframes uk-fade-bottom {\n  0% {\n    opacity: 0;\n    -webkit-transform: translateY(100%);\n  }\n  100% {\n    opacity: 1;\n    -webkit-transform: translateY(0);\n  }\n}\n@keyframes uk-fade-bottom {\n  0% {\n    opacity: 0;\n    transform: translateY(100%);\n  }\n  100% {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*\n * Left\n */\n@-webkit-keyframes uk-fade-left {\n  0% {\n    opacity: 0;\n    -webkit-transform: translateX(-100%);\n  }\n  100% {\n    opacity: 1;\n    -webkit-transform: translateX(0);\n  }\n}\n@keyframes uk-fade-left {\n  0% {\n    opacity: 0;\n    transform: translateX(-100%);\n  }\n  100% {\n    opacity: 1;\n    transform: translateX(0);\n  }\n}\n/*\n * Right\n */\n@-webkit-keyframes uk-fade-right {\n  0% {\n    opacity: 0;\n    -webkit-transform: translateX(100%);\n  }\n  100% {\n    opacity: 1;\n    -webkit-transform: translateX(0);\n  }\n}\n@keyframes uk-fade-right {\n  0% {\n    opacity: 0;\n    transform: translateX(100%);\n  }\n  100% {\n    opacity: 1;\n    transform: translateX(0);\n  }\n}\n/* Keyframes: Fade with scale\n ========================================================================== */\n/*\n * Scale by 0.2\n */\n@-webkit-keyframes uk-fade-scale-02 {\n  0% {\n    opacity: 0;\n    -webkit-transform: scale(0.2);\n  }\n  100% {\n    opacity: 1;\n    -webkit-transform: scale(1);\n  }\n}\n@keyframes uk-fade-scale-02 {\n  0% {\n    opacity: 0;\n    transform: scale(0.2);\n  }\n  100% {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n/*\n * Scale by 1.5\n * Used by slideshow component\n */\n@-webkit-keyframes uk-fade-scale-15 {\n  0% {\n    opacity: 0;\n    -webkit-transform: scale(1.5);\n  }\n  100% {\n    opacity: 1;\n    -webkit-transform: scale(1);\n  }\n}\n@keyframes uk-fade-scale-15 {\n  0% {\n    opacity: 0;\n    transform: scale(1.5);\n  }\n  100% {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n/*\n * Scale by 1.8\n */\n@-webkit-keyframes uk-fade-scale-18 {\n  0% {\n    opacity: 0;\n    -webkit-transform: scale(1.8);\n  }\n  100% {\n    opacity: 1;\n    -webkit-transform: scale(1);\n  }\n}\n@keyframes uk-fade-scale-18 {\n  0% {\n    opacity: 0;\n    transform: scale(1.8);\n  }\n  100% {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n/* Keyframes: Slide\n * Used by slideshow component\n ========================================================================== */\n/*\n * Left\n */\n@-webkit-keyframes uk-slide-left {\n  0% {\n    -webkit-transform: translateX(-100%);\n  }\n  100% {\n    -webkit-transform: translateX(0);\n  }\n}\n@keyframes uk-slide-left {\n  0% {\n    transform: translateX(-100%);\n  }\n  100% {\n    transform: translateX(0);\n  }\n}\n/*\n * Right\n */\n@-webkit-keyframes uk-slide-right {\n  0% {\n    -webkit-transform: translateX(100%);\n  }\n  100% {\n    -webkit-transform: translateX(0);\n  }\n}\n@keyframes uk-slide-right {\n  0% {\n    transform: translateX(100%);\n  }\n  100% {\n    transform: translateX(0);\n  }\n}\n/*\n * Left third\n */\n@-webkit-keyframes uk-slide-left-33 {\n  0% {\n    -webkit-transform: translateX(33%);\n  }\n  100% {\n    -webkit-transform: translateX(0);\n  }\n}\n@keyframes uk-slide-left-33 {\n  0% {\n    transform: translateX(33%);\n  }\n  100% {\n    transform: translateX(0);\n  }\n}\n/*\n * Right third\n */\n@-webkit-keyframes uk-slide-right-33 {\n  0% {\n    -webkit-transform: translateX(-33%);\n  }\n  100% {\n    -webkit-transform: translateX(0);\n  }\n}\n@keyframes uk-slide-right-33 {\n  0% {\n    transform: translateX(-33%);\n  }\n  100% {\n    transform: translateX(0);\n  }\n}\n/* Keyframes: Scale\n ========================================================================== */\n@-webkit-keyframes uk-scale-12 {\n  0% {\n    -webkit-transform: scale(1.2);\n  }\n  100% {\n    -webkit-transform: scale(1);\n  }\n}\n@keyframes uk-scale-12 {\n  0% {\n    transform: scale(1.2);\n  }\n  100% {\n    transform: scale(1);\n  }\n}\n/* Keyframes: Rotate\n * Used by icon component\n ========================================================================== */\n@-webkit-keyframes uk-rotate {\n  0% {\n    -webkit-transform: rotate(0deg);\n  }\n  100% {\n    -webkit-transform: rotate(359deg);\n  }\n}\n@keyframes uk-rotate {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(359deg);\n  }\n}\n/* Keyframes: Shake\n ========================================================================== */\n@-webkit-keyframes uk-shake {\n  0%,\n  100% {\n    -webkit-transform: translateX(0);\n  }\n  10% {\n    -webkit-transform: translateX(-9px);\n  }\n  20% {\n    -webkit-transform: translateX(8px);\n  }\n  30% {\n    -webkit-transform: translateX(-7px);\n  }\n  40% {\n    -webkit-transform: translateX(6px);\n  }\n  50% {\n    -webkit-transform: translateX(-5px);\n  }\n  60% {\n    -webkit-transform: translateX(4px);\n  }\n  70% {\n    -webkit-transform: translateX(-3px);\n  }\n  80% {\n    -webkit-transform: translateX(2px);\n  }\n  90% {\n    -webkit-transform: translateX(-1px);\n  }\n}\n@keyframes uk-shake {\n  0%,\n  100% {\n    transform: translateX(0);\n  }\n  10% {\n    transform: translateX(-9px);\n  }\n  20% {\n    transform: translateX(8px);\n  }\n  30% {\n    transform: translateX(-7px);\n  }\n  40% {\n    transform: translateX(6px);\n  }\n  50% {\n    transform: translateX(-5px);\n  }\n  60% {\n    transform: translateX(4px);\n  }\n  70% {\n    transform: translateX(-3px);\n  }\n  80% {\n    transform: translateX(2px);\n  }\n  90% {\n    transform: translateX(-1px);\n  }\n}\n/* Keyframes: Fade with slide fixed\n * Used by dropdown and search component\n ========================================================================== */\n/*\n * Top fixed\n */\n@-webkit-keyframes uk-slide-top-fixed {\n  0% {\n    opacity: 0;\n    -webkit-transform: translateY(-10px);\n  }\n  100% {\n    opacity: 1;\n    -webkit-transform: translateY(0);\n  }\n}\n@keyframes uk-slide-top-fixed {\n  0% {\n    opacity: 0;\n    transform: translateY(-10px);\n  }\n  100% {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*\n * Bottom fixed\n */\n@-webkit-keyframes uk-slide-bottom-fixed {\n  0% {\n    opacity: 0;\n    -webkit-transform: translateY(10px);\n  }\n  100% {\n    opacity: 1;\n    -webkit-transform: translateY(0);\n  }\n}\n@keyframes uk-slide-bottom-fixed {\n  0% {\n    opacity: 0;\n    transform: translateY(10px);\n  }\n  100% {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/* ========================================================================\n   Component: Dropdown\n ========================================================================== */\n/*\n * 1. Hide by default\n * 2. Set position\n * 3. Box-sizing is needed for `uk-dropdown-justify`\n * 4. Set width\n */\n.uk-dropdown,\n.uk-dropdown-blank {\n  /* 1 */\n  display: none;\n  /* 2 */\n  position: absolute;\n  z-index: 1020;\n  /* 3 */\n  box-sizing: border-box;\n  /* 4 */\n  width: 200px;\n}\n/*\n * Dropdown style\n * 1. Reset button group whitespace hack\n */\n.uk-dropdown {\n  padding: 15px;\n  background: #f5f5f5;\n  color: #444;\n  /* 1 */\n  font-size: 1rem;\n  vertical-align: top;\n}\n/* Focus */\n.uk-dropdown:focus {\n  outline: none;\n}\n/*\n * 1. Show dropdown\n * 2. Set animation\n * 3. Needed for scale animation\n */\n.uk-open > .uk-dropdown,\n.uk-open > .uk-dropdown-blank {\n  /* 1 */\n  display: block;\n  /* 2 */\n  -webkit-animation: uk-fade 0.2s ease-in-out;\n  animation: uk-fade 0.2s ease-in-out;\n  /* 3 */\n  -webkit-transform-origin: 0 0;\n  transform-origin: 0 0;\n}\n/* Alignment modifiers\n ========================================================================== */\n/*\n * Modifier\n */\n.uk-dropdown-top {\n  margin-top: -5px;\n}\n.uk-dropdown-bottom {\n  margin-top: 5px;\n}\n.uk-dropdown-left {\n  margin-left: -5px;\n}\n.uk-dropdown-right {\n  margin-left: 5px;\n}\n/* Nav in dropdown\n ========================================================================== */\n.uk-dropdown .uk-nav {\n  margin: 0 -15px;\n}\n/* Grid and panel in dropdown\n ========================================================================== */\n/*\n* Vertical gutter\n*/\n/*\n * Grid\n * Higher specificity to override large gutter\n */\n.uk-grid .uk-dropdown-grid + .uk-dropdown-grid {\n  margin-top: 15px;\n}\n/* Panels */\n.uk-dropdown-grid > [class*='uk-width-'] > .uk-panel + .uk-panel {\n  margin-top: 15px;\n}\n/* Tablet and bigger */\n@media (min-width: 768px) {\n  /*\n     * Horizontal gutter\n     */\n  .uk-dropdown:not(.uk-dropdown-stack) > .uk-dropdown-grid {\n    margin-left: -15px;\n    margin-right: -15px;\n  }\n  .uk-dropdown:not(.uk-dropdown-stack) > .uk-dropdown-grid > [class*='uk-width-'] {\n    padding-left: 15px;\n    padding-right: 15px;\n  }\n  /*\n     * Column divider\n     */\n  .uk-dropdown:not(.uk-dropdown-stack) > .uk-dropdown-grid > [class*='uk-width-']:nth-child(n+2) {\n    border-left: 1px solid #ddd;\n  }\n  /*\n     * Width multiplier for dropdown columns\n     */\n  .uk-dropdown-width-2:not(.uk-dropdown-stack) {\n    width: 400px;\n  }\n  .uk-dropdown-width-3:not(.uk-dropdown-stack) {\n    width: 600px;\n  }\n  .uk-dropdown-width-4:not(.uk-dropdown-stack) {\n    width: 800px;\n  }\n  .uk-dropdown-width-5:not(.uk-dropdown-stack) {\n    width: 1000px;\n  }\n}\n/* Phone landscape and smaller */\n@media (max-width: 767px) {\n  /*\n     * Stack columns and take full width\n     */\n  .uk-dropdown-grid > [class*='uk-width-'] {\n    width: 100%;\n  }\n  /*\n     * Vertical gutter\n     */\n  .uk-dropdown-grid > [class*='uk-width-']:nth-child(n+2) {\n    margin-top: 15px;\n  }\n}\n/*\n* Stack grid columns\n*/\n.uk-dropdown-stack > .uk-dropdown-grid > [class*='uk-width-'] {\n  width: 100%;\n}\n.uk-dropdown-stack > .uk-dropdown-grid > [class*='uk-width-']:nth-child(n+2) {\n  margin-top: 15px;\n}\n/* Modifier `uk-dropdown-small`\n ========================================================================== */\n/*\n * Set min-width and text expands dropdown if needed\n */\n.uk-dropdown-small {\n  min-width: 150px;\n  width: auto;\n  padding: 5px;\n  white-space: nowrap;\n}\n/*\n * Nav in dropdown\n */\n.uk-dropdown-small .uk-nav {\n  margin: 0 -5px;\n}\n/* Modifier: `uk-dropdown-navbar`\n ========================================================================== */\n.uk-dropdown-navbar {\n  margin-top: 0;\n  background: #f5f5f5;\n  color: #444;\n}\n.uk-open > .uk-dropdown-navbar {\n  -webkit-animation: uk-slide-top-fixed 0.2s ease-in-out;\n  animation: uk-slide-top-fixed 0.2s ease-in-out;\n}\n/* Modifier `uk-dropdown-scrollable`\n ========================================================================== */\n/*\n * Usefull for long lists\n */\n.uk-dropdown-scrollable {\n  overflow-y: auto;\n  max-height: 200px;\n}\n/* Sub-object: `uk-dropdown-overlay`\n ========================================================================== */\n/* ========================================================================\n   Component: Modal\n ========================================================================== */\n/*\n * This is the modal overlay and modal dialog container\n * 1. Hide by default\n * 2. Set fixed position\n * 3. Allow scrolling for the modal dialog\n * 4. Mask the background page\n * 5. Fade-in transition\n * 6. Deactivate browser history navigation in IE11\n * 7. force hardware acceleration to prevent browser rendering hiccups\n */\n.uk-modal {\n  /* 1 */\n  display: none;\n  /* 2 */\n  position: fixed;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  left: 0;\n  z-index: 1010;\n  /* 3 */\n  overflow-y: auto;\n  -webkit-overflow-scrolling: touch;\n  /* 4 */\n  background: rgba(0, 0, 0, 0.6);\n  /* 5 */\n  opacity: 0;\n  -webkit-transition: opacity 0.15s linear;\n  transition: opacity 0.15s linear;\n  /* 6 */\n  touch-action: cross-slide-y pinch-zoom double-tap-zoom;\n  /* 7 */\n  -webkit-transform: translateZ(0);\n  transform: translateZ(0);\n}\n/*\n * Open state\n */\n.uk-modal.uk-open {\n  opacity: 1;\n}\n/*\n * Prevents duplicated scrollbar caused by 4.\n */\n.uk-modal-page,\n.uk-modal-page body {\n  overflow: hidden;\n}\n/* Sub-object: `uk-modal-dialog`\n ========================================================================== */\n/*\n * 1. Create position context for caption, spinner and close button\n * 2. Set box sizing\n * 3. Set style\n * 4. Slide-in transition\n */\n.uk-modal-dialog {\n  /* 1 */\n  position: relative;\n  /* 2 */\n  box-sizing: border-box;\n  margin: 50px auto;\n  padding: 20px;\n  width: 600px;\n  max-width: 100%;\n  max-width: calc(100% - 20px);\n  /* 3 */\n  background: #fff;\n  /* 4 */\n  opacity: 0;\n  -webkit-transform: translateY(-100px);\n  transform: translateY(-100px);\n  -webkit-transition: opacity 0.3s linear, -webkit-transform 0.3s ease-out;\n  transition: opacity 0.3s linear, transform 0.3s ease-out;\n}\n/* Phone landscape and smaller */\n@media (max-width: 767px) {\n  /*\n     * Fit in small screen\n     */\n  .uk-modal-dialog {\n    width: auto;\n    margin: 10px auto;\n  }\n}\n/*\n * Open state\n */\n.uk-open .uk-modal-dialog {\n  /* 4 */\n  opacity: 1;\n  -webkit-transform: translateY(0);\n  transform: translateY(0);\n}\n/*\n * Remove margin from the last-child\n */\n.uk-modal-dialog > :not([class*='uk-modal-']):last-child {\n  margin-bottom: 0;\n}\n/* Close in modal\n ========================================================================== */\n.uk-modal-dialog > .uk-close:first-child {\n  margin: -10px -10px 0 0;\n  float: right;\n}\n/*\n * Remove margin from adjacent element\n */\n.uk-modal-dialog > .uk-close:first-child + :not([class*='uk-modal-']) {\n  margin-top: 0;\n}\n/* Modifier: `uk-modal-dialog-lightbox`\n ========================================================================== */\n.uk-modal-dialog-lightbox {\n  margin: 15px auto;\n  padding: 0;\n  max-width: 95%;\n  max-width: calc(100% - 30px);\n  min-height: 50px;\n}\n/*\n * Close button\n */\n.uk-modal-dialog-lightbox > .uk-close:first-child {\n  position: absolute;\n  top: -12px;\n  right: -12px;\n  margin: 0;\n  float: none;\n}\n/* Phone landscape and smaller */\n@media (max-width: 767px) {\n  .uk-modal-dialog-lightbox > .uk-close:first-child {\n    top: -7px;\n    right: -7px;\n  }\n}\n/* Modifier: `uk-modal-dialog-blank`\n ========================================================================== */\n.uk-modal-dialog-blank {\n  margin: 0;\n  padding: 0;\n  width: 100%;\n  max-width: 100%;\n  -webkit-transition: opacity 0.3s linear;\n  transition: opacity 0.3s linear;\n}\n/*\n* Close button\n*/\n.uk-modal-dialog-blank > .uk-close:first-child {\n  position: absolute;\n  top: 20px;\n  right: 20px;\n  z-index: 1;\n  margin: 0;\n  float: none;\n}\n/* Modifier: `uk-modal-dialog-large`\n ========================================================================== */\n/* Tablet and bigger */\n@media (min-width: 768px) {\n  .uk-modal-dialog-large {\n    width: 930px;\n  }\n}\n/* Large screen and bigger */\n@media (min-width: 1220px) {\n  .uk-modal-dialog-large {\n    width: 1130px;\n  }\n}\n/* Sub-Object: `uk-modal-header` and `uk-modal-footer`\n ========================================================================== */\n.uk-modal-header {\n  margin-bottom: 15px;\n}\n.uk-modal-footer {\n  margin-top: 15px;\n}\n/*\n * Remove margin from the last-child\n */\n.uk-modal-header > :last-child,\n.uk-modal-footer > :last-child {\n  margin-bottom: 0;\n}\n/* Sub-Object: `uk-modal-caption`\n ========================================================================== */\n.uk-modal-caption {\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: -20px;\n  margin-bottom: -10px;\n  color: #fff;\n  text-align: center;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n/* Sub-Object: `uk-modal-spinner`\n ========================================================================== */\n.uk-modal-spinner {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  -webkit-transform: translate(-50%, -50%);\n  transform: translate(-50%, -50%);\n  font-size: 25px;\n  color: #ddd;\n}\n.uk-modal-spinner:after {\n  content: \"\\f110\";\n  display: block;\n  font-family: FontAwesome;\n  -webkit-animation: uk-rotate 2s infinite linear;\n  animation: uk-rotate 2s infinite linear;\n}\n/* ========================================================================\n   Component: Off-canvas\n ========================================================================== */\n/*\n * This is the offcanvas overlay and bar container\n * 1. Hide by default\n * 2. Set fixed position\n * 3. Deactivate browser touch actions in IE11\n * 4. Mask the background page\n */\n.uk-offcanvas {\n  /* 1 */\n  display: none;\n  /* 2 */\n  position: fixed;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  left: 0;\n  z-index: 1000;\n  /* 3 */\n  touch-action: none;\n  /* 4 */\n  background: rgba(0, 0, 0, 0.1);\n}\n.uk-offcanvas.uk-active {\n  display: block;\n}\n/* Sub-object `uk-offcanvas-page`\n ========================================================================== */\n/*\n * Prepares the whole HTML page to slide-out\n * 1. Fix the main page and disallow scrolling\n * 2. Side-out transition\n * 3. Needed for the transition to work instead of just letting it pop to the side\n */\n.uk-offcanvas-page {\n  /* 1 */\n  position: fixed;\n  /* 2 */\n  -webkit-transition: margin-left 0.3s ease-in-out;\n  transition: margin-left 0.3s ease-in-out;\n  /* 3 */\n  margin-left: 0;\n}\n/* Sub-object `uk-offcanvas-bar`\n ========================================================================== */\n/*\n * This is the offcanvas bar\n * 1. Set fixed position\n * 2. Size and style\n * 3. Allow scrolling\n * 4. Side-out transition\n * 5. Deactivate scroll chaining in IE11\n */\n.uk-offcanvas-bar {\n  /* 1 */\n  position: fixed;\n  top: 0;\n  bottom: 0;\n  left: 0;\n  -webkit-transform: translateX(-100%);\n  transform: translateX(-100%);\n  z-index: 1001;\n  /* 2 */\n  width: 270px;\n  max-width: 100%;\n  background: #333;\n  /* 3 */\n  overflow-y: auto;\n  -webkit-overflow-scrolling: touch;\n  /* 4 */\n  -webkit-transition: -webkit-transform 0.3s ease-in-out;\n  transition: transform 0.3s ease-in-out;\n  /* 5 */\n  -ms-scroll-chaining: none;\n}\n.uk-offcanvas.uk-active .uk-offcanvas-bar.uk-offcanvas-bar-show {\n  -webkit-transform: translateX(0%);\n  transform: translateX(0%);\n}\n/* Modifier `uk-offcanvas-bar-flip`\n ========================================================================== */\n.uk-offcanvas-bar-flip {\n  left: auto;\n  right: 0;\n  -webkit-transform: translateX(100%);\n  transform: translateX(100%);\n}\n/* Offcanvase modes\n ========================================================================== */\n.uk-offcanvas-bar[mode='none'] {\n  -webkit-transition: none;\n  transition: none;\n}\n.uk-offcanvas-bar[mode='reveal'] {\n  -webkit-transform: translateX(0%);\n  transform: translateX(0%);\n  clip: rect(0, 0, 100vh, 0);\n  -webkit-transition: -webkit-transform 0.3s ease-in-out, clip 0.3s ease-in-out;\n  transition: transform 0.3s ease-in-out, clip 0.3s ease-in-out;\n}\n.uk-offcanvas-bar-flip[mode='reveal'] {\n  clip: none;\n  -webkit-transform: translateX(100%);\n  transform: translateX(100%);\n}\n.uk-offcanvas-bar-flip[mode='reveal'] > * {\n  -webkit-transform: translateX(-100%);\n  transform: translateX(-100%);\n  -webkit-transition: -webkit-transform 0.3s ease-in-out;\n  transition: transform 0.3s ease-in-out;\n}\n.uk-offcanvas.uk-active .uk-offcanvas-bar-flip[mode='reveal'].uk-offcanvas-bar-show > * {\n  -webkit-transform: translateX(0%);\n  transform: translateX(0%);\n}\n/* Panel in offcanvas\n ========================================================================== */\n.uk-offcanvas .uk-panel {\n  margin: 20px 15px;\n  color: #777;\n}\n.uk-offcanvas .uk-panel-title {\n  color: #ccc;\n}\n.uk-offcanvas .uk-panel a:not([class]) {\n  color: #ccc;\n}\n.uk-offcanvas .uk-panel a:not([class]):hover {\n  color: #fff;\n}\n/* ========================================================================\n   Component: Switcher\n ========================================================================== */\n/*\n * 1. Deactivate browser history navigation in IE11\n */\n.uk-switcher {\n  margin: 0;\n  padding: 0;\n  list-style: none;\n  /* 1 */\n  touch-action: cross-slide-y pinch-zoom double-tap-zoom;\n}\n/*\n * Items\n */\n.uk-switcher > :not(.uk-active) {\n  display: none;\n}\n/* ========================================================================\n   Component: Text\n ========================================================================== */\n/* Size modifiers\n ========================================================================== */\n.uk-text-small {\n  font-size: 11px;\n  line-height: 16px;\n}\n.uk-text-large {\n  font-size: 18px;\n  line-height: 24px;\n  font-weight: normal;\n}\n/* Weight modifiers\n ========================================================================== */\n.uk-text-bold {\n  font-weight: bold;\n}\n/* Color modifiers\n ========================================================================== */\n.uk-text-muted {\n  color: #999 !important;\n}\n.uk-text-primary {\n  color: #2d7091 !important;\n}\n.uk-text-success {\n  color: #659f13 !important;\n}\n.uk-text-warning {\n  color: #e28327 !important;\n}\n.uk-text-danger {\n  color: #d85030 !important;\n}\n.uk-text-contrast {\n  color: #fff !important;\n}\n/* Alignment modifiers\n ========================================================================== */\n.uk-text-left {\n  text-align: left !important;\n}\n.uk-text-right {\n  text-align: right !important;\n}\n.uk-text-center {\n  text-align: center !important;\n}\n.uk-text-justify {\n  text-align: justify !important;\n}\n.uk-text-top {\n  vertical-align: top !important;\n}\n.uk-text-middle {\n  vertical-align: middle !important;\n}\n.uk-text-bottom {\n  vertical-align: bottom !important;\n}\n/* Only tablets portrait and smaller */\n@media (max-width: 959px) {\n  .uk-text-center-medium {\n    text-align: center !important;\n  }\n  .uk-text-left-medium {\n    text-align: left !important;\n  }\n}\n/* Phone landscape and smaller */\n@media (max-width: 767px) {\n  .uk-text-center-small {\n    text-align: center !important;\n  }\n  .uk-text-left-small {\n    text-align: left !important;\n  }\n}\n/* Wrap modifiers\n ========================================================================== */\n/*\n * Prevent text from wrapping onto multiple lines\n */\n.uk-text-nowrap {\n  white-space: nowrap;\n}\n/*\n * Prevent text from wrapping onto multiple lines, and truncate with an ellipsis\n */\n.uk-text-truncate {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n/*\n * Break strings if their length exceeds the width of their container\n */\n.uk-text-break {\n  word-wrap: break-word;\n  -webkit-hyphens: auto;\n  -ms-hyphens: auto;\n  -moz-hyphens: auto;\n  hyphens: auto;\n}\n/* Transform modifiers\n ========================================================================== */\n.uk-text-capitalize {\n  text-transform: capitalize !important;\n}\n.uk-text-lowercase {\n  text-transform: lowercase !important;\n}\n.uk-text-uppercase {\n  text-transform: uppercase !important;\n}\n/* ========================================================================\n   Component: Utility\n ========================================================================== */\n/* Container\n ========================================================================== */\n.uk-container {\n  box-sizing: border-box;\n  max-width: 980px;\n  padding: 0 25px;\n}\n/* Large screen and bigger */\n@media (min-width: 1220px) {\n  .uk-container {\n    max-width: 1200px;\n    padding: 0 35px;\n  }\n}\n/*\n * Micro clearfix\n */\n.uk-container:before,\n.uk-container:after {\n  content: \"\";\n  display: table;\n}\n.uk-container:after {\n  clear: both;\n}\n/*\n * Center container\n */\n.uk-container-center {\n  margin-left: auto;\n  margin-right: auto;\n}\n/* Clearing\n ========================================================================== */\n/*\n * Micro clearfix\n* `table-cell` is used with `:before` because `table` creates a 1px gap when it becomes a flex item, only in Webkit\n * `table` is used again with `:after` because `clear` only works with block elements.\n * Note: `display: block` with `overflow: hidden` is currently not working in the latest Safari\n */\n.uk-clearfix:before {\n  content: \"\";\n  display: table-cell;\n}\n.uk-clearfix:after {\n  content: \"\";\n  display: table;\n  clear: both;\n}\n/*\n *  Create a new block formatting context\n */\n.uk-nbfc {\n  overflow: hidden;\n}\n.uk-nbfc-alt {\n  display: table-cell;\n  width: 10000px;\n}\n/* Alignment of block elements\n ========================================================================== */\n/*\n * Float blocks\n * 1. Prevent content overflow on small devices\n */\n.uk-float-left {\n  float: left;\n}\n.uk-float-right {\n  float: right;\n}\n/* 1 */\n[class*='uk-float-'] {\n  max-width: 100%;\n}\n/* Alignment of images and objects\n ========================================================================== */\n/*\n * Alignment\n */\n[class*='uk-align-'] {\n  display: block;\n  margin-bottom: 15px;\n}\n.uk-align-left {\n  margin-right: 15px;\n  float: left;\n}\n.uk-align-right {\n  margin-left: 15px;\n  float: right;\n}\n/* Tablet and bigger */\n@media (min-width: 768px) {\n  .uk-align-medium-left {\n    margin-right: 15px;\n    float: left;\n  }\n  .uk-align-medium-right {\n    margin-left: 15px;\n    float: right;\n  }\n}\n.uk-align-center {\n  margin-left: auto;\n  margin-right: auto;\n}\n/* Vertical alignment\n ========================================================================== */\n/*\n * Remove whitespace between child elements when using `inline-block`\n */\n.uk-vertical-align {\n  font-size: 0.001px;\n}\n/*\n *  The `uk-vertical-align` container needs a specific height\n */\n.uk-vertical-align:before {\n  content: '';\n  display: inline-block;\n  height: 100%;\n  vertical-align: middle;\n}\n/*\n * Sub-object which can have any height\n * 1. Reset whitespace hack\n */\n.uk-vertical-align-middle,\n.uk-vertical-align-bottom {\n  display: inline-block;\n  max-width: 100%;\n  /* 1 */\n  font-size: 1rem;\n}\n.uk-vertical-align-middle {\n  vertical-align: middle;\n}\n.uk-vertical-align-bottom {\n  vertical-align: bottom;\n}\n/* Height\n ========================================================================== */\n/*\n * More robust if padding and border are used\n */\n[class*='uk-height'] {\n  box-sizing: border-box;\n}\n/*\n * Useful to extend the `html` and `body` element to the full height of the page.\n */\n.uk-height-1-1 {\n  height: 100%;\n}\n/*\n * Useful to create image teasers\n */\n.uk-height-viewport {\n  height: 100vh;\n  min-height: 600px;\n}\n/* Responsive objects\n * Note: Images are already responsive by default, see Base component\n ========================================================================== */\n/*\n * 1. Corrects `max-width` and `max-height` behavior if padding and border are used\n */\n.uk-responsive-width,\n.uk-responsive-height {\n  box-sizing: border-box;\n}\n/*\n * Responsiveness: Sets a maximum width relative to the parent and auto scales the height\n * `important` needed to override `uk-img-preserve img`\n */\n.uk-responsive-width {\n  max-width: 100% !important;\n  height: auto;\n}\n/*\n * Responsiveness: Sets a maximum height relative to the parent and auto scales the width\n * Only works if the parent element has a fixed height.\n */\n.uk-responsive-height {\n  max-height: 100%;\n  width: auto;\n}\n/* Margin\n ========================================================================== */\n/*\n * Create a block with the same margin of a paragraph\n * Add margin if adjacent element\n */\n.uk-margin {\n  margin-bottom: 15px;\n}\n* + .uk-margin {\n  margin-top: 15px;\n}\n.uk-margin-top {\n  margin-top: 15px !important;\n}\n.uk-margin-bottom {\n  margin-bottom: 15px !important;\n}\n.uk-margin-left {\n  margin-left: 15px !important;\n}\n.uk-margin-right {\n  margin-right: 15px !important;\n}\n/*\n * Larger margins\n */\n.uk-margin-large {\n  margin-bottom: 50px;\n}\n* + .uk-margin-large {\n  margin-top: 50px;\n}\n.uk-margin-large-top {\n  margin-top: 50px !important;\n}\n.uk-margin-large-bottom {\n  margin-bottom: 50px !important;\n}\n.uk-margin-large-left {\n  margin-left: 50px !important;\n}\n.uk-margin-large-right {\n  margin-right: 50px !important;\n}\n/*\n * Smaller margins\n */\n.uk-margin-small {\n  margin-bottom: 5px;\n}\n* + .uk-margin-small {\n  margin-top: 5px;\n}\n.uk-margin-small-top {\n  margin-top: 5px !important;\n}\n.uk-margin-small-bottom {\n  margin-bottom: 5px !important;\n}\n.uk-margin-small-left {\n  margin-left: 5px !important;\n}\n.uk-margin-small-right {\n  margin-right: 5px !important;\n}\n/*\n * Remove margins\n */\n.uk-margin-remove {\n  margin: 0 !important;\n}\n.uk-margin-top-remove {\n  margin-top: 0 !important;\n}\n.uk-margin-bottom-remove {\n  margin-bottom: 0 !important;\n}\n/* Padding\n ========================================================================== */\n.uk-padding-remove {\n  padding: 0 !important;\n}\n.uk-padding-top-remove {\n  padding-top: 0 !important;\n}\n.uk-padding-bottom-remove {\n  padding-bottom: 0 !important;\n}\n.uk-padding-vertical-remove {\n  padding-top: 0 !important;\n  padding-bottom: 0 !important;\n}\n/* Border\n ========================================================================== */\n.uk-border-circle {\n  border-radius: 50%;\n}\n.uk-border-rounded {\n  border-radius: 5px;\n}\n/* Headings\n ========================================================================== */\n.uk-heading-large {\n  font-size: 36px;\n  line-height: 42px;\n}\n/* Tablet and bigger */\n@media (min-width: 768px) {\n  .uk-heading-large {\n    font-size: 52px;\n    line-height: 64px;\n  }\n}\n/* Link\n ========================================================================== */\n/*\n * Let links appear in default text color\n */\n.uk-link-muted,\n.uk-link-muted a {\n  color: #444;\n}\n.uk-link-muted:hover,\n.uk-link-muted a:hover {\n  color: #444;\n}\n/*\n * Reset link style\n */\n.uk-link-reset,\n.uk-link-reset a,\n.uk-link-reset:hover,\n.uk-link-reset a:hover,\n.uk-link-reset:focus,\n.uk-link-reset a:focus {\n  color: inherit;\n  text-decoration: none;\n}\n/* Scrollable\n ========================================================================== */\n/*\n * Enable scrolling for preformatted text\n */\n.uk-scrollable-text {\n  height: 300px;\n  overflow-y: scroll;\n  -webkit-overflow-scrolling: touch;\n  resize: both;\n}\n/*\n * Box with scrolling enabled\n */\n.uk-scrollable-box {\n  box-sizing: border-box;\n  height: 170px;\n  padding: 10px;\n  border: 1px solid #ddd;\n  overflow: auto;\n  -webkit-overflow-scrolling: touch;\n  resize: both;\n}\n.uk-scrollable-box > :last-child {\n  margin-bottom: 0;\n}\n/* Overflow\n ========================================================================== */\n.uk-overflow-hidden {\n  overflow: hidden;\n}\n/*\n * Enable scrollbars if content is clipped\n */\n.uk-overflow-container {\n  overflow: auto;\n  -webkit-overflow-scrolling: touch;\n}\n.uk-overflow-container > :last-child {\n  margin-bottom: 0;\n}\n/* Position\n ========================================================================== */\n.uk-position-absolute,\n[class*='uk-position-top'],\n[class*='uk-position-bottom'] {\n  position: absolute !important;\n}\n/* Don't use `width: 100%` because it is wrong if the parent has padding. */\n.uk-position-top {\n  top: 0;\n  left: 0;\n  right: 0;\n}\n.uk-position-bottom {\n  bottom: 0;\n  left: 0;\n  right: 0;\n}\n.uk-position-top-left {\n  top: 0;\n  left: 0;\n}\n.uk-position-top-right {\n  top: 0;\n  right: 0;\n}\n.uk-position-bottom-left {\n  bottom: 0;\n  left: 0;\n}\n.uk-position-bottom-right {\n  bottom: 0;\n  right: 0;\n}\n/*\n * Cover\n */\n.uk-position-cover {\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  left: 0;\n  right: 0;\n}\n/*\n * Relative\n */\n.uk-position-relative {\n  position: relative !important;\n}\n/*\n * Z-index\n */\n.uk-position-z-index {\n  z-index: 1;\n}\n/* Display\n ========================================================================== */\n/*\n * Display\n * 1. Required if child is a responsive image\n */\n.uk-display-block {\n  display: block !important;\n}\n.uk-display-inline {\n  display: inline !important;\n}\n.uk-display-inline-block {\n  display: inline-block !important;\n  /* 1 */\n  max-width: 100%;\n}\n/*\n * Visibility\n * Avoids setting display to `block` so it works also with `inline-block` and `table`\n */\n/* Desktop and bigger */\n@media (min-width: 960px) {\n  .uk-visible-small {\n    display: none !important;\n  }\n  .uk-visible-medium {\n    display: none !important;\n  }\n  .uk-hidden-large {\n    display: none !important;\n  }\n}\n/* Tablets portrait */\n@media (min-width: 768px) and (max-width: 959px) {\n  .uk-visible-small {\n    display: none !important;\n  }\n  .uk-visible-large {\n    display: none !important ;\n  }\n  .uk-hidden-medium {\n    display: none !important;\n  }\n}\n/* Phone landscape and smaller*/\n@media (max-width: 767px) {\n  .uk-visible-medium {\n    display: none !important;\n  }\n  .uk-visible-large {\n    display: none !important;\n  }\n  .uk-hidden-small {\n    display: none !important;\n  }\n}\n/* Remove from the flow and screen readers on any device */\n.uk-hidden {\n  display: none !important;\n  visibility: hidden !important;\n}\n/* It's hidden, but still affects layout */\n.uk-invisible {\n  visibility: hidden !important;\n}\n/* Show on hover */\n.uk-visible-hover:hover .uk-hidden,\n.uk-visible-hover:hover .uk-invisible {\n  display: block !important;\n  visibility: visible !important;\n}\n.uk-visible-hover-inline:hover .uk-hidden,\n.uk-visible-hover-inline:hover .uk-invisible {\n  display: inline-block !important;\n  visibility: visible !important;\n}\n/* Hide on touch */\n.uk-touch .uk-hidden-touch,\n.uk-notouch .uk-hidden-notouch {\n  display: none !important;\n}\n/* ========================================================================\n   Component: Flex\n ========================================================================== */\n.uk-flex {\n  display: -ms-flexbox;\n  display: -webkit-flex;\n  display: flex;\n}\n.uk-flex-inline {\n  display: -ms-inline-flexbox;\n  display: -webkit-inline-flex;\n  display: inline-flex;\n}\n/*\n * Fixes initial flex-shrink value in IE10\n */\n.uk-flex > *,\n.uk-flex-inline > * {\n  -ms-flex-negative: 1;\n}\n/* Alignment\n ========================================================================== */\n/*\n * Vertical alignment\n * Default value is `stretch`\n */\n.uk-flex-top {\n  -ms-flex-align: start;\n  -webkit-align-items: flex-start;\n  align-items: flex-start;\n}\n.uk-flex-middle {\n  -ms-flex-align: center;\n  -webkit-align-items: center;\n  align-items: center;\n}\n.uk-flex-bottom {\n  -ms-flex-align: end;\n  -webkit-align-items: flex-end;\n  align-items: flex-end;\n}\n/*\n * Horizontal alignment\n * Default value is `flex-start`\n */\n.uk-flex-center {\n  -ms-flex-pack: center;\n  -webkit-justify-content: center;\n  justify-content: center;\n}\n.uk-flex-right {\n  -ms-flex-pack: end;\n  -webkit-justify-content: flex-end;\n  justify-content: flex-end;\n}\n.uk-flex-space-between {\n  -ms-flex-pack: justify;\n  -webkit-justify-content: space-between;\n  justify-content: space-between;\n}\n.uk-flex-space-around {\n  -ms-flex-pack: distribute;\n  -webkit-justify-content: space-around;\n  justify-content: space-around;\n}\n/* Direction\n ========================================================================== */\n.uk-flex-row-reverse {\n  -ms-flex-direction: row-reverse;\n  -webkit-flex-direction: row-reverse;\n  flex-direction: row-reverse;\n}\n.uk-flex-column {\n  -ms-flex-direction: column;\n  -webkit-flex-direction: column;\n  flex-direction: column;\n}\n.uk-flex-column-reverse {\n  -ms-flex-direction: column-reverse;\n  -webkit-flex-direction: column-reverse;\n  flex-direction: column-reverse;\n}\n/* Wrap\n ========================================================================== */\n.uk-flex-nowrap {\n  -ms-flex-wrap: nowrap;\n  -webkit-flex-wrap: nowrap;\n  flex-wrap: nowrap;\n}\n.uk-flex-wrap {\n  -ms-flex-wrap: wrap;\n  -webkit-flex-wrap: wrap;\n  flex-wrap: wrap;\n}\n.uk-flex-wrap-reverse {\n  -ms-flex-wrap: wrap-reverse;\n  -webkit-flex-wrap: wrap-reverse;\n  flex-wrap: wrap-reverse;\n}\n/*\n * Horizontal alignment\n * Default value is `stretch`\n */\n.uk-flex-wrap-top {\n  -ms-flex-line-pack: start;\n  -webkit-align-content: flex-start;\n  align-content: flex-start;\n}\n.uk-flex-wrap-middle {\n  -ms-flex-line-pack: center;\n  -webkit-align-content: center;\n  align-content: center;\n}\n.uk-flex-wrap-bottom {\n  -ms-flex-line-pack: end;\n  -webkit-align-content: flex-end;\n  align-content: flex-end;\n}\n.uk-flex-wrap-space-between {\n  -ms-flex-line-pack: justify;\n  -webkit-align-content: space-between;\n  align-content: space-between;\n}\n.uk-flex-wrap-space-around {\n  -ms-flex-line-pack: distribute;\n  -webkit-align-content: space-around;\n  align-content: space-around;\n}\n/* Item ordering\n ========================================================================== */\n/*\n * Default is 0\n */\n.uk-flex-order-first {\n  -ms-flex-order: -1;\n  -webkit-order: -1;\n  order: -1;\n}\n.uk-flex-order-last {\n  -ms-flex-order: 99;\n  -webkit-order: 99;\n  order: 99;\n}\n/* Phone landscape and bigger */\n@media (min-width: 480px) {\n  .uk-flex-order-first-small {\n    -ms-flex-order: -1;\n    -webkit-order: -1;\n    order: -1;\n  }\n  .uk-flex-order-last-small {\n    -ms-flex-order: 99;\n    -webkit-order: 99;\n    order: 99;\n  }\n}\n/* Tablet and bigger */\n@media (min-width: 768px) {\n  .uk-flex-order-first-medium {\n    -ms-flex-order: -1;\n    -webkit-order: -1;\n    order: -1;\n  }\n  .uk-flex-order-last-medium {\n    -ms-flex-order: 99;\n    -webkit-order: 99;\n    order: 99;\n  }\n}\n/* Desktop and bigger */\n@media (min-width: 960px) {\n  .uk-flex-order-first-large {\n    -ms-flex-order: -1;\n    -webkit-order: -1;\n    order: -1;\n  }\n  .uk-flex-order-last-large {\n    -ms-flex-order: 99;\n    -webkit-order: 99;\n    order: 99;\n  }\n}\n/* Large screen and bigger */\n@media (min-width: 1220px) {\n  .uk-flex-order-first-xlarge {\n    -ms-flex-order: -1;\n    -webkit-order: -1;\n    order: -1;\n  }\n  .uk-flex-order-last-xlarge {\n    -ms-flex-order: 99;\n    -webkit-order: 99;\n    order: 99;\n  }\n}\n/* Item dimensions\n ========================================================================== */\n/*\n * Initial: 0 1 auto\n * Content dimensions, but shrinks\n */\n/*\n * No Flex: 0 0 auto\n * Content dimensions\n */\n.uk-flex-item-none {\n  -ms-flex: none;\n  -webkit-flex: none;\n  flex: none;\n}\n/*\n * Relative Flex: 1 1 auto\n * Space is allocated considering content\n * 1. Fixes flex-shrink value in IE10\n */\n.uk-flex-item-auto {\n  -ms-flex: auto;\n  -webkit-flex: auto;\n  flex: auto;\n  /* 1 */\n  -ms-flex-negative: 1;\n}\n/*\n * Absolute Flex: 1 1 0%\n * Space is allocated solely based on flex\n */\n.uk-flex-item-1 {\n  -ms-flex: 1;\n  -webkit-flex: 1;\n  flex: 1;\n}\n/* ========================================================================\n   Component: Contrast\n ========================================================================== */\n.uk-contrast {\n  color: #fff;\n  /* Active */\n}\n.uk-contrast a:not([class]),\n.uk-contrast .uk-link {\n  color: rgba(255, 255, 255, 0.7);\n  text-decoration: none;\n}\n.uk-contrast a:not([class]):hover,\n.uk-contrast .uk-link:hover {\n  color: #fff;\n  text-decoration: underline;\n}\n.uk-contrast :not(pre) > code,\n.uk-contrast :not(pre) > kbd,\n.uk-contrast :not(pre) > samp {\n  color: #fff;\n}\n.uk-contrast em {\n  color: #fff;\n}\n.uk-contrast h1,\n.uk-contrast h2,\n.uk-contrast h3,\n.uk-contrast h4,\n.uk-contrast h5,\n.uk-contrast h6 {\n  color: #fff;\n}\n.uk-contrast hr {\n  border-top-color: rgba(255, 255, 255, 0.2);\n}\n.uk-contrast .uk-nav li > a,\n.uk-contrast .uk-nav li > a:hover {\n  text-decoration: none;\n}\n.uk-contrast .uk-nav-side > li > a {\n  color: #fff;\n}\n.uk-contrast .uk-nav-side > li > a:hover,\n.uk-contrast .uk-nav-side > li > a:focus {\n  background: rgba(255, 255, 255, 0.1);\n  color: #fff;\n}\n.uk-contrast .uk-nav-side > li.uk-active > a {\n  background: #fff;\n  color: #444;\n}\n.uk-contrast .uk-nav-side .uk-nav-header {\n  color: #fff;\n}\n.uk-contrast .uk-nav-side .uk-nav-divider {\n  border-top-color: rgba(255, 255, 255, 0.2);\n}\n.uk-contrast .uk-nav-side ul a {\n  color: rgba(255, 255, 255, 0.7);\n}\n.uk-contrast .uk-nav-side ul a:hover {\n  color: #fff;\n}\n.uk-contrast .uk-subnav > * > a {\n  color: rgba(255, 255, 255, 0.7);\n  text-decoration: none;\n}\n.uk-contrast .uk-subnav > * > a:hover,\n.uk-contrast .uk-subnav > * > a:focus {\n  color: #fff;\n  text-decoration: none;\n}\n.uk-contrast .uk-subnav > .uk-active > a {\n  color: #fff;\n}\n.uk-contrast .uk-subnav-line > :nth-child(n+2):before {\n  border-left-color: rgba(255, 255, 255, 0.2);\n}\n.uk-contrast .uk-subnav-pill > * > a:hover,\n.uk-contrast .uk-subnav-pill > * > a:focus {\n  background: rgba(255, 255, 255, 0.7);\n  color: #444;\n  text-decoration: none;\n}\n.uk-contrast .uk-subnav-pill > .uk-active > a {\n  background: #fff;\n  color: #444;\n}\n.uk-contrast .uk-tab {\n  border-bottom-color: rgba(255, 255, 255, 0.2);\n}\n.uk-contrast .uk-tab > li > a {\n  border-color: transparent;\n  color: rgba(255, 255, 255, 0.7);\n}\n.uk-contrast .uk-tab > li > a:hover,\n.uk-contrast .uk-tab > li > a:focus,\n.uk-contrast .uk-tab > li.uk-open > a {\n  border-color: rgba(255, 255, 255, 0.7);\n  background: rgba(255, 255, 255, 0.7);\n  color: #444;\n  text-decoration: none;\n}\n.uk-contrast .uk-tab > li.uk-active > a {\n  border-color: rgba(255, 255, 255, 0.2);\n  border-bottom-color: transparent;\n  background: #fff;\n  color: #444;\n}\n.uk-contrast .uk-tab-center {\n  border-bottom-color: rgba(255, 255, 255, 0.2);\n}\n.uk-contrast .uk-tab-grid:before {\n  border-top-color: rgba(255, 255, 255, 0.2);\n}\n.uk-contrast .uk-list-line > li:nth-child(n+2) {\n  border-top-color: rgba(255, 255, 255, 0.2);\n}\n.uk-contrast .uk-form select,\n.uk-contrast .uk-form textarea,\n.uk-contrast .uk-form input:not([type]),\n.uk-contrast .uk-form input[type=\"text\"],\n.uk-contrast .uk-form input[type=\"password\"],\n.uk-contrast .uk-form input[type=\"datetime\"],\n.uk-contrast .uk-form input[type=\"datetime-local\"],\n.uk-contrast .uk-form input[type=\"date\"],\n.uk-contrast .uk-form input[type=\"month\"],\n.uk-contrast .uk-form input[type=\"time\"],\n.uk-contrast .uk-form input[type=\"week\"],\n.uk-contrast .uk-form input[type=\"number\"],\n.uk-contrast .uk-form input[type=\"email\"],\n.uk-contrast .uk-form input[type=\"url\"],\n.uk-contrast .uk-form input[type=\"search\"],\n.uk-contrast .uk-form input[type=\"tel\"],\n.uk-contrast .uk-form input[type=\"color\"] {\n  border-color: rgba(255, 255, 255, 0.8);\n  background: rgba(255, 255, 255, 0.8);\n  color: #444;\n  background-clip: padding-box;\n}\n.uk-contrast .uk-form select:focus,\n.uk-contrast .uk-form textarea:focus,\n.uk-contrast .uk-form input:not([type]):focus,\n.uk-contrast .uk-form input[type=\"text\"]:focus,\n.uk-contrast .uk-form input[type=\"password\"]:focus,\n.uk-contrast .uk-form input[type=\"datetime\"]:focus,\n.uk-contrast .uk-form input[type=\"datetime-local\"]:focus,\n.uk-contrast .uk-form input[type=\"date\"]:focus,\n.uk-contrast .uk-form input[type=\"month\"]:focus,\n.uk-contrast .uk-form input[type=\"time\"]:focus,\n.uk-contrast .uk-form input[type=\"week\"]:focus,\n.uk-contrast .uk-form input[type=\"number\"]:focus,\n.uk-contrast .uk-form input[type=\"email\"]:focus,\n.uk-contrast .uk-form input[type=\"url\"]:focus,\n.uk-contrast .uk-form input[type=\"search\"]:focus,\n.uk-contrast .uk-form input[type=\"tel\"]:focus,\n.uk-contrast .uk-form input[type=\"color\"]:focus {\n  border-color: #fff;\n  background: #fff;\n  color: #444;\n}\n.uk-contrast .uk-form :-ms-input-placeholder {\n  color: rgba(68, 68, 68, 0.7) !important;\n}\n.uk-contrast .uk-form ::-moz-placeholder {\n  color: rgba(68, 68, 68, 0.7);\n}\n.uk-contrast .uk-form ::-webkit-input-placeholder {\n  color: rgba(68, 68, 68, 0.7);\n}\n.uk-contrast .uk-button {\n  color: #444;\n  background: #fff;\n}\n.uk-contrast .uk-button:hover,\n.uk-contrast .uk-button:focus {\n  background-color: rgba(255, 255, 255, 0.8);\n  color: #444;\n}\n.uk-contrast .uk-button:active,\n.uk-contrast .uk-button.uk-active {\n  background-color: rgba(255, 255, 255, 0.7);\n  color: #444;\n}\n.uk-contrast .uk-button-primary {\n  background-color: #00a8e6;\n  color: #fff;\n}\n.uk-contrast .uk-button-primary:hover,\n.uk-contrast .uk-button-primary:focus {\n  background-color: #35b3ee;\n  color: #fff;\n}\n.uk-contrast .uk-button-primary:active,\n.uk-contrast .uk-button-primary.uk-active {\n  background-color: #0091ca;\n  color: #fff;\n}\n.uk-contrast .uk-icon-hover {\n  color: rgba(255, 255, 255, 0.7);\n}\n.uk-contrast .uk-icon-hover:hover {\n  color: #fff;\n}\n.uk-contrast .uk-icon-button {\n  background: #fff;\n  color: #444;\n}\n.uk-contrast .uk-icon-button:hover,\n.uk-contrast .uk-icon-button:focus {\n  background-color: rgba(255, 255, 255, 0.8);\n  color: #444;\n}\n.uk-contrast .uk-icon-button:active {\n  background-color: rgba(255, 255, 255, 0.7);\n  color: #444;\n}\n.uk-contrast .uk-text-muted {\n  color: rgba(255, 255, 255, 0.6) !important;\n}\n.uk-contrast .uk-text-primary {\n  color: #2d7091 !important;\n}\n/* ========================================================================\n   Component: Print\n ========================================================================== */\n@media print {\n  *,\n  *:before,\n  *:after {\n    background: transparent !important;\n    color: black !important;\n    box-shadow: none !important;\n    text-shadow: none !important;\n  }\n  a,\n  a:visited {\n    text-decoration: underline;\n  }\n  pre,\n  blockquote {\n    border: 1px solid #999;\n    page-break-inside: avoid;\n  }\n  thead {\n    display: table-header-group;\n  }\n  tr,\n  img {\n    page-break-inside: avoid;\n  }\n  img {\n    max-width: 100% !important;\n  }\n  @page {\n    margin: 0.5cm;\n  }\n  p,\n  h2,\n  h3 {\n    orphans: 3;\n    widows: 3;\n  }\n  h2,\n  h3 {\n    page-break-after: avoid;\n  }\n}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "../node_modules/css-loader/dist/cjs.js!./css/style.css"
/*!**************************************************************!*\
  !*** ../node_modules/css-loader/dist/cjs.js!./css/style.css ***!
  \**************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/sourceMaps.js */ "../node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ "../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `body {
    height: 100vh;
}

.left-panel {
    background: #333;
    color: #fff
}

.tabs{
    display:none;
}
.tabs.active{
    display:block;
}

.editor {
  width: 100%;
  height: 800px;
}

.uk-container-center {
    margin-left: inherit;
}

.tm-navbar {
    padding: 5px 0;
    border: none;
    background: #000;
}
.tm-navbar {
    position: relative;
}

.panel-parent {
    height: 93.6%;
    overflow: auto;
}

.left-panel {
    height: 100%;
    overflow: auto;
}

.main-panel {
    height: 100%;
    overflow: hidden;
}

.right-panel {
    height: 100%;
    overflow: hidden;
}

.edit-panel {
    height: 73%;
    overflow: hidden;
}

.log-panel {
    height: 150px;
    margin-top: 10px;
    _border-radius: 5px;
    _box-shadow: inset 0 0 0 1px #425e7c;
    border: thin solid #425e7c;
    overflow: auto;
    padding: 5px;
}
.log {
    margin: 5px 0 0 5px;
    padding: 0px;
    background: #ffffff;
    color: #444;
}

.log.error {
    background: #ffb2b2;
    color: #ff1313;
}
.log.warn {
    background: #fff3b2;
    color: #444;
}

.warningLineDecoration {
    background: red;
    width: 5px !important;
    left: 3px;
}

.edit-title {
    font-size: 70%;
}

.edit-title:hover {
    opacity: 0.8;
}

.treeview {
    margin: 0;
    padding: 0;
    list-style: none;
}

.treeview ul {
    margin: 0;
    padding-left: 10px;
    list-style: none;
}

.treeview li.uk-active > a, .treeview li.uk-active > span {
    background: #00a8e6;
    color: #fff;
}

.treeview ul a:hover, .treeview ul span:hover {
    __color: #059;
}

.treeview li > a:hover, .treeview li > a:focus, .treeview li > span:hover, .treeview li > span:focus {
    background: rgba(0, 0, 0, 0.5);
    color: #EEE;
    outline: none;
}

.treeview li > span, .treeview li > span > a {
    color: #EEE;
    padding: 2px 5px;
    display: block;
    text-decoration: none;
    cursor: pointer;
}
`, "",{"version":3,"sources":["webpack://./css/style.css"],"names":[],"mappings":"AAAA;IACI,aAAa;AACjB;;AAEA;IACI,gBAAgB;IAChB;AACJ;;AAEA;IACI,YAAY;AAChB;AACA;IACI,aAAa;AACjB;;AAEA;EACE,WAAW;EACX,aAAa;AACf;;AAEA;IACI,oBAAoB;AACxB;;AAEA;IACI,cAAc;IACd,YAAY;IACZ,gBAAgB;AACpB;AACA;IACI,kBAAkB;AACtB;;AAEA;IACI,aAAa;IACb,cAAc;AAClB;;AAEA;IACI,YAAY;IACZ,cAAc;AAClB;;AAEA;IACI,YAAY;IACZ,gBAAgB;AACpB;;AAEA;IACI,YAAY;IACZ,gBAAgB;AACpB;;AAEA;IACI,WAAW;IACX,gBAAgB;AACpB;;AAEA;IACI,aAAa;IACb,gBAAgB;KAChB,kBAAmB;KACnB,mCAAoC;IACpC,0BAA0B;IAC1B,cAAc;IACd,YAAY;AAChB;AACA;IACI,mBAAmB;IACnB,YAAY;IACZ,mBAAmB;IACnB,WAAW;AACf;;AAEA;IACI,mBAAmB;IACnB,cAAc;AAClB;AACA;IACI,mBAAmB;IACnB,WAAW;AACf;;AAEA;IACI,eAAe;IACf,qBAAqB;IACrB,SAAS;AACb;;AAEA;IACI,cAAc;AAClB;;AAEA;IACI,YAAY;AAChB;;AAEA;IACI,SAAS;IACT,UAAU;IACV,gBAAgB;AACpB;;AAEA;IACI,SAAS;IACT,kBAAkB;IAClB,gBAAgB;AACpB;;AAEA;IACI,mBAAmB;IACnB,WAAW;AACf;;AAEA;KACI,YAAa;AACjB;;AAEA;IACI,8BAA8B;IAC9B,WAAW;IACX,aAAa;AACjB;;AAEA;IACI,WAAW;IACX,gBAAgB;IAChB,cAAc;IACd,qBAAqB;IACrB,eAAe;AACnB","sourcesContent":["body {\n    height: 100vh;\n}\n\n.left-panel {\n    background: #333;\n    color: #fff\n}\n\n.tabs{\n    display:none;\n}\n.tabs.active{\n    display:block;\n}\n\n.editor {\n  width: 100%;\n  height: 800px;\n}\n\n.uk-container-center {\n    margin-left: inherit;\n}\n\n.tm-navbar {\n    padding: 5px 0;\n    border: none;\n    background: #000;\n}\n.tm-navbar {\n    position: relative;\n}\n\n.panel-parent {\n    height: 93.6%;\n    overflow: auto;\n}\n\n.left-panel {\n    height: 100%;\n    overflow: auto;\n}\n\n.main-panel {\n    height: 100%;\n    overflow: hidden;\n}\n\n.right-panel {\n    height: 100%;\n    overflow: hidden;\n}\n\n.edit-panel {\n    height: 73%;\n    overflow: hidden;\n}\n\n.log-panel {\n    height: 150px;\n    margin-top: 10px;\n    _border-radius: 5px;\n    _box-shadow: inset 0 0 0 1px #425e7c;\n    border: thin solid #425e7c;\n    overflow: auto;\n    padding: 5px;\n}\n.log {\n    margin: 5px 0 0 5px;\n    padding: 0px;\n    background: #ffffff;\n    color: #444;\n}\n\n.log.error {\n    background: #ffb2b2;\n    color: #ff1313;\n}\n.log.warn {\n    background: #fff3b2;\n    color: #444;\n}\n\n.warningLineDecoration {\n    background: red;\n    width: 5px !important;\n    left: 3px;\n}\n\n.edit-title {\n    font-size: 70%;\n}\n\n.edit-title:hover {\n    opacity: 0.8;\n}\n\n.treeview {\n    margin: 0;\n    padding: 0;\n    list-style: none;\n}\n\n.treeview ul {\n    margin: 0;\n    padding-left: 10px;\n    list-style: none;\n}\n\n.treeview li.uk-active > a, .treeview li.uk-active > span {\n    background: #00a8e6;\n    color: #fff;\n}\n\n.treeview ul a:hover, .treeview ul span:hover {\n    __color: #059;\n}\n\n.treeview li > a:hover, .treeview li > a:focus, .treeview li > span:hover, .treeview li > span:focus {\n    background: rgba(0, 0, 0, 0.5);\n    color: #EEE;\n    outline: none;\n}\n\n.treeview li > span, .treeview li > span > a {\n    color: #EEE;\n    padding: 2px 5px;\n    display: block;\n    text-decoration: none;\n    cursor: pointer;\n}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "../node_modules/css-loader/dist/runtime/api.js"
/*!******************************************************!*\
  !*** ../node_modules/css-loader/dist/runtime/api.js ***!
  \******************************************************/
(module) {

"use strict";


/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
module.exports = function (cssWithMappingToString) {
  var list = [];

  // return the list of modules as css string
  list.toString = function toString() {
    return this.map(function (item) {
      var content = "";
      var needLayer = typeof item[5] !== "undefined";
      if (item[4]) {
        content += "@supports (".concat(item[4], ") {");
      }
      if (item[2]) {
        content += "@media ".concat(item[2], " {");
      }
      if (needLayer) {
        content += "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {");
      }
      content += cssWithMappingToString(item);
      if (needLayer) {
        content += "}";
      }
      if (item[2]) {
        content += "}";
      }
      if (item[4]) {
        content += "}";
      }
      return content;
    }).join("");
  };

  // import a list of modules into the list
  list.i = function i(modules, media, dedupe, supports, layer) {
    if (typeof modules === "string") {
      modules = [[null, modules, undefined]];
    }
    var alreadyImportedModules = {};
    if (dedupe) {
      for (var k = 0; k < this.length; k++) {
        var id = this[k][0];
        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }
    for (var _k = 0; _k < modules.length; _k++) {
      var item = [].concat(modules[_k]);
      if (dedupe && alreadyImportedModules[item[0]]) {
        continue;
      }
      if (typeof layer !== "undefined") {
        if (typeof item[5] === "undefined") {
          item[5] = layer;
        } else {
          item[1] = "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {").concat(item[1], "}");
          item[5] = layer;
        }
      }
      if (media) {
        if (!item[2]) {
          item[2] = media;
        } else {
          item[1] = "@media ".concat(item[2], " {").concat(item[1], "}");
          item[2] = media;
        }
      }
      if (supports) {
        if (!item[4]) {
          item[4] = "".concat(supports);
        } else {
          item[1] = "@supports (".concat(item[4], ") {").concat(item[1], "}");
          item[4] = supports;
        }
      }
      list.push(item);
    }
  };
  return list;
};

/***/ },

/***/ "../node_modules/css-loader/dist/runtime/getUrl.js"
/*!*********************************************************!*\
  !*** ../node_modules/css-loader/dist/runtime/getUrl.js ***!
  \*********************************************************/
(module) {

"use strict";


module.exports = function (url, options) {
  if (!options) {
    options = {};
  }
  if (!url) {
    return url;
  }
  url = String(url.__esModule ? url.default : url);

  // If url is already wrapped in quotes, remove them
  if (/^['"].*['"]$/.test(url)) {
    url = url.slice(1, -1);
  }
  if (options.hash) {
    url += options.hash;
  }

  // Should url be wrapped?
  // See https://drafts.csswg.org/css-values-3/#urls
  if (/["'() \t\n]|(%20)/.test(url) || options.needQuotes) {
    return "\"".concat(url.replace(/"/g, '\\"').replace(/\n/g, "\\n"), "\"");
  }
  return url;
};

/***/ },

/***/ "../node_modules/css-loader/dist/runtime/sourceMaps.js"
/*!*************************************************************!*\
  !*** ../node_modules/css-loader/dist/runtime/sourceMaps.js ***!
  \*************************************************************/
(module) {

"use strict";


module.exports = function (item) {
  var content = item[1];
  var cssMapping = item[3];
  if (!cssMapping) {
    return content;
  }
  if (typeof btoa === "function") {
    var base64 = btoa(unescape(encodeURIComponent(JSON.stringify(cssMapping))));
    var data = "sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(base64);
    var sourceMapping = "/*# ".concat(data, " */");
    return [content].concat([sourceMapping]).join("\n");
  }
  return [content].join("\n");
};

/***/ },

/***/ "../node_modules/events/events.js"
/*!****************************************!*\
  !*** ../node_modules/events/events.js ***!
  \****************************************/
(module) {

"use strict";
// Copyright Joyent, Inc. and other Node contributors.
//
// Permission is hereby granted, free of charge, to any person obtaining a
// copy of this software and associated documentation files (the
// "Software"), to deal in the Software without restriction, including
// without limitation the rights to use, copy, modify, merge, publish,
// distribute, sublicense, and/or sell copies of the Software, and to permit
// persons to whom the Software is furnished to do so, subject to the
// following conditions:
//
// The above copyright notice and this permission notice shall be included
// in all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
// OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
// MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
// NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
// DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
// OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
// USE OR OTHER DEALINGS IN THE SOFTWARE.



var R = typeof Reflect === 'object' ? Reflect : null
var ReflectApply = R && typeof R.apply === 'function'
  ? R.apply
  : function ReflectApply(target, receiver, args) {
    return Function.prototype.apply.call(target, receiver, args);
  }

var ReflectOwnKeys
if (R && typeof R.ownKeys === 'function') {
  ReflectOwnKeys = R.ownKeys
} else if (Object.getOwnPropertySymbols) {
  ReflectOwnKeys = function ReflectOwnKeys(target) {
    return Object.getOwnPropertyNames(target)
      .concat(Object.getOwnPropertySymbols(target));
  };
} else {
  ReflectOwnKeys = function ReflectOwnKeys(target) {
    return Object.getOwnPropertyNames(target);
  };
}

function ProcessEmitWarning(warning) {
  if (console && console.warn) console.warn(warning);
}

var NumberIsNaN = Number.isNaN || function NumberIsNaN(value) {
  return value !== value;
}

function EventEmitter() {
  EventEmitter.init.call(this);
}
module.exports = EventEmitter;
module.exports.once = once;

// Backwards-compat with node 0.10.x
EventEmitter.EventEmitter = EventEmitter;

EventEmitter.prototype._events = undefined;
EventEmitter.prototype._eventsCount = 0;
EventEmitter.prototype._maxListeners = undefined;

// By default EventEmitters will print a warning if more than 10 listeners are
// added to it. This is a useful default which helps finding memory leaks.
var defaultMaxListeners = 10;

function checkListener(listener) {
  if (typeof listener !== 'function') {
    throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof listener);
  }
}

Object.defineProperty(EventEmitter, 'defaultMaxListeners', {
  enumerable: true,
  get: function() {
    return defaultMaxListeners;
  },
  set: function(arg) {
    if (typeof arg !== 'number' || arg < 0 || NumberIsNaN(arg)) {
      throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + arg + '.');
    }
    defaultMaxListeners = arg;
  }
});

EventEmitter.init = function() {

  if (this._events === undefined ||
      this._events === Object.getPrototypeOf(this)._events) {
    this._events = Object.create(null);
    this._eventsCount = 0;
  }

  this._maxListeners = this._maxListeners || undefined;
};

// Obviously not all Emitters should be limited to 10. This function allows
// that to be increased. Set to zero for unlimited.
EventEmitter.prototype.setMaxListeners = function setMaxListeners(n) {
  if (typeof n !== 'number' || n < 0 || NumberIsNaN(n)) {
    throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + n + '.');
  }
  this._maxListeners = n;
  return this;
};

function _getMaxListeners(that) {
  if (that._maxListeners === undefined)
    return EventEmitter.defaultMaxListeners;
  return that._maxListeners;
}

EventEmitter.prototype.getMaxListeners = function getMaxListeners() {
  return _getMaxListeners(this);
};

EventEmitter.prototype.emit = function emit(type) {
  var args = [];
  for (var i = 1; i < arguments.length; i++) args.push(arguments[i]);
  var doError = (type === 'error');

  var events = this._events;
  if (events !== undefined)
    doError = (doError && events.error === undefined);
  else if (!doError)
    return false;

  // If there is no 'error' event listener then throw.
  if (doError) {
    var er;
    if (args.length > 0)
      er = args[0];
    if (er instanceof Error) {
      // Note: The comments on the `throw` lines are intentional, they show
      // up in Node's output if this results in an unhandled exception.
      throw er; // Unhandled 'error' event
    }
    // At least give some kind of context to the user
    var err = new Error('Unhandled error.' + (er ? ' (' + er.message + ')' : ''));
    err.context = er;
    throw err; // Unhandled 'error' event
  }

  var handler = events[type];

  if (handler === undefined)
    return false;

  if (typeof handler === 'function') {
    ReflectApply(handler, this, args);
  } else {
    var len = handler.length;
    var listeners = arrayClone(handler, len);
    for (var i = 0; i < len; ++i)
      ReflectApply(listeners[i], this, args);
  }

  return true;
};

function _addListener(target, type, listener, prepend) {
  var m;
  var events;
  var existing;

  checkListener(listener);

  events = target._events;
  if (events === undefined) {
    events = target._events = Object.create(null);
    target._eventsCount = 0;
  } else {
    // To avoid recursion in the case that type === "newListener"! Before
    // adding it to the listeners, first emit "newListener".
    if (events.newListener !== undefined) {
      target.emit('newListener', type,
                  listener.listener ? listener.listener : listener);

      // Re-assign `events` because a newListener handler could have caused the
      // this._events to be assigned to a new object
      events = target._events;
    }
    existing = events[type];
  }

  if (existing === undefined) {
    // Optimize the case of one listener. Don't need the extra array object.
    existing = events[type] = listener;
    ++target._eventsCount;
  } else {
    if (typeof existing === 'function') {
      // Adding the second element, need to change to array.
      existing = events[type] =
        prepend ? [listener, existing] : [existing, listener];
      // If we've already got an array, just append.
    } else if (prepend) {
      existing.unshift(listener);
    } else {
      existing.push(listener);
    }

    // Check for listener leak
    m = _getMaxListeners(target);
    if (m > 0 && existing.length > m && !existing.warned) {
      existing.warned = true;
      // No error code for this since it is a Warning
      // eslint-disable-next-line no-restricted-syntax
      var w = new Error('Possible EventEmitter memory leak detected. ' +
                          existing.length + ' ' + String(type) + ' listeners ' +
                          'added. Use emitter.setMaxListeners() to ' +
                          'increase limit');
      w.name = 'MaxListenersExceededWarning';
      w.emitter = target;
      w.type = type;
      w.count = existing.length;
      ProcessEmitWarning(w);
    }
  }

  return target;
}

EventEmitter.prototype.addListener = function addListener(type, listener) {
  return _addListener(this, type, listener, false);
};

EventEmitter.prototype.on = EventEmitter.prototype.addListener;

EventEmitter.prototype.prependListener =
    function prependListener(type, listener) {
      return _addListener(this, type, listener, true);
    };

function onceWrapper() {
  if (!this.fired) {
    this.target.removeListener(this.type, this.wrapFn);
    this.fired = true;
    if (arguments.length === 0)
      return this.listener.call(this.target);
    return this.listener.apply(this.target, arguments);
  }
}

function _onceWrap(target, type, listener) {
  var state = { fired: false, wrapFn: undefined, target: target, type: type, listener: listener };
  var wrapped = onceWrapper.bind(state);
  wrapped.listener = listener;
  state.wrapFn = wrapped;
  return wrapped;
}

EventEmitter.prototype.once = function once(type, listener) {
  checkListener(listener);
  this.on(type, _onceWrap(this, type, listener));
  return this;
};

EventEmitter.prototype.prependOnceListener =
    function prependOnceListener(type, listener) {
      checkListener(listener);
      this.prependListener(type, _onceWrap(this, type, listener));
      return this;
    };

// Emits a 'removeListener' event if and only if the listener was removed.
EventEmitter.prototype.removeListener =
    function removeListener(type, listener) {
      var list, events, position, i, originalListener;

      checkListener(listener);

      events = this._events;
      if (events === undefined)
        return this;

      list = events[type];
      if (list === undefined)
        return this;

      if (list === listener || list.listener === listener) {
        if (--this._eventsCount === 0)
          this._events = Object.create(null);
        else {
          delete events[type];
          if (events.removeListener)
            this.emit('removeListener', type, list.listener || listener);
        }
      } else if (typeof list !== 'function') {
        position = -1;

        for (i = list.length - 1; i >= 0; i--) {
          if (list[i] === listener || list[i].listener === listener) {
            originalListener = list[i].listener;
            position = i;
            break;
          }
        }

        if (position < 0)
          return this;

        if (position === 0)
          list.shift();
        else {
          spliceOne(list, position);
        }

        if (list.length === 1)
          events[type] = list[0];

        if (events.removeListener !== undefined)
          this.emit('removeListener', type, originalListener || listener);
      }

      return this;
    };

EventEmitter.prototype.off = EventEmitter.prototype.removeListener;

EventEmitter.prototype.removeAllListeners =
    function removeAllListeners(type) {
      var listeners, events, i;

      events = this._events;
      if (events === undefined)
        return this;

      // not listening for removeListener, no need to emit
      if (events.removeListener === undefined) {
        if (arguments.length === 0) {
          this._events = Object.create(null);
          this._eventsCount = 0;
        } else if (events[type] !== undefined) {
          if (--this._eventsCount === 0)
            this._events = Object.create(null);
          else
            delete events[type];
        }
        return this;
      }

      // emit removeListener for all listeners on all events
      if (arguments.length === 0) {
        var keys = Object.keys(events);
        var key;
        for (i = 0; i < keys.length; ++i) {
          key = keys[i];
          if (key === 'removeListener') continue;
          this.removeAllListeners(key);
        }
        this.removeAllListeners('removeListener');
        this._events = Object.create(null);
        this._eventsCount = 0;
        return this;
      }

      listeners = events[type];

      if (typeof listeners === 'function') {
        this.removeListener(type, listeners);
      } else if (listeners !== undefined) {
        // LIFO order
        for (i = listeners.length - 1; i >= 0; i--) {
          this.removeListener(type, listeners[i]);
        }
      }

      return this;
    };

function _listeners(target, type, unwrap) {
  var events = target._events;

  if (events === undefined)
    return [];

  var evlistener = events[type];
  if (evlistener === undefined)
    return [];

  if (typeof evlistener === 'function')
    return unwrap ? [evlistener.listener || evlistener] : [evlistener];

  return unwrap ?
    unwrapListeners(evlistener) : arrayClone(evlistener, evlistener.length);
}

EventEmitter.prototype.listeners = function listeners(type) {
  return _listeners(this, type, true);
};

EventEmitter.prototype.rawListeners = function rawListeners(type) {
  return _listeners(this, type, false);
};

EventEmitter.listenerCount = function(emitter, type) {
  if (typeof emitter.listenerCount === 'function') {
    return emitter.listenerCount(type);
  } else {
    return listenerCount.call(emitter, type);
  }
};

EventEmitter.prototype.listenerCount = listenerCount;
function listenerCount(type) {
  var events = this._events;

  if (events !== undefined) {
    var evlistener = events[type];

    if (typeof evlistener === 'function') {
      return 1;
    } else if (evlistener !== undefined) {
      return evlistener.length;
    }
  }

  return 0;
}

EventEmitter.prototype.eventNames = function eventNames() {
  return this._eventsCount > 0 ? ReflectOwnKeys(this._events) : [];
};

function arrayClone(arr, n) {
  var copy = new Array(n);
  for (var i = 0; i < n; ++i)
    copy[i] = arr[i];
  return copy;
}

function spliceOne(list, index) {
  for (; index + 1 < list.length; index++)
    list[index] = list[index + 1];
  list.pop();
}

function unwrapListeners(arr) {
  var ret = new Array(arr.length);
  for (var i = 0; i < ret.length; ++i) {
    ret[i] = arr[i].listener || arr[i];
  }
  return ret;
}

function once(emitter, name) {
  return new Promise(function (resolve, reject) {
    function errorListener(err) {
      emitter.removeListener(name, resolver);
      reject(err);
    }

    function resolver() {
      if (typeof emitter.removeListener === 'function') {
        emitter.removeListener('error', errorListener);
      }
      resolve([].slice.call(arguments));
    };

    eventTargetAgnosticAddListener(emitter, name, resolver, { once: true });
    if (name !== 'error') {
      addErrorHandlerIfEventEmitter(emitter, errorListener, { once: true });
    }
  });
}

function addErrorHandlerIfEventEmitter(emitter, handler, flags) {
  if (typeof emitter.on === 'function') {
    eventTargetAgnosticAddListener(emitter, 'error', handler, flags);
  }
}

function eventTargetAgnosticAddListener(emitter, name, listener, flags) {
  if (typeof emitter.on === 'function') {
    if (flags.once) {
      emitter.once(name, listener);
    } else {
      emitter.on(name, listener);
    }
  } else if (typeof emitter.addEventListener === 'function') {
    // EventTarget does not have `error` event semantics like Node
    // EventEmitters, we do not listen for `error` events here.
    emitter.addEventListener(name, function wrapListener(arg) {
      // IE does not have builtin `{ once: true }` support so we
      // have to do it manually.
      if (flags.once) {
        emitter.removeEventListener(name, wrapListener);
      }
      listener(arg);
    });
  } else {
    throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof emitter);
  }
}


/***/ },

/***/ "../node_modules/jquery/dist/jquery.js"
/*!*********************************************!*\
  !*** ../node_modules/jquery/dist/jquery.js ***!
  \*********************************************/
(module, exports) {

var __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;/*!
 * jQuery JavaScript Library v3.8.0
 * https://jquery.com/
 *
 * Copyright OpenJS Foundation and other contributors
 * Released under the MIT license
 * https://jquery.com/license/
 *
 * Date: 2026-11-17T15:47Z
 */
( function( global, factory ) {

	"use strict";

	if (  true && typeof module.exports === "object" ) {

		// For CommonJS and CommonJS-like environments where a proper `window`
		// is present, execute the factory and get jQuery.
		// For environments that do not have a `window` with a `document`
		// (such as Node.js), expose a factory as module.exports.
		// This accentuates the need for the creation of a real `window`.
		// e.g. var jQuery = require("jquery")(window);
		// See ticket trac-14549 for more info.
		module.exports = global.document ?
			factory( global, true ) :
			function( w ) {
				if ( !w.document ) {
					throw new Error( "jQuery requires a window with a document" );
				}
				return factory( w );
			};
	} else {
		factory( global );
	}

// Pass this if window is not defined yet
} )( typeof window !== "undefined" ? window : this, function( window, noGlobal ) {

// Edge <= 12 - 13+, Firefox <=18 - 45+, IE 10 - 11, Safari 5.1 - 9+, iOS 6 - 9.1
// throw exceptions when non-strict code (e.g., ASP.NET 4.5) accesses strict mode
// arguments.callee.caller (trac-13335). But as of jQuery 3.0 (2016), strict mode should be common
// enough that all such attempts are guarded in a try block.
"use strict";

var arr = [];

var getProto = Object.getPrototypeOf;

var slice = arr.slice;

var flat = arr.flat ? function( array ) {
	return arr.flat.call( array );
} : function( array ) {
	return arr.concat.apply( [], array );
};


var push = arr.push;

var indexOf = arr.indexOf;

var class2type = {};

var toString = class2type.toString;

var hasOwn = class2type.hasOwnProperty;

var fnToString = hasOwn.toString;

var ObjectFunctionString = fnToString.call( Object );

var support = {};

var isFunction = function isFunction( obj ) {

		// Support: Chrome <=57, Firefox <=52
		// In some browsers, typeof returns "function" for HTML <object> elements
		// (i.e., `typeof document.createElement( "object" ) === "function"`).
		// We don't want to classify *any* DOM node as a function.
		// Support: QtWeb <=3.8.5, WebKit <=534.34, wkhtmltopdf tool <=0.12.5
		// Plus for old WebKit, typeof returns "function" for HTML collections
		// (e.g., `typeof document.getElementsByTagName("div") === "function"`). (gh-4756)
		return typeof obj === "function" && typeof obj.nodeType !== "number" &&
			typeof obj.item !== "function";
	};


var isWindow = function isWindow( obj ) {
		return obj != null && obj === obj.window;
	};


var document = window.document;



	var preservedScriptAttributes = {
		type: true,
		src: true,
		nonce: true,
		noModule: true
	};

	function DOMEval( code, node, doc ) {
		doc = doc || document;

		var i, val,
			script = doc.createElement( "script" );

		script.text = code;
		if ( node ) {
			for ( i in preservedScriptAttributes ) {

				// Support: Firefox 64+, Edge 18+
				// Some browsers don't support the "nonce" property on scripts.
				// On the other hand, just using `getAttribute` is not enough as
				// the `nonce` attribute is reset to an empty string whenever it
				// becomes browsing-context connected.
				// See https://github.com/whatwg/html/issues/2369
				// See https://html.spec.whatwg.org/#nonce-attributes
				// The `node.getAttribute` check was added for the sake of
				// `jQuery.globalEval` so that it can fake a nonce-containing node
				// via an object.
				val = node[ i ] || node.getAttribute && node.getAttribute( i );
				if ( val ) {
					script.setAttribute( i, val );
				}
			}
		}
		if ( doc.head.appendChild( script ).parentNode ) {
			script.parentNode.removeChild( script );
		}
	}


function toType( obj ) {
	if ( obj == null ) {
		return obj + "";
	}

	// Support: Android <=2.3 only (functionish RegExp)
	return typeof obj === "object" || typeof obj === "function" ?
		class2type[ toString.call( obj ) ] || "object" :
		typeof obj;
}
/* global Symbol */
// Defining this global in .eslintrc.json would create a danger of using the global
// unguarded in another place, it seems safer to define global only for this module



var version = "3.8.0",

	rhtmlSuffix = /HTML$/i,

	// Define a local copy of jQuery
	jQuery = function( selector, context ) {

		// The jQuery object is actually just the init constructor 'enhanced'
		// Need init if jQuery is called (just allow error to be thrown if not included)
		return new jQuery.fn.init( selector, context );
	};

jQuery.fn = jQuery.prototype = {

	// The current version of jQuery being used
	jquery: version,

	constructor: jQuery,

	// The default length of a jQuery object is 0
	length: 0,

	toArray: function() {
		return slice.call( this );
	},

	// Get the Nth element in the matched element set OR
	// Get the whole matched element set as a clean array
	get: function( num ) {

		// Return all the elements in a clean array
		if ( num == null ) {
			return slice.call( this );
		}

		// Return just the one element from the set
		return num < 0 ? this[ num + this.length ] : this[ num ];
	},

	// Take an array of elements and push it onto the stack
	// (returning the new matched element set)
	pushStack: function( elems ) {

		// Build a new jQuery matched element set
		var ret = jQuery.merge( this.constructor(), elems );

		// Add the old object onto the stack (as a reference)
		ret.prevObject = this;

		// Return the newly-formed element set
		return ret;
	},

	// Execute a callback for every element in the matched set.
	each: function( callback ) {
		return jQuery.each( this, callback );
	},

	map: function( callback ) {
		return this.pushStack( jQuery.map( this, function( elem, i ) {
			return callback.call( elem, i, elem );
		} ) );
	},

	slice: function() {
		return this.pushStack( slice.apply( this, arguments ) );
	},

	first: function() {
		return this.eq( 0 );
	},

	last: function() {
		return this.eq( -1 );
	},

	even: function() {
		return this.pushStack( jQuery.grep( this, function( _elem, i ) {
			return ( i + 1 ) % 2;
		} ) );
	},

	odd: function() {
		return this.pushStack( jQuery.grep( this, function( _elem, i ) {
			return i % 2;
		} ) );
	},

	eq: function( i ) {
		var len = this.length,
			j = +i + ( i < 0 ? len : 0 );
		return this.pushStack( j >= 0 && j < len ? [ this[ j ] ] : [] );
	},

	end: function() {
		return this.prevObject || this.constructor();
	}
};

jQuery.extend = jQuery.fn.extend = function() {
	var options, name, src, copy, copyIsArray, clone,
		target = arguments[ 0 ] || {},
		i = 1,
		length = arguments.length,
		deep = false;

	// Handle a deep copy situation
	if ( typeof target === "boolean" ) {
		deep = target;

		// Skip the boolean and the target
		target = arguments[ i ] || {};
		i++;
	}

	// Handle case when target is a string or something (possible in deep copy)
	if ( typeof target !== "object" && !isFunction( target ) ) {
		target = {};
	}

	// Extend jQuery itself if only one argument is passed
	if ( i === length ) {
		target = this;
		i--;
	}

	for ( ; i < length; i++ ) {

		// Only deal with non-null/undefined values
		if ( ( options = arguments[ i ] ) != null ) {

			// Extend the base object
			for ( name in options ) {
				copy = options[ name ];

				// Prevent Object.prototype pollution
				// Prevent never-ending loop
				if ( name === "__proto__" || target === copy ) {
					continue;
				}

				// Recurse if we're merging plain objects or arrays
				if ( deep && copy && ( jQuery.isPlainObject( copy ) ||
					( copyIsArray = Array.isArray( copy ) ) ) ) {
					src = target[ name ];

					// Ensure proper type for the source value
					if ( copyIsArray && !Array.isArray( src ) ) {
						clone = [];
					} else if ( !copyIsArray && !jQuery.isPlainObject( src ) ) {
						clone = {};
					} else {
						clone = src;
					}
					copyIsArray = false;

					// Never move original objects, clone them
					target[ name ] = jQuery.extend( deep, clone, copy );

				// Don't bring in undefined values
				} else if ( copy !== undefined ) {
					target[ name ] = copy;
				}
			}
		}
	}

	// Return the modified object
	return target;
};

jQuery.extend( {

	// Unique for each copy of jQuery on the page
	expando: "jQuery" + ( version + Math.random() ).replace( /\D/g, "" ),

	// Assume jQuery is ready without the ready module
	isReady: true,

	error: function( msg ) {
		throw new Error( msg );
	},

	noop: function() {},

	isPlainObject: function( obj ) {
		var proto, Ctor;

		// Detect obvious negatives
		// Use toString instead of jQuery.type to catch host objects
		if ( !obj || toString.call( obj ) !== "[object Object]" ) {
			return false;
		}

		proto = getProto( obj );

		// Objects with no prototype (e.g., `Object.create( null )`) are plain
		if ( !proto ) {
			return true;
		}

		// Objects with prototype are plain iff they were constructed by a global Object function
		Ctor = hasOwn.call( proto, "constructor" ) && proto.constructor;
		return typeof Ctor === "function" && fnToString.call( Ctor ) === ObjectFunctionString;
	},

	isEmptyObject: function( obj ) {
		var name;

		for ( name in obj ) {
			return false;
		}
		return true;
	},

	// Evaluates a script in a provided context; falls back to the global one
	// if not specified.
	globalEval: function( code, options, doc ) {
		DOMEval( code, { nonce: options && options.nonce }, doc );
	},

	each: function( obj, callback ) {
		var length, i = 0;

		if ( isArrayLike( obj ) ) {
			length = obj.length;
			for ( ; i < length; i++ ) {
				if ( callback.call( obj[ i ], i, obj[ i ] ) === false ) {
					break;
				}
			}
		} else {
			for ( i in obj ) {
				if ( callback.call( obj[ i ], i, obj[ i ] ) === false ) {
					break;
				}
			}
		}

		return obj;
	},


	// Retrieve the text value of an array of DOM nodes
	text: function( elem ) {
		var node,
			ret = "",
			i = 0,
			nodeType = elem.nodeType;

		if ( !nodeType ) {

			// If no nodeType, this is expected to be an array
			while ( ( node = elem[ i++ ] ) ) {

				// Do not traverse comment nodes
				ret += jQuery.text( node );
			}
		}
		if ( nodeType === 1 || nodeType === 11 ) {
			return elem.textContent;
		}
		if ( nodeType === 9 ) {
			return elem.documentElement.textContent;
		}
		if ( nodeType === 3 || nodeType === 4 ) {
			return elem.nodeValue;
		}

		// Do not include comment or processing instruction nodes

		return ret;
	},

	// results is for internal usage only
	makeArray: function( arr, results ) {
		var ret = results || [];

		if ( arr != null ) {
			if ( isArrayLike( Object( arr ) ) ) {
				jQuery.merge( ret,
					typeof arr === "string" ?
						[ arr ] : arr
				);
			} else {
				push.call( ret, arr );
			}
		}

		return ret;
	},

	inArray: function( elem, arr, i ) {
		return arr == null ? -1 : indexOf.call( arr, elem, i );
	},

	isXMLDoc: function( elem ) {
		var namespace = elem && elem.namespaceURI,
			docElem = elem && ( elem.ownerDocument || elem ).documentElement;

		// Assume HTML when documentElement doesn't yet exist, such as inside
		// document fragments.
		return !rhtmlSuffix.test( namespace || docElem && docElem.nodeName || "HTML" );
	},

	// Support: Android <=4.0 only, PhantomJS 1 only
	// push.apply(_, arraylike) throws on ancient WebKit
	merge: function( first, second ) {
		var len = +second.length,
			j = 0,
			i = first.length;

		for ( ; j < len; j++ ) {
			first[ i++ ] = second[ j ];
		}

		first.length = i;

		return first;
	},

	grep: function( elems, callback, invert ) {
		var callbackInverse,
			matches = [],
			i = 0,
			length = elems.length,
			callbackExpect = !invert;

		// Go through the array, only saving the items
		// that pass the validator function
		for ( ; i < length; i++ ) {
			callbackInverse = !callback( elems[ i ], i );
			if ( callbackInverse !== callbackExpect ) {
				matches.push( elems[ i ] );
			}
		}

		return matches;
	},

	// arg is for internal usage only
	map: function( elems, callback, arg ) {
		var length, value,
			i = 0,
			ret = [];

		// Go through the array, translating each of the items to their new values
		if ( isArrayLike( elems ) ) {
			length = elems.length;
			for ( ; i < length; i++ ) {
				value = callback( elems[ i ], i, arg );

				if ( value != null ) {
					ret.push( value );
				}
			}

		// Go through every key on the object,
		} else {
			for ( i in elems ) {
				value = callback( elems[ i ], i, arg );

				if ( value != null ) {
					ret.push( value );
				}
			}
		}

		// Flatten any nested arrays
		return flat( ret );
	},

	// A global GUID counter for objects
	guid: 1,

	// jQuery.support is not used in Core but other projects attach their
	// properties to it so it needs to exist.
	support: support
} );

if ( typeof Symbol === "function" ) {
	jQuery.fn[ Symbol.iterator ] = arr[ Symbol.iterator ];
}

// Populate the class2type map
jQuery.each( "Boolean Number String Function Array Date RegExp Object Error Symbol".split( " " ),
	function( _i, name ) {
		class2type[ "[object " + name + "]" ] = name.toLowerCase();
	} );

function isArrayLike( obj ) {

	// Support: real iOS 8.2 only (not reproducible in simulator)
	// `in` check used to prevent JIT error (gh-2145)
	// hasOwn isn't used here due to false negatives
	// regarding Nodelist length in IE
	var length = !!obj && "length" in obj && obj.length,
		type = toType( obj );

	if ( isFunction( obj ) || isWindow( obj ) ) {
		return false;
	}

	return type === "array" || length === 0 ||
		typeof length === "number" && length > 0 && ( length - 1 ) in obj;
}


function nodeName( elem, name ) {

	return elem.nodeName && elem.nodeName.toLowerCase() === name.toLowerCase();

}
var pop = arr.pop;


var sort = arr.sort;


var splice = arr.splice;


var whitespace = "[\\x20\\t\\r\\n\\f]";


var rtrimCSS = new RegExp(
	"^" + whitespace + "+|((?:^|[^\\\\])(?:\\\\.)*)" + whitespace + "+$",
	"g"
);




// Note: an element does not contain itself
jQuery.contains = function( a, b ) {
	var bup = b && b.parentNode;

	return a === bup || !!( bup && bup.nodeType === 1 && (

		// Support: IE 9 - 11+
		// IE doesn't have `contains` on SVG.
		a.contains ?
			a.contains( bup ) :
			a.compareDocumentPosition && a.compareDocumentPosition( bup ) & 16
	) );
};




// CSS string/identifier serialization
// https://drafts.csswg.org/cssom/#common-serializing-idioms
// Support: Safari 27+
// When searching past the initial position, WebKit's regex interpreter can
// skip the first outer alternative. Put `^-$` first: it cannot match at
// a later position, so skipping it is harmless and control characters still
// use the capturing group.
// https://bugs.webkit.org/show_bug.cgi?id=321253
var rcssescape = /^-$|([\0-\x1f\x7f]|^-?\d)|[^\x80-\uFFFF\w-]/g;

function fcssescape( ch, asCodePoint ) {
	if ( asCodePoint ) {

		// U+0000 NULL becomes U+FFFD REPLACEMENT CHARACTER
		if ( ch === "\0" ) {
			return "\uFFFD";
		}

		// Control characters and (dependent upon position) numbers get escaped as code points
		return ch.slice( 0, -1 ) + "\\" + ch.charCodeAt( ch.length - 1 ).toString( 16 ) + " ";
	}

	// Other potentially-special ASCII characters get backslash-escaped
	return "\\" + ch;
}

jQuery.escapeSelector = function( sel ) {
	return ( sel + "" ).replace( rcssescape, fcssescape );
};




var preferredDoc = document,
	pushNative = push;

( function() {

var i,
	Expr,
	outermostContext,
	sortInput,
	hasDuplicate,
	push = pushNative,

	// Local document vars
	document,
	documentElement,
	documentIsHTML,
	rbuggyQSA,
	matches,

	// Instance-specific data
	expando = jQuery.expando,
	dirruns = 0,
	done = 0,
	classCache = createCache(),
	tokenCache = createCache(),
	compilerCache = createCache(),
	nonnativeSelectorCache = createCache(),
	sortOrder = function( a, b ) {
		if ( a === b ) {
			hasDuplicate = true;
		}
		return 0;
	},

	// Regular expressions

	booleans = "checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|" +
		"loop|multiple|open|readonly|required|scoped",

	// https://www.w3.org/TR/css-syntax-3/#escape-diagram
	escape = "\\\\[\\da-fA-F]{1,6}" + whitespace + "?|" +
		"\\\\[^\\da-fA-F\\r\\n\\f]",

	// https://www.w3.org/TR/css-syntax-3/#ident-token-diagram
	//
	// Note: we are not 100% aligned with the spec here; the regex
	// below e.g. accepts leading digits. We'll consider increasing
	// the alignment in a future major version bump.
	identifier = "(?:" + escape + "|[\\w-]|[^\\0-\\x7f])+",

	// Attribute selectors: https://www.w3.org/TR/selectors/#attribute-selectors
	attributes = "\\[" + whitespace + "*(" + identifier + ")(?:" + whitespace +

		// Operator (capture 2)
		"*([*^$|!~]?=)" + whitespace +

		// "Attribute values must be CSS identifiers [capture 5] or strings [capture 3 or capture 4]"
		"*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|(" + identifier + "))|)" +
		whitespace + "*\\]",

	pseudos = ":(" + identifier + ")(?:\\((" +

		// To reduce the number of selectors needing tokenize in the preFilter, prefer arguments:
		// 1. quoted (capture 3; capture 4 or capture 5)
		"('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|" +

		// 2. simple (capture 6)
		"((?:\\\\.|[^\\\\()[\\]]|" + attributes + ")*)|" +

		// 3. anything else (capture 2)
		".*" +
		")\\)|)",

	// Leading and non-escaped trailing whitespace, capturing some non-whitespace characters preceding the latter
	rwhitespace = new RegExp( whitespace + "+", "g" ),

	rcomma = new RegExp( "^" + whitespace + "*," + whitespace + "*" ),
	rleadingCombinator = new RegExp( "^" + whitespace + "*([>+~]|" + whitespace + ")" +
		whitespace + "*" ),
	rdescend = new RegExp( whitespace + "|>" ),

	rpseudo = new RegExp( pseudos ),
	ridentifier = new RegExp( "^" + identifier + "$" ),

	matchExpr = {
		ID: new RegExp( "^#(" + identifier + ")" ),
		CLASS: new RegExp( "^\\.(" + identifier + ")" ),
		TAG: new RegExp( "^(" + identifier + "|[*])" ),
		ATTR: new RegExp( "^" + attributes ),
		PSEUDO: new RegExp( "^" + pseudos ),
		CHILD: new RegExp(
			"^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\(" +
				whitespace + "*(even|odd|(([+-]|)(\\d*)n|)" + whitespace + "*(?:([+-]|)" +
				whitespace + "*(\\d+)|))" + whitespace + "*\\)|)", "i" ),
		bool: new RegExp( "^(?:" + booleans + ")$", "i" ),

		// For use in libraries implementing .is()
		// We use this for POS matching in `select`
		needsContext: new RegExp( "^" + whitespace +
			"*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\(" + whitespace +
			"*((?:-\\d)?\\d*)" + whitespace + "*\\)|)(?=[^-]|$)", "i" )
	},

	rinputs = /^(?:input|select|textarea|button)$/i,
	rheader = /^h\d$/i,

	// Easily-parseable/retrievable ID or TAG or CLASS selectors
	rquickExpr = /^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,

	rsibling = /[+~]/,

	// CSS escapes
	// https://www.w3.org/TR/CSS21/syndata.html#escaped-characters
	runescape = new RegExp( "\\\\[\\da-fA-F]{1,6}" + whitespace +
		"?|\\\\([^\\da-fA-F\\r\\n\\f])", "g" ),
	funescape = function( escape, nonHex ) {
		var high = "0x" + escape.slice( 1 ) - 0x10000;

		if ( nonHex ) {

			// Strip the backslash prefix from a non-hex escape sequence
			return nonHex;
		}

		// Replace a hexadecimal escape sequence with the encoded Unicode code point
		// Support: IE <=11+
		// For values outside the Basic Multilingual Plane (BMP), manually construct a
		// surrogate pair
		return high < 0 ?
			String.fromCharCode( high + 0x10000 ) :
			String.fromCharCode( high >> 10 | 0xD800, high & 0x3FF | 0xDC00 );
	},

	// Used for iframes; see `setDocument`.
	// Support: IE 9 - 11+, Edge 12 - 18+
	// Removing the function wrapper causes a "Permission Denied"
	// error in IE/Edge.
	unloadHandler = function() {
		setDocument();
	},

	inDisabledFieldset = addCombinator(
		function( elem ) {
			return elem.disabled === true && nodeName( elem, "fieldset" );
		},
		{ dir: "parentNode", next: "legend" }
	);

// Support: IE <=9 only
// Accessing document.activeElement can throw unexpectedly
// https://bugs.jquery.com/ticket/13393
function safeActiveElement() {
	try {
		return document.activeElement;
	} catch ( _ ) { }
}

// Optimize for push.apply( _, NodeList )
try {
	push.apply(
		( arr = slice.call( preferredDoc.childNodes ) ),
		preferredDoc.childNodes
	);

	// Support: Android <=4.0
	// Detect silently failing push.apply
	// eslint-disable-next-line no-unused-expressions
	arr[ preferredDoc.childNodes.length ].nodeType;
} catch ( _ ) {
	push = {
		apply: function( target, els ) {
			pushNative.apply( target, slice.call( els ) );
		},
		call: function( target ) {
			pushNative.apply( target, slice.call( arguments, 1 ) );
		}
	};
}

function find( selector, context, results, seed ) {
	var m, i, elem, nid, match, groups, newSelector,
		newContext = context && context.ownerDocument,

		// nodeType defaults to 9, since context defaults to document
		nodeType = context ? context.nodeType : 9;

	results = results || [];

	// Return early from calls with invalid selector or context
	if ( typeof selector !== "string" || !selector ||
		nodeType !== 1 && nodeType !== 9 && nodeType !== 11 ) {

		return results;
	}

	// Try to shortcut find operations (as opposed to filters) in HTML documents
	if ( !seed ) {
		setDocument( context );
		context = context || document;

		if ( documentIsHTML ) {

			// If the selector is sufficiently simple, try using a "get*By*" DOM method
			// (excepting DocumentFragment context, where the methods don't exist)
			if ( nodeType !== 11 && ( match = rquickExpr.exec( selector ) ) ) {

				// ID selector
				if ( ( m = match[ 1 ] ) ) {

					// Document context
					if ( nodeType === 9 ) {
						if ( ( elem = context.getElementById( m ) ) ) {

							// Support: IE 9 only
							// getElementById can match elements by name instead of ID
							if ( elem.id === m ) {
								push.call( results, elem );
								return results;
							}
						} else {
							return results;
						}

					// Element context
					} else {

						// Support: IE 9 only
						// getElementById can match elements by name instead of ID
						if ( newContext && ( elem = newContext.getElementById( m ) ) &&
							find.contains( context, elem ) &&
							elem.id === m ) {

							push.call( results, elem );
							return results;
						}
					}

				// Type selector
				} else if ( match[ 2 ] ) {
					push.apply( results, context.getElementsByTagName( selector ) );
					return results;

				// Class selector
				} else if ( ( m = match[ 3 ] ) && context.getElementsByClassName ) {
					push.apply( results, context.getElementsByClassName( m ) );
					return results;
				}
			}

			// Take advantage of querySelectorAll
			if ( !nonnativeSelectorCache[ selector + " " ] &&
				( !rbuggyQSA || !rbuggyQSA.test( selector ) ) ) {

				newSelector = selector;
				newContext = context;

				// qSA considers elements outside a scoping root when evaluating child or
				// descendant combinators, which is not what we want.
				// In such cases, we work around the behavior by prefixing every selector in the
				// list with an ID selector referencing the scope context.
				// The technique has to be used as well when a leading combinator is used
				// as such selectors are not recognized by querySelectorAll.
				// Thanks to Andrew Dupont for this technique.
				if ( nodeType === 1 &&
					( rdescend.test( selector ) || rleadingCombinator.test( selector ) ) ) {

					// Expand context for sibling selectors
					newContext = rsibling.test( selector ) && testContext( context.parentNode ) ||
						context;

					// We can use :scope instead of the ID hack if the browser
					// supports it & if we're not changing the context.
					// Support: IE 11+, Edge 17 - 18+
					// IE/Edge sometimes throw a "Permission denied" error when
					// strict-comparing two documents; shallow comparisons work.
					// eslint-disable-next-line eqeqeq
					if ( newContext != context || !support.scope ) {

						// Capture the context ID, setting it first if necessary
						if ( ( nid = context.getAttribute( "id" ) ) ) {
							nid = jQuery.escapeSelector( nid );
						} else {
							context.setAttribute( "id", ( nid = expando ) );
						}
					}

					// Prefix every selector in the list
					groups = tokenize( selector );
					i = groups.length;
					while ( i-- ) {
						groups[ i ] = ( nid ? "#" + nid : ":scope" ) + " " +
							toSelector( groups[ i ] );
					}
					newSelector = groups.join( "," );
				}

				try {
					push.apply( results,
						newContext.querySelectorAll( newSelector )
					);
					return results;
				} catch ( _ ) {
					nonnativeSelectorCache( selector, true );
				} finally {
					if ( nid === expando ) {
						context.removeAttribute( "id" );
					}
				}
			}
		}
	}

	// All others
	return select( selector.replace( rtrimCSS, "$1" ), context, results, seed );
}

/**
 * Create key-value caches of limited size
 * @returns {function(string, object)} Returns the Object data after storing it on itself with
 *	property name the (space-suffixed) string and (if the cache is larger than Expr.cacheLength)
 *	deleting the oldest entry
 */
function createCache() {
	var keys = [];

	function cache( key, value ) {

		// Use (key + " ") to avoid collision with native prototype properties
		// (see https://github.com/jquery/sizzle/issues/157)
		if ( keys.push( key + " " ) > Expr.cacheLength ) {

			// Only keep the most recent entries
			delete cache[ keys.shift() ];
		}
		return ( cache[ key + " " ] = value );
	}
	return cache;
}

/**
 * Mark a function for special use by jQuery selector module
 * @param {Function} fn The function to mark
 */
function markFunction( fn ) {
	fn[ expando ] = true;
	return fn;
}

/**
 * Support testing using an element
 * @param {Function} fn Passed the created element and returns a boolean result
 */
function assert( fn ) {
	var el = document.createElement( "fieldset" );

	try {
		return !!fn( el );
	} catch ( _ ) {
		return false;
	} finally {

		// Remove from its parent by default
		if ( el.parentNode ) {
			el.parentNode.removeChild( el );
		}

		// release memory in IE
		el = null;
	}
}

/**
 * Returns a function to use in pseudos for input types
 * @param {String} type
 */
function createInputPseudo( type ) {
	return function( elem ) {
		return nodeName( elem, "input" ) && elem.type === type;
	};
}

/**
 * Returns a function to use in pseudos for buttons
 * @param {String} type
 */
function createButtonPseudo( type ) {
	return function( elem ) {
		return ( nodeName( elem, "input" ) || nodeName( elem, "button" ) ) &&
			elem.type === type;
	};
}

/**
 * Returns a function to use in pseudos for :enabled/:disabled
 * @param {Boolean} disabled true for :disabled; false for :enabled
 */
function createDisabledPseudo( disabled ) {

	// Known :disabled false positives: fieldset[disabled] > legend:nth-of-type(n+2) :can-disable
	return function( elem ) {

		// Only certain elements can match :enabled or :disabled
		// https://html.spec.whatwg.org/multipage/scripting.html#selector-enabled
		// https://html.spec.whatwg.org/multipage/scripting.html#selector-disabled
		if ( "form" in elem ) {

			// Check for inherited disabledness on relevant non-disabled elements:
			// * listed form-associated elements in a disabled fieldset
			//   https://html.spec.whatwg.org/multipage/forms.html#category-listed
			//   https://html.spec.whatwg.org/multipage/forms.html#concept-fe-disabled
			// * option elements in a disabled optgroup
			//   https://html.spec.whatwg.org/multipage/forms.html#concept-option-disabled
			// All such elements have a "form" property.
			if ( elem.parentNode && elem.disabled === false ) {

				// Option elements defer to a parent optgroup if present
				if ( "label" in elem ) {
					if ( "label" in elem.parentNode ) {
						return elem.parentNode.disabled === disabled;
					} else {
						return elem.disabled === disabled;
					}
				}

				// Support: IE 6 - 11+
				// Use the isDisabled shortcut property to check for disabled fieldset ancestors
				return elem.isDisabled === disabled ||

					// Where there is no isDisabled, check manually
					elem.isDisabled !== !disabled &&
						inDisabledFieldset( elem ) === disabled;
			}

			return elem.disabled === disabled;

		// Try to winnow out elements that can't be disabled before trusting the disabled property.
		// Some victims get caught in our net (label, legend, menu, track), but it shouldn't
		// even exist on them, let alone have a boolean value.
		} else if ( "label" in elem ) {
			return elem.disabled === disabled;
		}

		// Remaining elements are neither :enabled nor :disabled
		return false;
	};
}

/**
 * Returns a function to use in pseudos for positionals
 * @param {Function} fn
 */
function createPositionalPseudo( fn ) {
	return markFunction( function( argument ) {
		argument = +argument;
		return markFunction( function( seed, matches ) {
			var j,
				matchIndexes = fn( [], seed.length, argument ),
				i = matchIndexes.length;

			// Match elements found at the specified indexes
			while ( i-- ) {
				if ( seed[ ( j = matchIndexes[ i ] ) ] ) {
					seed[ j ] = !( matches[ j ] = seed[ j ] );
				}
			}
		} );
	} );
}

/**
 * Checks a node for validity as a jQuery selector context
 * @param {Element|Object=} context
 * @returns {Element|Object|Boolean} The input node if acceptable, otherwise a falsy value
 */
function testContext( context ) {
	return context && typeof context.getElementsByTagName !== "undefined" && context;
}

/**
 * Sets document-related variables once based on the current document
 * @param {Element|Object} [node] An element or document object to use to set the document
 * @returns {Object} Returns the current document
 */
function setDocument( node ) {
	var subWindow,
		doc = node ? node.ownerDocument || node : preferredDoc;

	// Return early if doc is invalid or already selected
	// Support: IE 11+, Edge 17 - 18+
	// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
	// two documents; shallow comparisons work.
	// eslint-disable-next-line eqeqeq
	if ( doc == document || doc.nodeType !== 9 || !doc.documentElement ) {
		return document;
	}

	// Update global variables
	document = doc;
	documentElement = document.documentElement;
	documentIsHTML = !jQuery.isXMLDoc( document );

	// Support: iOS 7 only, IE 9 - 11+
	// Older browsers didn't support unprefixed `matches`.
	matches = documentElement.matches ||
		documentElement.webkitMatchesSelector ||
		documentElement.msMatchesSelector;

	// Support: IE 9 - 11+, Edge 12 - 18+
	// Accessing iframe documents after unload throws "permission denied" errors
	// (see trac-13936).
	// Limit the fix to IE & Edge Legacy; despite Edge 15+ implementing `matches`,
	// all IE 9+ and Edge Legacy versions implement `msMatchesSelector` as well.
	if ( documentElement.msMatchesSelector &&

		// Support: IE 11+, Edge 17 - 18+
		// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
		// two documents; shallow comparisons work.
		// eslint-disable-next-line eqeqeq
		preferredDoc != document &&
		( subWindow = document.defaultView ) && subWindow.top !== subWindow ) {

		// Support: IE 9 - 11+, Edge 12 - 18+
		subWindow.addEventListener( "unload", unloadHandler );
	}

	// Support: IE <10
	// Check if getElementById returns elements by name
	// The broken getElementById methods don't pick up programmatically-set names,
	// so use a roundabout getElementsByName test
	support.getById = assert( function( el ) {
		documentElement.appendChild( el ).id = jQuery.expando;
		return !document.getElementsByName ||
			!document.getElementsByName( jQuery.expando ).length;
	} );

	// Support: IE 9 only
	// Check to see if it's possible to do matchesSelector
	// on a disconnected node.
	support.disconnectedMatch = assert( function( el ) {
		return matches.call( el, "*" );
	} );

	// Support: IE 9 - 11+, Edge 12 - 18+
	// IE/Edge don't support the :scope pseudo-class.
	support.scope = assert( function() {
		return document.querySelectorAll( ":scope" );
	} );

	// Support: Chrome 105 - 111 only, Safari 15.4 - 16.3 only
	// Make sure the `:has()` argument is parsed unforgivingly.
	// We include `*` in the test to detect buggy implementations that are
	// _selectively_ forgiving (specifically when the list includes at least
	// one valid selector).
	// Note that we treat complete lack of support for `:has()` as if it were
	// spec-compliant support, which is fine because use of `:has()` in such
	// environments will fail in the qSA path and fall back to jQuery traversal
	// anyway.
	support.cssHas = assert( function() {
		try {
			document.querySelector( ":has(*,:jqfake)" );
			return false;
		} catch ( _ ) {
			return true;
		}
	} );

	// ID filter and find
	if ( support.getById ) {
		Expr.filter.ID = function( id ) {
			var attrId = id.replace( runescape, funescape );
			return function( elem ) {
				return elem.getAttribute( "id" ) === attrId;
			};
		};
		Expr.find.ID = function( id, context ) {
			if ( typeof context.getElementById !== "undefined" && documentIsHTML ) {
				var elem = context.getElementById( id );
				return elem ? [ elem ] : [];
			}
		};
	} else {
		Expr.filter.ID =  function( id ) {
			var attrId = id.replace( runescape, funescape );
			return function( elem ) {
				var node = typeof elem.getAttributeNode !== "undefined" &&
					elem.getAttributeNode( "id" );
				return node && node.value === attrId;
			};
		};

		// Support: IE 6 - 7 only
		// getElementById is not reliable as a find shortcut
		Expr.find.ID = function( id, context ) {
			if ( typeof context.getElementById !== "undefined" && documentIsHTML ) {
				var node, i, elems,
					elem = context.getElementById( id );

				if ( elem ) {

					// Verify the id attribute
					node = elem.getAttributeNode( "id" );
					if ( node && node.value === id ) {
						return [ elem ];
					}

					// Fall back on getElementsByName
					elems = context.getElementsByName( id );
					i = 0;
					while ( ( elem = elems[ i++ ] ) ) {
						node = elem.getAttributeNode( "id" );
						if ( node && node.value === id ) {
							return [ elem ];
						}
					}
				}

				return [];
			}
		};
	}

	// Tag
	Expr.find.TAG = function( tag, context ) {
		if ( typeof context.getElementsByTagName !== "undefined" ) {
			return context.getElementsByTagName( tag );

		// DocumentFragment nodes don't have gEBTN
		} else {
			return context.querySelectorAll( tag );
		}
	};

	// Class
	Expr.find.CLASS = function( className, context ) {
		if ( typeof context.getElementsByClassName !== "undefined" && documentIsHTML ) {
			return context.getElementsByClassName( className );
		}
	};

	/* QSA/matchesSelector
	---------------------------------------------------------------------- */

	// QSA and matchesSelector support

	rbuggyQSA = [];

	// Build QSA regex
	// Regex strategy adopted from Diego Perini
	assert( function( el ) {

		var input;

		documentElement.appendChild( el ).innerHTML =
			"<a id='" + expando + "' href='' disabled='disabled'></a>" +
			"<select id='" + expando + "-\r\\' disabled='disabled'>" +
			"<option selected=''></option></select>";

		// Support: iOS <=7 - 8 only
		// Boolean attributes and "value" are not treated correctly in some XML documents
		if ( !el.querySelectorAll( "[selected]" ).length ) {
			rbuggyQSA.push( "\\[" + whitespace + "*(?:value|" + booleans + ")" );
		}

		// Support: iOS <=7 - 8 only
		if ( !el.querySelectorAll( "[id~=" + expando + "-]" ).length ) {
			rbuggyQSA.push( "~=" );
		}

		// Support: iOS 8 only
		// https://bugs.webkit.org/show_bug.cgi?id=136851
		// In-page `selector#id sibling-combinator selector` fails
		if ( !el.querySelectorAll( "a#" + expando + "+*" ).length ) {
			rbuggyQSA.push( ".#.+[+~]" );
		}

		// Support: Chrome <=105+, Firefox <=104+, Safari <=15.4+
		// In some of the document kinds, these selectors wouldn't work natively.
		// This is probably OK but for backwards compatibility we want to maintain
		// handling them through jQuery traversal in jQuery 3.x.
		if ( !el.querySelectorAll( ":checked" ).length ) {
			rbuggyQSA.push( ":checked" );
		}

		// Support: Windows 8 Native Apps
		// The type and name attributes are restricted during .innerHTML assignment
		input = document.createElement( "input" );
		input.setAttribute( "type", "hidden" );
		el.appendChild( input ).setAttribute( "name", "D" );

		// Support: IE 9 - 11+
		// IE's :disabled selector does not pick up the children of disabled fieldsets
		// Support: Chrome <=105+, Firefox <=104+, Safari <=15.4+
		// In some of the document kinds, these selectors wouldn't work natively.
		// This is probably OK but for backwards compatibility we want to maintain
		// handling them through jQuery traversal in jQuery 3.x.
		documentElement.appendChild( el ).disabled = true;
		if ( el.querySelectorAll( ":disabled" ).length !== 2 ) {
			rbuggyQSA.push( ":enabled", ":disabled" );
		}

		// Support: IE 11+, Edge 15 - 18+
		// IE 11/Edge don't find elements on a `[name='']` query in some cases.
		// Adding a temporary attribute to the document before the selection works
		// around the issue.
		// Interestingly, IE 10 & older don't seem to have the issue.
		input = document.createElement( "input" );
		input.setAttribute( "name", "" );
		el.appendChild( input );
		if ( !el.querySelectorAll( "[name='']" ).length ) {
			rbuggyQSA.push( "\\[" + whitespace + "*name" + whitespace + "*=" +
				whitespace + "*(?:''|\"\")" );
		}
	} );

	if ( !support.cssHas ) {

		// Support: Chrome 105 - 110+, Safari 15.4 - 16.3+
		// Our regular `try-catch` mechanism fails to detect natively-unsupported
		// pseudo-classes inside `:has()` (such as `:has(:contains("Foo"))`)
		// in browsers that parse the `:has()` argument as a forgiving selector list.
		// https://drafts.csswg.org/selectors/#relational now requires the argument
		// to be parsed unforgivingly, but browsers have not yet fully adjusted.
		rbuggyQSA.push( ":has" );
	}

	rbuggyQSA = rbuggyQSA.length && new RegExp( rbuggyQSA.join( "|" ) );

	/* Sorting
	---------------------------------------------------------------------- */

	// Document order sorting
	sortOrder = function( a, b ) {

		// Flag for duplicate removal
		// Support: IE 11+, Edge 17 - 18+
		// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
		// two documents; shallow comparisons work.
		// eslint-disable-next-line eqeqeq
		if ( a == b ) {
			hasDuplicate = true;
			return 0;
		}

		// Sort on method existence if only one input has compareDocumentPosition
		var compare = !a.compareDocumentPosition - !b.compareDocumentPosition;
		if ( compare ) {
			return compare;
		}

		// Calculate position if both inputs belong to the same document
		// Support: IE 11+, Edge 17 - 18+
		// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
		// two documents; shallow comparisons work.
		// eslint-disable-next-line eqeqeq
		compare = ( a.ownerDocument || a ) == ( b.ownerDocument || b ) ?
			a.compareDocumentPosition( b ) :

			// Otherwise we know they are disconnected
			1;

		// Disconnected nodes
		if ( compare & 1 ||
			( !support.sortDetached && b.compareDocumentPosition( a ) === compare ) ) {

			// Choose the first element that is related to our preferred document
			// Support: IE 11+, Edge 17 - 18+
			// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
			// two documents; shallow comparisons work.
			// eslint-disable-next-line eqeqeq
			if ( a == document || a.ownerDocument == preferredDoc &&
				find.contains( preferredDoc, a ) ) {
				return -1;
			}

			// Support: IE 11+, Edge 17 - 18+
			// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
			// two documents; shallow comparisons work.
			// eslint-disable-next-line eqeqeq
			if ( b == document || b.ownerDocument == preferredDoc &&
				find.contains( preferredDoc, b ) ) {
				return 1;
			}

			// Maintain original order
			return sortInput ?
				( indexOf.call( sortInput, a ) - indexOf.call( sortInput, b ) ) :
				0;
		}

		return compare & 4 ? -1 : 1;
	};

	return document;
}

find.matches = function( expr, elements ) {
	return find( expr, null, null, elements );
};

find.matchesSelector = function( elem, expr ) {
	setDocument( elem );

	if ( documentIsHTML &&
		!nonnativeSelectorCache[ expr + " " ] &&
		( !rbuggyQSA || !rbuggyQSA.test( expr ) ) ) {

		try {
			var ret = matches.call( elem, expr );

			// IE 9's matchesSelector returns false on disconnected nodes
			if ( ret || support.disconnectedMatch ||

					// As well, disconnected nodes are said to be in a document
					// fragment in IE 9
					elem.document && elem.document.nodeType !== 11 ) {
				return ret;
			}
		} catch ( _ ) {
			nonnativeSelectorCache( expr, true );
		}
	}

	return find( expr, document, null, [ elem ] ).length > 0;
};

find.contains = function( context, elem ) {

	// Set document vars if needed
	// Support: IE 11+, Edge 17 - 18+
	// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
	// two documents; shallow comparisons work.
	// eslint-disable-next-line eqeqeq
	if ( ( context.ownerDocument || context ) != document ) {
		setDocument( context );
	}
	return jQuery.contains( context, elem );
};


find.attr = function( elem, name ) {

	// Set document vars if needed
	// Support: IE 11+, Edge 17 - 18+
	// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
	// two documents; shallow comparisons work.
	// eslint-disable-next-line eqeqeq
	if ( ( elem.ownerDocument || elem ) != document ) {
		setDocument( elem );
	}

	var fn = Expr.attrHandle[ name.toLowerCase() ],

		// Don't get fooled by Object.prototype properties (see trac-13807)
		val = fn && hasOwn.call( Expr.attrHandle, name.toLowerCase() ) ?
			fn( elem, name, !documentIsHTML ) :
			undefined;

	if ( val !== undefined ) {
		return val;
	}

	return elem.getAttribute( name );
};

find.error = function( msg ) {
	throw new Error( "Syntax error, unrecognized expression: " + msg );
};

/**
 * Document sorting and removing duplicates
 * @param {ArrayLike} results
 */
jQuery.uniqueSort = function( results ) {
	var elem,
		duplicates = [],
		j = 0,
		i = 0;

	// Unless we *know* we can detect duplicates, assume their presence
	//
	// Support: Android <=4.0+
	// Testing for detecting duplicates is unpredictable so instead assume we can't
	// depend on duplicate detection in all browsers without a stable sort.
	hasDuplicate = !support.sortStable;
	sortInput = !support.sortStable && slice.call( results, 0 );
	sort.call( results, sortOrder );

	if ( hasDuplicate ) {
		while ( ( elem = results[ i++ ] ) ) {
			if ( elem === results[ i ] ) {
				j = duplicates.push( i );
			}
		}
		while ( j-- ) {
			splice.call( results, duplicates[ j ], 1 );
		}
	}

	// Clear input after sorting to release objects
	// See https://github.com/jquery/sizzle/pull/225
	sortInput = null;

	return results;
};

jQuery.fn.uniqueSort = function() {
	return this.pushStack( jQuery.uniqueSort( slice.apply( this ) ) );
};

Expr = jQuery.expr = {

	// Can be adjusted by the user
	cacheLength: 50,

	createPseudo: markFunction,

	match: matchExpr,

	attrHandle: {},

	find: {},

	relative: {
		">": { dir: "parentNode", first: true },
		" ": { dir: "parentNode" },
		"+": { dir: "previousSibling", first: true },
		"~": { dir: "previousSibling" }
	},

	preFilter: {
		ATTR: function( match ) {
			match[ 1 ] = match[ 1 ].replace( runescape, funescape );

			// Move the given value to match[3] whether quoted or unquoted
			match[ 3 ] = ( match[ 3 ] || match[ 4 ] || match[ 5 ] || "" )
				.replace( runescape, funescape );

			if ( match[ 2 ] === "~=" ) {
				match[ 3 ] = " " + match[ 3 ] + " ";
			}

			return match.slice( 0, 4 );
		},

		CHILD: function( match ) {

			/* matches from matchExpr["CHILD"]
				1 type (only|nth|...)
				2 what (child|of-type)
				3 argument (even|odd|\d*|\d*n([+-]\d+)?|...)
				4 xn-component of xn+y argument ([+-]?\d*n|)
				5 sign of xn-component
				6 x of xn-component
				7 sign of y-component
				8 y of y-component
			*/
			match[ 1 ] = match[ 1 ].toLowerCase();

			if ( match[ 1 ].slice( 0, 3 ) === "nth" ) {

				// nth-* requires argument
				if ( !match[ 3 ] ) {
					find.error( match[ 0 ] );
				}

				// numeric x and y parameters for Expr.filter.CHILD
				// remember that false/true cast respectively to 0/1
				match[ 4 ] = +( match[ 4 ] ?
					match[ 5 ] + ( match[ 6 ] || 1 ) :
					2 * ( match[ 3 ] === "even" || match[ 3 ] === "odd" )
				);
				match[ 5 ] = +( ( match[ 7 ] + match[ 8 ] ) || match[ 3 ] === "odd" );

			// other types prohibit arguments
			} else if ( match[ 3 ] ) {
				find.error( match[ 0 ] );
			}

			return match;
		},

		PSEUDO: function( match ) {
			var excess,
				unquoted = !match[ 6 ] && match[ 2 ];

			if ( matchExpr.CHILD.test( match[ 0 ] ) ) {
				return null;
			}

			// Accept quoted arguments as-is
			if ( match[ 3 ] ) {
				match[ 2 ] = match[ 4 ] || match[ 5 ] || "";

			// Strip excess characters from unquoted arguments
			} else if ( unquoted && rpseudo.test( unquoted ) &&

				// Get excess from tokenize (recursively)
				( excess = tokenize( unquoted, true ) ) &&

				// advance to the next closing parenthesis
				( excess = unquoted.indexOf( ")", unquoted.length - excess ) - unquoted.length ) ) {

				// excess is a negative index
				match[ 0 ] = match[ 0 ].slice( 0, excess );
				match[ 2 ] = unquoted.slice( 0, excess );
			}

			// Return only captures needed by the pseudo filter method (type and argument)
			return match.slice( 0, 3 );
		}
	},

	filter: {

		TAG: function( nodeNameSelector ) {
			var expectedNodeName = nodeNameSelector.replace( runescape, funescape ).toLowerCase();
			return nodeNameSelector === "*" ?
				function() {
					return true;
				} :
				function( elem ) {
					return nodeName( elem, expectedNodeName );
				};
		},

		CLASS: function( className ) {
			var pattern = classCache[ className + " " ];

			return pattern ||
				( pattern = new RegExp( "(^|" + whitespace + ")" + className +
					"(" + whitespace + "|$)" ) ) &&
				classCache( className, function( elem ) {
					return pattern.test(
						typeof elem.className === "string" && elem.className ||
							typeof elem.getAttribute !== "undefined" &&
								elem.getAttribute( "class" ) ||
							""
					);
				} );
		},

		ATTR: function( name, operator, check ) {
			return function( elem ) {
				var result = find.attr( elem, name );

				if ( result == null ) {
					return operator === "!=";
				}
				if ( !operator ) {
					return true;
				}

				result += "";

				if ( operator === "=" ) {
					return result === check;
				}
				if ( operator === "!=" ) {
					return result !== check;
				}
				if ( operator === "^=" ) {
					return check && result.indexOf( check ) === 0;
				}
				if ( operator === "*=" ) {
					return check && result.indexOf( check ) > -1;
				}
				if ( operator === "$=" ) {
					return check && result.slice( -check.length ) === check;
				}
				if ( operator === "~=" ) {
					return ( " " + result.replace( rwhitespace, " " ) + " " )
						.indexOf( check ) > -1;
				}
				if ( operator === "|=" ) {
					return result === check || result.slice( 0, check.length + 1 ) === check + "-";
				}

				return false;
			};
		},

		CHILD: function( type, what, _argument, first, last ) {
			var simple = type.slice( 0, 3 ) !== "nth",
				forward = type.slice( -4 ) !== "last",
				ofType = what === "of-type";

			return first === 1 && last === 0 ?

				// Shortcut for :nth-*(n)
				function( elem ) {
					return !!elem.parentNode;
				} :

				function( elem, _context, xml ) {
					var cache, outerCache, node, nodeIndex, start,
						dir = simple !== forward ? "nextSibling" : "previousSibling",
						parent = elem.parentNode,
						name = ofType && elem.nodeName.toLowerCase(),
						useCache = !xml && !ofType,
						diff = false;

					if ( parent ) {

						// :(first|last|only)-(child|of-type)
						if ( simple ) {
							while ( dir ) {
								node = elem;
								while ( ( node = node[ dir ] ) ) {
									if ( ofType ?
										nodeName( node, name ) :
										node.nodeType === 1 ) {

										return false;
									}
								}

								// Reverse direction for :only-* (if we haven't yet done so)
								start = dir = type === "only" && !start && "nextSibling";
							}
							return true;
						}

						start = [ forward ? parent.firstChild : parent.lastChild ];

						// non-xml :nth-child(...) stores cache data on `parent`
						if ( forward && useCache ) {

							// Seek `elem` from a previously-cached index
							outerCache = parent[ expando ] || ( parent[ expando ] = {} );
							cache = outerCache[ type ] || [];
							nodeIndex = cache[ 0 ] === dirruns && cache[ 1 ];
							diff = nodeIndex && cache[ 2 ];
							node = nodeIndex && parent.childNodes[ nodeIndex ];

							while ( ( node = ++nodeIndex && node && node[ dir ] ||

								// Fallback to seeking `elem` from the start
								( diff = nodeIndex = 0 ) || start.pop() ) ) {

								// When found, cache indexes on `parent` and break
								if ( node.nodeType === 1 && ++diff && node === elem ) {
									outerCache[ type ] = [ dirruns, nodeIndex, diff ];
									break;
								}
							}

						} else {

							// Use previously-cached element index if available
							if ( useCache ) {
								outerCache = elem[ expando ] || ( elem[ expando ] = {} );
								cache = outerCache[ type ] || [];
								nodeIndex = cache[ 0 ] === dirruns && cache[ 1 ];
								diff = nodeIndex;
							}

							// xml :nth-child(...)
							// or :nth-last-child(...) or :nth(-last)?-of-type(...)
							if ( diff === false ) {

								// Use the same loop as above to seek `elem` from the start
								while ( ( node = ++nodeIndex && node && node[ dir ] ||
									( diff = nodeIndex = 0 ) || start.pop() ) ) {

									if ( ( ofType ?
										nodeName( node, name ) :
										node.nodeType === 1 ) &&
										++diff ) {

										// Cache the index of each encountered element
										if ( useCache ) {
											outerCache = node[ expando ] ||
												( node[ expando ] = {} );
											outerCache[ type ] = [ dirruns, diff ];
										}

										if ( node === elem ) {
											break;
										}
									}
								}
							}
						}

						// Incorporate the offset, then check against cycle size
						diff -= last;
						return diff === first || ( diff % first === 0 && diff / first >= 0 );
					}
				};
		},

		PSEUDO: function( pseudo, argument ) {

			// pseudo-class names are case-insensitive
			// https://www.w3.org/TR/selectors/#pseudo-classes
			// Prioritize by case sensitivity in case custom pseudos are added with uppercase letters
			// Remember that setFilters inherits from pseudos
			var args,
				fn = Expr.pseudos[ pseudo ] || Expr.setFilters[ pseudo.toLowerCase() ] ||
					find.error( "unsupported pseudo: " + pseudo );

			// The user may use createPseudo to indicate that
			// arguments are needed to create the filter function
			// just as jQuery does
			if ( fn[ expando ] ) {
				return fn( argument );
			}

			// But maintain support for old signatures
			if ( fn.length > 1 ) {
				args = [ pseudo, pseudo, "", argument ];
				return Expr.setFilters.hasOwnProperty( pseudo.toLowerCase() ) ?
					markFunction( function( seed, matches ) {
						var idx,
							matched = fn( seed, argument ),
							i = matched.length;
						while ( i-- ) {
							idx = indexOf.call( seed, matched[ i ] );
							seed[ idx ] = !( matches[ idx ] = matched[ i ] );
						}
					} ) :
					function( elem ) {
						return fn( elem, 0, args );
					};
			}

			return fn;
		}
	},

	pseudos: {

		// Potentially complex pseudos
		not: markFunction( function( selector ) {

			// Trim the selector passed to compile
			// to avoid treating leading and trailing
			// spaces as combinators
			var input = [],
				results = [],
				matcher = compile( selector.replace( rtrimCSS, "$1" ) );

			return matcher[ expando ] ?
				markFunction( function( seed, matches, _context, xml ) {
					var elem,
						unmatched = matcher( seed, null, xml, [] ),
						i = seed.length;

					// Match elements unmatched by `matcher`
					while ( i-- ) {
						if ( ( elem = unmatched[ i ] ) ) {
							seed[ i ] = !( matches[ i ] = elem );
						}
					}
				} ) :
				function( elem, _context, xml ) {
					input[ 0 ] = elem;
					matcher( input, null, xml, results );

					// Don't keep the element
					// (see https://github.com/jquery/sizzle/issues/299)
					input[ 0 ] = null;
					return !results.pop();
				};
		} ),

		has: markFunction( function( selector ) {
			return function( elem ) {
				return find( selector, elem ).length > 0;
			};
		} ),

		contains: markFunction( function( text ) {
			text = text.replace( runescape, funescape );
			return function( elem ) {
				return ( elem.textContent || jQuery.text( elem ) ).indexOf( text ) > -1;
			};
		} ),

		// "Whether an element is represented by a :lang() selector
		// is based solely on the element's language value
		// being equal to the identifier C,
		// or beginning with the identifier C immediately followed by "-".
		// The matching of C against the element's language value is performed case-insensitively.
		// The identifier C does not have to be a valid language name."
		// https://www.w3.org/TR/selectors/#lang-pseudo
		lang: markFunction( function( lang ) {

			// lang value must be a valid identifier
			if ( !ridentifier.test( lang || "" ) ) {
				find.error( "unsupported lang: " + lang );
			}
			lang = lang.replace( runescape, funescape ).toLowerCase();
			return function( elem ) {
				var elemLang;
				do {
					if ( ( elemLang = documentIsHTML ?
						elem.lang :
						elem.getAttribute( "xml:lang" ) || elem.getAttribute( "lang" ) ) ) {

						elemLang = elemLang.toLowerCase();
						return elemLang === lang || elemLang.indexOf( lang + "-" ) === 0;
					}
				} while ( ( elem = elem.parentNode ) && elem.nodeType === 1 );
				return false;
			};
		} ),

		// Miscellaneous
		target: function( elem ) {
			var hash = window.location && window.location.hash;
			return hash && hash.slice( 1 ) === elem.id;
		},

		root: function( elem ) {
			return elem === documentElement;
		},

		focus: function( elem ) {
			return elem === safeActiveElement() &&
				document.hasFocus() &&
				!!( elem.type || elem.href || ~elem.tabIndex );
		},

		// Boolean properties
		enabled: createDisabledPseudo( false ),
		disabled: createDisabledPseudo( true ),

		checked: function( elem ) {

			// In CSS3, :checked should return both checked and selected elements
			// https://www.w3.org/TR/2011/REC-css3-selectors-20110929/#checked
			return ( nodeName( elem, "input" ) && !!elem.checked ) ||
				( nodeName( elem, "option" ) && !!elem.selected );
		},

		selected: function( elem ) {

			// Support: IE <=11+
			// Accessing the selectedIndex property
			// forces the browser to treat the default option as
			// selected when in an optgroup.
			if ( elem.parentNode ) {
				// eslint-disable-next-line no-unused-expressions
				elem.parentNode.selectedIndex;
			}

			return elem.selected === true;
		},

		// Contents
		empty: function( elem ) {

			// https://www.w3.org/TR/selectors/#empty-pseudo
			// :empty is negated by element (1) or content nodes (text: 3; cdata: 4; entity ref: 5),
			//   but not by others (comment: 8; processing instruction: 7; etc.)
			// nodeType < 6 works because attributes (2) do not appear as children
			for ( elem = elem.firstChild; elem; elem = elem.nextSibling ) {
				if ( elem.nodeType < 6 ) {
					return false;
				}
			}
			return true;
		},

		parent: function( elem ) {
			return !Expr.pseudos.empty( elem );
		},

		// Element/input types
		header: function( elem ) {
			return rheader.test( elem.nodeName );
		},

		input: function( elem ) {
			return rinputs.test( elem.nodeName );
		},

		button: function( elem ) {
			return nodeName( elem, "input" ) && elem.type === "button" ||
				nodeName( elem, "button" );
		},

		text: function( elem ) {
			var attr;
			return nodeName( elem, "input" ) && elem.type === "text" &&

				// Support: IE <10 only
				// New HTML5 attribute values (e.g., "search") appear
				// with elem.type === "text"
				( ( attr = elem.getAttribute( "type" ) ) == null ||
					attr.toLowerCase() === "text" );
		},

		// Position-in-collection
		first: createPositionalPseudo( function() {
			return [ 0 ];
		} ),

		last: createPositionalPseudo( function( _matchIndexes, length ) {
			return [ length - 1 ];
		} ),

		eq: createPositionalPseudo( function( _matchIndexes, length, argument ) {
			return [ argument < 0 ? argument + length : argument ];
		} ),

		even: createPositionalPseudo( function( matchIndexes, length ) {
			var i = 0;
			for ( ; i < length; i += 2 ) {
				matchIndexes.push( i );
			}
			return matchIndexes;
		} ),

		odd: createPositionalPseudo( function( matchIndexes, length ) {
			var i = 1;
			for ( ; i < length; i += 2 ) {
				matchIndexes.push( i );
			}
			return matchIndexes;
		} ),

		lt: createPositionalPseudo( function( matchIndexes, length, argument ) {
			var i;

			if ( argument < 0 ) {
				i = argument + length;
			} else if ( argument > length ) {
				i = length;
			} else {
				i = argument;
			}

			for ( ; --i >= 0; ) {
				matchIndexes.push( i );
			}
			return matchIndexes;
		} ),

		gt: createPositionalPseudo( function( matchIndexes, length, argument ) {
			var i = argument < 0 ? argument + length : argument;
			for ( ; ++i < length; ) {
				matchIndexes.push( i );
			}
			return matchIndexes;
		} )
	}
};

Expr.pseudos.nth = Expr.pseudos.eq;

// Add button/input type pseudos
for ( i in { radio: true, checkbox: true, file: true, password: true, image: true } ) {
	Expr.pseudos[ i ] = createInputPseudo( i );
}
for ( i in { submit: true, reset: true } ) {
	Expr.pseudos[ i ] = createButtonPseudo( i );
}

// Easy API for creating new setFilters
function setFilters() {}
setFilters.prototype = Expr.pseudos;
Expr.setFilters = new setFilters();

function tokenize( selector, parseOnly ) {
	var matched, match, tokens, type,
		soFar, groups, preFilters,
		cached = tokenCache[ selector + " " ];

	if ( cached ) {
		return parseOnly ? 0 : cached.slice( 0 );
	}

	soFar = selector;
	groups = [];
	preFilters = Expr.preFilter;

	while ( soFar ) {

		// Comma and first run
		if ( !matched || ( match = rcomma.exec( soFar ) ) ) {
			if ( match ) {

				// Don't consume trailing commas as valid
				soFar = soFar.slice( match[ 0 ].length ) || soFar;
			}
			groups.push( ( tokens = [] ) );
		}

		matched = false;

		// Combinators
		if ( ( match = rleadingCombinator.exec( soFar ) ) ) {
			matched = match.shift();
			tokens.push( {
				value: matched,

				// Cast descendant combinators to space
				type: match[ 0 ].replace( rtrimCSS, " " )
			} );
			soFar = soFar.slice( matched.length );
		}

		// Filters
		for ( type in Expr.filter ) {
			if ( ( match = matchExpr[ type ].exec( soFar ) ) && ( !preFilters[ type ] ||
				( match = preFilters[ type ]( match ) ) ) ) {
				matched = match.shift();
				tokens.push( {
					value: matched,
					type: type,
					matches: match
				} );
				soFar = soFar.slice( matched.length );
			}
		}

		if ( !matched ) {
			break;
		}
	}

	// Return the length of the invalid excess
	// if we're just parsing
	// Otherwise, throw an error or return tokens
	if ( parseOnly ) {
		return soFar.length;
	}

	return soFar ?
		find.error( selector ) :

		// Cache the tokens
		tokenCache( selector, groups ).slice( 0 );
}

function toSelector( tokens ) {
	var i = 0,
		len = tokens.length,
		selector = "";
	for ( ; i < len; i++ ) {
		selector += tokens[ i ].value;
	}
	return selector;
}

function addCombinator( matcher, combinator, base ) {
	var dir = combinator.dir,
		skip = combinator.next,
		key = skip || dir,
		checkNonElements = base && key === "parentNode",
		doneName = done++;

	return combinator.first ?

		// Check against closest ancestor/preceding element
		function( elem, context, xml ) {
			while ( ( elem = elem[ dir ] ) ) {
				if ( elem.nodeType === 1 || checkNonElements ) {
					return matcher( elem, context, xml );
				}
			}
			return false;
		} :

		// Check against all ancestor/preceding elements
		function( elem, context, xml ) {
			var oldCache, outerCache,
				newCache = [ dirruns, doneName ];

			// We can't set arbitrary data on XML nodes, so they don't benefit from combinator caching
			if ( xml ) {
				while ( ( elem = elem[ dir ] ) ) {
					if ( elem.nodeType === 1 || checkNonElements ) {
						if ( matcher( elem, context, xml ) ) {
							return true;
						}
					}
				}
			} else {
				while ( ( elem = elem[ dir ] ) ) {
					if ( elem.nodeType === 1 || checkNonElements ) {
						outerCache = elem[ expando ] || ( elem[ expando ] = {} );

						if ( skip && nodeName( elem, skip ) ) {
							elem = elem[ dir ] || elem;
						} else if ( ( oldCache = outerCache[ key ] ) &&
							oldCache[ 0 ] === dirruns && oldCache[ 1 ] === doneName ) {

							// Assign to newCache so results back-propagate to previous elements
							return ( newCache[ 2 ] = oldCache[ 2 ] );
						} else {

							// Reuse newcache so results back-propagate to previous elements
							outerCache[ key ] = newCache;

							// A match means we're done; a fail means we have to keep checking
							if ( ( newCache[ 2 ] = matcher( elem, context, xml ) ) ) {
								return true;
							}
						}
					}
				}
			}
			return false;
		};
}

function elementMatcher( matchers ) {
	return matchers.length > 1 ?
		function( elem, context, xml ) {
			var i = matchers.length;
			while ( i-- ) {
				if ( !matchers[ i ]( elem, context, xml ) ) {
					return false;
				}
			}
			return true;
		} :
		matchers[ 0 ];
}

function multipleContexts( selector, contexts, results ) {
	var i = 0,
		len = contexts.length;
	for ( ; i < len; i++ ) {
		find( selector, contexts[ i ], results );
	}
	return results;
}

function condense( unmatched, map, filter, context, xml ) {
	var elem,
		newUnmatched = [],
		i = 0,
		len = unmatched.length,
		mapped = map != null;

	for ( ; i < len; i++ ) {
		if ( ( elem = unmatched[ i ] ) ) {
			if ( !filter || filter( elem, context, xml ) ) {
				newUnmatched.push( elem );
				if ( mapped ) {
					map.push( i );
				}
			}
		}
	}

	return newUnmatched;
}

function setMatcher( preFilter, selector, matcher, postFilter, postFinder, postSelector ) {
	if ( postFilter && !postFilter[ expando ] ) {
		postFilter = setMatcher( postFilter );
	}
	if ( postFinder && !postFinder[ expando ] ) {
		postFinder = setMatcher( postFinder, postSelector );
	}
	return markFunction( function( seed, results, context, xml ) {
		var temp, i, elem, matcherOut,
			preMap = [],
			postMap = [],
			preexisting = results.length,

			// Get initial elements from seed or context
			elems = seed ||
				multipleContexts( selector || "*",
					context.nodeType ? [ context ] : context, [] ),

			// Prefilter to get matcher input, preserving a map for seed-results synchronization
			matcherIn = preFilter && ( seed || !selector ) ?
				condense( elems, preMap, preFilter, context, xml ) :
				elems;

		if ( matcher ) {

			// If we have a postFinder, or filtered seed, or non-seed postFilter
			// or preexisting results,
			matcherOut = postFinder || ( seed ? preFilter : preexisting || postFilter ) ?

				// ...intermediate processing is necessary
				[] :

				// ...otherwise use results directly
				results;

			// Find primary matches
			matcher( matcherIn, matcherOut, context, xml );
		} else {
			matcherOut = matcherIn;
		}

		// Apply postFilter
		if ( postFilter ) {
			temp = condense( matcherOut, postMap );
			postFilter( temp, [], context, xml );

			// Un-match failing elements by moving them back to matcherIn
			i = temp.length;
			while ( i-- ) {
				if ( ( elem = temp[ i ] ) ) {
					matcherOut[ postMap[ i ] ] = !( matcherIn[ postMap[ i ] ] = elem );
				}
			}
		}

		if ( seed ) {
			if ( postFinder || preFilter ) {
				if ( postFinder ) {

					// Get the final matcherOut by condensing this intermediate into postFinder contexts
					temp = [];
					i = matcherOut.length;
					while ( i-- ) {
						if ( ( elem = matcherOut[ i ] ) ) {

							// Restore matcherIn since elem is not yet a final match
							temp.push( ( matcherIn[ i ] = elem ) );
						}
					}
					postFinder( null, ( matcherOut = [] ), temp, xml );
				}

				// Move matched elements from seed to results to keep them synchronized
				i = matcherOut.length;
				while ( i-- ) {
					if ( ( elem = matcherOut[ i ] ) &&
						( temp = postFinder ? indexOf.call( seed, elem ) : preMap[ i ] ) > -1 ) {

						seed[ temp ] = !( results[ temp ] = elem );
					}
				}
			}

		// Add elements to results, through postFinder if defined
		} else {
			matcherOut = condense(
				matcherOut === results ?
					matcherOut.splice( preexisting, matcherOut.length ) :
					matcherOut
			);
			if ( postFinder ) {
				postFinder( null, results, matcherOut, xml );
			} else {
				push.apply( results, matcherOut );
			}
		}
	} );
}

function matcherFromTokens( tokens ) {
	var checkContext, matcher, j,
		len = tokens.length,
		leadingRelative = Expr.relative[ tokens[ 0 ].type ],
		implicitRelative = leadingRelative || Expr.relative[ " " ],
		i = leadingRelative ? 1 : 0,

		// The foundational matcher ensures that elements are reachable from top-level context(s)
		matchContext = addCombinator( function( elem ) {
			return elem === checkContext;
		}, implicitRelative, true ),
		matchAnyContext = addCombinator( function( elem ) {
			return indexOf.call( checkContext, elem ) > -1;
		}, implicitRelative, true ),
		matchers = [ function( elem, context, xml ) {

			// Support: IE 11+, Edge 17 - 18+
			// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
			// two documents; shallow comparisons work.
			// eslint-disable-next-line eqeqeq
			var ret = ( !leadingRelative && ( xml || context != outermostContext ) ) || (
				( checkContext = context ).nodeType ?
					matchContext( elem, context, xml ) :
					matchAnyContext( elem, context, xml ) );

			// Avoid hanging onto element
			// (see https://github.com/jquery/sizzle/issues/299)
			checkContext = null;
			return ret;
		} ];

	for ( ; i < len; i++ ) {
		if ( ( matcher = Expr.relative[ tokens[ i ].type ] ) ) {
			matchers = [ addCombinator( elementMatcher( matchers ), matcher ) ];
		} else {
			matcher = Expr.filter[ tokens[ i ].type ].apply( null, tokens[ i ].matches );

			// Return special upon seeing a positional matcher
			if ( matcher[ expando ] ) {

				// Find the next relative operator (if any) for proper handling
				j = ++i;
				for ( ; j < len; j++ ) {
					if ( Expr.relative[ tokens[ j ].type ] ) {
						break;
					}
				}
				return setMatcher(
					i > 1 && elementMatcher( matchers ),
					i > 1 && toSelector(

						// If the preceding token was a descendant combinator, insert an implicit any-element `*`
						tokens.slice( 0, i - 1 )
							.concat( { value: tokens[ i - 2 ].type === " " ? "*" : "" } )
					).replace( rtrimCSS, "$1" ),
					matcher,
					i < j && matcherFromTokens( tokens.slice( i, j ) ),
					j < len && matcherFromTokens( ( tokens = tokens.slice( j ) ) ),
					j < len && toSelector( tokens )
				);
			}
			matchers.push( matcher );
		}
	}

	return elementMatcher( matchers );
}

function matcherFromGroupMatchers( elementMatchers, setMatchers ) {
	var bySet = setMatchers.length > 0,
		byElement = elementMatchers.length > 0,
		superMatcher = function( seed, context, xml, results, outermost ) {
			var elem, j, matcher,
				matchedCount = 0,
				i = "0",
				unmatched = seed && [],
				setMatched = [],
				contextBackup = outermostContext,

				// We must always have either seed elements or outermost context
				elems = seed || byElement && Expr.find.TAG( "*", outermost ),

				// Use integer dirruns iff this is the outermost matcher
				dirrunsUnique = ( dirruns += contextBackup == null ? 1 : Math.random() || 0.1 ),
				len = elems.length;

			if ( outermost ) {

				// Support: IE 11+, Edge 17 - 18+
				// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
				// two documents; shallow comparisons work.
				// eslint-disable-next-line eqeqeq
				outermostContext = context == document || context || outermost;
			}

			// Add elements passing elementMatchers directly to results
			// Support: iOS <=7 - 9 only
			// Tolerate NodeList properties (IE: "length"; Safari: <number>) matching
			// elements by id. (see trac-14142)
			for ( ; i !== len && ( elem = elems[ i ] ) != null; i++ ) {
				if ( byElement && elem ) {
					j = 0;

					// Support: IE 11+, Edge 17 - 18+
					// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
					// two documents; shallow comparisons work.
					// eslint-disable-next-line eqeqeq
					if ( !context && elem.ownerDocument != document ) {
						setDocument( elem );
						xml = !documentIsHTML;
					}
					while ( ( matcher = elementMatchers[ j++ ] ) ) {
						if ( matcher( elem, context || document, xml ) ) {
							push.call( results, elem );
							break;
						}
					}
					if ( outermost ) {
						dirruns = dirrunsUnique;
					}
				}

				// Track unmatched elements for set filters
				if ( bySet ) {

					// They will have gone through all possible matchers
					if ( ( elem = !matcher && elem ) ) {
						matchedCount--;
					}

					// Lengthen the array for every element, matched or not
					if ( seed ) {
						unmatched.push( elem );
					}
				}
			}

			// `i` is now the count of elements visited above, and adding it to `matchedCount`
			// makes the latter nonnegative.
			matchedCount += i;

			// Apply set filters to unmatched elements
			// NOTE: This can be skipped if there are no unmatched elements (i.e., `matchedCount`
			// equals `i`), unless we didn't visit _any_ elements in the above loop because we have
			// no element matchers and no seed.
			// Incrementing an initially-string "0" `i` allows `i` to remain a string only in that
			// case, which will result in a "00" `matchedCount` that differs from `i` but is also
			// numerically zero.
			if ( bySet && i !== matchedCount ) {
				j = 0;
				while ( ( matcher = setMatchers[ j++ ] ) ) {
					matcher( unmatched, setMatched, context, xml );
				}

				if ( seed ) {

					// Reintegrate element matches to eliminate the need for sorting
					if ( matchedCount > 0 ) {
						while ( i-- ) {
							if ( !( unmatched[ i ] || setMatched[ i ] ) ) {
								setMatched[ i ] = pop.call( results );
							}
						}
					}

					// Discard index placeholder values to get only actual matches
					setMatched = condense( setMatched );
				}

				// Add matches to results
				push.apply( results, setMatched );

				// Seedless set matches succeeding multiple successful matchers stipulate sorting
				if ( outermost && !seed && setMatched.length > 0 &&
					( matchedCount + setMatchers.length ) > 1 ) {

					jQuery.uniqueSort( results );
				}
			}

			// Override manipulation of globals by nested matchers
			if ( outermost ) {
				dirruns = dirrunsUnique;
				outermostContext = contextBackup;
			}

			return unmatched;
		};

	return bySet ?
		markFunction( superMatcher ) :
		superMatcher;
}

function compile( selector, match /* Internal Use Only */ ) {
	var i,
		setMatchers = [],
		elementMatchers = [],
		cached = compilerCache[ selector + " " ];

	if ( !cached ) {

		// Generate a function of recursive functions that can be used to check each element
		if ( !match ) {
			match = tokenize( selector );
		}
		i = match.length;
		while ( i-- ) {
			cached = matcherFromTokens( match[ i ] );
			if ( cached[ expando ] ) {
				setMatchers.push( cached );
			} else {
				elementMatchers.push( cached );
			}
		}

		// Cache the compiled function
		cached = compilerCache( selector,
			matcherFromGroupMatchers( elementMatchers, setMatchers ) );

		// Save selector and tokenization
		cached.selector = selector;
	}
	return cached;
}

/**
 * A low-level selection function that works with jQuery's compiled
 *  selector functions
 * @param {String|Function} selector A selector or a pre-compiled
 *  selector function built with jQuery selector compile
 * @param {Element} context
 * @param {Array} [results]
 * @param {Array} [seed] A set of elements to match against
 */
function select( selector, context, results, seed ) {
	var i, tokens, token, type, find,
		compiled = typeof selector === "function" && selector,
		match = !seed && tokenize( ( selector = compiled.selector || selector ) );

	results = results || [];

	// Try to minimize operations if there is only one selector in the list and no seed
	// (the latter of which guarantees us context)
	if ( match.length === 1 ) {

		// Reduce context if the leading compound selector is an ID
		tokens = match[ 0 ] = match[ 0 ].slice( 0 );
		if ( tokens.length > 2 && ( token = tokens[ 0 ] ).type === "ID" &&
				context.nodeType === 9 && documentIsHTML && Expr.relative[ tokens[ 1 ].type ] ) {

			context = ( Expr.find.ID(
				token.matches[ 0 ].replace( runescape, funescape ),
				context
			) || [] )[ 0 ];
			if ( !context ) {
				return results;

			// Precompiled matchers will still verify ancestry, so step up a level
			} else if ( compiled ) {
				context = context.parentNode;
			}

			selector = selector.slice( tokens.shift().value.length );
		}

		// Fetch a seed set for right-to-left matching
		i = matchExpr.needsContext.test( selector ) ? 0 : tokens.length;
		while ( i-- ) {
			token = tokens[ i ];

			// Abort if we hit a combinator
			if ( Expr.relative[ ( type = token.type ) ] ) {
				break;
			}
			if ( ( find = Expr.find[ type ] ) ) {

				// Search, expanding context for leading sibling combinators
				if ( ( seed = find(
					token.matches[ 0 ].replace( runescape, funescape ),
					rsibling.test( tokens[ 0 ].type ) &&
						testContext( context.parentNode ) || context
				) ) ) {

					// If seed is empty or no tokens remain, we can return early
					tokens.splice( i, 1 );
					selector = seed.length && toSelector( tokens );
					if ( !selector ) {
						push.apply( results, seed );
						return results;
					}

					break;
				}
			}
		}
	}

	// Compile and execute a filtering function if one is not provided
	// Provide `match` to avoid retokenization if we modified the selector above
	( compiled || compile( selector, match ) )(
		seed,
		context,
		!documentIsHTML,
		results,
		!context || rsibling.test( selector ) && testContext( context.parentNode ) || context
	);
	return results;
}

// One-time assignments

// Support: Android <=4.0 - 4.1+
// Sort stability
support.sortStable = expando.split( "" ).sort( sortOrder ).join( "" ) === expando;

// Initialize against the default document
setDocument();

// Support: Android <=4.0 - 4.1+
// Detached nodes confoundingly follow *each other*
support.sortDetached = assert( function( el ) {

	// Should return 1, but returns 4 (following)
	return el.compareDocumentPosition( document.createElement( "fieldset" ) ) & 1;
} );

jQuery.find = find;

// These have always been private, but they used to be documented as part of
// Sizzle so let's maintain them for now for backwards compatibility purposes.
find.compile = compile;
find.select = select;
find.setDocument = setDocument;
find.tokenize = tokenize;

find.escape = jQuery.escapeSelector;
find.getText = jQuery.text;
find.isXML = jQuery.isXMLDoc;
find.selectors = jQuery.expr;
find.support = jQuery.support;
find.uniqueSort = jQuery.uniqueSort;


} )();


var dir = function( elem, dir, until ) {
	var matched = [],
		truncate = until !== undefined;

	while ( ( elem = elem[ dir ] ) && elem.nodeType !== 9 ) {
		if ( elem.nodeType === 1 ) {
			if ( truncate && jQuery( elem ).is( until ) ) {
				break;
			}
			matched.push( elem );
		}
	}
	return matched;
};


var siblings = function( n, elem ) {
	var matched = [];

	for ( ; n; n = n.nextSibling ) {
		if ( n.nodeType === 1 && n !== elem ) {
			matched.push( n );
		}
	}

	return matched;
};


var rneedsContext = jQuery.expr.match.needsContext;

var rsingleTag = ( /^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i );



// Implement the identical functionality for filter and not
function winnow( elements, qualifier, not ) {
	if ( isFunction( qualifier ) ) {
		return jQuery.grep( elements, function( elem, i ) {
			return !!qualifier.call( elem, i, elem ) !== not;
		} );
	}

	// Single element
	if ( qualifier.nodeType ) {
		return jQuery.grep( elements, function( elem ) {
			return ( elem === qualifier ) !== not;
		} );
	}

	// Arraylike of elements (jQuery, arguments, Array)
	if ( typeof qualifier !== "string" ) {
		return jQuery.grep( elements, function( elem ) {
			return ( indexOf.call( qualifier, elem ) > -1 ) !== not;
		} );
	}

	// Filtered directly for both simple and complex selectors
	return jQuery.filter( qualifier, elements, not );
}

jQuery.filter = function( expr, elems, not ) {
	var elem = elems[ 0 ];

	if ( not ) {
		expr = ":not(" + expr + ")";
	}

	if ( elems.length === 1 && elem.nodeType === 1 ) {
		return jQuery.find.matchesSelector( elem, expr ) ? [ elem ] : [];
	}

	return jQuery.find.matches( expr, jQuery.grep( elems, function( elem ) {
		return elem.nodeType === 1;
	} ) );
};

jQuery.fn.extend( {
	find: function( selector ) {
		var i, ret,
			len = this.length,
			self = this;

		if ( typeof selector !== "string" ) {
			return this.pushStack( jQuery( selector ).filter( function() {
				for ( i = 0; i < len; i++ ) {
					if ( jQuery.contains( self[ i ], this ) ) {
						return true;
					}
				}
			} ) );
		}

		ret = this.pushStack( [] );

		for ( i = 0; i < len; i++ ) {
			jQuery.find( selector, self[ i ], ret );
		}

		return len > 1 ? jQuery.uniqueSort( ret ) : ret;
	},
	filter: function( selector ) {
		return this.pushStack( winnow( this, selector || [], false ) );
	},
	not: function( selector ) {
		return this.pushStack( winnow( this, selector || [], true ) );
	},
	is: function( selector ) {
		return !!winnow(
			this,

			// If this is a positional/relative selector, check membership in the returned set
			// so $("p:first").is("p:last") won't return true for a doc with two "p".
			typeof selector === "string" && rneedsContext.test( selector ) ?
				jQuery( selector ) :
				selector || [],
			false
		).length;
	}
} );


// Initialize a jQuery object


// A central reference to the root jQuery(document)
var rootjQuery,

	// A simple way to check for HTML strings
	// Prioritize #id over <tag> to avoid XSS via location.hash (trac-9521)
	// Strict HTML recognition (trac-11290: must start with <)
	// Shortcut simple #id case for speed
	rquickExpr = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/,

	init = jQuery.fn.init = function( selector, context, root ) {
		var match, elem;

		// HANDLE: $(""), $(null), $(undefined), $(false)
		if ( !selector ) {
			return this;
		}

		// Method init() accepts an alternate rootjQuery
		// so migrate can support jQuery.sub (gh-2101)
		root = root || rootjQuery;

		// Handle HTML strings
		if ( typeof selector === "string" ) {
			if ( selector[ 0 ] === "<" &&
				selector[ selector.length - 1 ] === ">" &&
				selector.length >= 3 ) {

				// Assume that strings that start and end with <> are HTML and skip the regex check
				match = [ null, selector, null ];

			} else {
				match = rquickExpr.exec( selector );
			}

			// Match html or make sure no context is specified for #id
			if ( match && ( match[ 1 ] || !context ) ) {

				// HANDLE: $(html) -> $(array)
				if ( match[ 1 ] ) {
					context = context instanceof jQuery ? context[ 0 ] : context;

					// Option to run scripts is true for back-compat
					// Intentionally let the error be thrown if parseHTML is not present
					jQuery.merge( this, jQuery.parseHTML(
						match[ 1 ],
						context && context.nodeType ? context.ownerDocument || context : document,
						true
					) );

					// HANDLE: $(html, props)
					if ( rsingleTag.test( match[ 1 ] ) && jQuery.isPlainObject( context ) ) {
						for ( match in context ) {

							// Properties of context are called as methods if possible
							if ( isFunction( this[ match ] ) ) {
								this[ match ]( context[ match ] );

							// ...and otherwise set as attributes
							} else {
								this.attr( match, context[ match ] );
							}
						}
					}

					return this;

				// HANDLE: $(#id)
				} else {
					elem = document.getElementById( match[ 2 ] );

					if ( elem ) {

						// Inject the element directly into the jQuery object
						this[ 0 ] = elem;
						this.length = 1;
					}
					return this;
				}

			// HANDLE: $(expr, $(...))
			} else if ( !context || context.jquery ) {
				return ( context || root ).find( selector );

			// HANDLE: $(expr, context)
			// (which is just equivalent to: $(context).find(expr)
			} else {
				return this.constructor( context ).find( selector );
			}

		// HANDLE: $(DOMElement)
		} else if ( selector.nodeType ) {
			this[ 0 ] = selector;
			this.length = 1;
			return this;

		// HANDLE: $(function)
		// Shortcut for document ready
		} else if ( isFunction( selector ) ) {
			return root.ready !== undefined ?
				root.ready( selector ) :

				// Execute immediately if ready is not present
				selector( jQuery );
		}

		return jQuery.makeArray( selector, this );
	};

// Give the init function the jQuery prototype for later instantiation
init.prototype = jQuery.fn;

// Initialize central reference
rootjQuery = jQuery( document );


var rparentsprev = /^(?:parents|prev(?:Until|All))/,

	// Methods guaranteed to produce a unique set when starting from a unique set
	guaranteedUnique = {
		children: true,
		contents: true,
		next: true,
		prev: true
	};

jQuery.fn.extend( {
	has: function( target ) {
		var targets = jQuery( target, this ),
			l = targets.length;

		return this.filter( function() {
			var i = 0;
			for ( ; i < l; i++ ) {
				if ( jQuery.contains( this, targets[ i ] ) ) {
					return true;
				}
			}
		} );
	},

	closest: function( selectors, context ) {
		var cur,
			i = 0,
			l = this.length,
			matched = [],
			targets = typeof selectors !== "string" && jQuery( selectors );

		// Positional selectors never match, since there's no _selection_ context
		if ( !rneedsContext.test( selectors ) ) {
			for ( ; i < l; i++ ) {
				for ( cur = this[ i ]; cur && cur !== context; cur = cur.parentNode ) {

					// Always skip document fragments
					if ( cur.nodeType < 11 && ( targets ?
						targets.index( cur ) > -1 :

						// Don't pass non-elements to jQuery#find
						cur.nodeType === 1 &&
							jQuery.find.matchesSelector( cur, selectors ) ) ) {

						matched.push( cur );
						break;
					}
				}
			}
		}

		return this.pushStack( matched.length > 1 ? jQuery.uniqueSort( matched ) : matched );
	},

	// Determine the position of an element within the set
	index: function( elem ) {

		// No argument, return index in parent
		if ( !elem ) {
			return ( this[ 0 ] && this[ 0 ].parentNode ) ? this.first().prevAll().length : -1;
		}

		// Index in selector
		if ( typeof elem === "string" ) {
			return indexOf.call( jQuery( elem ), this[ 0 ] );
		}

		// Locate the position of the desired element
		return indexOf.call( this,

			// If it receives a jQuery object, the first element is used
			elem.jquery ? elem[ 0 ] : elem
		);
	},

	add: function( selector, context ) {
		return this.pushStack(
			jQuery.uniqueSort(
				jQuery.merge( this.get(), jQuery( selector, context ) )
			)
		);
	},

	addBack: function( selector ) {
		return this.add( selector == null ?
			this.prevObject : this.prevObject.filter( selector )
		);
	}
} );

function sibling( cur, dir ) {
	while ( ( cur = cur[ dir ] ) && cur.nodeType !== 1 ) {}
	return cur;
}

jQuery.each( {
	parent: function( elem ) {
		var parent = elem.parentNode;
		return parent && parent.nodeType !== 11 ? parent : null;
	},
	parents: function( elem ) {
		return dir( elem, "parentNode" );
	},
	parentsUntil: function( elem, _i, until ) {
		return dir( elem, "parentNode", until );
	},
	next: function( elem ) {
		return sibling( elem, "nextSibling" );
	},
	prev: function( elem ) {
		return sibling( elem, "previousSibling" );
	},
	nextAll: function( elem ) {
		return dir( elem, "nextSibling" );
	},
	prevAll: function( elem ) {
		return dir( elem, "previousSibling" );
	},
	nextUntil: function( elem, _i, until ) {
		return dir( elem, "nextSibling", until );
	},
	prevUntil: function( elem, _i, until ) {
		return dir( elem, "previousSibling", until );
	},
	siblings: function( elem ) {
		return siblings( ( elem.parentNode || {} ).firstChild, elem );
	},
	children: function( elem ) {
		return siblings( elem.firstChild );
	},
	contents: function( elem ) {
		if ( elem.contentDocument != null &&

			// Support: IE 11+
			// <object> elements with no `data` attribute has an object
			// `contentDocument` with a `null` prototype.
			getProto( elem.contentDocument ) ) {

			return elem.contentDocument;
		}

		// Support: IE 9 - 11 only, iOS 7 only, Android Browser <=4.3 only
		// Treat the template element as a regular one in browsers that
		// don't support it.
		if ( nodeName( elem, "template" ) ) {
			elem = elem.content || elem;
		}

		return jQuery.merge( [], elem.childNodes );
	}
}, function( name, fn ) {
	jQuery.fn[ name ] = function( until, selector ) {
		var matched = jQuery.map( this, fn, until );

		if ( name.slice( -5 ) !== "Until" ) {
			selector = until;
		}

		if ( selector && typeof selector === "string" ) {
			matched = jQuery.filter( selector, matched );
		}

		if ( this.length > 1 ) {

			// Remove duplicates
			if ( !guaranteedUnique[ name ] ) {
				jQuery.uniqueSort( matched );
			}

			// Reverse order for parents* and prev-derivatives
			if ( rparentsprev.test( name ) ) {
				matched.reverse();
			}
		}

		return this.pushStack( matched );
	};
} );
var rnothtmlwhite = ( /[^\x20\t\r\n\f]+/g );



// Convert String-formatted options into Object-formatted ones
function createOptions( options ) {
	var object = {};
	jQuery.each( options.match( rnothtmlwhite ) || [], function( _, flag ) {
		object[ flag ] = true;
	} );
	return object;
}

/*
 * Create a callback list using the following parameters:
 *
 *	options: an optional list of space-separated options that will change how
 *			the callback list behaves or a more traditional option object
 *
 * By default a callback list will act like an event callback list and can be
 * "fired" multiple times.
 *
 * Possible options:
 *
 *	once:			will ensure the callback list can only be fired once (like a Deferred)
 *
 *	memory:			will keep track of previous values and will call any callback added
 *					after the list has been fired right away with the latest "memorized"
 *					values (like a Deferred)
 *
 *	unique:			will ensure a callback can only be added once (no duplicate in the list)
 *
 *	stopOnFalse:	interrupt callings when a callback returns false
 *
 */
jQuery.Callbacks = function( options ) {

	// Convert options from String-formatted to Object-formatted if needed
	// (we check in cache first)
	options = typeof options === "string" ?
		createOptions( options ) :
		jQuery.extend( {}, options );

	var // Flag to know if list is currently firing
		firing,

		// Last fire value for non-forgettable lists
		memory,

		// Flag to know if list was already fired
		fired,

		// Flag to prevent firing
		locked,

		// Actual callback list
		list = [],

		// Queue of execution data for repeatable lists
		queue = [],

		// Index of currently firing callback (modified by add/remove as needed)
		firingIndex = -1,

		// Fire callbacks
		fire = function() {

			// Enforce single-firing
			locked = locked || options.once;

			// Execute callbacks for all pending executions,
			// respecting firingIndex overrides and runtime changes
			fired = firing = true;
			for ( ; queue.length; firingIndex = -1 ) {
				memory = queue.shift();
				while ( ++firingIndex < list.length ) {

					// Run callback and check for early termination
					if ( list[ firingIndex ].apply( memory[ 0 ], memory[ 1 ] ) === false &&
						options.stopOnFalse ) {

						// Jump to end and forget the data so .add doesn't re-fire
						firingIndex = list.length;
						memory = false;
					}
				}
			}

			// Forget the data if we're done with it
			if ( !options.memory ) {
				memory = false;
			}

			firing = false;

			// Clean up if we're done firing for good
			if ( locked ) {

				// Keep an empty list if we have data for future add calls
				if ( memory ) {
					list = [];

				// Otherwise, this object is spent
				} else {
					list = "";
				}
			}
		},

		// Actual Callbacks object
		self = {

			// Add a callback or a collection of callbacks to the list
			add: function() {
				if ( list ) {

					// If we have memory from a past run, we should fire after adding
					if ( memory && !firing ) {
						firingIndex = list.length - 1;
						queue.push( memory );
					}

					( function add( args ) {
						jQuery.each( args, function( _, arg ) {
							if ( isFunction( arg ) ) {
								if ( !options.unique || !self.has( arg ) ) {
									list.push( arg );
								}
							} else if ( arg && arg.length && toType( arg ) !== "string" ) {

								// Inspect recursively
								add( arg );
							}
						} );
					} )( arguments );

					if ( memory && !firing ) {
						fire();
					}
				}
				return this;
			},

			// Remove a callback from the list
			remove: function() {
				jQuery.each( arguments, function( _, arg ) {
					var index;
					while ( ( index = jQuery.inArray( arg, list, index ) ) > -1 ) {
						list.splice( index, 1 );

						// Handle firing indexes
						if ( index <= firingIndex ) {
							firingIndex--;
						}
					}
				} );
				return this;
			},

			// Check if a given callback is in the list.
			// If no argument is given, return whether or not list has callbacks attached.
			has: function( fn ) {
				return fn ?
					jQuery.inArray( fn, list ) > -1 :
					list.length > 0;
			},

			// Remove all callbacks from the list
			empty: function() {
				if ( list ) {
					list = [];
				}
				return this;
			},

			// Disable .fire and .add
			// Abort any current/pending executions
			// Clear all callbacks and values
			disable: function() {
				locked = queue = [];
				list = memory = "";
				return this;
			},
			disabled: function() {
				return !list;
			},

			// Disable .fire
			// Also disable .add unless we have memory (since it would have no effect)
			// Abort any pending executions
			lock: function() {
				locked = queue = [];
				if ( !memory && !firing ) {
					list = memory = "";
				}
				return this;
			},
			locked: function() {
				return !!locked;
			},

			// Call all callbacks with the given context and arguments
			fireWith: function( context, args ) {
				if ( !locked ) {
					args = args || [];
					args = [ context, args.slice ? args.slice() : args ];
					queue.push( args );
					if ( !firing ) {
						fire();
					}
				}
				return this;
			},

			// Call all the callbacks with the given arguments
			fire: function() {
				self.fireWith( this, arguments );
				return this;
			},

			// To know if the callbacks have already been called at least once
			fired: function() {
				return !!fired;
			}
		};

	return self;
};


function Identity( v ) {
	return v;
}
function Thrower( ex ) {
	throw ex;
}

function adoptValue( value, resolve, reject, noValue ) {
	var method;

	try {

		// Check for promise aspect first to privilege synchronous behavior
		if ( value && isFunction( ( method = value.promise ) ) ) {
			method.call( value ).done( resolve ).fail( reject );

		// Other thenables
		} else if ( value && isFunction( ( method = value.then ) ) ) {
			method.call( value, resolve, reject );

		// Other non-thenables
		} else {

			// Control `resolve` arguments by letting Array#slice cast boolean `noValue` to integer:
			// * false: [ value ].slice( 0 ) => resolve( value )
			// * true: [ value ].slice( 1 ) => resolve()
			resolve.apply( undefined, [ value ].slice( noValue ) );
		}

	// For Promises/A+, convert exceptions into rejections
	// Since jQuery.when doesn't unwrap thenables, we can skip the extra checks appearing in
	// Deferred#then to conditionally suppress rejection.
	} catch ( value ) {

		// Support: Android 4.0 only
		// Strict mode functions invoked without .call/.apply get global-object context
		reject.apply( undefined, [ value ] );
	}
}

jQuery.extend( {

	Deferred: function( func ) {
		var tuples = [

				// action, add listener, callbacks,
				// ... .then handlers, argument index, [final state]
				[ "notify", "progress", jQuery.Callbacks( "memory" ),
					jQuery.Callbacks( "memory" ), 2 ],
				[ "resolve", "done", jQuery.Callbacks( "once memory" ),
					jQuery.Callbacks( "once memory" ), 0, "resolved" ],
				[ "reject", "fail", jQuery.Callbacks( "once memory" ),
					jQuery.Callbacks( "once memory" ), 1, "rejected" ]
			],
			state = "pending",
			promise = {
				state: function() {
					return state;
				},
				always: function() {
					deferred.done( arguments ).fail( arguments );
					return this;
				},
				"catch": function( fn ) {
					return promise.then( null, fn );
				},

				// Keep pipe for back-compat
				pipe: function( /* fnDone, fnFail, fnProgress */ ) {
					var fns = arguments;

					return jQuery.Deferred( function( newDefer ) {
						jQuery.each( tuples, function( _i, tuple ) {

							// Map tuples (progress, done, fail) to arguments (done, fail, progress)
							var fn = isFunction( fns[ tuple[ 4 ] ] ) && fns[ tuple[ 4 ] ];

							// deferred.progress(function() { bind to newDefer or newDefer.notify })
							// deferred.done(function() { bind to newDefer or newDefer.resolve })
							// deferred.fail(function() { bind to newDefer or newDefer.reject })
							deferred[ tuple[ 1 ] ]( function() {
								var returned = fn && fn.apply( this, arguments );
								if ( returned && isFunction( returned.promise ) ) {
									returned.promise()
										.progress( newDefer.notify )
										.done( newDefer.resolve )
										.fail( newDefer.reject );
								} else {
									newDefer[ tuple[ 0 ] + "With" ](
										this,
										fn ? [ returned ] : arguments
									);
								}
							} );
						} );
						fns = null;
					} ).promise();
				},
				then: function( onFulfilled, onRejected, onProgress ) {
					var maxDepth = 0;
					function resolve( depth, deferred, handler, special ) {
						return function() {
							var that = this,
								args = arguments,
								mightThrow = function() {
									var returned, then;

									// Support: Promises/A+ section 2.3.3.3.3
									// https://promisesaplus.com/#point-59
									// Ignore double-resolution attempts
									if ( depth < maxDepth ) {
										return;
									}

									returned = handler.apply( that, args );

									// Support: Promises/A+ section 2.3.1
									// https://promisesaplus.com/#point-48
									if ( returned === deferred.promise() ) {
										throw new TypeError( "Thenable self-resolution" );
									}

									// Support: Promises/A+ sections 2.3.3.1, 3.5
									// https://promisesaplus.com/#point-54
									// https://promisesaplus.com/#point-75
									// Retrieve `then` only once
									then = returned &&

										// Support: Promises/A+ section 2.3.4
										// https://promisesaplus.com/#point-64
										// Only check objects and functions for thenability
										( typeof returned === "object" ||
											typeof returned === "function" ) &&
										returned.then;

									// Handle a returned thenable
									if ( isFunction( then ) ) {

										// Special processors (notify) just wait for resolution
										if ( special ) {
											then.call(
												returned,
												resolve( maxDepth, deferred, Identity, special ),
												resolve( maxDepth, deferred, Thrower, special )
											);

										// Normal processors (resolve) also hook into progress
										} else {

											// ...and disregard older resolution values
											maxDepth++;

											then.call(
												returned,
												resolve( maxDepth, deferred, Identity, special ),
												resolve( maxDepth, deferred, Thrower, special ),
												resolve( maxDepth, deferred, Identity,
													deferred.notifyWith )
											);
										}

									// Handle all other returned values
									} else {

										// Only substitute handlers pass on context
										// and multiple values (non-spec behavior)
										if ( handler !== Identity ) {
											that = undefined;
											args = [ returned ];
										}

										// Process the value(s)
										// Default process is resolve
										( special || deferred.resolveWith )( that, args );
									}
								},

								// Only normal processors (resolve) catch and reject exceptions
								process = special ?
									mightThrow :
									function() {
										try {
											mightThrow();
										} catch ( e ) {

											if ( jQuery.Deferred.exceptionHook ) {
												jQuery.Deferred.exceptionHook( e,
													process.error );
											}

											// Support: Promises/A+ section 2.3.3.3.4.1
											// https://promisesaplus.com/#point-61
											// Ignore post-resolution exceptions
											if ( depth + 1 >= maxDepth ) {

												// Only substitute handlers pass on context
												// and multiple values (non-spec behavior)
												if ( handler !== Thrower ) {
													that = undefined;
													args = [ e ];
												}

												deferred.rejectWith( that, args );
											}
										}
									};

							// Support: Promises/A+ section 2.3.3.3.1
							// https://promisesaplus.com/#point-57
							// Re-resolve promises immediately to dodge false rejection from
							// subsequent errors
							if ( depth ) {
								process();
							} else {

								// Call an optional hook to record the error, in case of exception
								// since it's otherwise lost when execution goes async
								if ( jQuery.Deferred.getErrorHook ) {
									process.error = jQuery.Deferred.getErrorHook();

								// The deprecated alias of the above. While the name suggests
								// returning the stack, not an error instance, jQuery just passes
								// it directly to `console.warn` so both will work; an instance
								// just better cooperates with source maps.
								} else if ( jQuery.Deferred.getStackHook ) {
									process.error = jQuery.Deferred.getStackHook();
								}
								window.setTimeout( process );
							}
						};
					}

					return jQuery.Deferred( function( newDefer ) {

						// progress_handlers.add( ... )
						tuples[ 0 ][ 3 ].add(
							resolve(
								0,
								newDefer,
								isFunction( onProgress ) ?
									onProgress :
									Identity,
								newDefer.notifyWith
							)
						);

						// fulfilled_handlers.add( ... )
						tuples[ 1 ][ 3 ].add(
							resolve(
								0,
								newDefer,
								isFunction( onFulfilled ) ?
									onFulfilled :
									Identity
							)
						);

						// rejected_handlers.add( ... )
						tuples[ 2 ][ 3 ].add(
							resolve(
								0,
								newDefer,
								isFunction( onRejected ) ?
									onRejected :
									Thrower
							)
						);
					} ).promise();
				},

				// Get a promise for this deferred
				// If obj is provided, the promise aspect is added to the object
				promise: function( obj ) {
					return obj != null ? jQuery.extend( obj, promise ) : promise;
				}
			},
			deferred = {};

		// Add list-specific methods
		jQuery.each( tuples, function( i, tuple ) {
			var list = tuple[ 2 ],
				stateString = tuple[ 5 ];

			// promise.progress = list.add
			// promise.done = list.add
			// promise.fail = list.add
			promise[ tuple[ 1 ] ] = list.add;

			// Handle state
			if ( stateString ) {
				list.add(
					function() {

						// state = "resolved" (i.e., fulfilled)
						// state = "rejected"
						state = stateString;
					},

					// rejected_callbacks.disable
					// fulfilled_callbacks.disable
					tuples[ 3 - i ][ 2 ].disable,

					// rejected_handlers.disable
					// fulfilled_handlers.disable
					tuples[ 3 - i ][ 3 ].disable,

					// progress_callbacks.lock
					tuples[ 0 ][ 2 ].lock,

					// progress_handlers.lock
					tuples[ 0 ][ 3 ].lock
				);
			}

			// progress_handlers.fire
			// fulfilled_handlers.fire
			// rejected_handlers.fire
			list.add( tuple[ 3 ].fire );

			// deferred.notify = function() { deferred.notifyWith(...) }
			// deferred.resolve = function() { deferred.resolveWith(...) }
			// deferred.reject = function() { deferred.rejectWith(...) }
			deferred[ tuple[ 0 ] ] = function() {
				deferred[ tuple[ 0 ] + "With" ]( this === deferred ? undefined : this, arguments );
				return this;
			};

			// deferred.notifyWith = list.fireWith
			// deferred.resolveWith = list.fireWith
			// deferred.rejectWith = list.fireWith
			deferred[ tuple[ 0 ] + "With" ] = list.fireWith;
		} );

		// Make the deferred a promise
		promise.promise( deferred );

		// Call given func if any
		if ( func ) {
			func.call( deferred, deferred );
		}

		// All done!
		return deferred;
	},

	// Deferred helper
	when: function( singleValue ) {
		var

			// count of uncompleted subordinates
			remaining = arguments.length,

			// count of unprocessed arguments
			i = remaining,

			// subordinate fulfillment data
			resolveContexts = Array( i ),
			resolveValues = slice.call( arguments ),

			// the primary Deferred
			primary = jQuery.Deferred(),

			// subordinate callback factory
			updateFunc = function( i ) {
				return function( value ) {
					resolveContexts[ i ] = this;
					resolveValues[ i ] = arguments.length > 1 ? slice.call( arguments ) : value;
					if ( !( --remaining ) ) {
						primary.resolveWith( resolveContexts, resolveValues );
					}
				};
			};

		// Single- and empty arguments are adopted like Promise.resolve
		if ( remaining <= 1 ) {
			adoptValue( singleValue, primary.done( updateFunc( i ) ).resolve, primary.reject,
				!remaining );

			// Use .then() to unwrap secondary thenables (cf. gh-3000)
			if ( primary.state() === "pending" ||
				isFunction( resolveValues[ i ] && resolveValues[ i ].then ) ) {

				return primary.then();
			}
		}

		// Multiple arguments are aggregated like Promise.all array elements
		while ( i-- ) {
			adoptValue( resolveValues[ i ], updateFunc( i ), primary.reject );
		}

		return primary.promise();
	}
} );


// These usually indicate a programmer mistake during development,
// warn about them ASAP rather than swallowing them by default.
var rerrorNames = /^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;

// If `jQuery.Deferred.getErrorHook` is defined, `asyncError` is an error
// captured before the async barrier to get the original error cause
// which may otherwise be hidden.
jQuery.Deferred.exceptionHook = function( error, asyncError ) {

	// Support: IE 8 - 9 only
	// Console exists when dev tools are open, which can happen at any time
	if ( window.console && window.console.warn && error && rerrorNames.test( error.name ) ) {
		window.console.warn( "jQuery.Deferred exception: " + error.message,
			error.stack, asyncError );
	}
};




jQuery.readyException = function( error ) {
	window.setTimeout( function() {
		throw error;
	} );
};




// The deferred used on DOM ready
var readyList = jQuery.Deferred();

jQuery.fn.ready = function( fn ) {

	readyList
		.then( fn )

		// Wrap jQuery.readyException in a function so that the lookup
		// happens at the time of error handling instead of callback
		// registration.
		.catch( function( error ) {
			jQuery.readyException( error );
		} );

	return this;
};

jQuery.extend( {

	// Is the DOM ready to be used? Set to true once it occurs.
	isReady: false,

	// A counter to track how many items to wait for before
	// the ready event fires. See trac-6781
	readyWait: 1,

	// Handle when the DOM is ready
	ready: function( wait ) {

		// Abort if there are pending holds or we're already ready
		if ( wait === true ? --jQuery.readyWait : jQuery.isReady ) {
			return;
		}

		// Remember that the DOM is ready
		jQuery.isReady = true;

		// If a normal DOM Ready event fired, decrement, and wait if need be
		if ( wait !== true && --jQuery.readyWait > 0 ) {
			return;
		}

		// If there are functions bound, to execute
		readyList.resolveWith( document, [ jQuery ] );
	}
} );

jQuery.ready.then = readyList.then;

// The ready event handler and self cleanup method
function completed() {
	document.removeEventListener( "DOMContentLoaded", completed );
	window.removeEventListener( "load", completed );
	jQuery.ready();
}

// Catch cases where $(document).ready() is called
// after the browser event has already occurred.
// Support: IE <=9 - 10 only
// Older IE sometimes signals "interactive" too soon
if ( document.readyState === "complete" ||
	( document.readyState !== "loading" && !document.documentElement.doScroll ) ) {

	// Handle it asynchronously to allow scripts the opportunity to delay ready
	window.setTimeout( jQuery.ready );

} else {

	// Use the handy event callback
	document.addEventListener( "DOMContentLoaded", completed );

	// A fallback to window.onload, that will always work
	window.addEventListener( "load", completed );
}




// Multifunctional method to get and set values of a collection
// The value/s can optionally be executed if it's a function
var access = function( elems, fn, key, value, chainable, emptyGet, raw ) {
	var i = 0,
		len = elems.length,
		bulk = key == null;

	// Sets many values
	if ( toType( key ) === "object" ) {
		chainable = true;
		for ( i in key ) {
			access( elems, fn, i, key[ i ], true, emptyGet, raw );
		}

	// Sets one value
	} else if ( value !== undefined ) {
		chainable = true;

		if ( !isFunction( value ) ) {
			raw = true;
		}

		if ( bulk ) {

			// Bulk operations run against the entire set
			if ( raw ) {
				fn.call( elems, value );
				fn = null;

			// ...except when executing function values
			} else {
				bulk = fn;
				fn = function( elem, _key, value ) {
					return bulk.call( jQuery( elem ), value );
				};
			}
		}

		if ( fn ) {
			for ( ; i < len; i++ ) {
				fn(
					elems[ i ], key, raw ?
						value :
						value.call( elems[ i ], i, fn( elems[ i ], key ) )
				);
			}
		}
	}

	if ( chainable ) {
		return elems;
	}

	// Gets
	if ( bulk ) {
		return fn.call( elems );
	}

	return len ? fn( elems[ 0 ], key ) : emptyGet;
};


// Matches dashed string for camelizing
var rmsPrefix = /^-ms-/,
	rdashAlpha = /-([a-z])/g;

// Used by camelCase as callback to replace()
function fcamelCase( _all, letter ) {
	return letter.toUpperCase();
}

// Convert dashed to camelCase; used by the css and data modules
// Support: IE <=9 - 11, Edge 12 - 15
// Microsoft forgot to hump their vendor prefix (trac-9572)
function camelCase( string ) {
	return string.replace( rmsPrefix, "ms-" ).replace( rdashAlpha, fcamelCase );
}
var acceptData = function( owner ) {

	// Accepts only:
	//  - Node
	//    - Node.ELEMENT_NODE
	//    - Node.DOCUMENT_NODE
	//  - Object
	//    - Any
	return owner.nodeType === 1 || owner.nodeType === 9 || !( +owner.nodeType );
};




function Data() {
	this.expando = jQuery.expando + Data.uid++;
}

Data.uid = 1;

Data.prototype = {

	cache: function( owner ) {

		// Check if the owner object already has a cache
		var value = owner[ this.expando ];

		// If not, create one
		if ( !value ) {
			value = {};

			// We can accept data for non-element nodes in modern browsers,
			// but we should not, see trac-8335.
			// Always return an empty object.
			if ( acceptData( owner ) ) {

				// If it is a node unlikely to be stringify-ed or looped over
				// use plain assignment
				if ( owner.nodeType ) {
					owner[ this.expando ] = value;

				// Otherwise secure it in a non-enumerable property
				// configurable must be true to allow the property to be
				// deleted when data is removed
				} else {
					Object.defineProperty( owner, this.expando, {
						value: value,
						configurable: true
					} );
				}
			}
		}

		return value;
	},
	set: function( owner, data, value ) {
		var prop,
			cache = this.cache( owner );

		// Handle: [ owner, key, value ] args
		// Always use camelCase key (gh-2257)
		if ( typeof data === "string" ) {
			cache[ camelCase( data ) ] = value;

		// Handle: [ owner, { properties } ] args
		} else {

			// Copy the properties one-by-one to the cache object
			for ( prop in data ) {
				cache[ camelCase( prop ) ] = data[ prop ];
			}
		}
		return cache;
	},
	get: function( owner, key ) {
		return key === undefined ?
			this.cache( owner ) :

			// Always use camelCase key (gh-2257)
			owner[ this.expando ] && owner[ this.expando ][ camelCase( key ) ];
	},
	access: function( owner, key, value ) {

		// In cases where either:
		//
		//   1. No key was specified
		//   2. A string key was specified, but no value provided
		//
		// Take the "read" path and allow the get method to determine
		// which value to return, respectively either:
		//
		//   1. The entire cache object
		//   2. The data stored at the key
		//
		if ( key === undefined ||
				( ( key && typeof key === "string" ) && value === undefined ) ) {

			return this.get( owner, key );
		}

		// When the key is not a string, or both a key and value
		// are specified, set or extend (existing objects) with either:
		//
		//   1. An object of properties
		//   2. A key and value
		//
		this.set( owner, key, value );

		// Since the "set" path can have two possible entry points
		// return the expected data based on which path was taken[*]
		return value !== undefined ? value : key;
	},
	remove: function( owner, key ) {
		var i,
			cache = owner[ this.expando ];

		if ( cache === undefined ) {
			return;
		}

		if ( key !== undefined ) {

			// Support array or space separated string of keys
			if ( Array.isArray( key ) ) {

				// If key is an array of keys...
				// We always set camelCase keys, so remove that.
				key = key.map( camelCase );
			} else {
				key = camelCase( key );

				// If a key with the spaces exists, use it.
				// Otherwise, create an array by matching non-whitespace
				key = key in cache ?
					[ key ] :
					( key.match( rnothtmlwhite ) || [] );
			}

			i = key.length;

			while ( i-- ) {
				delete cache[ key[ i ] ];
			}
		}

		// Remove the expando if there's no more data
		if ( key === undefined || jQuery.isEmptyObject( cache ) ) {

			// Support: Chrome <=35 - 45
			// Webkit & Blink performance suffers when deleting properties
			// from DOM nodes, so set to undefined instead
			// https://bugs.chromium.org/p/chromium/issues/detail?id=378607 (bug restricted)
			if ( owner.nodeType ) {
				owner[ this.expando ] = undefined;
			} else {
				delete owner[ this.expando ];
			}
		}
	},
	hasData: function( owner ) {
		var cache = owner[ this.expando ];
		return cache !== undefined && !jQuery.isEmptyObject( cache );
	}
};
var dataPriv = new Data();

var dataUser = new Data();



//	Implementation Summary
//
//	1. Enforce API surface and semantic compatibility with 1.9.x branch
//	2. Improve the module's maintainability by reducing the storage
//		paths to a single mechanism.
//	3. Use the same single mechanism to support "private" and "user" data.
//	4. _Never_ expose "private" data to user code (TODO: Drop _data, _removeData)
//	5. Avoid exposing implementation details on user objects (eg. expando properties)
//	6. Provide a clear path for implementation upgrade to WeakMap in 2014

var rbrace = /^(?:\{[\w\W]*\}|\[[\w\W]*\])$/,
	rmultiDash = /[A-Z]/g;

function getData( data ) {
	if ( data === "true" ) {
		return true;
	}

	if ( data === "false" ) {
		return false;
	}

	if ( data === "null" ) {
		return null;
	}

	// Only convert to a number if it doesn't change the string
	if ( data === +data + "" ) {
		return +data;
	}

	if ( rbrace.test( data ) ) {
		return JSON.parse( data );
	}

	return data;
}

function dataAttr( elem, key, data ) {
	var name;

	// If nothing was found internally, try to fetch any
	// data from the HTML5 data-* attribute
	if ( data === undefined && elem.nodeType === 1 ) {
		name = "data-" + key.replace( rmultiDash, "-$&" ).toLowerCase();
		data = elem.getAttribute( name );

		if ( typeof data === "string" ) {
			try {
				data = getData( data );
			} catch ( _ ) {}

			// Make sure we set the data so it isn't changed later
			dataUser.set( elem, key, data );
		} else {
			data = undefined;
		}
	}
	return data;
}

jQuery.extend( {
	hasData: function( elem ) {
		return dataUser.hasData( elem ) || dataPriv.hasData( elem );
	},

	data: function( elem, name, data ) {
		return dataUser.access( elem, name, data );
	},

	removeData: function( elem, name ) {
		dataUser.remove( elem, name );
	},

	// TODO: Now that all calls to _data and _removeData have been replaced
	// with direct calls to dataPriv methods, these can be deprecated.
	_data: function( elem, name, data ) {
		return dataPriv.access( elem, name, data );
	},

	_removeData: function( elem, name ) {
		dataPriv.remove( elem, name );
	}
} );

jQuery.fn.extend( {
	data: function( key, value ) {
		var i, name, data,
			elem = this[ 0 ],
			attrs = elem && elem.attributes;

		// Gets all values
		if ( key === undefined ) {
			if ( this.length ) {
				data = dataUser.get( elem );

				if ( elem.nodeType === 1 && !dataPriv.get( elem, "hasDataAttrs" ) ) {
					i = attrs.length;
					while ( i-- ) {

						// Support: IE 11 only
						// The attrs elements can be null (trac-14894)
						if ( attrs[ i ] ) {
							name = attrs[ i ].name;
							if ( name.indexOf( "data-" ) === 0 ) {
								name = camelCase( name.slice( 5 ) );
								dataAttr( elem, name, data[ name ] );
							}
						}
					}
					dataPriv.set( elem, "hasDataAttrs", true );
				}
			}

			return data;
		}

		// Sets multiple values
		if ( typeof key === "object" ) {
			return this.each( function() {
				dataUser.set( this, key );
			} );
		}

		return access( this, function( value ) {

			// The calling jQuery object (element matches) is not empty
			// (and therefore has an element appears at this[ 0 ]) and the
			// `value` parameter was not undefined. An empty jQuery object
			// will result in `undefined` for elem = this[ 0 ] which will
			// throw an exception if an attempt to read a data cache is made.
			if ( elem && value === undefined ) {

				// Attempt to get data from the `dataUser` cache.
				// The key will always be camelCased in Data.
				// Otherwise, attempt to "discover" the data in
				// HTML5 custom data-* attrs.
				// If this fails as well, data doesn't exist, and
				// we get `undefined`.
				return dataAttr( elem, key, dataUser.get( elem, key ) );
			}

			// Set the data...
			this.each( function() {

				// We always store the camelCased key
				dataUser.set( this, key, value );
			} );
		}, null, value, arguments.length > 1, null, true );
	},

	removeData: function( key ) {
		return this.each( function() {
			dataUser.remove( this, key );
		} );
	}
} );


jQuery.extend( {
	queue: function( elem, type, data ) {
		var queue;

		if ( elem ) {
			type = ( type || "fx" ) + "queue";
			queue = dataPriv.get( elem, type );

			// Speed up dequeue by getting out quickly if this is just a lookup
			if ( data ) {
				if ( !queue || Array.isArray( data ) ) {
					queue = dataPriv.access( elem, type, jQuery.makeArray( data ) );
				} else {
					queue.push( data );
				}
			}
			return queue || [];
		}
	},

	dequeue: function( elem, type ) {
		type = type || "fx";

		var queue = jQuery.queue( elem, type ),
			startLength = queue.length,
			fn = queue.shift(),
			hooks = jQuery._queueHooks( elem, type ),
			next = function() {
				jQuery.dequeue( elem, type );
			};

		// If the fx queue is dequeued, always remove the progress sentinel
		if ( fn === "inprogress" ) {
			fn = queue.shift();
			startLength--;
		}

		if ( fn ) {

			// Add a progress sentinel to prevent the fx queue from being
			// automatically dequeued
			if ( type === "fx" ) {
				queue.unshift( "inprogress" );
			}

			// Clear up the last queue stop function
			delete hooks.stop;
			fn.call( elem, next, hooks );
		}

		if ( !startLength && hooks ) {
			hooks.empty.fire();
		}
	},

	// Not public - generate a queueHooks object, or return the current one
	_queueHooks: function( elem, type ) {
		var key = type + "queueHooks";
		return dataPriv.get( elem, key ) || dataPriv.access( elem, key, {
			empty: jQuery.Callbacks( "once memory" ).add( function() {
				dataPriv.remove( elem, [ type + "queue", key ] );
			} )
		} );
	}
} );

jQuery.fn.extend( {
	queue: function( type, data ) {
		var setter = 2;

		if ( typeof type !== "string" ) {
			data = type;
			type = "fx";
			setter--;
		}

		if ( arguments.length < setter ) {
			return jQuery.queue( this[ 0 ], type );
		}

		return data === undefined ?
			this :
			this.each( function() {
				var queue = jQuery.queue( this, type, data );

				// Ensure a hooks for this queue
				jQuery._queueHooks( this, type );

				if ( type === "fx" && queue[ 0 ] !== "inprogress" ) {
					jQuery.dequeue( this, type );
				}
			} );
	},
	dequeue: function( type ) {
		return this.each( function() {
			jQuery.dequeue( this, type );
		} );
	},
	clearQueue: function( type ) {
		return this.queue( type || "fx", [] );
	},

	// Get a promise resolved when queues of a certain type
	// are emptied (fx is the type by default)
	promise: function( type, obj ) {
		var tmp,
			count = 1,
			defer = jQuery.Deferred(),
			elements = this,
			i = this.length,
			resolve = function() {
				if ( !( --count ) ) {
					defer.resolveWith( elements, [ elements ] );
				}
			};

		if ( typeof type !== "string" ) {
			obj = type;
			type = undefined;
		}
		type = type || "fx";

		while ( i-- ) {
			tmp = dataPriv.get( elements[ i ], type + "queueHooks" );
			if ( tmp && tmp.empty ) {
				count++;
				tmp.empty.add( resolve );
			}
		}
		resolve();
		return defer.promise( obj );
	}
} );
var pnum = ( /[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/ ).source;

var rcssNum = new RegExp( "^(?:([+-])=|)(" + pnum + ")([a-z%]*)$", "i" );


var cssExpand = [ "Top", "Right", "Bottom", "Left" ];

var documentElement = document.documentElement;



	var isAttached = function( elem ) {
			return jQuery.contains( elem.ownerDocument, elem );
		},
		composed = { composed: true };

	// Support: IE 9 - 11+, Edge 12 - 18+, iOS 10.0 - 10.2 only
	// Check attachment across shadow DOM boundaries when possible (gh-3504)
	// Support: iOS 10.0-10.2 only
	// Early iOS 10 versions support `attachShadow` but not `getRootNode`,
	// leading to errors. We need to check for `getRootNode`.
	if ( documentElement.getRootNode ) {
		isAttached = function( elem ) {
			return jQuery.contains( elem.ownerDocument, elem ) ||
				elem.getRootNode( composed ) === elem.ownerDocument;
		};
	}
var isHiddenWithinTree = function( elem, el ) {

		// isHiddenWithinTree might be called from jQuery#filter function;
		// in that case, element will be second argument
		elem = el || elem;

		// Inline style trumps all
		return elem.style.display === "none" ||
			elem.style.display === "" &&

			// Otherwise, check computed style
			// Support: Firefox <=43 - 45
			// Disconnected elements can have computed display: none, so first confirm that elem is
			// in the document.
			isAttached( elem ) &&

			jQuery.css( elem, "display" ) === "none";
	};



function adjustCSS( elem, prop, valueParts, tween ) {
	var adjusted, scale,
		maxIterations = 20,
		currentValue = tween ?
			function() {
				return tween.cur();
			} :
			function() {
				return jQuery.css( elem, prop, "" );
			},
		initial = currentValue(),
		unit = valueParts && valueParts[ 3 ] || ( jQuery.cssNumber[ prop ] ? "" : "px" ),

		// Starting value computation is required for potential unit mismatches
		initialInUnit = elem.nodeType &&
			( jQuery.cssNumber[ prop ] || unit !== "px" && +initial ) &&
			rcssNum.exec( jQuery.css( elem, prop ) );

	if ( initialInUnit && initialInUnit[ 3 ] !== unit ) {

		// Support: Firefox <=54
		// Halve the iteration target value to prevent interference from CSS upper bounds (gh-2144)
		initial = initial / 2;

		// Trust units reported by jQuery.css
		unit = unit || initialInUnit[ 3 ];

		// Iteratively approximate from a nonzero starting point
		initialInUnit = +initial || 1;

		while ( maxIterations-- ) {

			// Evaluate and update our best guess (doubling guesses that zero out).
			// Finish if the scale equals or crosses 1 (making the old*new product non-positive).
			jQuery.style( elem, prop, initialInUnit + unit );
			if ( ( 1 - scale ) * ( 1 - ( scale = currentValue() / initial || 0.5 ) ) <= 0 ) {
				maxIterations = 0;
			}
			initialInUnit = initialInUnit / scale;

		}

		initialInUnit = initialInUnit * 2;
		jQuery.style( elem, prop, initialInUnit + unit );

		// Make sure we update the tween properties later on
		valueParts = valueParts || [];
	}

	if ( valueParts ) {
		initialInUnit = +initialInUnit || +initial || 0;

		// Apply relative offset (+=/-=) if specified
		adjusted = valueParts[ 1 ] ?
			initialInUnit + ( valueParts[ 1 ] + 1 ) * valueParts[ 2 ] :
			+valueParts[ 2 ];
		if ( tween ) {
			tween.unit = unit;
			tween.start = initialInUnit;
			tween.end = adjusted;
		}
	}
	return adjusted;
}


var defaultDisplayMap = {};

function getDefaultDisplay( elem ) {
	var temp,
		doc = elem.ownerDocument,
		nodeName = elem.nodeName,
		display = defaultDisplayMap[ nodeName ];

	if ( display ) {
		return display;
	}

	temp = doc.body.appendChild( doc.createElement( nodeName ) );
	display = jQuery.css( temp, "display" );

	temp.parentNode.removeChild( temp );

	if ( display === "none" ) {
		display = "block";
	}
	defaultDisplayMap[ nodeName ] = display;

	return display;
}

function showHide( elements, show ) {
	var display, elem,
		values = [],
		index = 0,
		length = elements.length;

	// Determine new display value for elements that need to change
	for ( ; index < length; index++ ) {
		elem = elements[ index ];
		if ( !elem.style ) {
			continue;
		}

		display = elem.style.display;
		if ( show ) {

			// Since we force visibility upon cascade-hidden elements, an immediate (and slow)
			// check is required in this first loop unless we have a nonempty display value (either
			// inline or about-to-be-restored)
			if ( display === "none" ) {
				values[ index ] = dataPriv.get( elem, "display" ) || null;
				if ( !values[ index ] ) {
					elem.style.display = "";
				}
			}
			if ( elem.style.display === "" && isHiddenWithinTree( elem ) ) {
				values[ index ] = getDefaultDisplay( elem );
			}
		} else {
			if ( display !== "none" ) {
				values[ index ] = "none";

				// Remember what we're overwriting
				dataPriv.set( elem, "display", display );
			}
		}
	}

	// Set the display of the elements in a second loop to avoid constant reflow
	for ( index = 0; index < length; index++ ) {
		if ( values[ index ] != null ) {
			elements[ index ].style.display = values[ index ];
		}
	}

	return elements;
}

jQuery.fn.extend( {
	show: function() {
		return showHide( this, true );
	},
	hide: function() {
		return showHide( this );
	},
	toggle: function( state ) {
		if ( typeof state === "boolean" ) {
			return state ? this.show() : this.hide();
		}

		return this.each( function() {
			if ( isHiddenWithinTree( this ) ) {
				jQuery( this ).show();
			} else {
				jQuery( this ).hide();
			}
		} );
	}
} );
var rcheckableType = ( /^(?:checkbox|radio)$/i );

var rtagName = ( /<([a-z][^\/\0>\x20\t\r\n\f]*)/i );

var rscriptType = ( /^$|^module$|\/(?:java|ecma)script/i );



( function() {
	var fragment = document.createDocumentFragment(),
		div = fragment.appendChild( document.createElement( "div" ) ),
		input = document.createElement( "input" );

	// Support: Android 4.0 - 4.3 only
	// Check state lost if the name is set (trac-11217)
	// Support: Windows Web Apps (WWA)
	// `name` and `type` must use .setAttribute for WWA (trac-14901)
	input.setAttribute( "type", "radio" );
	input.setAttribute( "checked", "checked" );
	input.setAttribute( "name", "t" );

	div.appendChild( input );

	// Support: Android <=4.1 only
	// Older WebKit doesn't clone checked state correctly in fragments
	support.checkClone = div.cloneNode( true ).cloneNode( true ).lastChild.checked;

	// Support: IE <=11 only
	// Make sure textarea (and checkbox) defaultValue is properly cloned
	div.innerHTML = "<textarea>x</textarea>";
	support.noCloneChecked = !!div.cloneNode( true ).lastChild.defaultValue;

	// Support: IE <=9 only
	// IE <=9 replaces <option> tags with their contents when inserted outside of
	// the select element.
	div.innerHTML = "<option></option>";
	support.option = !!div.lastChild;
} )();


// We have to close these tags to support XHTML (trac-13200)
var wrapMap = {

	// XHTML parsers do not magically insert elements in the
	// same way that tag soup parsers do. So we cannot shorten
	// this by omitting <tbody> or other required elements.
	thead: [ 1, "<table>", "</table>" ],
	col: [ 2, "<table><colgroup>", "</colgroup></table>" ],
	tr: [ 2, "<table><tbody>", "</tbody></table>" ],
	td: [ 3, "<table><tbody><tr>", "</tr></tbody></table>" ],

	_default: [ 0, "", "" ]
};

wrapMap.tbody = wrapMap.tfoot = wrapMap.colgroup = wrapMap.caption = wrapMap.thead;
wrapMap.th = wrapMap.td;

// Support: IE <=9 only
if ( !support.option ) {
	wrapMap.optgroup = wrapMap.option = [ 1, "<select multiple='multiple'>", "</select>" ];
}


function getAll( context, tag ) {

	// Support: IE <=9 - 11 only
	// Use typeof to avoid zero-argument method invocation on host objects (trac-15151)
	var ret;

	if ( typeof context.getElementsByTagName !== "undefined" ) {

		// Use slice to snapshot the live collection from gEBTN
		ret = arr.slice.call( context.getElementsByTagName( tag || "*" ) );

	} else if ( typeof context.querySelectorAll !== "undefined" ) {
		ret = context.querySelectorAll( tag || "*" );

	} else {
		ret = [];
	}

	if ( tag === undefined || tag && nodeName( context, tag ) ) {
		return jQuery.merge( [ context ], ret );
	}

	return ret;
}


// Mark scripts as having already been evaluated
function setGlobalEval( elems, refElements ) {
	var i = 0,
		l = elems.length;

	for ( ; i < l; i++ ) {
		dataPriv.set(
			elems[ i ],
			"globalEval",
			!refElements || dataPriv.get( refElements[ i ], "globalEval" )
		);
	}
}


var rhtml = /<|&#?\w+;/;

function buildFragment( elems, context, scripts, selection, ignored ) {
	var elem, tmp, tag, wrap, attached, j,
		fragment = context.createDocumentFragment(),
		nodes = [],
		i = 0,
		l = elems.length;

	for ( ; i < l; i++ ) {
		elem = elems[ i ];

		if ( elem || elem === 0 ) {

			// Add nodes directly
			if ( toType( elem ) === "object" ) {

				// Support: Android <=4.0 only, PhantomJS 1 only
				// push.apply(_, arraylike) throws on ancient WebKit
				jQuery.merge( nodes, elem.nodeType ? [ elem ] : elem );

			// Convert non-html into a text node
			} else if ( !rhtml.test( elem ) ) {
				nodes.push( context.createTextNode( elem ) );

			// Convert html into DOM nodes
			} else {
				tmp = tmp || fragment.appendChild( context.createElement( "div" ) );

				// Deserialize a standard representation
				tag = ( rtagName.exec( elem ) || [ "", "" ] )[ 1 ].toLowerCase();
				wrap = wrapMap[ tag ] || wrapMap._default;
				tmp.innerHTML = wrap[ 1 ] + jQuery.htmlPrefilter( elem ) + wrap[ 2 ];

				// Descend through wrappers to the right content
				j = wrap[ 0 ];
				while ( j-- ) {
					tmp = tmp.lastChild;
				}

				// Support: Android <=4.0 only, PhantomJS 1 only
				// push.apply(_, arraylike) throws on ancient WebKit
				jQuery.merge( nodes, tmp.childNodes );

				// Remember the top-level container
				tmp = fragment.firstChild;

				// Ensure the created nodes are orphaned (trac-12392)
				tmp.textContent = "";
			}
		}
	}

	// Remove wrapper from fragment
	fragment.textContent = "";

	i = 0;
	while ( ( elem = nodes[ i++ ] ) ) {

		// Skip elements already in the context collection (trac-4087)
		if ( selection && jQuery.inArray( elem, selection ) > -1 ) {
			if ( ignored ) {
				ignored.push( elem );
			}
			continue;
		}

		attached = isAttached( elem );

		// Append to fragment
		tmp = getAll( fragment.appendChild( elem ), "script" );

		// Preserve script evaluation history
		if ( attached ) {
			setGlobalEval( tmp );
		}

		// Capture executables
		if ( scripts ) {
			j = 0;
			while ( ( elem = tmp[ j++ ] ) ) {
				if ( rscriptType.test( elem.type || "" ) ) {
					scripts.push( elem );
				}
			}
		}
	}

	return fragment;
}


var rtypenamespace = /^([^.]*)(?:\.(.+)|)/;

function returnTrue() {
	return true;
}

function returnFalse() {
	return false;
}

function on( elem, types, selector, data, fn, one ) {
	var origFn, type;

	// Types can be a map of types/handlers
	if ( typeof types === "object" ) {

		// ( types-Object, selector, data )
		if ( typeof selector !== "string" ) {

			// ( types-Object, data )
			data = data || selector;
			selector = undefined;
		}
		for ( type in types ) {
			on( elem, type, selector, data, types[ type ], one );
		}
		return elem;
	}

	if ( data == null && fn == null ) {

		// ( types, fn )
		fn = selector;
		data = selector = undefined;
	} else if ( fn == null ) {
		if ( typeof selector === "string" ) {

			// ( types, selector, fn )
			fn = data;
			data = undefined;
		} else {

			// ( types, data, fn )
			fn = data;
			data = selector;
			selector = undefined;
		}
	}
	if ( fn === false ) {
		fn = returnFalse;
	} else if ( !fn ) {
		return elem;
	}

	if ( one === 1 ) {
		origFn = fn;
		fn = function( event ) {

			// Can use an empty set, since event contains the info
			jQuery().off( event );
			return origFn.apply( this, arguments );
		};

		// Use same guid so caller can remove using origFn
		fn.guid = origFn.guid || ( origFn.guid = jQuery.guid++ );
	}
	return elem.each( function() {
		jQuery.event.add( this, types, fn, data, selector );
	} );
}

/*
 * Helper functions for managing events -- not part of the public interface.
 * Props to Dean Edwards' addEvent library for many of the ideas.
 */
jQuery.event = {

	global: {},

	add: function( elem, types, handler, data, selector ) {

		var handleObjIn, eventHandle, tmp,
			events, t, handleObj,
			special, handlers, type, namespaces, origType,
			elemData = dataPriv.get( elem );

		// Only attach events to objects that accept data
		if ( !acceptData( elem ) ) {
			return;
		}

		// Caller can pass in an object of custom data in lieu of the handler
		if ( handler.handler ) {
			handleObjIn = handler;
			handler = handleObjIn.handler;
			selector = handleObjIn.selector;
		}

		// Ensure that invalid selectors throw exceptions at attach time
		// Evaluate against documentElement in case elem is a non-element node (e.g., document)
		if ( selector ) {
			jQuery.find.matchesSelector( documentElement, selector );
		}

		// Make sure that the handler has a unique ID, used to find/remove it later
		if ( !handler.guid ) {
			handler.guid = jQuery.guid++;
		}

		// Init the element's event structure and main handler, if this is the first
		if ( !( events = elemData.events ) ) {
			events = elemData.events = Object.create( null );
		}
		if ( !( eventHandle = elemData.handle ) ) {
			eventHandle = elemData.handle = function( e ) {

				// Discard the second event of a jQuery.event.trigger() and
				// when an event is called after a page has unloaded
				return typeof jQuery !== "undefined" && jQuery.event.triggered !== e.type ?
					jQuery.event.dispatch.apply( elem, arguments ) : undefined;
			};
		}

		// Handle multiple events separated by a space
		types = ( types || "" ).match( rnothtmlwhite ) || [ "" ];
		t = types.length;
		while ( t-- ) {
			tmp = rtypenamespace.exec( types[ t ] ) || [];
			type = origType = tmp[ 1 ];
			namespaces = ( tmp[ 2 ] || "" ).split( "." ).sort();

			// There *must* be a type, no attaching namespace-only handlers
			if ( !type ) {
				continue;
			}

			// If event changes its type, use the special event handlers for the changed type
			special = jQuery.event.special[ type ] || {};

			// If selector defined, determine special event api type, otherwise given type
			type = ( selector ? special.delegateType : special.bindType ) || type;

			// Update special based on newly reset type
			special = jQuery.event.special[ type ] || {};

			// handleObj is passed to all event handlers
			handleObj = jQuery.extend( {
				type: type,
				origType: origType,
				data: data,
				handler: handler,
				guid: handler.guid,
				selector: selector,
				needsContext: selector && jQuery.expr.match.needsContext.test( selector ),
				namespace: namespaces.join( "." )
			}, handleObjIn );

			// Init the event handler queue if we're the first
			if ( !( handlers = events[ type ] ) ) {
				handlers = events[ type ] = [];
				handlers.delegateCount = 0;

				// Only use addEventListener if the special events handler returns false
				if ( !special.setup ||
					special.setup.call( elem, data, namespaces, eventHandle ) === false ) {

					if ( elem.addEventListener ) {
						elem.addEventListener( type, eventHandle );
					}
				}
			}

			if ( special.add ) {
				special.add.call( elem, handleObj );

				if ( !handleObj.handler.guid ) {
					handleObj.handler.guid = handler.guid;
				}
			}

			// Add to the element's handler list, delegates in front
			if ( selector ) {
				handlers.splice( handlers.delegateCount++, 0, handleObj );
			} else {
				handlers.push( handleObj );
			}

			// Keep track of which events have ever been used, for event optimization
			jQuery.event.global[ type ] = true;
		}

	},

	// Detach an event or set of events from an element
	remove: function( elem, types, handler, selector, mappedTypes ) {

		var j, origCount, tmp,
			events, t, handleObj,
			special, handlers, type, namespaces, origType,
			elemData = dataPriv.hasData( elem ) && dataPriv.get( elem );

		if ( !elemData || !( events = elemData.events ) ) {
			return;
		}

		// Once for each type.namespace in types; type may be omitted
		types = ( types || "" ).match( rnothtmlwhite ) || [ "" ];
		t = types.length;
		while ( t-- ) {
			tmp = rtypenamespace.exec( types[ t ] ) || [];
			type = origType = tmp[ 1 ];
			namespaces = ( tmp[ 2 ] || "" ).split( "." ).sort();

			// Unbind all events (on this namespace, if provided) for the element
			if ( !type ) {
				for ( type in events ) {
					jQuery.event.remove( elem, type + types[ t ], handler, selector, true );
				}
				continue;
			}

			special = jQuery.event.special[ type ] || {};
			type = ( selector ? special.delegateType : special.bindType ) || type;
			handlers = events[ type ] || [];
			tmp = tmp[ 2 ] &&
				new RegExp( "(^|\\.)" + namespaces.join( "\\.(?:.*\\.|)" ) + "(\\.|$)" );

			// Remove matching events
			origCount = j = handlers.length;
			while ( j-- ) {
				handleObj = handlers[ j ];

				if ( ( mappedTypes || origType === handleObj.origType ) &&
					( !handler || handler.guid === handleObj.guid ) &&
					( !tmp || tmp.test( handleObj.namespace ) ) &&
					( !selector || selector === handleObj.selector ||
						selector === "**" && handleObj.selector ) ) {
					handlers.splice( j, 1 );

					if ( handleObj.selector ) {
						handlers.delegateCount--;
					}
					if ( special.remove ) {
						special.remove.call( elem, handleObj );
					}
				}
			}

			// Remove generic event handler if we removed something and no more handlers exist
			// (avoids potential for endless recursion during removal of special event handlers)
			if ( origCount && !handlers.length ) {
				if ( !special.teardown ||
					special.teardown.call( elem, namespaces, elemData.handle ) === false ) {

					jQuery.removeEvent( elem, type, elemData.handle );
				}

				delete events[ type ];
			}
		}

		// Remove data and the expando if it's no longer used
		if ( jQuery.isEmptyObject( events ) ) {
			dataPriv.remove( elem, "handle events" );
		}
	},

	dispatch: function( nativeEvent ) {

		var i, j, ret, matched, handleObj, handlerQueue,
			args = new Array( arguments.length ),

			// Make a writable jQuery.Event from the native event object
			event = jQuery.event.fix( nativeEvent ),

			handlers = (
				dataPriv.get( this, "events" ) || Object.create( null )
			)[ event.type ] || [],
			special = jQuery.event.special[ event.type ] || {};

		// Use the fix-ed jQuery.Event rather than the (read-only) native event
		args[ 0 ] = event;

		for ( i = 1; i < arguments.length; i++ ) {
			args[ i ] = arguments[ i ];
		}

		event.delegateTarget = this;

		// Call the preDispatch hook for the mapped type, and let it bail if desired
		if ( special.preDispatch && special.preDispatch.call( this, event ) === false ) {
			return;
		}

		// Determine handlers
		handlerQueue = jQuery.event.handlers.call( this, event, handlers );

		// Run delegates first; they may want to stop propagation beneath us
		i = 0;
		while ( ( matched = handlerQueue[ i++ ] ) && !event.isPropagationStopped() ) {
			event.currentTarget = matched.elem;

			j = 0;
			while ( ( handleObj = matched.handlers[ j++ ] ) &&
				!event.isImmediatePropagationStopped() ) {

				// If the event is namespaced, then each handler is only invoked if it is
				// specially universal or its namespaces are a superset of the event's.
				if ( !event.rnamespace || handleObj.namespace === false ||
					event.rnamespace.test( handleObj.namespace ) ) {

					event.handleObj = handleObj;
					event.data = handleObj.data;

					ret = ( ( jQuery.event.special[ handleObj.origType ] || {} ).handle ||
						handleObj.handler ).apply( matched.elem, args );

					if ( ret !== undefined ) {
						if ( ( event.result = ret ) === false ) {
							event.preventDefault();
							event.stopPropagation();
						}
					}
				}
			}
		}

		// Call the postDispatch hook for the mapped type
		if ( special.postDispatch ) {
			special.postDispatch.call( this, event );
		}

		return event.result;
	},

	handlers: function( event, handlers ) {
		var i, handleObj, sel, matchedHandlers, matchedSelectors,
			handlerQueue = [],
			delegateCount = handlers.delegateCount,
			cur = event.target;

		// Find delegate handlers
		if ( delegateCount &&

			// Support: IE <=9
			// Black-hole SVG <use> instance trees (trac-13180)
			cur.nodeType &&

			// Support: Firefox <=42
			// Suppress spec-violating clicks indicating a non-primary pointer button (trac-3861)
			// https://www.w3.org/TR/DOM-Level-3-Events/#event-type-click
			// Support: IE 11 only
			// ...but not arrow key "clicks" of radio inputs, which can have `button` -1 (gh-2343)
			!( event.type === "click" && event.button >= 1 ) ) {

			for ( ; cur !== this; cur = cur.parentNode || this ) {

				// Don't check non-elements (trac-13208)
				// Don't process clicks on disabled elements (trac-6911, trac-8165, trac-11382, trac-11764)
				if ( cur.nodeType === 1 && !( event.type === "click" && cur.disabled === true ) ) {
					matchedHandlers = [];
					matchedSelectors = {};
					for ( i = 0; i < delegateCount; i++ ) {
						handleObj = handlers[ i ];

						// Don't conflict with Object.prototype properties (trac-13203)
						sel = handleObj.selector + " ";

						if ( matchedSelectors[ sel ] === undefined ) {
							matchedSelectors[ sel ] = handleObj.needsContext ?
								jQuery( sel, this ).index( cur ) > -1 :
								jQuery.find( sel, this, null, [ cur ] ).length;
						}
						if ( matchedSelectors[ sel ] ) {
							matchedHandlers.push( handleObj );
						}
					}
					if ( matchedHandlers.length ) {
						handlerQueue.push( { elem: cur, handlers: matchedHandlers } );
					}
				}
			}
		}

		// Add the remaining (directly-bound) handlers
		cur = this;
		if ( delegateCount < handlers.length ) {
			handlerQueue.push( { elem: cur, handlers: handlers.slice( delegateCount ) } );
		}

		return handlerQueue;
	},

	addProp: function( name, hook ) {
		Object.defineProperty( jQuery.Event.prototype, name, {
			enumerable: true,
			configurable: true,

			get: isFunction( hook ) ?
				function() {
					if ( this.originalEvent ) {
						return hook( this.originalEvent );
					}
				} :
				function() {
					if ( this.originalEvent ) {
						return this.originalEvent[ name ];
					}
				},

			set: function( value ) {
				Object.defineProperty( this, name, {
					enumerable: true,
					configurable: true,
					writable: true,
					value: value
				} );
			}
		} );
	},

	fix: function( originalEvent ) {
		return originalEvent[ jQuery.expando ] ?
			originalEvent :
			new jQuery.Event( originalEvent );
	},

	special: {
		load: {

			// Prevent triggered image.load events from bubbling to window.load
			noBubble: true
		},
		click: {

			// Utilize native event to ensure correct state for checkable inputs
			setup: function( data ) {

				// For mutual compressibility with _default, replace `this` access with a local var.
				// `|| data` is dead code meant only to preserve the variable through minification.
				var el = this || data;

				// Claim the first handler
				if ( rcheckableType.test( el.type ) &&
					el.click && nodeName( el, "input" ) ) {

					// dataPriv.set( el, "click", ... )
					leverageNative( el, "click", true );
				}

				// Return false to allow normal processing in the caller
				return false;
			},
			trigger: function( data ) {

				// For mutual compressibility with _default, replace `this` access with a local var.
				// `|| data` is dead code meant only to preserve the variable through minification.
				var el = this || data;

				// Force setup before triggering a click
				if ( rcheckableType.test( el.type ) &&
					el.click && nodeName( el, "input" ) ) {

					leverageNative( el, "click" );
				}

				// Return non-false to allow normal event-path propagation
				return true;
			},

			// For cross-browser consistency, suppress native .click() on links
			// Also prevent it if we're currently inside a leveraged native-event stack
			_default: function( event ) {
				var target = event.target;
				return rcheckableType.test( target.type ) &&
					target.click && nodeName( target, "input" ) &&
					dataPriv.get( target, "click" ) ||
					nodeName( target, "a" );
			}
		},

		beforeunload: {
			postDispatch: function( event ) {

				// Support: Firefox 20+
				// Firefox doesn't alert if the returnValue field is not set.
				if ( event.result !== undefined && event.originalEvent ) {
					event.originalEvent.returnValue = event.result;
				}
			}
		}
	}
};

// Ensure the presence of an event listener that handles manually-triggered
// synthetic events by interrupting progress until reinvoked in response to
// *native* events that it fires directly, ensuring that state changes have
// already occurred before other listeners are invoked.
function leverageNative( el, type, isSetup ) {

	// Missing `isSetup` indicates a trigger call, which must force setup through jQuery.event.add
	if ( !isSetup ) {
		if ( dataPriv.get( el, type ) === undefined ) {
			jQuery.event.add( el, type, returnTrue );
		}
		return;
	}

	// Register the controller as a special universal handler for all event namespaces
	dataPriv.set( el, type, false );
	jQuery.event.add( el, type, {
		namespace: false,
		handler: function( event ) {
			var result,
				saved = dataPriv.get( this, type );

			// This controller function is invoked under multiple circumstances,
			// differentiated by the stored value in `saved`:
			// 1. For an outer synthetic `.trigger()`ed event (detected by
			//    `event.isTrigger & 1` and non-array `saved`), it records arguments
			//    as an array and fires an [inner] native event to prompt state
			//    changes that should be observed by registered listeners (such as
			//    checkbox toggling and focus updating), then clears the stored value.
			// 2. For an [inner] native event (detected by `saved` being
			//    an array), it triggers an inner synthetic event, records the
			//    result, and preempts propagation to further jQuery listeners.
			// 3. For an inner synthetic event (detected by `event.isTrigger & 1` and
			//    array `saved`), it prevents double-propagation of surrogate events
			//    but otherwise allows everything to proceed (particularly including
			//    further listeners).
			// Possible `saved` data shapes: `[...], `{ value }`, `false`.
			if ( ( event.isTrigger & 1 ) && this[ type ] ) {

				// Interrupt processing of the outer synthetic .trigger()ed event
				if ( !saved.length ) {

					// Store arguments for use when handling the inner native event
					// There will always be at least one argument (an event object),
					// so this array will not be confused with a leftover capture object.
					saved = slice.call( arguments );
					dataPriv.set( this, type, saved );

					// Trigger the native event and capture its result
					this[ type ]();
					result = dataPriv.get( this, type );
					dataPriv.set( this, type, false );

					if ( saved !== result ) {

						// Cancel the outer synthetic event
						event.stopImmediatePropagation();
						event.preventDefault();

						// Support: Chrome 86+
						// In Chrome, if an element having a focusout handler is
						// blurred by clicking outside of it, it invokes the handler
						// synchronously. If that handler calls `.remove()` on
						// the element, the data is cleared, leaving `result`
						// undefined. We need to guard against this.
						return result && result.value;
					}

				// If this is an inner synthetic event for an event with a bubbling
				// surrogate (focus or blur), assume that the surrogate already
				// propagated from triggering the native event and prevent that
				// from happening again here.
				} else if ( ( jQuery.event.special[ type ] || {} ).delegateType ) {
					event.stopPropagation();
				}

			// If this is a native event triggered above, everything is now in order.
			// Fire an inner synthetic event with the original arguments.
			} else if ( saved.length ) {

				// ...and capture the result
				dataPriv.set( this, type, {
					value: jQuery.event.trigger(
						saved[ 0 ],
						saved.slice( 1 ),
						this
					)
				} );

				// Abort handling of the native event by all jQuery handlers while allowing
				// native handlers on the same element to run. On target, this is achieved
				// by stopping immediate propagation just on the jQuery event. However,
				// the native event is re-wrapped by a jQuery one on each level of the
				// propagation so the only way to stop it for jQuery is to stop it for
				// everyone via native `stopPropagation()`. This is not a problem for
				// focus/blur which don't bubble, but it does also stop click on checkboxes
				// and radios. We accept this limitation.
				event.stopPropagation();
				event.isImmediatePropagationStopped = returnTrue;
			}
		}
	} );
}

jQuery.removeEvent = function( elem, type, handle ) {

	// This "if" is needed for plain objects
	if ( elem.removeEventListener ) {
		elem.removeEventListener( type, handle );
	}
};

jQuery.Event = function( src, props ) {

	// Allow instantiation without the 'new' keyword
	if ( !( this instanceof jQuery.Event ) ) {
		return new jQuery.Event( src, props );
	}

	// Event object
	if ( src && src.type ) {
		this.originalEvent = src;
		this.type = src.type;

		// Events bubbling up the document may have been marked as prevented
		// by a handler lower down the tree; reflect the correct value.
		this.isDefaultPrevented = src.defaultPrevented ||
				src.defaultPrevented === undefined &&

				// Support: Android <=2.3 only
				src.returnValue === false ?
			returnTrue :
			returnFalse;

		// Create target properties
		// Support: Safari <=6 - 7 only
		// Target should not be a text node (trac-504, trac-13143)
		this.target = ( src.target && src.target.nodeType === 3 ) ?
			src.target.parentNode :
			src.target;

		this.currentTarget = src.currentTarget;
		this.relatedTarget = src.relatedTarget;

	// Event type
	} else {
		this.type = src;
	}

	// Put explicitly provided properties onto the event object
	if ( props ) {
		jQuery.extend( this, props );
	}

	// Create a timestamp if incoming event doesn't have one
	this.timeStamp = src && src.timeStamp || Date.now();

	// Mark it as fixed
	this[ jQuery.expando ] = true;
};

// jQuery.Event is based on DOM3 Events as specified by the ECMAScript Language Binding
// https://www.w3.org/TR/2003/WD-DOM-Level-3-Events-20030331/ecma-script-binding.html
jQuery.Event.prototype = {
	constructor: jQuery.Event,
	isDefaultPrevented: returnFalse,
	isPropagationStopped: returnFalse,
	isImmediatePropagationStopped: returnFalse,
	isSimulated: false,

	preventDefault: function() {
		var e = this.originalEvent;

		this.isDefaultPrevented = returnTrue;

		if ( e && !this.isSimulated ) {
			e.preventDefault();
		}
	},
	stopPropagation: function() {
		var e = this.originalEvent;

		this.isPropagationStopped = returnTrue;

		if ( e && !this.isSimulated ) {
			e.stopPropagation();
		}
	},
	stopImmediatePropagation: function() {
		var e = this.originalEvent;

		this.isImmediatePropagationStopped = returnTrue;

		if ( e && !this.isSimulated ) {
			e.stopImmediatePropagation();
		}

		this.stopPropagation();
	}
};

// Includes all common event props including KeyEvent and MouseEvent specific props
jQuery.each( {
	altKey: true,
	bubbles: true,
	cancelable: true,
	changedTouches: true,
	ctrlKey: true,
	detail: true,
	eventPhase: true,
	metaKey: true,
	pageX: true,
	pageY: true,
	shiftKey: true,
	view: true,
	"char": true,
	code: true,
	charCode: true,
	key: true,
	keyCode: true,
	button: true,
	buttons: true,
	clientX: true,
	clientY: true,
	offsetX: true,
	offsetY: true,
	pointerId: true,
	pointerType: true,
	screenX: true,
	screenY: true,
	targetTouches: true,
	toElement: true,
	touches: true,
	which: true
}, jQuery.event.addProp );

jQuery.each( { focus: "focusin", blur: "focusout" }, function( type, delegateType ) {

	function focusMappedHandler( nativeEvent ) {
		if ( document.documentMode ) {

			// Support: IE 11+
			// Attach a single focusin/focusout handler on the document while someone wants
			// focus/blur. This is because the former are synchronous in IE while the latter
			// are async. In other browsers, all those handlers are invoked synchronously.

			// `handle` from private data would already wrap the event, but we need
			// to change the `type` here.
			var handle = dataPriv.get( this, "handle" ),
				event = jQuery.event.fix( nativeEvent );
			event.type = nativeEvent.type === "focusin" ? "focus" : "blur";
			event.isSimulated = true;

			// First, handle focusin/focusout
			handle( nativeEvent );

			// ...then, handle focus/blur
			//
			// focus/blur don't bubble while focusin/focusout do; simulate the former by only
			// invoking the handler at the lower level.
			if ( event.target === event.currentTarget ) {

				// The setup part calls `leverageNative`, which, in turn, calls
				// `jQuery.event.add`, so event handle will already have been set
				// by this point.
				handle( event );
			}
		} else {

			// For non-IE browsers, attach a single capturing handler on the document
			// while someone wants focusin/focusout.
			jQuery.event.simulate( delegateType, nativeEvent.target,
				jQuery.event.fix( nativeEvent ) );
		}
	}

	jQuery.event.special[ type ] = {

		// Utilize native event if possible so blur/focus sequence is correct
		setup: function() {

			var attaches;

			// Claim the first handler
			// dataPriv.set( this, "focus", ... )
			// dataPriv.set( this, "blur", ... )
			leverageNative( this, type, true );

			if ( document.documentMode ) {

				// Support: IE 9 - 11+
				// We use the same native handler for focusin & focus (and focusout & blur)
				// so we need to coordinate setup & teardown parts between those events.
				// Use `delegateType` as the key as `type` is already used by `leverageNative`.
				attaches = dataPriv.get( this, delegateType );
				if ( !attaches ) {
					this.addEventListener( delegateType, focusMappedHandler );
				}
				dataPriv.set( this, delegateType, ( attaches || 0 ) + 1 );
			} else {

				// Return false to allow normal processing in the caller
				return false;
			}
		},
		trigger: function() {

			// Force setup before trigger
			leverageNative( this, type );

			// Return non-false to allow normal event-path propagation
			return true;
		},

		teardown: function() {
			var attaches;

			if ( document.documentMode ) {
				attaches = dataPriv.get( this, delegateType ) - 1;
				if ( !attaches ) {
					this.removeEventListener( delegateType, focusMappedHandler );
					dataPriv.remove( this, delegateType );
				} else {
					dataPriv.set( this, delegateType, attaches );
				}
			} else {

				// Return false to indicate standard teardown should be applied
				return false;
			}
		},

		// Suppress native focus or blur if we're currently inside
		// a leveraged native-event stack
		_default: function( event ) {
			return dataPriv.get( event.target, type );
		},

		delegateType: delegateType
	};

	// Support: Firefox <=44
	// Firefox doesn't have focus(in | out) events
	// Related ticket - https://bugzilla.mozilla.org/show_bug.cgi?id=687787
	//
	// Support: Chrome <=48 - 49, Safari <=9.0 - 9.1
	// focus(in | out) events fire after focus & blur events,
	// which is spec violation - http://www.w3.org/TR/DOM-Level-3-Events/#events-focusevent-event-order
	// Related ticket - https://bugs.chromium.org/p/chromium/issues/detail?id=449857
	//
	// Support: IE 9 - 11+
	// To preserve relative focusin/focus & focusout/blur event order guaranteed on the 3.x branch,
	// attach a single handler for both events in IE.
	jQuery.event.special[ delegateType ] = {
		setup: function() {

			// Handle: regular nodes (via `this.ownerDocument`), window
			// (via `this.document`) & document (via `this`).
			var doc = this.ownerDocument || this.document || this,
				dataHolder = document.documentMode ? this : doc,
				attaches = dataPriv.get( dataHolder, delegateType );

			// Support: IE 9 - 11+
			// We use the same native handler for focusin & focus (and focusout & blur)
			// so we need to coordinate setup & teardown parts between those events.
			// Use `delegateType` as the key as `type` is already used by `leverageNative`.
			if ( !attaches ) {
				if ( document.documentMode ) {
					this.addEventListener( delegateType, focusMappedHandler );
				} else {
					doc.addEventListener( type, focusMappedHandler, true );
				}
			}
			dataPriv.set( dataHolder, delegateType, ( attaches || 0 ) + 1 );
		},
		teardown: function() {
			var doc = this.ownerDocument || this.document || this,
				dataHolder = document.documentMode ? this : doc,
				attaches = dataPriv.get( dataHolder, delegateType ) - 1;

			if ( !attaches ) {
				if ( document.documentMode ) {
					this.removeEventListener( delegateType, focusMappedHandler );
				} else {
					doc.removeEventListener( type, focusMappedHandler, true );
				}
				dataPriv.remove( dataHolder, delegateType );
			} else {
				dataPriv.set( dataHolder, delegateType, attaches );
			}
		}
	};
} );

// Create mouseenter/leave events using mouseover/out and event-time checks
// so that event delegation works in jQuery.
// Do the same for pointerenter/pointerleave and pointerover/pointerout
//
// Support: Safari 7 only
// Safari sends mouseenter too often; see:
// https://bugs.chromium.org/p/chromium/issues/detail?id=470258
// for the description of the bug (it existed in older Chrome versions as well).
jQuery.each( {
	mouseenter: "mouseover",
	mouseleave: "mouseout",
	pointerenter: "pointerover",
	pointerleave: "pointerout"
}, function( orig, fix ) {
	jQuery.event.special[ orig ] = {
		delegateType: fix,
		bindType: fix,

		handle: function( event ) {
			var ret,
				target = this,
				related = event.relatedTarget,
				handleObj = event.handleObj;

			// For mouseenter/leave call the handler if related is outside the target.
			// NB: No relatedTarget if the mouse left/entered the browser window
			if ( !related || ( related !== target && !jQuery.contains( target, related ) ) ) {
				event.type = handleObj.origType;
				ret = handleObj.handler.apply( this, arguments );
				event.type = fix;
			}
			return ret;
		}
	};
} );

jQuery.fn.extend( {

	on: function( types, selector, data, fn ) {
		return on( this, types, selector, data, fn );
	},
	one: function( types, selector, data, fn ) {
		return on( this, types, selector, data, fn, 1 );
	},
	off: function( types, selector, fn ) {
		var handleObj, type;
		if ( types && types.preventDefault && types.handleObj ) {

			// ( event )  dispatched jQuery.Event
			handleObj = types.handleObj;
			jQuery( types.delegateTarget ).off(
				handleObj.namespace ?
					handleObj.origType + "." + handleObj.namespace :
					handleObj.origType,
				handleObj.selector,
				handleObj.handler
			);
			return this;
		}
		if ( typeof types === "object" ) {

			// ( types-object [, selector] )
			for ( type in types ) {
				this.off( type, selector, types[ type ] );
			}
			return this;
		}
		if ( selector === false || typeof selector === "function" ) {

			// ( types [, fn] )
			fn = selector;
			selector = undefined;
		}
		if ( fn === false ) {
			fn = returnFalse;
		}
		return this.each( function() {
			jQuery.event.remove( this, types, fn, selector );
		} );
	}
} );


var

	// Support: IE <=10 - 11, Edge 12 - 13 only
	// In IE/Edge using regex groups here causes severe slowdowns.
	// See https://connect.microsoft.com/IE/feedback/details/1736512/
	rnoInnerhtml = /<script|<style|<link/i,

	// checked="checked" or checked
	rchecked = /checked\s*(?:[^=]|=\s*.checked.)/i,

	rcleanScript = /^\s*<!\[CDATA\[|\]\]>\s*$/g;

// Prefer a tbody over its parent table for containing new rows
function manipulationTarget( elem, content ) {
	if ( nodeName( elem, "table" ) &&
		nodeName( content.nodeType !== 11 ? content : content.firstChild, "tr" ) ) {

		return jQuery( elem ).children( "tbody" )[ 0 ] || elem;
	}

	return elem;
}

// Replace/restore the type attribute of script elements for safe DOM manipulation
function disableScript( elem ) {
	elem.type = ( elem.getAttribute( "type" ) !== null ) + "/" + elem.type;
	return elem;
}
function restoreScript( elem ) {
	if ( ( elem.type || "" ).slice( 0, 5 ) === "true/" ) {
		elem.type = elem.type.slice( 5 );
	} else {
		elem.removeAttribute( "type" );
	}

	return elem;
}

function cloneCopyEvent( src, dest ) {
	var i, l, type, pdataOld, udataOld, udataCur, events;

	if ( dest.nodeType !== 1 ) {
		return;
	}

	// 1. Copy private data: events, handlers, etc.
	if ( dataPriv.hasData( src ) ) {
		pdataOld = dataPriv.get( src );
		events = pdataOld.events;

		if ( events ) {
			dataPriv.remove( dest, "handle events" );

			for ( type in events ) {
				for ( i = 0, l = events[ type ].length; i < l; i++ ) {
					jQuery.event.add( dest, type, events[ type ][ i ] );
				}
			}
		}
	}

	// 2. Copy user data
	if ( dataUser.hasData( src ) ) {
		udataOld = dataUser.access( src );
		udataCur = jQuery.extend( {}, udataOld );

		dataUser.set( dest, udataCur );
	}
}

// Fix IE bugs, see support tests
function fixInput( src, dest ) {
	var nodeName = dest.nodeName.toLowerCase();

	// Fails to persist the checked state of a cloned checkbox or radio button.
	if ( nodeName === "input" && rcheckableType.test( src.type ) ) {
		dest.checked = src.checked;

	// Fails to return the selected option to the default selected state when cloning options
	} else if ( nodeName === "input" || nodeName === "textarea" ) {
		dest.defaultValue = src.defaultValue;
	}
}

function domManip( collection, args, callback, ignored ) {

	// Flatten any nested arrays
	args = flat( args );

	var fragment, first, scripts, hasScripts, node, doc,
		i = 0,
		l = collection.length,
		iNoClone = l - 1,
		value = args[ 0 ],
		valueIsFunction = isFunction( value );

	// We can't cloneNode fragments that contain checked, in WebKit
	if ( valueIsFunction ||
			( l > 1 && typeof value === "string" &&
				!support.checkClone && rchecked.test( value ) ) ) {
		return collection.each( function( index ) {
			var self = collection.eq( index );
			if ( valueIsFunction ) {
				args[ 0 ] = value.call( this, index, self.html() );
			}
			domManip( self, args, callback, ignored );
		} );
	}

	if ( l ) {
		fragment = buildFragment( args, collection[ 0 ].ownerDocument, false, collection, ignored );
		first = fragment.firstChild;

		if ( fragment.childNodes.length === 1 ) {
			fragment = first;
		}

		// Require either new content or an interest in ignored elements to invoke the callback
		if ( first || ignored ) {
			scripts = jQuery.map( getAll( fragment, "script" ), disableScript );
			hasScripts = scripts.length;

			// Use the original fragment for the last item
			// instead of the first because it can end up
			// being emptied incorrectly in certain situations (trac-8070).
			for ( ; i < l; i++ ) {
				node = fragment;

				if ( i !== iNoClone ) {
					node = jQuery.clone( node, true, true );

					// Keep references to cloned scripts for later restoration
					if ( hasScripts ) {

						// Support: Android <=4.0 only, PhantomJS 1 only
						// push.apply(_, arraylike) throws on ancient WebKit
						jQuery.merge( scripts, getAll( node, "script" ) );
					}
				}

				callback.call( collection[ i ], node, i );
			}

			if ( hasScripts ) {
				doc = scripts[ scripts.length - 1 ].ownerDocument;

				// Re-enable scripts
				jQuery.map( scripts, restoreScript );

				// Evaluate executable scripts on first document insertion
				for ( i = 0; i < hasScripts; i++ ) {
					node = scripts[ i ];
					if ( rscriptType.test( node.type || "" ) &&
						!dataPriv.access( node, "globalEval" ) &&
						jQuery.contains( doc, node ) ) {

						if ( node.src && ( node.type || "" ).toLowerCase()  !== "module" ) {

							// Optional AJAX dependency, but won't run scripts if not present
							if ( jQuery._evalUrl && !node.noModule ) {
								jQuery._evalUrl( node.src, {
									nonce: node.nonce || node.getAttribute( "nonce" )
								}, doc );
							}
						} else {

							// Unwrap a CDATA section containing script contents. This shouldn't be
							// needed as in XML documents they're already not visible when
							// inspecting element contents and in HTML documents they have no
							// meaning but we're preserving that logic for backwards compatibility.
							// This will be removed completely in 4.0. See gh-4904.
							DOMEval( node.textContent.replace( rcleanScript, "" ), node, doc );
						}
					}
				}
			}
		}
	}

	return collection;
}

function remove( elem, selector, keepData ) {
	var node,
		nodes = selector ? jQuery.filter( selector, elem ) : elem,
		i = 0;

	for ( ; ( node = nodes[ i ] ) != null; i++ ) {
		if ( !keepData && node.nodeType === 1 ) {
			jQuery.cleanData( getAll( node ) );
		}

		if ( node.parentNode ) {
			if ( keepData && isAttached( node ) ) {
				setGlobalEval( getAll( node, "script" ) );
			}
			node.parentNode.removeChild( node );
		}
	}

	return elem;
}

jQuery.extend( {
	htmlPrefilter: function( html ) {
		return html;
	},

	clone: function( elem, dataAndEvents, deepDataAndEvents ) {
		var i, l, srcElements, destElements,
			clone = elem.cloneNode( true ),
			inPage = isAttached( elem );

		// Fix IE cloning issues
		if ( !support.noCloneChecked && ( elem.nodeType === 1 || elem.nodeType === 11 ) &&
				!jQuery.isXMLDoc( elem ) ) {

			// We eschew jQuery#find here for performance reasons:
			// https://jsperf.com/getall-vs-sizzle/2
			destElements = getAll( clone );
			srcElements = getAll( elem );

			for ( i = 0, l = srcElements.length; i < l; i++ ) {
				fixInput( srcElements[ i ], destElements[ i ] );
			}
		}

		// Copy the events from the original to the clone
		if ( dataAndEvents ) {
			if ( deepDataAndEvents ) {
				srcElements = srcElements || getAll( elem );
				destElements = destElements || getAll( clone );

				for ( i = 0, l = srcElements.length; i < l; i++ ) {
					cloneCopyEvent( srcElements[ i ], destElements[ i ] );
				}
			} else {
				cloneCopyEvent( elem, clone );
			}
		}

		// Preserve script evaluation history
		destElements = getAll( clone, "script" );
		if ( destElements.length > 0 ) {
			setGlobalEval( destElements, !inPage && getAll( elem, "script" ) );
		}

		// Return the cloned set
		return clone;
	},

	cleanData: function( elems ) {
		var data, elem, type,
			special = jQuery.event.special,
			i = 0;

		for ( ; ( elem = elems[ i ] ) !== undefined; i++ ) {
			if ( acceptData( elem ) ) {
				if ( ( data = elem[ dataPriv.expando ] ) ) {
					if ( data.events ) {
						for ( type in data.events ) {
							if ( special[ type ] ) {
								jQuery.event.remove( elem, type );

							// This is a shortcut to avoid jQuery.event.remove's overhead
							} else {
								jQuery.removeEvent( elem, type, data.handle );
							}
						}
					}

					// Support: Chrome <=35 - 45+
					// Assign undefined instead of using delete, see Data#remove
					elem[ dataPriv.expando ] = undefined;
				}
				if ( elem[ dataUser.expando ] ) {

					// Support: Chrome <=35 - 45+
					// Assign undefined instead of using delete, see Data#remove
					elem[ dataUser.expando ] = undefined;
				}
			}
		}
	}
} );

jQuery.fn.extend( {
	detach: function( selector ) {
		return remove( this, selector, true );
	},

	remove: function( selector ) {
		return remove( this, selector );
	},

	text: function( value ) {
		return access( this, function( value ) {
			return value === undefined ?
				jQuery.text( this ) :
				this.empty().each( function() {
					if ( this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9 ) {
						this.textContent = value;
					}
				} );
		}, null, value, arguments.length );
	},

	append: function() {
		return domManip( this, arguments, function( elem ) {
			if ( this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9 ) {
				var target = manipulationTarget( this, elem );
				target.appendChild( elem );
			}
		} );
	},

	prepend: function() {
		return domManip( this, arguments, function( elem ) {
			if ( this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9 ) {
				var target = manipulationTarget( this, elem );
				target.insertBefore( elem, target.firstChild );
			}
		} );
	},

	before: function() {
		return domManip( this, arguments, function( elem ) {
			if ( this.parentNode ) {
				this.parentNode.insertBefore( elem, this );
			}
		} );
	},

	after: function() {
		return domManip( this, arguments, function( elem ) {
			if ( this.parentNode ) {
				this.parentNode.insertBefore( elem, this.nextSibling );
			}
		} );
	},

	empty: function() {
		var elem,
			i = 0;

		for ( ; ( elem = this[ i ] ) != null; i++ ) {
			if ( elem.nodeType === 1 ) {

				// Prevent memory leaks
				jQuery.cleanData( getAll( elem, false ) );

				// Remove any remaining nodes
				elem.textContent = "";
			}
		}

		return this;
	},

	clone: function( dataAndEvents, deepDataAndEvents ) {
		dataAndEvents = dataAndEvents == null ? false : dataAndEvents;
		deepDataAndEvents = deepDataAndEvents == null ? dataAndEvents : deepDataAndEvents;

		return this.map( function() {
			return jQuery.clone( this, dataAndEvents, deepDataAndEvents );
		} );
	},

	html: function( value ) {
		return access( this, function( value ) {
			var elem = this[ 0 ] || {},
				i = 0,
				l = this.length;

			if ( value === undefined && elem.nodeType === 1 ) {
				return elem.innerHTML;
			}

			// See if we can take a shortcut and just use innerHTML
			if ( typeof value === "string" && !rnoInnerhtml.test( value ) &&
				!wrapMap[ ( rtagName.exec( value ) || [ "", "" ] )[ 1 ].toLowerCase() ] ) {

				value = jQuery.htmlPrefilter( value );

				try {
					for ( ; i < l; i++ ) {
						elem = this[ i ] || {};

						// Remove element nodes and prevent memory leaks
						if ( elem.nodeType === 1 ) {
							jQuery.cleanData( getAll( elem, false ) );
							elem.innerHTML = value;
						}
					}

					elem = 0;

				// If using innerHTML throws an exception, use the fallback method
				} catch ( _ ) {}
			}

			if ( elem ) {
				this.empty().append( value );
			}
		}, null, value, arguments.length );
	},

	replaceWith: function() {
		var ignored = [];

		// Make the changes, replacing each non-ignored context element with the new content
		return domManip( this, arguments, function( elem ) {
			var parent = this.parentNode;

			if ( jQuery.inArray( this, ignored ) < 0 ) {
				jQuery.cleanData( getAll( this ) );
				if ( parent ) {
					parent.replaceChild( elem, this );
				}
			}

		// Force callback invocation
		}, ignored );
	}
} );

jQuery.each( {
	appendTo: "append",
	prependTo: "prepend",
	insertBefore: "before",
	insertAfter: "after",
	replaceAll: "replaceWith"
}, function( name, original ) {
	jQuery.fn[ name ] = function( selector ) {
		var elems,
			ret = [],
			insert = jQuery( selector ),
			last = insert.length - 1,
			i = 0;

		for ( ; i <= last; i++ ) {
			elems = i === last ? this : this.clone( true );
			jQuery( insert[ i ] )[ original ]( elems );

			// Support: Android <=4.0 only, PhantomJS 1 only
			// .get() because push.apply(_, arraylike) throws on ancient WebKit
			push.apply( ret, elems.get() );
		}

		return this.pushStack( ret );
	};
} );
var rnumnonpx = new RegExp( "^(" + pnum + ")(?!px)[a-z%]+$", "i" );

var rcustomProp = /^--/;


var getStyles = function( elem ) {

		// Support: IE <=11 only, Firefox <=30 (trac-15098, trac-14150)
		// IE throws on elements created in popups
		// FF meanwhile throws on frame elements through "defaultView.getComputedStyle"
		var view = elem.ownerDocument.defaultView;

		if ( !view || !view.opener ) {
			view = window;
		}

		return view.getComputedStyle( elem );
	};

var swap = function( elem, options, callback ) {
	var ret, name,
		old = {};

	// Remember the old values, and insert the new ones
	for ( name in options ) {
		old[ name ] = elem.style[ name ];
		elem.style[ name ] = options[ name ];
	}

	ret = callback.call( elem );

	// Revert the old values
	for ( name in options ) {
		elem.style[ name ] = old[ name ];
	}

	return ret;
};


var rboxStyle = new RegExp( cssExpand.join( "|" ), "i" );



( function() {

	var pixelPositionVal, boxSizingReliableVal, scrollboxSizeVal, pixelBoxStylesVal,
		reliableMarginLeftVal, reliableTrDimensionsVal, reliableColDimensionsVal,
		container = document.createElement( "div" ),
		div = document.createElement( "div" ),
		table = document.createElement( "table" );

	// Finish early in limited (non-browser) environments
	if ( !div.style ) {
		return;
	}

	function roundPixelMeasures( measure ) {
		return Math.round( parseFloat( measure ) );
	}

	// Executing both pixelPosition & boxSizingReliable tests require only one layout
	// so they're executed at the same time to save the second computation.
	function computeStyleTests() {

		// This is a singleton, we need to execute it only once
		if ( !div ) {
			return;
		}

		container.style.cssText = "position:absolute;left:-11111px;width:60px;" +
			"margin-top:1px;padding:0;border:0";
		div.style.cssText =
			"position:relative;display:block;box-sizing:border-box;overflow:scroll;" +
			"margin:auto;border:1px;padding:1px;" +
			"width:60%;top:1%";
		documentElement.appendChild( container ).appendChild( div );

		var divStyle = window.getComputedStyle( div );

		// Support: Firefox <=48 - 61 only
		// Inside hidden iframes computed style is null in old Firefox.
		pixelPositionVal = divStyle && divStyle.top !== "1%";

		// Don't run until window is visible (https://github.com/jquery/jquery-ui/issues/2176)
		if ( div.offsetWidth === 0 ) {
			documentElement.removeChild( container ).textContent = "";
			return;
		}

		// Support: Android 4.0 - 4.3 only, Firefox <=3 - 44
		reliableMarginLeftVal = roundPixelMeasures( divStyle.marginLeft ) === 12;

		// Support: Android 4.0 - 4.3 only, Safari <=9.1 - 10.1, iOS <=7.0 - 9.3
		// Some styles come back with percentage values, even though they shouldn't
		div.style.right = "60%";
		pixelBoxStylesVal = roundPixelMeasures( divStyle.right ) === 36;

		// Support: IE 9 - 11 only
		// Detect misreporting of content dimensions for box-sizing:border-box elements
		boxSizingReliableVal = roundPixelMeasures( divStyle.width ) === 36;

		// Support: IE 9 only
		// Detect overflow:scroll screwiness (gh-3699)
		// Support: Chrome <=64
		// Don't get tricked when zoom affects offsetWidth (gh-4029)
		div.style.position = "absolute";
		scrollboxSizeVal = roundPixelMeasures( div.offsetWidth / 3 ) === 12;

		documentElement.removeChild( container );

		// Nullify the table so it wouldn't be stored in the memory;
		// it will also be a sign that checks were already performed.
		div = null;
	}

	// Executing table tests requires only one layout, so they're executed
	// at the same time to save the second computation.
	function computeTableStyleTests() {

		// This is a singleton, we need to execute it only once
		if ( !table ) {
			return;
		}

		var trStyle,
			col = document.createElement( "col" ),
			tr = document.createElement( "tr" ),
			td = document.createElement( "td" );

		table.style.cssText = "position:absolute;left:-11111px;" +
			"border-collapse:separate;border-spacing:0";
		tr.style.cssText = "box-sizing:content-box;border:1px solid;height:1px";
		td.style.cssText = "height:9px;width:9px;padding:0";

		col.span = 2;

		documentElement
			.appendChild( table )
			.appendChild( col )
			.parentNode
			.appendChild( tr )
			.appendChild( td )
			.parentNode
			.appendChild( td.cloneNode( true ) );

		// Don't run until window is visible
		if ( table.offsetWidth === 0 ) {
			documentElement.removeChild( table );
			return;
		}

		trStyle = window.getComputedStyle( tr );

		// Support: Firefox 135+
		// Firefox always reports computed width as if `span` was 1.
		// Support: Safari 18.3+
		// In Safari, computed width for columns is always 0.
		// In both these browsers, using `offsetWidth` solves the issue.
		// Support: IE 11+, Edge 15 - 18+
		// In IE/Edge, `<col>` computed width is `"auto"` unless `width` is set
		// explicitly via CSS so measurements there remain incorrect. Because of
		// the lack of a proper workaround, we accept this limitation, treating
		// IE/Edge as passing the test. Detect them by checking for
		// `msMatchesSelector`; despite Edge 15+ implementing `matches`, all
		// IE 9+ and Edge Legacy versions implement `msMatchesSelector` as well.
		reliableColDimensionsVal = !!documentElement.msMatchesSelector || Math.round( parseFloat(
			window.getComputedStyle( col ).width )
		) === 18;

		// Support: IE 9 - 11+, Edge 15 - 18+
		// IE/Edge misreport `getComputedStyle` of table rows with width/height
		// set in CSS while `offset*` properties report correct values.
		// Behavior in IE 9 is more subtle than in newer versions & it passes
		// some versions of this test; make sure not to make it pass there!
		//
		// Support: Firefox 70+
		// Only Firefox includes border widths
		// in computed dimensions for table rows. (gh-4529)
		reliableTrDimensionsVal = Math.round( parseFloat( trStyle.height ) +
			parseFloat( trStyle.borderTopWidth ) +
			parseFloat( trStyle.borderBottomWidth ) ) === tr.offsetHeight;

		documentElement.removeChild( table );

		// Nullify the table so it wouldn't be stored in the memory;
		// it will also be a sign that checks were already performed.
		table = null;
	}

	// Support: IE <=9 - 11 only
	// Style of cloned element affects source element cloned (trac-8908)
	div.style.backgroundClip = "content-box";
	div.cloneNode( true ).style.backgroundClip = "";
	support.clearCloneStyle = div.style.backgroundClip === "content-box";

	jQuery.extend( support, {
		boxSizingReliable: function() {
			computeStyleTests();
			return boxSizingReliableVal;
		},
		pixelBoxStyles: function() {
			computeStyleTests();
			return pixelBoxStylesVal;
		},
		pixelPosition: function() {
			computeStyleTests();
			return pixelPositionVal;
		},
		reliableMarginLeft: function() {
			computeStyleTests();
			return reliableMarginLeftVal;
		},
		scrollboxSize: function() {
			computeStyleTests();
			return scrollboxSizeVal;
		},

		reliableTrDimensions: function() {
			computeTableStyleTests();
			return reliableTrDimensionsVal;
		},
		reliableColDimensions: function() {
			computeTableStyleTests();
			return reliableColDimensionsVal;
		}
	} );
} )();


function curCSS( elem, name, computed ) {
	var width, minWidth, maxWidth, ret,
		isCustomProp = rcustomProp.test( name ),

		// Support: Firefox 51+
		// Retrieving style before computed somehow
		// fixes an issue with getting wrong values
		// on detached elements
		style = elem.style;

	computed = computed || getStyles( elem );

	// getPropertyValue is needed for:
	//   .css('filter') (IE 9 only, trac-12537)
	//   .css('--customProperty) (gh-3144)
	if ( computed ) {

		// A fallback to direct property access is needed as `computed`, being
		// the output of `getComputedStyle`, contains camelCased keys and
		// `getPropertyValue` requires kebab-case ones.
		//
		// Support: IE <=9 - 11+
		// IE only supports `"float"` in `getPropertyValue`; in computed styles
		// it's only available as `"cssFloat"`. We no longer modify properties
		// sent to `.css()` apart from camelCasing, so we need to check both.
		// Normally, this would create difference in behavior: if
		// `getPropertyValue` returns an empty string, the value returned
		// by `.css()` would be `undefined`. This is usually the case for
		// disconnected elements. However, in IE even disconnected elements
		// with no styles return `"none"` for `getPropertyValue( "float" )`
		ret = computed.getPropertyValue( name ) || computed[ name ];

		if ( isCustomProp && ret ) {

			// Support: Firefox 105+, Chrome <=105+
			// Spec requires trimming whitespace for custom properties (gh-4926).
			// Firefox only trims leading whitespace. Chrome just collapses
			// both leading & trailing whitespace to a single space.
			//
			// Fall back to `undefined` if empty string returned.
			// This collapses a missing definition with property defined
			// and set to an empty string but there's no standard API
			// allowing us to differentiate them without a performance penalty
			// and returning `undefined` aligns with older jQuery.
			//
			// rtrimCSS treats U+000D CARRIAGE RETURN and U+000C FORM FEED
			// as whitespace while CSS does not, but this is not a problem
			// because CSS preprocessing replaces them with U+000A LINE FEED
			// (which *is* CSS whitespace)
			// https://www.w3.org/TR/css-syntax-3/#input-preprocessing
			ret = ret.replace( rtrimCSS, "$1" ) || undefined;
		}

		if ( ret === "" && !isAttached( elem ) ) {
			ret = jQuery.style( elem, name );
		}

		// A tribute to the "awesome hack by Dean Edwards"
		// Android Browser returns percentage for some values,
		// but width seems to be reliably pixels.
		// This is against the CSSOM draft spec:
		// https://drafts.csswg.org/cssom/#resolved-values
		if ( !support.pixelBoxStyles() && rnumnonpx.test( ret ) && rboxStyle.test( name ) ) {

			// Remember the original values
			width = style.width;
			minWidth = style.minWidth;
			maxWidth = style.maxWidth;

			// Put in the new values to get a computed value out
			style.minWidth = style.maxWidth = style.width = ret;
			ret = computed.width;

			// Revert the changed values
			style.width = width;
			style.minWidth = minWidth;
			style.maxWidth = maxWidth;
		}
	}

	return ret !== undefined ?

		// Support: IE <=9 - 11 only
		// IE returns zIndex value as an integer.
		ret + "" :
		ret;
}


function addGetHookIf( conditionFn, hookFn ) {

	// Define the hook, we'll check on the first run if it's really needed.
	return {
		get: function() {
			if ( conditionFn() ) {

				// Hook not needed (or it's not possible to use it due
				// to missing dependency), remove it.
				delete this.get;
				return;
			}

			// Hook needed; redefine it so that the support test is not executed again.
			return ( this.get = hookFn ).apply( this, arguments );
		}
	};
}


var cssPrefixes = [ "Webkit", "Moz", "ms" ],
	emptyStyle = document.createElement( "div" ).style,
	vendorProps = {};

// Return a vendor-prefixed property or undefined
function vendorPropName( name ) {

	// Check for vendor prefixed names
	var capName = name[ 0 ].toUpperCase() + name.slice( 1 ),
		i = cssPrefixes.length;

	while ( i-- ) {
		name = cssPrefixes[ i ] + capName;
		if ( name in emptyStyle ) {
			return name;
		}
	}
}

// Return a potentially-mapped jQuery.cssProps or vendor prefixed property
function finalPropName( name ) {
	var final = jQuery.cssProps[ name ] || vendorProps[ name ];

	if ( final ) {
		return final;
	}
	if ( name in emptyStyle ) {
		return name;
	}
	return vendorProps[ name ] = vendorPropName( name ) || name;
}


var cssShow = { position: "absolute", visibility: "hidden", display: "block" },
	cssNormalTransform = {
		letterSpacing: "0",
		fontWeight: "400"
	};

function setPositiveNumber( _elem, value, subtract ) {

	// Any relative (+/-) values have already been
	// normalized at this point
	var matches = rcssNum.exec( value );
	return matches ?

		// Guard against undefined "subtract", e.g., when used as in cssHooks
		Math.max( 0, matches[ 2 ] - ( subtract || 0 ) ) + ( matches[ 3 ] || "px" ) :
		value;
}

function boxModelAdjustment( elem, dimension, box, isBorderBox, styles, computedVal ) {
	var i = dimension === "width" ? 1 : 0,
		extra = 0,
		delta = 0,
		marginDelta = 0;

	// Adjustment may not be necessary
	if ( box === ( isBorderBox ? "border" : "content" ) ) {
		return 0;
	}

	for ( ; i < 4; i += 2 ) {

		// Both box models exclude margin
		// Count margin delta separately to only add it after scroll gutter adjustment.
		// This is needed to make negative margins work with `outerHeight( true )` (gh-3982).
		if ( box === "margin" ) {
			marginDelta += jQuery.css( elem, box + cssExpand[ i ], true, styles );
		}

		// If we get here with a content-box, we're seeking "padding" or "border" or "margin"
		if ( !isBorderBox ) {

			// Add padding
			delta += jQuery.css( elem, "padding" + cssExpand[ i ], true, styles );

			// For "border" or "margin", add border
			if ( box !== "padding" ) {
				delta += jQuery.css( elem, "border" + cssExpand[ i ] + "Width", true, styles );

			// But still keep track of it otherwise
			} else {
				extra += jQuery.css( elem, "border" + cssExpand[ i ] + "Width", true, styles );
			}

		// If we get here with a border-box (content + padding + border), we're seeking "content" or
		// "padding" or "margin"
		} else {

			// For "content", subtract padding
			if ( box === "content" ) {
				delta -= jQuery.css( elem, "padding" + cssExpand[ i ], true, styles );
			}

			// For "content" or "padding", subtract border
			if ( box !== "margin" ) {
				delta -= jQuery.css( elem, "border" + cssExpand[ i ] + "Width", true, styles );
			}
		}
	}

	// Account for positive content-box scroll gutter when requested by providing computedVal
	if ( !isBorderBox && computedVal >= 0 ) {

		// offsetWidth/offsetHeight is a rounded sum of content, padding, scroll gutter, and border
		// Assuming integer scroll gutter, subtract the rest and round down
		delta += Math.max( 0, Math.ceil(
			elem[ "offset" + dimension[ 0 ].toUpperCase() + dimension.slice( 1 ) ] -
			computedVal -
			delta -
			extra -
			0.5

		// If offsetWidth/offsetHeight is unknown, then we can't determine content-box scroll gutter
		// Use an explicit zero to avoid NaN (gh-3964)
		) ) || 0;
	}

	return delta + marginDelta;
}

function getWidthOrHeight( elem, dimension, extra ) {

	// Start with computed style
	var styles = getStyles( elem ),

		// To avoid forcing a reflow, only fetch boxSizing if we need it (gh-4322).
		// Fake content-box until we know it's needed to know the true value.
		boxSizingNeeded = !support.boxSizingReliable() || extra,
		isBorderBox = boxSizingNeeded &&
			jQuery.css( elem, "boxSizing", false, styles ) === "border-box",
		valueIsBorderBox = isBorderBox,

		val = curCSS( elem, dimension, styles ),
		offsetProp = "offset" + dimension[ 0 ].toUpperCase() + dimension.slice( 1 );

	// Support: Firefox <=54
	// Return a confounding non-pixel value or feign ignorance, as appropriate.
	if ( rnumnonpx.test( val ) ) {
		if ( !extra ) {
			return val;
		}
		val = "auto";
	}


	if (
		(

			// Fall back to offsetWidth/offsetHeight when value is "auto"
			// This happens for inline elements with no explicit setting (gh-3571)
			val === "auto" ||

			// Support: IE 9 - 11 only
			// Use offsetWidth/offsetHeight for when box sizing is unreliable.
			// In those cases, the computed value can be trusted to be border-box.
			( !support.boxSizingReliable() && isBorderBox ) ||

			( !support.reliableColDimensions() && nodeName( elem, "col" ) ) ||

			( !support.reliableTrDimensions() && nodeName( elem, "tr" ) ) ||

			// Support: Android <=4.1 - 4.3 only
			// Also use offsetWidth/offsetHeight for misreported inline dimensions (gh-3602)
			( !parseFloat( val ) && jQuery.css( elem, "display", false, styles ) === "inline" )
		) &&

		// Make sure the element is visible & connected
		elem.getClientRects().length ) {

		isBorderBox = jQuery.css( elem, "boxSizing", false, styles ) === "border-box";

		// Where available, offsetWidth/offsetHeight approximate border box dimensions.
		// Where not available (e.g., SVG), assume unreliable box-sizing and interpret the
		// retrieved value as a content box dimension.
		valueIsBorderBox = offsetProp in elem;
		if ( valueIsBorderBox ) {
			val = elem[ offsetProp ];
		}
	}

	// Normalize "" and auto
	val = parseFloat( val ) || 0;

	// Adjust for the element's box model
	return ( val +
		boxModelAdjustment(
			elem,
			dimension,
			extra || ( isBorderBox ? "border" : "content" ),
			valueIsBorderBox,
			styles,

			// Provide the current computed size to request scroll gutter calculation (gh-3589)
			val
		)
	) + "px";
}

jQuery.extend( {

	// Add in style property hooks for overriding the default
	// behavior of getting and setting a style property
	cssHooks: {
		opacity: {
			get: function( elem, computed ) {
				if ( computed ) {

					// We should always get a number back from opacity
					var ret = curCSS( elem, "opacity" );
					return ret === "" ? "1" : ret;
				}
			}
		}
	},

	// Don't automatically add "px" to these possibly-unitless properties
	cssNumber: {
		animationIterationCount: true,
		aspectRatio: true,
		borderImageSlice: true,
		columnCount: true,
		flexGrow: true,
		flexShrink: true,
		fontWeight: true,
		gridArea: true,
		gridColumn: true,
		gridColumnEnd: true,
		gridColumnStart: true,
		gridRow: true,
		gridRowEnd: true,
		gridRowStart: true,
		lineHeight: true,
		opacity: true,
		order: true,
		orphans: true,
		scale: true,
		widows: true,
		zIndex: true,
		zoom: true,

		// SVG-related
		fillOpacity: true,
		floodOpacity: true,
		stopOpacity: true,
		strokeMiterlimit: true,
		strokeOpacity: true
	},

	// Add in properties whose names you wish to fix before
	// setting or getting the value
	cssProps: {},

	// Get and set the style property on a DOM Node
	style: function( elem, name, value, extra ) {

		// Don't set styles on text and comment nodes
		if ( !elem || elem.nodeType === 3 || elem.nodeType === 8 || !elem.style ) {
			return;
		}

		// Make sure that we're working with the right name
		var ret, type, hooks,
			origName = camelCase( name ),
			isCustomProp = rcustomProp.test( name ),
			style = elem.style;

		// Make sure that we're working with the right name. We don't
		// want to query the value if it is a CSS custom property
		// since they are user-defined.
		if ( !isCustomProp ) {
			name = finalPropName( origName );
		}

		// Gets hook for the prefixed version, then unprefixed version
		hooks = jQuery.cssHooks[ name ] || jQuery.cssHooks[ origName ];

		// Check if we're setting a value
		if ( value !== undefined ) {
			type = typeof value;

			// Convert "+=" or "-=" to relative numbers (trac-7345)
			if ( type === "string" && ( ret = rcssNum.exec( value ) ) && ret[ 1 ] ) {
				value = adjustCSS( elem, name, ret );

				// Fixes bug trac-9237
				type = "number";
			}

			// Make sure that null and NaN values aren't set (trac-7116)
			if ( value == null || value !== value ) {
				return;
			}

			// If a number was passed in, add the unit (except for certain CSS properties)
			// The isCustomProp check can be removed in jQuery 4.0 when we only auto-append
			// "px" to a few hardcoded values.
			if ( type === "number" && !isCustomProp ) {
				value += ret && ret[ 3 ] || ( jQuery.cssNumber[ origName ] ? "" : "px" );
			}

			// background-* props affect original clone's values
			if ( !support.clearCloneStyle && value === "" && name.indexOf( "background" ) === 0 ) {
				style[ name ] = "inherit";
			}

			// If a hook was provided, use that value, otherwise just set the specified value
			if ( !hooks || !( "set" in hooks ) ||
				( value = hooks.set( elem, value, extra ) ) !== undefined ) {

				if ( isCustomProp ) {
					style.setProperty( name, value );
				} else {
					style[ name ] = value;
				}
			}

		} else {

			// If a hook was provided get the non-computed value from there
			if ( hooks && "get" in hooks &&
				( ret = hooks.get( elem, false, extra ) ) !== undefined ) {

				return ret;
			}

			// Otherwise just get the value from the style object
			return style[ name ];
		}
	},

	css: function( elem, name, extra, styles ) {
		var val, num, hooks,
			origName = camelCase( name ),
			isCustomProp = rcustomProp.test( name );

		// Make sure that we're working with the right name. We don't
		// want to modify the value if it is a CSS custom property
		// since they are user-defined.
		if ( !isCustomProp ) {
			name = finalPropName( origName );
		}

		// Try prefixed name followed by the unprefixed name
		hooks = jQuery.cssHooks[ name ] || jQuery.cssHooks[ origName ];

		// If a hook was provided get the computed value from there
		if ( hooks && "get" in hooks ) {
			val = hooks.get( elem, true, extra );
		}

		// Otherwise, if a way to get the computed value exists, use that
		if ( val === undefined ) {
			val = curCSS( elem, name, styles );
		}

		// Convert "normal" to computed value
		if ( val === "normal" && name in cssNormalTransform ) {
			val = cssNormalTransform[ name ];
		}

		// Make numeric if forced or a qualifier was provided and val looks numeric
		if ( extra === "" || extra ) {
			num = parseFloat( val );
			return extra === true || isFinite( num ) ? num || 0 : val;
		}

		return val;
	}
} );

jQuery.each( [ "height", "width" ], function( _i, dimension ) {
	jQuery.cssHooks[ dimension ] = {
		get: function( elem, computed, extra ) {
			if ( computed ) {

				// Elements with `display: none` can have dimension info if
				// we invisibly show them.
				return jQuery.css( elem, "display" ) === "none" ?
					swap( elem, cssShow, function() {
						return getWidthOrHeight( elem, dimension, extra );
					} ) :
					getWidthOrHeight( elem, dimension, extra );
			}
		},

		set: function( elem, value, extra ) {
			var matches,
				styles = getStyles( elem ),

				// Only read styles.position if the test has a chance to fail
				// to avoid forcing a reflow.
				scrollboxSizeBuggy = !support.scrollboxSize() &&
					styles.position === "absolute",

				// To avoid forcing a reflow, only fetch boxSizing if we need it (gh-3991)
				boxSizingNeeded = scrollboxSizeBuggy || extra,
				isBorderBox = boxSizingNeeded &&
					jQuery.css( elem, "boxSizing", false, styles ) === "border-box",
				subtract = extra ?
					boxModelAdjustment(
						elem,
						dimension,
						extra,
						isBorderBox,
						styles
					) :
					0;

			// Account for unreliable border-box dimensions by comparing offset* to computed and
			// faking a content-box to get border and padding (gh-3699)
			if ( isBorderBox && scrollboxSizeBuggy ) {
				subtract -= Math.ceil(
					elem[ "offset" + dimension[ 0 ].toUpperCase() + dimension.slice( 1 ) ] -
					parseFloat( styles[ dimension ] ) -
					boxModelAdjustment( elem, dimension, "border", false, styles ) -
					0.5
				);
			}

			// Convert to pixels if value adjustment is needed
			if ( subtract && ( matches = rcssNum.exec( value ) ) &&
				( matches[ 3 ] || "px" ) !== "px" ) {

				elem.style[ dimension ] = value;
				value = jQuery.css( elem, dimension );
			}

			return setPositiveNumber( elem, value, subtract );
		}
	};
} );

jQuery.cssHooks.marginLeft = addGetHookIf( support.reliableMarginLeft,
	function( elem, computed ) {
		if ( computed ) {
			return ( parseFloat( curCSS( elem, "marginLeft" ) ) ||
				elem.getBoundingClientRect().left -
					swap( elem, { marginLeft: 0 }, function() {
						return elem.getBoundingClientRect().left;
					} )
			) + "px";
		}
	}
);

// These hooks are used by animate to expand properties
jQuery.each( {
	margin: "",
	padding: "",
	border: "Width"
}, function( prefix, suffix ) {
	jQuery.cssHooks[ prefix + suffix ] = {
		expand: function( value ) {
			var i = 0,
				expanded = {},

				// Assumes a single number if not a string
				parts = typeof value === "string" ? value.split( " " ) : [ value ];

			for ( ; i < 4; i++ ) {
				expanded[ prefix + cssExpand[ i ] + suffix ] =
					parts[ i ] || parts[ i - 2 ] || parts[ 0 ];
			}

			return expanded;
		}
	};

	if ( prefix !== "margin" ) {
		jQuery.cssHooks[ prefix + suffix ].set = setPositiveNumber;
	}
} );

jQuery.fn.extend( {
	css: function( name, value ) {
		return access( this, function( elem, name, value ) {
			var styles, len,
				map = {},
				i = 0;

			if ( Array.isArray( name ) ) {
				styles = getStyles( elem );
				len = name.length;

				for ( ; i < len; i++ ) {
					map[ name[ i ] ] = jQuery.css( elem, name[ i ], false, styles );
				}

				return map;
			}

			return value !== undefined ?
				jQuery.style( elem, name, value ) :
				jQuery.css( elem, name );
		}, name, value, arguments.length > 1 );
	}
} );


function Tween( elem, options, prop, end, easing ) {
	return new Tween.prototype.init( elem, options, prop, end, easing );
}
jQuery.Tween = Tween;

Tween.prototype = {
	constructor: Tween,
	init: function( elem, options, prop, end, easing, unit ) {
		this.elem = elem;
		this.prop = prop;
		this.easing = easing || jQuery.easing._default;
		this.options = options;
		this.start = this.now = this.cur();
		this.end = end;
		this.unit = unit || ( jQuery.cssNumber[ prop ] ? "" : "px" );
	},
	cur: function() {
		var hooks = Tween.propHooks[ this.prop ];

		return hooks && hooks.get ?
			hooks.get( this ) :
			Tween.propHooks._default.get( this );
	},
	run: function( percent ) {
		var eased,
			hooks = Tween.propHooks[ this.prop ];

		if ( this.options.duration ) {
			this.pos = eased = jQuery.easing[ this.easing ](
				percent, this.options.duration * percent, 0, 1, this.options.duration
			);
		} else {
			this.pos = eased = percent;
		}
		this.now = ( this.end - this.start ) * eased + this.start;

		if ( this.options.step ) {
			this.options.step.call( this.elem, this.now, this );
		}

		if ( hooks && hooks.set ) {
			hooks.set( this );
		} else {
			Tween.propHooks._default.set( this );
		}
		return this;
	}
};

Tween.prototype.init.prototype = Tween.prototype;

Tween.propHooks = {
	_default: {
		get: function( tween ) {
			var result;

			// Use a property on the element directly when it is not a DOM element,
			// or when there is no matching style property that exists.
			if ( tween.elem.nodeType !== 1 ||
				tween.elem[ tween.prop ] != null && tween.elem.style[ tween.prop ] == null ) {
				return tween.elem[ tween.prop ];
			}

			// Passing an empty string as a 3rd parameter to .css will automatically
			// attempt a parseFloat and fallback to a string if the parse fails.
			// Simple values such as "10px" are parsed to Float;
			// complex values such as "rotate(1rad)" are returned as-is.
			result = jQuery.css( tween.elem, tween.prop, "" );

			// Empty strings, null, undefined and "auto" are converted to 0.
			return !result || result === "auto" ? 0 : result;
		},
		set: function( tween ) {

			// Use step hook for back compat.
			// Use cssHook if its there.
			// Use .style if available and use plain properties where available.
			if ( jQuery.fx.step[ tween.prop ] ) {
				jQuery.fx.step[ tween.prop ]( tween );
			} else if ( tween.elem.nodeType === 1 && (
				jQuery.cssHooks[ tween.prop ] ||
					tween.elem.style[ finalPropName( tween.prop ) ] != null ) ) {
				jQuery.style( tween.elem, tween.prop, tween.now + tween.unit );
			} else {
				tween.elem[ tween.prop ] = tween.now;
			}
		}
	}
};

// Support: IE <=9 only
// Panic based approach to setting things on disconnected nodes
Tween.propHooks.scrollTop = Tween.propHooks.scrollLeft = {
	set: function( tween ) {
		if ( tween.elem.nodeType && tween.elem.parentNode ) {
			tween.elem[ tween.prop ] = tween.now;
		}
	}
};

jQuery.easing = {
	linear: function( p ) {
		return p;
	},
	swing: function( p ) {
		return 0.5 - Math.cos( p * Math.PI ) / 2;
	},
	_default: "swing"
};

jQuery.fx = Tween.prototype.init;

// Back compat <1.8 extension point
jQuery.fx.step = {};




var
	fxNow, inProgress,
	rfxtypes = /^(?:toggle|show|hide)$/,
	rrun = /queueHooks$/;

function schedule() {
	if ( inProgress ) {
		if ( document.hidden === false && window.requestAnimationFrame ) {
			window.requestAnimationFrame( schedule );
		} else {
			window.setTimeout( schedule, jQuery.fx.interval );
		}

		jQuery.fx.tick();
	}
}

// Animations created synchronously will run synchronously
function createFxNow() {
	window.setTimeout( function() {
		fxNow = undefined;
	} );
	return ( fxNow = Date.now() );
}

// Generate parameters to create a standard animation
function genFx( type, includeWidth ) {
	var which,
		i = 0,
		attrs = { height: type };

	// If we include width, step value is 1 to do all cssExpand values,
	// otherwise step value is 2 to skip over Left and Right
	includeWidth = includeWidth ? 1 : 0;
	for ( ; i < 4; i += 2 - includeWidth ) {
		which = cssExpand[ i ];
		attrs[ "margin" + which ] = attrs[ "padding" + which ] = type;
	}

	if ( includeWidth ) {
		attrs.opacity = attrs.width = type;
	}

	return attrs;
}

function createTween( value, prop, animation ) {
	var tween,
		collection = ( Animation.tweeners[ prop ] || [] ).concat( Animation.tweeners[ "*" ] ),
		index = 0,
		length = collection.length;
	for ( ; index < length; index++ ) {
		if ( ( tween = collection[ index ].call( animation, prop, value ) ) ) {

			// We're done with this property
			return tween;
		}
	}
}

function defaultPrefilter( elem, props, opts ) {
	var prop, value, toggle, hooks, oldfire, propTween, restoreDisplay, display,
		isBox = "width" in props || "height" in props,
		anim = this,
		orig = {},
		style = elem.style,
		hidden = elem.nodeType && isHiddenWithinTree( elem ),
		dataShow = dataPriv.get( elem, "fxshow" );

	// Queue-skipping animations hijack the fx hooks
	if ( !opts.queue ) {
		hooks = jQuery._queueHooks( elem, "fx" );
		if ( hooks.unqueued == null ) {
			hooks.unqueued = 0;
			oldfire = hooks.empty.fire;
			hooks.empty.fire = function() {
				if ( !hooks.unqueued ) {
					oldfire();
				}
			};
		}
		hooks.unqueued++;

		anim.always( function() {

			// Ensure the complete handler is called before this completes
			anim.always( function() {
				hooks.unqueued--;
				if ( !jQuery.queue( elem, "fx" ).length ) {
					hooks.empty.fire();
				}
			} );
		} );
	}

	// Detect show/hide animations
	for ( prop in props ) {
		value = props[ prop ];
		if ( rfxtypes.test( value ) ) {
			delete props[ prop ];
			toggle = toggle || value === "toggle";
			if ( value === ( hidden ? "hide" : "show" ) ) {

				// Pretend to be hidden if this is a "show" and
				// there is still data from a stopped show/hide
				if ( value === "show" && dataShow && dataShow[ prop ] !== undefined ) {
					hidden = true;

				// Ignore all other no-op show/hide data
				} else {
					continue;
				}
			}
			orig[ prop ] = dataShow && dataShow[ prop ] || jQuery.style( elem, prop );
		}
	}

	// Bail out if this is a no-op like .hide().hide()
	propTween = !jQuery.isEmptyObject( props );
	if ( !propTween && jQuery.isEmptyObject( orig ) ) {
		return;
	}

	// Restrict "overflow" and "display" styles during box animations
	if ( isBox && elem.nodeType === 1 ) {

		// Support: IE <=9 - 11, Edge 12 - 15
		// Record all 3 overflow attributes because IE does not infer the shorthand
		// from identically-valued overflowX and overflowY and Edge just mirrors
		// the overflowX value there.
		opts.overflow = [ style.overflow, style.overflowX, style.overflowY ];

		// Identify a display type, preferring old show/hide data over the CSS cascade
		restoreDisplay = dataShow && dataShow.display;
		if ( restoreDisplay == null ) {
			restoreDisplay = dataPriv.get( elem, "display" );
		}
		display = jQuery.css( elem, "display" );
		if ( display === "none" ) {
			if ( restoreDisplay ) {
				display = restoreDisplay;
			} else {

				// Get nonempty value(s) by temporarily forcing visibility
				showHide( [ elem ], true );
				restoreDisplay = elem.style.display || restoreDisplay;
				display = jQuery.css( elem, "display" );
				showHide( [ elem ] );
			}
		}

		// Animate inline elements as inline-block
		if ( display === "inline" || display === "inline-block" && restoreDisplay != null ) {
			if ( jQuery.css( elem, "float" ) === "none" ) {

				// Restore the original display value at the end of pure show/hide animations
				if ( !propTween ) {
					anim.done( function() {
						style.display = restoreDisplay;
					} );
					if ( restoreDisplay == null ) {
						display = style.display;
						restoreDisplay = display === "none" ? "" : display;
					}
				}
				style.display = "inline-block";
			}
		}
	}

	if ( opts.overflow ) {
		style.overflow = "hidden";
		anim.always( function() {
			style.overflow = opts.overflow[ 0 ];
			style.overflowX = opts.overflow[ 1 ];
			style.overflowY = opts.overflow[ 2 ];
		} );
	}

	// Implement show/hide animations
	propTween = false;
	for ( prop in orig ) {

		// General show/hide setup for this element animation
		if ( !propTween ) {
			if ( dataShow ) {
				if ( "hidden" in dataShow ) {
					hidden = dataShow.hidden;
				}
			} else {
				dataShow = dataPriv.access( elem, "fxshow", { display: restoreDisplay } );
			}

			// Store hidden/visible for toggle so `.stop().toggle()` "reverses"
			if ( toggle ) {
				dataShow.hidden = !hidden;
			}

			// Show elements before animating them
			if ( hidden ) {
				showHide( [ elem ], true );
			}

			/* eslint-disable no-loop-func */

			anim.done( function() {

				/* eslint-enable no-loop-func */

				// The final step of a "hide" animation is actually hiding the element
				if ( !hidden ) {
					showHide( [ elem ] );
				}
				dataPriv.remove( elem, "fxshow" );
				for ( prop in orig ) {
					jQuery.style( elem, prop, orig[ prop ] );
				}
			} );
		}

		// Per-property setup
		propTween = createTween( hidden ? dataShow[ prop ] : 0, prop, anim );
		if ( !( prop in dataShow ) ) {
			dataShow[ prop ] = propTween.start;
			if ( hidden ) {
				propTween.end = propTween.start;
				propTween.start = 0;
			}
		}
	}
}

function propFilter( props, specialEasing ) {
	var index, name, easing, value, hooks;

	// camelCase, specialEasing and expand cssHook pass
	for ( index in props ) {
		name = camelCase( index );
		easing = specialEasing[ name ];
		value = props[ index ];
		if ( Array.isArray( value ) ) {
			easing = value[ 1 ];
			value = props[ index ] = value[ 0 ];
		}

		if ( index !== name ) {
			props[ name ] = value;
			delete props[ index ];
		}

		hooks = jQuery.cssHooks[ name ];
		if ( hooks && "expand" in hooks ) {
			value = hooks.expand( value );
			delete props[ name ];

			// Not quite $.extend, this won't overwrite existing keys.
			// Reusing 'index' because we have the correct "name"
			for ( index in value ) {
				if ( !( index in props ) ) {
					props[ index ] = value[ index ];
					specialEasing[ index ] = easing;
				}
			}
		} else {
			specialEasing[ name ] = easing;
		}
	}
}

function Animation( elem, properties, options ) {
	var result,
		stopped,
		index = 0,
		length = Animation.prefilters.length,
		deferred = jQuery.Deferred().always( function() {

			// Don't match elem in the :animated selector
			delete tick.elem;
		} ),
		tick = function() {
			if ( stopped ) {
				return false;
			}
			var currentTime = fxNow || createFxNow(),
				remaining = Math.max( 0, animation.startTime + animation.duration - currentTime ),

				// Support: Android 2.3 only
				// Archaic crash bug won't allow us to use `1 - ( 0.5 || 0 )` (trac-12497)
				temp = remaining / animation.duration || 0,
				percent = 1 - temp,
				index = 0,
				length = animation.tweens.length;

			for ( ; index < length; index++ ) {
				animation.tweens[ index ].run( percent );
			}

			deferred.notifyWith( elem, [ animation, percent, remaining ] );

			// If there's more to do, yield
			if ( percent < 1 && length ) {
				return remaining;
			}

			// If this was an empty animation, synthesize a final progress notification
			if ( !length ) {
				deferred.notifyWith( elem, [ animation, 1, 0 ] );
			}

			// Resolve the animation and report its conclusion
			deferred.resolveWith( elem, [ animation ] );
			return false;
		},
		animation = deferred.promise( {
			elem: elem,
			props: jQuery.extend( {}, properties ),
			opts: jQuery.extend( true, {
				specialEasing: {},
				easing: jQuery.easing._default
			}, options ),
			originalProperties: properties,
			originalOptions: options,
			startTime: fxNow || createFxNow(),
			duration: options.duration,
			tweens: [],
			createTween: function( prop, end ) {
				var tween = jQuery.Tween( elem, animation.opts, prop, end,
					animation.opts.specialEasing[ prop ] || animation.opts.easing );
				animation.tweens.push( tween );
				return tween;
			},
			stop: function( gotoEnd ) {
				var index = 0,

					// If we are going to the end, we want to run all the tweens
					// otherwise we skip this part
					length = gotoEnd ? animation.tweens.length : 0;
				if ( stopped ) {
					return this;
				}
				stopped = true;
				for ( ; index < length; index++ ) {
					animation.tweens[ index ].run( 1 );
				}

				// Resolve when we played the last frame; otherwise, reject
				if ( gotoEnd ) {
					deferred.notifyWith( elem, [ animation, 1, 0 ] );
					deferred.resolveWith( elem, [ animation, gotoEnd ] );
				} else {
					deferred.rejectWith( elem, [ animation, gotoEnd ] );
				}
				return this;
			}
		} ),
		props = animation.props;

	propFilter( props, animation.opts.specialEasing );

	for ( ; index < length; index++ ) {
		result = Animation.prefilters[ index ].call( animation, elem, props, animation.opts );
		if ( result ) {
			if ( isFunction( result.stop ) ) {
				jQuery._queueHooks( animation.elem, animation.opts.queue ).stop =
					result.stop.bind( result );
			}
			return result;
		}
	}

	jQuery.map( props, createTween, animation );

	if ( isFunction( animation.opts.start ) ) {
		animation.opts.start.call( elem, animation );
	}

	// Attach callbacks from options
	animation
		.progress( animation.opts.progress )
		.done( animation.opts.done, animation.opts.complete )
		.fail( animation.opts.fail )
		.always( animation.opts.always );

	jQuery.fx.timer(
		jQuery.extend( tick, {
			elem: elem,
			anim: animation,
			queue: animation.opts.queue
		} )
	);

	return animation;
}

jQuery.Animation = jQuery.extend( Animation, {

	tweeners: {
		"*": [ function( prop, value ) {
			var tween = this.createTween( prop, value );
			adjustCSS( tween.elem, prop, rcssNum.exec( value ), tween );
			return tween;
		} ]
	},

	tweener: function( props, callback ) {
		if ( isFunction( props ) ) {
			callback = props;
			props = [ "*" ];
		} else {
			props = props.match( rnothtmlwhite );
		}

		var prop,
			index = 0,
			length = props.length;

		for ( ; index < length; index++ ) {
			prop = props[ index ];
			Animation.tweeners[ prop ] = Animation.tweeners[ prop ] || [];
			Animation.tweeners[ prop ].unshift( callback );
		}
	},

	prefilters: [ defaultPrefilter ],

	prefilter: function( callback, prepend ) {
		if ( prepend ) {
			Animation.prefilters.unshift( callback );
		} else {
			Animation.prefilters.push( callback );
		}
	}
} );

jQuery.speed = function( speed, easing, fn ) {
	var opt = speed && typeof speed === "object" ? jQuery.extend( {}, speed ) : {
		complete: fn || easing ||
			isFunction( speed ) && speed,
		duration: speed,
		easing: fn && easing || easing && !isFunction( easing ) && easing
	};

	// Go to the end state if fx are off
	if ( jQuery.fx.off ) {
		opt.duration = 0;

	} else {
		if ( typeof opt.duration !== "number" ) {
			if ( opt.duration in jQuery.fx.speeds ) {
				opt.duration = jQuery.fx.speeds[ opt.duration ];

			} else {
				opt.duration = jQuery.fx.speeds._default;
			}
		}
	}

	// Normalize opt.queue - true/undefined/null -> "fx"
	if ( opt.queue == null || opt.queue === true ) {
		opt.queue = "fx";
	}

	// Queueing
	opt.old = opt.complete;

	opt.complete = function() {
		if ( isFunction( opt.old ) ) {
			opt.old.call( this );
		}

		if ( opt.queue ) {
			jQuery.dequeue( this, opt.queue );
		}
	};

	return opt;
};

jQuery.fn.extend( {
	fadeTo: function( speed, to, easing, callback ) {

		// Show any hidden elements after setting opacity to 0
		return this.filter( isHiddenWithinTree ).css( "opacity", 0 ).show()

			// Animate to the value specified
			.end().animate( { opacity: to }, speed, easing, callback );
	},
	animate: function( prop, speed, easing, callback ) {
		var empty = jQuery.isEmptyObject( prop ),
			optall = jQuery.speed( speed, easing, callback ),
			doAnimation = function() {

				// Operate on a copy of prop so per-property easing won't be lost
				var anim = Animation( this, jQuery.extend( {}, prop ), optall );

				// Empty animations, or finishing resolves immediately
				if ( empty || dataPriv.get( this, "finish" ) ) {
					anim.stop( true );
				}
			};

		doAnimation.finish = doAnimation;

		return empty || optall.queue === false ?
			this.each( doAnimation ) :
			this.queue( optall.queue, doAnimation );
	},
	stop: function( type, clearQueue, gotoEnd ) {
		var stopQueue = function( hooks ) {
			var stop = hooks.stop;
			delete hooks.stop;
			stop( gotoEnd );
		};

		if ( typeof type !== "string" ) {
			gotoEnd = clearQueue;
			clearQueue = type;
			type = undefined;
		}
		if ( clearQueue ) {
			this.queue( type || "fx", [] );
		}

		return this.each( function() {
			var dequeue = true,
				index = type != null && type + "queueHooks",
				timers = jQuery.timers,
				data = dataPriv.get( this );

			if ( index ) {
				if ( data[ index ] && data[ index ].stop ) {
					stopQueue( data[ index ] );
				}
			} else {
				for ( index in data ) {
					if ( data[ index ] && data[ index ].stop && rrun.test( index ) ) {
						stopQueue( data[ index ] );
					}
				}
			}

			for ( index = timers.length; index--; ) {
				if ( timers[ index ].elem === this &&
					( type == null || timers[ index ].queue === type ) ) {

					timers[ index ].anim.stop( gotoEnd );
					dequeue = false;
					timers.splice( index, 1 );
				}
			}

			// Start the next in the queue if the last step wasn't forced.
			// Timers currently will call their complete callbacks, which
			// will dequeue but only if they were gotoEnd.
			if ( dequeue || !gotoEnd ) {
				jQuery.dequeue( this, type );
			}
		} );
	},
	finish: function( type ) {
		if ( type !== false ) {
			type = type || "fx";
		}
		return this.each( function() {
			var index,
				data = dataPriv.get( this ),
				queue = data[ type + "queue" ],
				hooks = data[ type + "queueHooks" ],
				timers = jQuery.timers,
				length = queue ? queue.length : 0;

			// Enable finishing flag on private data
			data.finish = true;

			// Empty the queue first
			jQuery.queue( this, type, [] );

			if ( hooks && hooks.stop ) {
				hooks.stop.call( this, true );
			}

			// Look for any active animations, and finish them
			for ( index = timers.length; index--; ) {
				if ( timers[ index ].elem === this && timers[ index ].queue === type ) {
					timers[ index ].anim.stop( true );
					timers.splice( index, 1 );
				}
			}

			// Look for any animations in the old queue and finish them
			for ( index = 0; index < length; index++ ) {
				if ( queue[ index ] && queue[ index ].finish ) {
					queue[ index ].finish.call( this );
				}
			}

			// Turn off finishing flag
			delete data.finish;
		} );
	}
} );

jQuery.each( [ "toggle", "show", "hide" ], function( _i, name ) {
	var cssFn = jQuery.fn[ name ];
	jQuery.fn[ name ] = function( speed, easing, callback ) {
		return speed == null || typeof speed === "boolean" ?
			cssFn.apply( this, arguments ) :
			this.animate( genFx( name, true ), speed, easing, callback );
	};
} );

// Generate shortcuts for custom animations
jQuery.each( {
	slideDown: genFx( "show" ),
	slideUp: genFx( "hide" ),
	slideToggle: genFx( "toggle" ),
	fadeIn: { opacity: "show" },
	fadeOut: { opacity: "hide" },
	fadeToggle: { opacity: "toggle" }
}, function( name, props ) {
	jQuery.fn[ name ] = function( speed, easing, callback ) {
		return this.animate( props, speed, easing, callback );
	};
} );

jQuery.timers = [];
jQuery.fx.tick = function() {
	var timer,
		i = 0,
		timers = jQuery.timers;

	fxNow = Date.now();

	for ( ; i < timers.length; i++ ) {
		timer = timers[ i ];

		// Run the timer and safely remove it when done (allowing for external removal)
		if ( !timer() && timers[ i ] === timer ) {
			timers.splice( i--, 1 );
		}
	}

	if ( !timers.length ) {
		jQuery.fx.stop();
	}
	fxNow = undefined;
};

jQuery.fx.timer = function( timer ) {
	jQuery.timers.push( timer );
	jQuery.fx.start();
};

jQuery.fx.interval = 13;
jQuery.fx.start = function() {
	if ( inProgress ) {
		return;
	}

	inProgress = true;
	schedule();
};

jQuery.fx.stop = function() {
	inProgress = null;
};

jQuery.fx.speeds = {
	slow: 600,
	fast: 200,

	// Default speed
	_default: 400
};


// Based off of the plugin by Clint Helfers, with permission.
jQuery.fn.delay = function( time, type ) {
	time = jQuery.fx ? jQuery.fx.speeds[ time ] || time : time;
	type = type || "fx";

	return this.queue( type, function( next, hooks ) {
		var timeout = window.setTimeout( next, time );
		hooks.stop = function() {
			window.clearTimeout( timeout );
		};
	} );
};


( function() {
	var input = document.createElement( "input" ),
		select = document.createElement( "select" ),
		opt = select.appendChild( document.createElement( "option" ) );

	input.type = "checkbox";

	// Support: Android <=4.3 only
	// Default value for a checkbox should be "on"
	support.checkOn = input.value !== "";

	// Support: IE <=11 only
	// Must access selectedIndex to make default options select
	support.optSelected = opt.selected;

	// Support: IE <=11 only
	// An input loses its value after becoming a radio
	input = document.createElement( "input" );
	input.value = "t";
	input.type = "radio";
	support.radioValue = input.value === "t";
} )();


var boolHook,
	attrHandle = jQuery.expr.attrHandle;

jQuery.fn.extend( {
	attr: function( name, value ) {
		return access( this, jQuery.attr, name, value, arguments.length > 1 );
	},

	removeAttr: function( name ) {
		return this.each( function() {
			jQuery.removeAttr( this, name );
		} );
	}
} );

jQuery.extend( {
	attr: function( elem, name, value ) {
		var ret, hooks,
			nType = elem.nodeType;

		// Don't get/set attributes on text, comment and attribute nodes
		if ( nType === 3 || nType === 8 || nType === 2 ) {
			return;
		}

		// Fallback to prop when attributes are not supported
		if ( typeof elem.getAttribute === "undefined" ) {
			return jQuery.prop( elem, name, value );
		}

		// Attribute hooks are determined by the lowercase version
		// Grab necessary hook if one is defined
		if ( nType !== 1 || !jQuery.isXMLDoc( elem ) ) {
			hooks = jQuery.attrHooks[ name.toLowerCase() ] ||
				( jQuery.expr.match.bool.test( name ) ? boolHook : undefined );
		}

		if ( value !== undefined ) {
			if ( value === null ) {
				jQuery.removeAttr( elem, name );
				return;
			}

			if ( hooks && "set" in hooks &&
				( ret = hooks.set( elem, value, name ) ) !== undefined ) {
				return ret;
			}

			elem.setAttribute( name, value + "" );
			return value;
		}

		if ( hooks && "get" in hooks && ( ret = hooks.get( elem, name ) ) !== null ) {
			return ret;
		}

		ret = jQuery.find.attr( elem, name );

		// Non-existent attributes return null, we normalize to undefined
		return ret == null ? undefined : ret;
	},

	attrHooks: {
		type: {
			set: function( elem, value ) {
				if ( !support.radioValue && value === "radio" &&
					nodeName( elem, "input" ) ) {
					var val = elem.value;
					elem.setAttribute( "type", value );
					if ( val ) {
						elem.value = val;
					}
					return value;
				}
			}
		}
	},

	removeAttr: function( elem, value ) {
		var name,
			i = 0,

			// Attribute names can contain non-HTML whitespace characters
			// https://html.spec.whatwg.org/multipage/syntax.html#attributes-2
			attrNames = value && value.match( rnothtmlwhite );

		if ( attrNames && elem.nodeType === 1 ) {
			while ( ( name = attrNames[ i++ ] ) ) {
				elem.removeAttribute( name );
			}
		}
	}
} );

// Hooks for boolean attributes
boolHook = {
	set: function( elem, value, name ) {
		var strValue = String( value );

		if ( value === false ) {

			// Remove boolean attributes when set to false
			jQuery.removeAttr( elem, name );
		} else {
			elem.setAttribute( name,
				name.toLowerCase() === "hidden" &&
						strValue.toLowerCase() === "until-found" ?
					strValue :
					name
			);
		}
		return name;
	}
};

jQuery.each( jQuery.expr.match.bool.source.match( /\w+/g ), function( _i, name ) {
	var getter = attrHandle[ name ] || jQuery.find.attr;

	attrHandle[ name ] = function( elem, name, isXML ) {
		var ret, handle,
			lowercaseName = name.toLowerCase();

		if ( !isXML ) {

			// Avoid an infinite loop by temporarily removing this function from the getter
			handle = attrHandle[ lowercaseName ];
			attrHandle[ lowercaseName ] = ret;

			ret = getter( elem, name, isXML );
			ret = ret == null ||
					( lowercaseName === "hidden" && ret.toLowerCase() === "until-found" ) ?
				ret :
				lowercaseName;

			attrHandle[ lowercaseName ] = handle;
		}
		return ret;
	};
} );




var rfocusable = /^(?:input|select|textarea|button)$/i,
	rclickable = /^(?:a|area)$/i;

jQuery.fn.extend( {
	prop: function( name, value ) {
		return access( this, jQuery.prop, name, value, arguments.length > 1 );
	},

	removeProp: function( name ) {
		return this.each( function() {
			delete this[ jQuery.propFix[ name ] || name ];
		} );
	}
} );

jQuery.extend( {
	prop: function( elem, name, value ) {
		var ret, hooks,
			nType = elem.nodeType;

		// Don't get/set properties on text, comment and attribute nodes
		if ( nType === 3 || nType === 8 || nType === 2 ) {
			return;
		}

		if ( nType !== 1 || !jQuery.isXMLDoc( elem ) ) {

			// Fix name and attach hooks
			name = jQuery.propFix[ name ] || name;
			hooks = jQuery.propHooks[ name ];
		}

		if ( value !== undefined ) {
			if ( hooks && "set" in hooks &&
				( ret = hooks.set( elem, value, name ) ) !== undefined ) {
				return ret;
			}

			return ( elem[ name ] = value );
		}

		if ( hooks && "get" in hooks && ( ret = hooks.get( elem, name ) ) !== null ) {
			return ret;
		}

		return elem[ name ];
	},

	propHooks: {
		tabIndex: {
			get: function( elem ) {

				// Support: IE <=9 - 11 only
				// elem.tabIndex doesn't always return the
				// correct value when it hasn't been explicitly set
				// Use proper attribute retrieval (trac-12072)
				var tabindex = jQuery.find.attr( elem, "tabindex" );

				if ( tabindex ) {
					return parseInt( tabindex, 10 );
				}

				if (
					rfocusable.test( elem.nodeName ) ||
					rclickable.test( elem.nodeName ) &&
					elem.href
				) {
					return 0;
				}

				return -1;
			}
		}
	},

	propFix: {
		"for": "htmlFor",
		"class": "className"
	}
} );

// Support: IE <=11 only
// Accessing the selectedIndex property
// forces the browser to respect setting selected
// on the option
// The getter ensures a default option is selected
// when in an optgroup
// eslint rule "no-unused-expressions" is disabled for this code
// since it considers such accessions noop
/* eslint-disable no-unused-expressions */
if ( !support.optSelected ) {
	jQuery.propHooks.selected = {
		get: function( elem ) {

			var parent = elem.parentNode;
			if ( parent && parent.parentNode ) {
				parent.parentNode.selectedIndex;
			}
			return null;
		},
		set: function( elem ) {

			var parent = elem.parentNode;
			if ( parent ) {
				parent.selectedIndex;

				if ( parent.parentNode ) {
					parent.parentNode.selectedIndex;
				}
			}
		}
	};
}
/* eslint-enable no-unused-expressions */

jQuery.each( [
	"tabIndex",
	"readOnly",
	"maxLength",
	"cellSpacing",
	"cellPadding",
	"rowSpan",
	"colSpan",
	"useMap",
	"frameBorder",
	"contentEditable"
], function() {
	jQuery.propFix[ this.toLowerCase() ] = this;
} );




	// Strip and collapse whitespace according to HTML spec
	// https://infra.spec.whatwg.org/#strip-and-collapse-ascii-whitespace
	function stripAndCollapse( value ) {
		var tokens = value.match( rnothtmlwhite ) || [];
		return tokens.join( " " );
	}


function getClass( elem ) {
	return elem.getAttribute && elem.getAttribute( "class" ) || "";
}

function classesToArray( value ) {
	if ( Array.isArray( value ) ) {
		return value;
	}
	if ( typeof value === "string" ) {
		return value.match( rnothtmlwhite ) || [];
	}
	return [];
}

jQuery.fn.extend( {
	addClass: function( value ) {
		var classNames, cur, curValue, className, i, finalValue;

		if ( isFunction( value ) ) {
			return this.each( function( j ) {
				jQuery( this ).addClass( value.call( this, j, getClass( this ) ) );
			} );
		}

		classNames = classesToArray( value );

		if ( classNames.length ) {
			return this.each( function() {
				curValue = getClass( this );
				cur = this.nodeType === 1 && ( " " + stripAndCollapse( curValue ) + " " );

				if ( cur ) {
					for ( i = 0; i < classNames.length; i++ ) {
						className = classNames[ i ];
						if ( cur.indexOf( " " + className + " " ) < 0 ) {
							cur += className + " ";
						}
					}

					// Only assign if different to avoid unneeded rendering.
					finalValue = stripAndCollapse( cur );
					if ( curValue !== finalValue ) {
						this.setAttribute( "class", finalValue );
					}
				}
			} );
		}

		return this;
	},

	removeClass: function( value ) {
		var classNames, cur, curValue, className, i, finalValue;

		if ( isFunction( value ) ) {
			return this.each( function( j ) {
				jQuery( this ).removeClass( value.call( this, j, getClass( this ) ) );
			} );
		}

		if ( !arguments.length ) {
			return this.attr( "class", "" );
		}

		classNames = classesToArray( value );

		if ( classNames.length ) {
			return this.each( function() {
				curValue = getClass( this );

				// This expression is here for better compressibility (see addClass)
				cur = this.nodeType === 1 && ( " " + stripAndCollapse( curValue ) + " " );

				if ( cur ) {
					for ( i = 0; i < classNames.length; i++ ) {
						className = classNames[ i ];

						// Remove *all* instances
						while ( cur.indexOf( " " + className + " " ) > -1 ) {
							cur = cur.replace( " " + className + " ", " " );
						}
					}

					// Only assign if different to avoid unneeded rendering.
					finalValue = stripAndCollapse( cur );
					if ( curValue !== finalValue ) {
						this.setAttribute( "class", finalValue );
					}
				}
			} );
		}

		return this;
	},

	toggleClass: function( value, stateVal ) {
		var classNames, className, i, self,
			type = typeof value,
			isValidValue = type === "string" || Array.isArray( value );

		if ( isFunction( value ) ) {
			return this.each( function( i ) {
				jQuery( this ).toggleClass(
					value.call( this, i, getClass( this ), stateVal ),
					stateVal
				);
			} );
		}

		if ( typeof stateVal === "boolean" && isValidValue ) {
			return stateVal ? this.addClass( value ) : this.removeClass( value );
		}

		classNames = classesToArray( value );

		return this.each( function() {
			if ( isValidValue ) {

				// Toggle individual class names
				self = jQuery( this );

				for ( i = 0; i < classNames.length; i++ ) {
					className = classNames[ i ];

					// Check each className given, space separated list
					if ( self.hasClass( className ) ) {
						self.removeClass( className );
					} else {
						self.addClass( className );
					}
				}

			// Toggle whole class name
			} else if ( value === undefined || type === "boolean" ) {
				className = getClass( this );
				if ( className ) {

					// Store className if set
					dataPriv.set( this, "__className__", className );
				}

				// If the element has a class name or if we're passed `false`,
				// then remove the whole classname (if there was one, the above saved it).
				// Otherwise bring back whatever was previously saved (if anything),
				// falling back to the empty string if nothing was stored.
				if ( this.setAttribute ) {
					this.setAttribute( "class",
						className || value === false ?
							"" :
							dataPriv.get( this, "__className__" ) || ""
					);
				}
			}
		} );
	},

	hasClass: function( selector ) {
		var className, elem,
			i = 0;

		className = " " + selector + " ";
		while ( ( elem = this[ i++ ] ) ) {
			if ( elem.nodeType === 1 &&
				( " " + stripAndCollapse( getClass( elem ) ) + " " ).indexOf( className ) > -1 ) {
				return true;
			}
		}

		return false;
	}
} );




var rreturn = /\r/g;

jQuery.fn.extend( {
	val: function( value ) {
		var hooks, ret, valueIsFunction,
			elem = this[ 0 ];

		if ( !arguments.length ) {
			if ( elem ) {
				hooks = jQuery.valHooks[ elem.type ] ||
					jQuery.valHooks[ elem.nodeName.toLowerCase() ];

				if ( hooks &&
					"get" in hooks &&
					( ret = hooks.get( elem, "value" ) ) !== undefined
				) {
					return ret;
				}

				ret = elem.value;

				// Handle most common string cases
				if ( typeof ret === "string" ) {
					return ret.replace( rreturn, "" );
				}

				// Handle cases where value is null/undef or number
				return ret == null ? "" : ret;
			}

			return;
		}

		valueIsFunction = isFunction( value );

		return this.each( function( i ) {
			var val;

			if ( this.nodeType !== 1 ) {
				return;
			}

			if ( valueIsFunction ) {
				val = value.call( this, i, jQuery( this ).val() );
			} else {
				val = value;
			}

			// Treat null/undefined as ""; convert numbers to string
			if ( val == null ) {
				val = "";

			} else if ( typeof val === "number" ) {
				val += "";

			} else if ( Array.isArray( val ) ) {
				val = jQuery.map( val, function( value ) {
					return value == null ? "" : value + "";
				} );
			}

			hooks = jQuery.valHooks[ this.type ] || jQuery.valHooks[ this.nodeName.toLowerCase() ];

			// If set returns undefined, fall back to normal setting
			if ( !hooks || !( "set" in hooks ) || hooks.set( this, val, "value" ) === undefined ) {
				this.value = val;
			}
		} );
	}
} );

jQuery.extend( {
	valHooks: {
		option: {
			get: function( elem ) {

				var val = jQuery.find.attr( elem, "value" );
				return val != null ?
					val :

					// Support: IE <=10 - 11 only
					// option.text throws exceptions (trac-14686, trac-14858)
					// Strip and collapse whitespace
					// https://html.spec.whatwg.org/#strip-and-collapse-whitespace
					stripAndCollapse( jQuery.text( elem ) );
			}
		},
		select: {
			get: function( elem ) {
				var value, option, i,
					options = elem.options,
					index = elem.selectedIndex,
					one = elem.type === "select-one",
					values = one ? null : [],
					max = one ? index + 1 : options.length;

				if ( index < 0 ) {
					i = max;

				} else {
					i = one ? index : 0;
				}

				// Loop through all the selected options
				for ( ; i < max; i++ ) {
					option = options[ i ];

					// Support: IE <=9 only
					// IE8-9 doesn't update selected after form reset (trac-2551)
					if ( ( option.selected || i === index ) &&

							// Don't return options that are disabled or in a disabled optgroup
							!option.disabled &&
							( !option.parentNode.disabled ||
								!nodeName( option.parentNode, "optgroup" ) ) ) {

						// Get the specific value for the option
						value = jQuery( option ).val();

						// We don't need an array for one selects
						if ( one ) {
							return value;
						}

						// Multi-Selects return an array
						values.push( value );
					}
				}

				return values;
			},

			set: function( elem, value ) {
				var optionSet, option,
					options = elem.options,
					values = jQuery.makeArray( value ),
					i = options.length;

				while ( i-- ) {
					option = options[ i ];

					/* eslint-disable no-cond-assign */

					if ( option.selected =
						jQuery.inArray( jQuery.valHooks.option.get( option ), values ) > -1
					) {
						optionSet = true;
					}

					/* eslint-enable no-cond-assign */
				}

				// Force browsers to behave consistently when non-matching value is set
				if ( !optionSet ) {
					elem.selectedIndex = -1;
				}
				return values;
			}
		}
	}
} );

// Radios and checkboxes getter/setter
jQuery.each( [ "radio", "checkbox" ], function() {
	jQuery.valHooks[ this ] = {
		set: function( elem, value ) {
			if ( Array.isArray( value ) ) {
				return ( elem.checked = jQuery.inArray( jQuery( elem ).val(), value ) > -1 );
			}
		}
	};
	if ( !support.checkOn ) {
		jQuery.valHooks[ this ].get = function( elem ) {
			return elem.getAttribute( "value" ) === null ? "on" : elem.value;
		};
	}
} );




// Return jQuery for attributes-only inclusion
var location = window.location;

var nonce = { guid: Date.now() };

var rquery = ( /\?/ );



// Cross-browser xml parsing
jQuery.parseXML = function( data ) {
	var xml, parserErrorElem;
	if ( !data || typeof data !== "string" ) {
		return null;
	}

	// Support: IE 9 - 11 only
	// IE throws on parseFromString with invalid input.
	try {
		xml = ( new window.DOMParser() ).parseFromString( data, "text/xml" );
	} catch ( _ ) {}

	parserErrorElem = xml && xml.getElementsByTagName( "parsererror" )[ 0 ];
	if ( !xml || parserErrorElem ) {
		jQuery.error( "Invalid XML: " + (
			parserErrorElem ?
				jQuery.map( parserErrorElem.childNodes, function( el ) {
					return el.textContent;
				} ).join( "\n" ) :
				data
		) );
	}
	return xml;
};


var rfocusMorph = /^(?:focusinfocus|focusoutblur)$/,
	stopPropagationCallback = function( e ) {
		e.stopPropagation();
	};

jQuery.extend( jQuery.event, {

	trigger: function( event, data, elem, onlyHandlers ) {

		var i, cur, tmp, bubbleType, ontype, handle, special, lastElement,
			eventPath = [ elem || document ],
			type = hasOwn.call( event, "type" ) ? event.type : event,
			namespaces = hasOwn.call( event, "namespace" ) ? event.namespace.split( "." ) : [];

		cur = lastElement = tmp = elem = elem || document;

		// Don't do events on text and comment nodes
		if ( elem.nodeType === 3 || elem.nodeType === 8 ) {
			return;
		}

		// focus/blur morphs to focusin/out; ensure we're not firing them right now
		if ( rfocusMorph.test( type + jQuery.event.triggered ) ) {
			return;
		}

		if ( type.indexOf( "." ) > -1 ) {

			// Namespaced trigger; create a regexp to match event type in handle()
			namespaces = type.split( "." );
			type = namespaces.shift();
			namespaces.sort();
		}
		ontype = type.indexOf( ":" ) < 0 && "on" + type;

		// Caller can pass in a jQuery.Event object, Object, or just an event type string
		event = event[ jQuery.expando ] ?
			event :
			new jQuery.Event( type, typeof event === "object" && event );

		// Trigger bitmask: & 1 for native handlers; & 2 for jQuery (always true)
		event.isTrigger = onlyHandlers ? 2 : 3;
		event.namespace = namespaces.join( "." );
		event.rnamespace = event.namespace ?
			new RegExp( "(^|\\.)" + namespaces.join( "\\.(?:.*\\.|)" ) + "(\\.|$)" ) :
			null;

		// Clean up the event in case it is being reused
		event.result = undefined;
		if ( !event.target ) {
			event.target = elem;
		}

		// Clone any incoming data and prepend the event, creating the handler arg list
		data = data == null ?
			[ event ] :
			jQuery.makeArray( data, [ event ] );

		// Allow special events to draw outside the lines
		special = jQuery.event.special[ type ] || {};
		if ( !onlyHandlers && special.trigger && special.trigger.apply( elem, data ) === false ) {
			return;
		}

		// Determine event propagation path in advance, per W3C events spec (trac-9951)
		// Bubble up to document, then to window; watch for a global ownerDocument var (trac-9724)
		if ( !onlyHandlers && !special.noBubble && !isWindow( elem ) ) {

			bubbleType = special.delegateType || type;
			if ( !rfocusMorph.test( bubbleType + type ) ) {
				cur = cur.parentNode;
			}
			for ( ; cur; cur = cur.parentNode ) {
				eventPath.push( cur );
				tmp = cur;
			}

			// Only add window if we got to document (e.g., not plain obj or detached DOM)
			if ( tmp === ( elem.ownerDocument || document ) ) {
				eventPath.push( tmp.defaultView || tmp.parentWindow || window );
			}
		}

		// Fire handlers on the event path
		i = 0;
		while ( ( cur = eventPath[ i++ ] ) && !event.isPropagationStopped() ) {
			lastElement = cur;
			event.type = i > 1 ?
				bubbleType :
				special.bindType || type;

			// jQuery handler
			handle = ( dataPriv.get( cur, "events" ) || Object.create( null ) )[ event.type ] &&
				dataPriv.get( cur, "handle" );
			if ( handle ) {
				handle.apply( cur, data );
			}

			// Native handler
			handle = ontype && cur[ ontype ];
			if ( handle && handle.apply && acceptData( cur ) ) {
				event.result = handle.apply( cur, data );
				if ( event.result === false ) {
					event.preventDefault();
				}
			}
		}
		event.type = type;

		// If nobody prevented the default action, do it now
		if ( !onlyHandlers && !event.isDefaultPrevented() ) {

			if ( ( !special._default ||
				special._default.apply( eventPath.pop(), data ) === false ) &&
				acceptData( elem ) ) {

				// Call a native DOM method on the target with the same name as the event.
				// Don't do default actions on window, that's where global variables be (trac-6170)
				if ( ontype && isFunction( elem[ type ] ) && !isWindow( elem ) ) {

					// Don't re-trigger an onFOO event when we call its FOO() method
					tmp = elem[ ontype ];

					if ( tmp ) {
						elem[ ontype ] = null;
					}

					// Prevent re-triggering of the same event, since we already bubbled it above
					jQuery.event.triggered = type;

					if ( event.isPropagationStopped() ) {
						lastElement.addEventListener( type, stopPropagationCallback );
					}

					elem[ type ]();

					if ( event.isPropagationStopped() ) {
						lastElement.removeEventListener( type, stopPropagationCallback );
					}

					jQuery.event.triggered = undefined;

					if ( tmp ) {
						elem[ ontype ] = tmp;
					}
				}
			}
		}

		return event.result;
	},

	// Piggyback on a donor event to simulate a different one
	// Used only for `focus(in | out)` events
	simulate: function( type, elem, event ) {
		var e = jQuery.extend(
			new jQuery.Event(),
			event,
			{
				type: type,
				isSimulated: true
			}
		);

		jQuery.event.trigger( e, null, elem );
	}

} );

jQuery.fn.extend( {

	trigger: function( type, data ) {
		return this.each( function() {
			jQuery.event.trigger( type, data, this );
		} );
	},
	triggerHandler: function( type, data ) {
		var elem = this[ 0 ];
		if ( elem ) {
			return jQuery.event.trigger( type, data, elem, true );
		}
	}
} );


var
	rbracket = /\[\]$/,
	rCRLF = /\r?\n/g,
	rsubmitterTypes = /^(?:submit|button|image|reset|file)$/i,
	rsubmittable = /^(?:input|select|textarea|keygen)/i;

function buildParams( prefix, obj, traditional, add ) {
	var name;

	if ( Array.isArray( obj ) ) {

		// Serialize array item.
		jQuery.each( obj, function( i, v ) {
			if ( traditional || rbracket.test( prefix ) ) {

				// Treat each array item as a scalar.
				add( prefix, v );

			} else {

				// Item is non-scalar (array or object), encode its numeric index.
				buildParams(
					prefix + "[" + ( typeof v === "object" && v != null ? i : "" ) + "]",
					v,
					traditional,
					add
				);
			}
		} );

	} else if ( !traditional && toType( obj ) === "object" ) {

		// Serialize object item.
		for ( name in obj ) {
			buildParams( prefix + "[" + name + "]", obj[ name ], traditional, add );
		}

	} else {

		// Serialize scalar item.
		add( prefix, obj );
	}
}

// Serialize an array of form elements or a set of
// key/values into a query string
jQuery.param = function( a, traditional ) {
	var prefix,
		s = [],
		add = function( key, valueOrFunction ) {

			// If value is a function, invoke it and use its return value
			var value = isFunction( valueOrFunction ) ?
				valueOrFunction() :
				valueOrFunction;

			s[ s.length ] = encodeURIComponent( key ) + "=" +
				encodeURIComponent( value == null ? "" : value );
		};

	if ( a == null ) {
		return "";
	}

	// If an array was passed in, assume that it is an array of form elements.
	if ( Array.isArray( a ) || ( a.jquery && !jQuery.isPlainObject( a ) ) ) {

		// Serialize the form elements
		jQuery.each( a, function() {
			add( this.name, this.value );
		} );

	} else {

		// If traditional, encode the "old" way (the way 1.3.2 or older
		// did it), otherwise encode params recursively.
		for ( prefix in a ) {
			buildParams( prefix, a[ prefix ], traditional, add );
		}
	}

	// Return the resulting serialization
	return s.join( "&" );
};

jQuery.fn.extend( {
	serialize: function() {
		return jQuery.param( this.serializeArray() );
	},
	serializeArray: function() {
		return this.map( function() {

			// Can add propHook for "elements" to filter or add form elements
			var elements = jQuery.prop( this, "elements" );
			return elements ? jQuery.makeArray( elements ) : this;
		} ).filter( function() {
			var type = this.type;

			// Use .is( ":disabled" ) so that fieldset[disabled] works
			return this.name && !jQuery( this ).is( ":disabled" ) &&
				rsubmittable.test( this.nodeName ) && !rsubmitterTypes.test( type ) &&
				( this.checked || !rcheckableType.test( type ) );
		} ).map( function( _i, elem ) {
			var val = jQuery( this ).val();

			if ( val == null ) {
				return null;
			}

			if ( Array.isArray( val ) ) {
				return jQuery.map( val, function( val ) {
					return { name: elem.name, value: val.replace( rCRLF, "\r\n" ) };
				} );
			}

			return { name: elem.name, value: val.replace( rCRLF, "\r\n" ) };
		} ).get();
	}
} );


var
	r20 = /%20/g,
	rhash = /#.*$/,
	rantiCache = /([?&])_=[^&]*/,
	rheaders = /^(.*?):[ \t]*([^\r\n]*)$/mg,

	// trac-7653, trac-8125, trac-8152: local protocol detection
	rlocalProtocol = /^(?:about|app|app-storage|.+-extension|file|res|widget):$/,
	rnoContent = /^(?:GET|HEAD)$/,
	rprotocol = /^\/\//,

	/* Prefilters
	 * 1) They are useful to introduce custom dataTypes (see ajax/jsonp.js for an example)
	 * 2) These are called:
	 *    - BEFORE asking for a transport
	 *    - AFTER param serialization (s.data is a string if s.processData is true)
	 * 3) key is the dataType
	 * 4) the catchall symbol "*" can be used
	 * 5) execution will start with transport dataType and THEN continue down to "*" if needed
	 */
	prefilters = {},

	/* Transports bindings
	 * 1) key is the dataType
	 * 2) the catchall symbol "*" can be used
	 * 3) selection will start with transport dataType and THEN go to "*" if needed
	 */
	transports = {},

	// Avoid comment-prolog char sequence (trac-10098); must appease lint and evade compression
	allTypes = "*/".concat( "*" ),

	// Anchor tag for parsing the document origin
	originAnchor = document.createElement( "a" );

originAnchor.href = location.href;

// Base "constructor" for jQuery.ajaxPrefilter and jQuery.ajaxTransport
function addToPrefiltersOrTransports( structure ) {

	// dataTypeExpression is optional and defaults to "*"
	return function( dataTypeExpression, func ) {

		if ( typeof dataTypeExpression !== "string" ) {
			func = dataTypeExpression;
			dataTypeExpression = "*";
		}

		var dataType,
			i = 0,
			dataTypes = dataTypeExpression.toLowerCase().match( rnothtmlwhite ) || [];

		if ( isFunction( func ) ) {

			// For each dataType in the dataTypeExpression
			while ( ( dataType = dataTypes[ i++ ] ) ) {

				// Prepend if requested
				if ( dataType[ 0 ] === "+" ) {
					dataType = dataType.slice( 1 ) || "*";
					( structure[ dataType ] = structure[ dataType ] || [] ).unshift( func );

				// Otherwise append
				} else {
					( structure[ dataType ] = structure[ dataType ] || [] ).push( func );
				}
			}
		}
	};
}

// Base inspection function for prefilters and transports
function inspectPrefiltersOrTransports( structure, options, originalOptions, jqXHR ) {

	var inspected = {},
		seekingTransport = ( structure === transports );

	function inspect( dataType ) {
		var selected;
		inspected[ dataType ] = true;
		jQuery.each( structure[ dataType ] || [], function( _, prefilterOrFactory ) {
			var dataTypeOrTransport = prefilterOrFactory( options, originalOptions, jqXHR );
			if ( typeof dataTypeOrTransport === "string" &&
				!seekingTransport && !inspected[ dataTypeOrTransport ] ) {

				options.dataTypes.unshift( dataTypeOrTransport );
				inspect( dataTypeOrTransport );
				return false;
			} else if ( seekingTransport ) {
				return !( selected = dataTypeOrTransport );
			}
		} );
		return selected;
	}

	return inspect( options.dataTypes[ 0 ] ) || !inspected[ "*" ] && inspect( "*" );
}

// A special extend for ajax options
// that takes "flat" options (not to be deep extended)
// Fixes trac-9887
function ajaxExtend( target, src ) {
	var key, deep,
		flatOptions = jQuery.ajaxSettings.flatOptions || {};

	for ( key in src ) {
		if ( src[ key ] !== undefined ) {
			( flatOptions[ key ] ? target : ( deep || ( deep = {} ) ) )[ key ] = src[ key ];
		}
	}
	if ( deep ) {
		jQuery.extend( true, target, deep );
	}

	return target;
}

/* Handles responses to an ajax request:
 * - finds the right dataType (mediates between content-type and expected dataType)
 * - returns the corresponding response
 */
function ajaxHandleResponses( s, jqXHR, responses ) {

	var ct, type, finalDataType, firstDataType,
		contents = s.contents,
		dataTypes = s.dataTypes;

	// Remove auto dataType and get content-type in the process
	while ( dataTypes[ 0 ] === "*" ) {
		dataTypes.shift();
		if ( ct === undefined ) {
			ct = s.mimeType || jqXHR.getResponseHeader( "Content-Type" );
		}
	}

	// Check if we're dealing with a known content-type
	if ( ct ) {
		for ( type in contents ) {
			if ( contents[ type ] && contents[ type ].test( ct ) ) {
				dataTypes.unshift( type );
				break;
			}
		}
	}

	// Check to see if we have a response for the expected dataType
	if ( dataTypes[ 0 ] in responses ) {
		finalDataType = dataTypes[ 0 ];
	} else {

		// Try convertible dataTypes
		for ( type in responses ) {
			if ( !dataTypes[ 0 ] || s.converters[ type + " " + dataTypes[ 0 ] ] ) {
				finalDataType = type;
				break;
			}
			if ( !firstDataType ) {
				firstDataType = type;
			}
		}

		// Or just use first one
		finalDataType = finalDataType || firstDataType;
	}

	// If we found a dataType
	// We add the dataType to the list if needed
	// and return the corresponding response
	if ( finalDataType ) {
		if ( finalDataType !== dataTypes[ 0 ] ) {
			dataTypes.unshift( finalDataType );
		}
		return responses[ finalDataType ];
	}
}

/* Chain conversions given the request and the original response
 * Also sets the responseXXX fields on the jqXHR instance
 */
function ajaxConvert( s, response, jqXHR, isSuccess ) {
	var conv2, current, conv, tmp, prev,
		converters = {},

		// Work with a copy of dataTypes in case we need to modify it for conversion
		dataTypes = s.dataTypes.slice();

	// Create converters map with lowercased keys
	if ( dataTypes[ 1 ] ) {
		for ( conv in s.converters ) {
			converters[ conv.toLowerCase() ] = s.converters[ conv ];
		}
	}

	current = dataTypes.shift();

	// Convert to each sequential dataType
	while ( current ) {

		if ( s.responseFields[ current ] ) {
			jqXHR[ s.responseFields[ current ] ] = response;
		}

		// Apply the dataFilter if provided
		if ( !prev && isSuccess && s.dataFilter ) {
			response = s.dataFilter( response, s.dataType );
		}

		prev = current;
		current = dataTypes.shift();

		if ( current ) {

			// There's only work to do if current dataType is non-auto
			if ( current === "*" ) {

				current = prev;

			// Convert response if prev dataType is non-auto and differs from current
			} else if ( prev !== "*" && prev !== current ) {

				// Seek a direct converter
				conv = converters[ prev + " " + current ] || converters[ "* " + current ];

				// If none found, seek a pair
				if ( !conv ) {
					for ( conv2 in converters ) {

						// If conv2 outputs current
						tmp = conv2.split( " " );
						if ( tmp[ 1 ] === current ) {

							// If prev can be converted to accepted input
							conv = converters[ prev + " " + tmp[ 0 ] ] ||
								converters[ "* " + tmp[ 0 ] ];
							if ( conv ) {

								// Condense equivalence converters
								if ( conv === true ) {
									conv = converters[ conv2 ];

								// Otherwise, insert the intermediate dataType
								} else if ( converters[ conv2 ] !== true ) {
									current = tmp[ 0 ];
									dataTypes.unshift( tmp[ 1 ] );
								}
								break;
							}
						}
					}
				}

				// Apply converter (if not an equivalence)
				if ( conv !== true ) {

					// Unless errors are allowed to bubble, catch and return them
					if ( conv && s.throws ) {
						response = conv( response );
					} else {
						try {
							response = conv( response );
						} catch ( e ) {
							return {
								state: "parsererror",
								error: conv ? e : "No conversion from " + prev + " to " + current
							};
						}
					}
				}
			}
		}
	}

	return { state: "success", data: response };
}

jQuery.extend( {

	// Counter for holding the number of active queries
	active: 0,

	// Last-Modified header cache for next request
	lastModified: {},
	etag: {},

	ajaxSettings: {
		url: location.href,
		type: "GET",
		isLocal: rlocalProtocol.test( location.protocol ),
		global: true,
		processData: true,
		async: true,
		contentType: "application/x-www-form-urlencoded; charset=UTF-8",

		/*
		timeout: 0,
		data: null,
		dataType: null,
		username: null,
		password: null,
		cache: null,
		throws: false,
		traditional: false,
		headers: {},
		*/

		accepts: {
			"*": allTypes,
			text: "text/plain",
			html: "text/html",
			xml: "application/xml, text/xml",
			json: "application/json, text/javascript"
		},

		contents: {
			xml: /\bxml\b/,
			html: /\bhtml/,
			json: /\bjson\b/
		},

		responseFields: {
			xml: "responseXML",
			text: "responseText",
			json: "responseJSON"
		},

		// Data converters
		// Keys separate source (or catchall "*") and destination types with a single space
		converters: {

			// Convert anything to text
			"* text": String,

			// Text to html (true = no transformation)
			"text html": true,

			// Evaluate text as a json expression
			"text json": JSON.parse,

			// Parse text as xml
			"text xml": jQuery.parseXML
		},

		// For options that shouldn't be deep extended:
		// you can add your own custom options here if
		// and when you create one that shouldn't be
		// deep extended (see ajaxExtend)
		flatOptions: {
			url: true,
			context: true
		}
	},

	// Creates a full fledged settings object into target
	// with both ajaxSettings and settings fields.
	// If target is omitted, writes into ajaxSettings.
	ajaxSetup: function( target, settings ) {
		return settings ?

			// Building a settings object
			ajaxExtend( ajaxExtend( target, jQuery.ajaxSettings ), settings ) :

			// Extending ajaxSettings
			ajaxExtend( jQuery.ajaxSettings, target );
	},

	ajaxPrefilter: addToPrefiltersOrTransports( prefilters ),
	ajaxTransport: addToPrefiltersOrTransports( transports ),

	// Main method
	ajax: function( url, options ) {

		// If url is an object, simulate pre-1.5 signature
		if ( typeof url === "object" ) {
			options = url;
			url = undefined;
		}

		// Force options to be an object
		options = options || {};

		var transport,

			// URL without anti-cache param
			cacheURL,

			// Response headers
			responseHeadersString,
			responseHeaders,

			// timeout handle
			timeoutTimer,

			// Url cleanup var
			urlAnchor,

			// Request state (becomes false upon send and true upon completion)
			completed,

			// To know if global events are to be dispatched
			fireGlobals,

			// Loop variable
			i,

			// uncached part of the url
			uncached,

			// Create the final options object
			s = jQuery.ajaxSetup( {}, options ),

			// Callbacks context
			callbackContext = s.context || s,

			// Context for global events is callbackContext if it is a DOM node or jQuery collection
			globalEventContext = s.context &&
				( callbackContext.nodeType || callbackContext.jquery ) ?
				jQuery( callbackContext ) :
				jQuery.event,

			// Deferreds
			deferred = jQuery.Deferred(),
			completeDeferred = jQuery.Callbacks( "once memory" ),

			// Status-dependent callbacks
			statusCode = s.statusCode || {},

			// Headers (they are sent all at once)
			requestHeaders = {},
			requestHeadersNames = {},

			// Default abort message
			strAbort = "canceled",

			// Fake xhr
			jqXHR = {
				readyState: 0,

				// Builds headers hashtable if needed
				getResponseHeader: function( key ) {
					var match;
					if ( completed ) {
						if ( !responseHeaders ) {
							responseHeaders = {};
							while ( ( match = rheaders.exec( responseHeadersString ) ) ) {
								responseHeaders[ match[ 1 ].toLowerCase() + " " ] =
									( responseHeaders[ match[ 1 ].toLowerCase() + " " ] || [] )
										.concat( match[ 2 ] );
							}
						}
						match = responseHeaders[ key.toLowerCase() + " " ];
					}
					return match == null ? null : match.join( ", " );
				},

				// Raw string
				getAllResponseHeaders: function() {
					return completed ? responseHeadersString : null;
				},

				// Caches the header
				setRequestHeader: function( name, value ) {
					if ( completed == null ) {
						name = requestHeadersNames[ name.toLowerCase() ] =
							requestHeadersNames[ name.toLowerCase() ] || name;
						requestHeaders[ name ] = value;
					}
					return this;
				},

				// Overrides response content-type header
				overrideMimeType: function( type ) {
					if ( completed == null ) {
						s.mimeType = type;
					}
					return this;
				},

				// Status-dependent callbacks
				statusCode: function( map ) {
					var code;
					if ( map ) {
						if ( completed ) {

							// Execute the appropriate callbacks
							jqXHR.always( map[ jqXHR.status ] );
						} else {

							// Lazy-add the new callbacks in a way that preserves old ones
							for ( code in map ) {
								statusCode[ code ] = [ statusCode[ code ], map[ code ] ];
							}
						}
					}
					return this;
				},

				// Cancel the request
				abort: function( statusText ) {
					var finalText = statusText || strAbort;
					if ( transport ) {
						transport.abort( finalText );
					}
					done( 0, finalText );
					return this;
				}
			};

		// Attach deferreds
		deferred.promise( jqXHR );

		// Add protocol if not provided (prefilters might expect it)
		// Handle falsy url in the settings object (trac-10093: consistency with old signature)
		// We also use the url parameter if available
		s.url = ( ( url || s.url || location.href ) + "" )
			.replace( rprotocol, location.protocol + "//" );

		// Alias method option to type as per ticket trac-12004
		s.type = options.method || options.type || s.method || s.type;

		// Extract dataTypes list
		s.dataTypes = ( s.dataType || "*" ).toLowerCase().match( rnothtmlwhite ) || [ "" ];

		// A cross-domain request is in order when the origin doesn't match the current origin.
		if ( s.crossDomain == null ) {
			urlAnchor = document.createElement( "a" );

			// Support: IE <=8 - 11, Edge 12 - 15
			// IE throws exception on accessing the href property if url is malformed,
			// e.g. http://example.com:80x/
			try {
				urlAnchor.href = s.url;

				// Support: IE <=8 - 11 only
				// Anchor's host property isn't correctly set when s.url is relative
				urlAnchor.href = urlAnchor.href;
				s.crossDomain = originAnchor.protocol + "//" + originAnchor.host !==
					urlAnchor.protocol + "//" + urlAnchor.host;
			} catch ( _ ) {

				// If there is an error parsing the URL, assume it is crossDomain,
				// it can be rejected by the transport if it is invalid
				s.crossDomain = true;
			}
		}

		// Convert data if not already a string
		if ( s.data && s.processData && typeof s.data !== "string" ) {
			s.data = jQuery.param( s.data, s.traditional );
		}

		// Apply prefilters
		inspectPrefiltersOrTransports( prefilters, s, options, jqXHR );

		// If request was aborted inside a prefilter, stop there
		if ( completed ) {
			return jqXHR;
		}

		// We can fire global events as of now if asked to
		// Don't fire events if jQuery.event is undefined in an AMD-usage scenario (trac-15118)
		fireGlobals = jQuery.event && s.global;

		// Watch for a new set of requests
		if ( fireGlobals && jQuery.active++ === 0 ) {
			jQuery.event.trigger( "ajaxStart" );
		}

		// Uppercase the type
		s.type = s.type.toUpperCase();

		// Determine if request has content
		s.hasContent = !rnoContent.test( s.type );

		// Save the URL in case we're toying with the If-Modified-Since
		// and/or If-None-Match header later on
		// Remove hash to simplify url manipulation
		cacheURL = s.url.replace( rhash, "" );

		// More options handling for requests with no content
		if ( !s.hasContent ) {

			// Remember the hash so we can put it back
			uncached = s.url.slice( cacheURL.length );

			// If data is available and should be processed, append data to url
			if ( s.data && ( s.processData || typeof s.data === "string" ) ) {
				cacheURL += ( rquery.test( cacheURL ) ? "&" : "?" ) + s.data;

				// trac-9682: remove data so that it's not used in an eventual retry
				delete s.data;
			}

			// Add or update anti-cache param if needed
			if ( s.cache === false ) {
				cacheURL = cacheURL.replace( rantiCache, "$1" );
				uncached = ( rquery.test( cacheURL ) ? "&" : "?" ) + "_=" + ( nonce.guid++ ) +
					uncached;
			}

			// Put hash and anti-cache on the URL that will be requested (gh-1732)
			s.url = cacheURL + uncached;

		// Change '%20' to '+' if this is encoded form body content (gh-2658)
		} else if ( s.data && s.processData &&
			( s.contentType || "" ).indexOf( "application/x-www-form-urlencoded" ) === 0 ) {
			s.data = s.data.replace( r20, "+" );
		}

		// Set the If-Modified-Since and/or If-None-Match header, if in ifModified mode.
		if ( s.ifModified ) {
			if ( jQuery.lastModified[ cacheURL ] ) {
				jqXHR.setRequestHeader( "If-Modified-Since", jQuery.lastModified[ cacheURL ] );
			}
			if ( jQuery.etag[ cacheURL ] ) {
				jqXHR.setRequestHeader( "If-None-Match", jQuery.etag[ cacheURL ] );
			}
		}

		// Set the correct header, if data is being sent
		if ( s.data && s.hasContent && s.contentType !== false || options.contentType ) {
			jqXHR.setRequestHeader( "Content-Type", s.contentType );
		}

		// Set the Accepts header for the server, depending on the dataType
		jqXHR.setRequestHeader(
			"Accept",
			s.dataTypes[ 0 ] && s.accepts[ s.dataTypes[ 0 ] ] ?
				s.accepts[ s.dataTypes[ 0 ] ] +
					( s.dataTypes[ 0 ] !== "*" ? ", " + allTypes + "; q=0.01" : "" ) :
				s.accepts[ "*" ]
		);

		// Check for headers option
		for ( i in s.headers ) {
			jqXHR.setRequestHeader( i, s.headers[ i ] );
		}

		// Allow custom headers/mimetypes and early abort
		if ( s.beforeSend &&
			( s.beforeSend.call( callbackContext, jqXHR, s ) === false || completed ) ) {

			// Abort if not done already and return
			return jqXHR.abort();
		}

		// Aborting is no longer a cancellation
		strAbort = "abort";

		// Install callbacks on deferreds
		completeDeferred.add( s.complete );
		jqXHR.done( s.success );
		jqXHR.fail( s.error );

		// Get transport
		transport = inspectPrefiltersOrTransports( transports, s, options, jqXHR );

		// If no transport, we auto-abort
		if ( !transport ) {
			done( -1, "No Transport" );
		} else {
			jqXHR.readyState = 1;

			// Send global event
			if ( fireGlobals ) {
				globalEventContext.trigger( "ajaxSend", [ jqXHR, s ] );
			}

			// If request was aborted inside ajaxSend, stop there
			if ( completed ) {
				return jqXHR;
			}

			// Timeout
			if ( s.async && s.timeout > 0 ) {
				timeoutTimer = window.setTimeout( function() {
					jqXHR.abort( "timeout" );
				}, s.timeout );
			}

			try {
				completed = false;
				transport.send( requestHeaders, done );
			} catch ( e ) {

				// Rethrow post-completion exceptions
				if ( completed ) {
					throw e;
				}

				// Propagate others as results
				done( -1, e );
			}
		}

		// Callback for when everything is done
		function done( status, nativeStatusText, responses, headers ) {
			var isSuccess, success, error, response, modified, statusText;

			if ( typeof status === "object" ) {

				// The new, object-based API
				nativeStatusText = status.statusText;
				responses = status.responses;
				headers = status.headers;

				status = status.status;
			}

			statusText = nativeStatusText;

			// Ignore repeat invocations
			if ( completed ) {
				return;
			}

			completed = true;

			// Clear timeout if it exists
			if ( timeoutTimer ) {
				window.clearTimeout( timeoutTimer );
			}

			// Dereference transport for early garbage collection
			// (no matter how long the jqXHR object will be used)
			transport = undefined;

			// Cache response headers
			responseHeadersString = headers || "";

			// Set readyState
			jqXHR.readyState = status > 0 ? 4 : 0;

			// Determine if successful
			isSuccess = status >= 200 && status < 300 || status === 304;

			// Get response data
			if ( responses ) {
				response = ajaxHandleResponses( s, jqXHR, responses );
			}

			// Use a noop converter for missing script but not if jsonp
			if ( !isSuccess &&
				jQuery.inArray( "script", s.dataTypes ) > -1 &&
				jQuery.inArray( "json", s.dataTypes ) < 0 ) {
				s.converters[ "text script" ] = function() {};
			}

			// Convert no matter what (that way responseXXX fields are always set)
			response = ajaxConvert( s, response, jqXHR, isSuccess );

			// If successful, handle type chaining
			if ( isSuccess ) {

				// Set the If-Modified-Since and/or If-None-Match header, if in ifModified mode.
				if ( s.ifModified ) {
					modified = jqXHR.getResponseHeader( "Last-Modified" );
					if ( modified ) {
						jQuery.lastModified[ cacheURL ] = modified;
					}
					modified = jqXHR.getResponseHeader( "etag" );
					if ( modified ) {
						jQuery.etag[ cacheURL ] = modified;
					}
				}

				// if no content
				if ( status === 204 || s.type === "HEAD" ) {
					statusText = "nocontent";

				// if not modified
				} else if ( status === 304 ) {
					statusText = "notmodified";

				// If we have data, let's convert it
				} else {
					statusText = response.state;
					success = response.data;
					error = response.error;
					isSuccess = !error;
				}
			} else {

				// Extract error from statusText and normalize for non-aborts
				error = statusText;
				if ( status || !statusText ) {
					statusText = "error";
					if ( status < 0 ) {
						status = 0;
					}
				}
			}

			// Set data for the fake xhr object
			jqXHR.status = status;
			jqXHR.statusText = ( nativeStatusText || statusText ) + "";

			// Success/Error
			if ( isSuccess ) {
				deferred.resolveWith( callbackContext, [ success, statusText, jqXHR ] );
			} else {
				deferred.rejectWith( callbackContext, [ jqXHR, statusText, error ] );
			}

			// Status-dependent callbacks
			jqXHR.statusCode( statusCode );
			statusCode = undefined;

			if ( fireGlobals ) {
				globalEventContext.trigger( isSuccess ? "ajaxSuccess" : "ajaxError",
					[ jqXHR, s, isSuccess ? success : error ] );
			}

			// Complete
			completeDeferred.fireWith( callbackContext, [ jqXHR, statusText ] );

			if ( fireGlobals ) {
				globalEventContext.trigger( "ajaxComplete", [ jqXHR, s ] );

				// Handle the global AJAX counter
				if ( !( --jQuery.active ) ) {
					jQuery.event.trigger( "ajaxStop" );
				}
			}
		}

		return jqXHR;
	},

	getJSON: function( url, data, callback ) {
		return jQuery.get( url, data, callback, "json" );
	},

	getScript: function( url, callback ) {
		return jQuery.get( url, undefined, callback, "script" );
	}
} );

jQuery.each( [ "get", "post" ], function( _i, method ) {
	jQuery[ method ] = function( url, data, callback, type ) {

		// Shift arguments if data argument was omitted
		if ( isFunction( data ) ) {
			type = type || callback;
			callback = data;
			data = undefined;
		}

		// The url can be an options object (which then must have .url)
		return jQuery.ajax( jQuery.extend( {
			url: url,
			type: method,
			dataType: type,
			data: data,
			success: callback
		}, jQuery.isPlainObject( url ) && url ) );
	};
} );

jQuery.ajaxPrefilter( function( s ) {
	var i;
	for ( i in s.headers ) {
		if ( i.toLowerCase() === "content-type" ) {
			s.contentType = s.headers[ i ] || "";
		}
	}
} );


jQuery._evalUrl = function( url, options, doc ) {
	return jQuery.ajax( {
		url: url,

		// Make this explicit, since user can override this through ajaxSetup (trac-11264)
		type: "GET",
		dataType: "script",
		cache: true,
		async: false,
		global: false,

		// Only evaluate the response if it is successful (gh-4126)
		// dataFilter is not invoked for failure responses, so using it instead
		// of the default converter is kludgy but it works.
		converters: {
			"text script": function() {}
		},
		dataFilter: function( response ) {
			jQuery.globalEval( response, options, doc );
		}
	} );
};


jQuery.fn.extend( {
	wrapAll: function( html ) {
		var wrap;

		if ( this[ 0 ] ) {
			if ( isFunction( html ) ) {
				html = html.call( this[ 0 ] );
			}

			// The elements to wrap the target around
			wrap = jQuery( html, this[ 0 ].ownerDocument ).eq( 0 ).clone( true );

			if ( this[ 0 ].parentNode ) {
				wrap.insertBefore( this[ 0 ] );
			}

			wrap.map( function() {
				var elem = this;

				while ( elem.firstElementChild ) {
					elem = elem.firstElementChild;
				}

				return elem;
			} ).append( this );
		}

		return this;
	},

	wrapInner: function( html ) {
		if ( isFunction( html ) ) {
			return this.each( function( i ) {
				jQuery( this ).wrapInner( html.call( this, i ) );
			} );
		}

		return this.each( function() {
			var self = jQuery( this ),
				contents = self.contents();

			if ( contents.length ) {
				contents.wrapAll( html );

			} else {
				self.append( html );
			}
		} );
	},

	wrap: function( html ) {
		var htmlIsFunction = isFunction( html );

		return this.each( function( i ) {
			jQuery( this ).wrapAll( htmlIsFunction ? html.call( this, i ) : html );
		} );
	},

	unwrap: function( selector ) {
		this.parent( selector ).not( "body" ).each( function() {
			jQuery( this ).replaceWith( this.childNodes );
		} );
		return this;
	}
} );


jQuery.expr.pseudos.hidden = function( elem ) {
	return !jQuery.expr.pseudos.visible( elem );
};
jQuery.expr.pseudos.visible = function( elem ) {
	return !!( elem.offsetWidth || elem.offsetHeight || elem.getClientRects().length );
};




jQuery.ajaxSettings.xhr = function() {
	try {
		return new window.XMLHttpRequest();
	} catch ( _ ) {}
};

var xhrSuccessStatus = {

		// File protocol always yields status code 0, assume 200
		0: 200,

		// Support: IE <=9 only
		// trac-1450: sometimes IE returns 1223 when it should be 204
		1223: 204
	},
	xhrSupported = jQuery.ajaxSettings.xhr();

support.cors = !!xhrSupported && ( "withCredentials" in xhrSupported );
support.ajax = xhrSupported = !!xhrSupported;

jQuery.ajaxTransport( function( options ) {
	var callback, errorCallback;

	// Cross domain only allowed if supported through XMLHttpRequest
	if ( support.cors || xhrSupported && !options.crossDomain ) {
		return {
			send: function( headers, complete ) {
				var i,
					xhr = options.xhr();

				xhr.open(
					options.type,
					options.url,
					options.async,
					options.username,
					options.password
				);

				// Apply custom fields if provided
				if ( options.xhrFields ) {
					for ( i in options.xhrFields ) {
						xhr[ i ] = options.xhrFields[ i ];
					}
				}

				// Override mime type if needed
				if ( options.mimeType && xhr.overrideMimeType ) {
					xhr.overrideMimeType( options.mimeType );
				}

				// X-Requested-With header
				// For cross-domain requests, seeing as conditions for a preflight are
				// akin to a jigsaw puzzle, we simply never set it to be sure.
				// (it can always be set on a per-request basis or even using ajaxSetup)
				// For same-domain requests, won't change header if already provided.
				if ( !options.crossDomain && !headers[ "X-Requested-With" ] ) {
					headers[ "X-Requested-With" ] = "XMLHttpRequest";
				}

				// Set headers
				for ( i in headers ) {
					xhr.setRequestHeader( i, headers[ i ] );
				}

				// Callback
				callback = function( type ) {
					return function() {
						if ( callback ) {
							callback = errorCallback = xhr.onload =
								xhr.onerror = xhr.onabort = xhr.ontimeout =
									xhr.onreadystatechange = null;

							if ( type === "abort" ) {
								xhr.abort();
							} else if ( type === "error" ) {

								// Support: IE <=9 only
								// On a manual native abort, IE9 throws
								// errors on any property access that is not readyState
								if ( typeof xhr.status !== "number" ) {
									complete( 0, "error" );
								} else {
									complete( {

										// File: protocol always yields status 0; see trac-8605, trac-14207
										status: xhr.status,
										statusText: xhr.statusText
									} );
								}
							} else {
								complete( {
									status: xhrSuccessStatus[ xhr.status ] || xhr.status,
									statusText: xhr.statusText,

									// Support: IE <=9 only
									// IE9 has no XHR2 but throws on binary (trac-11426)
									// For XHR2 non-text, let the caller handle it (gh-2498)
									responses: ( xhr.responseType || "text" ) !== "text" ||
									typeof xhr.responseText !== "string" ?
										{ binary: xhr.response } :
										{ text: xhr.responseText },
									headers: xhr.getAllResponseHeaders()
								} );
							}
						}
					};
				};

				// Listen to events
				xhr.onload = callback();
				errorCallback = xhr.onerror = xhr.ontimeout = callback( "error" );

				// Support: IE 9 only
				// Use onreadystatechange to replace onabort
				// to handle uncaught aborts
				if ( xhr.onabort !== undefined ) {
					xhr.onabort = errorCallback;
				} else {
					xhr.onreadystatechange = function() {

						// Check readyState before timeout as it changes
						if ( xhr.readyState === 4 ) {

							// Allow onerror to be called first,
							// but that will not handle a native abort
							// Also, save errorCallback to a variable
							// as xhr.onerror cannot be accessed
							window.setTimeout( function() {
								if ( callback ) {
									errorCallback();
								}
							} );
						}
					};
				}

				// Create the abort callback
				callback = callback( "abort" );

				try {

					// Do send the request (this may raise an exception)
					xhr.send( options.hasContent && options.data || null );
				} catch ( e ) {

					// trac-14683: Only rethrow if this hasn't been notified as an error yet
					if ( callback ) {
						throw e;
					}
				}
			},

			abort: function() {
				if ( callback ) {
					callback();
				}
			}
		};
	}
} );




// Prevent auto-execution of scripts when no explicit dataType was provided (See gh-2432)
jQuery.ajaxPrefilter( function( s ) {
	if ( s.crossDomain ) {
		s.contents.script = false;
	}
} );

// Install script dataType
jQuery.ajaxSetup( {
	accepts: {
		script: "text/javascript, application/javascript, " +
			"application/ecmascript, application/x-ecmascript"
	},
	contents: {
		script: /\b(?:java|ecma)script\b/
	},
	converters: {
		"text script": function( text ) {
			jQuery.globalEval( text );
			return text;
		}
	}
} );

// Handle cache's special case and crossDomain
jQuery.ajaxPrefilter( "script", function( s ) {
	if ( s.cache === undefined ) {
		s.cache = false;
	}
	if ( s.crossDomain ) {
		s.type = "GET";
	}
} );

// Bind script tag hack transport
jQuery.ajaxTransport( "script", function( s ) {

	// This transport only deals with cross domain or forced-by-attrs requests
	if ( s.crossDomain || s.scriptAttrs ) {
		var script, callback;
		return {
			send: function( _, complete ) {
				script = jQuery( "<script>" )
					.attr( s.scriptAttrs || {} )
					.prop( { charset: s.scriptCharset, src: s.url } )
					.on( "load error", callback = function( evt ) {
						script.remove();
						callback = null;
						if ( evt ) {
							complete( evt.type === "error" ? 404 : 200, evt.type );
						}
					} );

				// Use native DOM manipulation to avoid our domManip AJAX trickery
				document.head.appendChild( script[ 0 ] );
			},
			abort: function() {
				if ( callback ) {
					callback();
				}
			}
		};
	}
} );




var oldCallbacks = [],
	rjsonp = /(=)\?(?=&|$)|\?\?/;

// Default jsonp settings
jQuery.ajaxSetup( {
	jsonp: "callback",
	jsonpCallback: function() {
		var callback = oldCallbacks.pop() || ( jQuery.expando + "_" + ( nonce.guid++ ) );
		this[ callback ] = true;
		return callback;
	}
} );

// Detect, normalize options and install callbacks for jsonp requests
jQuery.ajaxPrefilter( "json jsonp", function( s, originalSettings, jqXHR ) {

	var callbackName, overwritten, responseContainer,
		jsonProp = s.jsonp !== false && ( rjsonp.test( s.url ) ?
			"url" :
			typeof s.data === "string" &&
				( s.contentType || "" )
					.indexOf( "application/x-www-form-urlencoded" ) === 0 &&
				rjsonp.test( s.data ) && "data"
		);

	// Handle iff the expected data type is "jsonp" or we have a parameter to set
	if ( jsonProp || s.dataTypes[ 0 ] === "jsonp" ) {

		// Get callback name, remembering preexisting value associated with it
		callbackName = s.jsonpCallback = isFunction( s.jsonpCallback ) ?
			s.jsonpCallback() :
			s.jsonpCallback;

		// Insert callback into url or form data
		if ( jsonProp ) {
			s[ jsonProp ] = s[ jsonProp ].replace( rjsonp, "$1" + callbackName );
		} else if ( s.jsonp !== false ) {
			s.url += ( rquery.test( s.url ) ? "&" : "?" ) + s.jsonp + "=" + callbackName;
		}

		// Use data converter to retrieve json after script execution
		s.converters[ "script json" ] = function() {
			if ( !responseContainer ) {
				jQuery.error( callbackName + " was not called" );
			}
			return responseContainer[ 0 ];
		};

		// Force json dataType
		s.dataTypes[ 0 ] = "json";

		// Install callback
		overwritten = window[ callbackName ];
		window[ callbackName ] = function() {
			responseContainer = arguments;
		};

		// Clean-up function (fires after converters)
		jqXHR.always( function() {

			// If previous value didn't exist - remove it
			if ( overwritten === undefined ) {
				jQuery( window ).removeProp( callbackName );

			// Otherwise restore preexisting value
			} else {
				window[ callbackName ] = overwritten;
			}

			// Save back as free
			if ( s[ callbackName ] ) {

				// Make sure that re-using the options doesn't screw things around
				s.jsonpCallback = originalSettings.jsonpCallback;

				// Save the callback name for future use
				oldCallbacks.push( callbackName );
			}

			// Call if it was a function and we have a response
			if ( responseContainer && isFunction( overwritten ) ) {
				overwritten( responseContainer[ 0 ] );
			}

			responseContainer = overwritten = undefined;
		} );

		// Delegate to script
		return "script";
	}
} );




// Support: Safari 8 only
// In Safari 8 documents created via document.implementation.createHTMLDocument
// collapse sibling forms: the second one becomes a child of the first one.
// Because of that, this security measure has to be disabled in Safari 8.
// https://bugs.webkit.org/show_bug.cgi?id=137337
support.createHTMLDocument = ( function() {
	var body = document.implementation.createHTMLDocument( "" ).body;
	body.innerHTML = "<form></form><form></form>";
	return body.childNodes.length === 2;
} )();


// Argument "data" should be string of html
// context (optional): If specified, the fragment will be created in this context,
// defaults to document
// keepScripts (optional): If true, will include scripts passed in the html string
jQuery.parseHTML = function( data, context, keepScripts ) {
	if ( typeof data !== "string" ) {
		return [];
	}
	if ( typeof context === "boolean" ) {
		keepScripts = context;
		context = false;
	}

	var base, parsed, scripts;

	if ( !context ) {

		// Stop scripts or inline event handlers from being executed immediately
		// by using document.implementation
		if ( support.createHTMLDocument ) {
			context = document.implementation.createHTMLDocument( "" );

			// Set the base href for the created document
			// so any parsed elements with URLs
			// are based on the document's URL (gh-2965)
			base = context.createElement( "base" );
			base.href = document.location.href;
			context.head.appendChild( base );
		} else {
			context = document;
		}
	}

	parsed = rsingleTag.exec( data );
	scripts = !keepScripts && [];

	// Single tag
	if ( parsed ) {
		return [ context.createElement( parsed[ 1 ] ) ];
	}

	parsed = buildFragment( [ data ], context, scripts );

	if ( scripts && scripts.length ) {
		jQuery( scripts ).remove();
	}

	return jQuery.merge( [], parsed.childNodes );
};


/**
 * Load a url into a page
 */
jQuery.fn.load = function( url, params, callback ) {
	var selector, type, response,
		self = this,
		off = url.indexOf( " " );

	if ( off > -1 ) {
		selector = stripAndCollapse( url.slice( off ) );
		url = url.slice( 0, off );
	}

	// If it's a function
	if ( isFunction( params ) ) {

		// We assume that it's the callback
		callback = params;
		params = undefined;

	// Otherwise, build a param string
	} else if ( params && typeof params === "object" ) {
		type = "POST";
	}

	// If we have elements to modify, make the request
	if ( self.length > 0 ) {
		jQuery.ajax( {
			url: url,

			// If "type" variable is undefined, then "GET" method will be used.
			// Make value of this field explicit since
			// user can override it through ajaxSetup method
			type: type || "GET",
			dataType: "html",
			data: params
		} ).done( function( responseText ) {

			// Save response for use in complete callback
			response = arguments;

			self.html( selector ?

				// If a selector was specified, locate the right elements in a dummy div
				// Exclude scripts to avoid IE 'Permission Denied' errors
				jQuery( "<div>" ).append( jQuery.parseHTML( responseText ) ).find( selector ) :

				// Otherwise use the full result
				responseText );

		// If the request succeeds, this function gets "data", "status", "jqXHR"
		// but they are ignored because response was set above.
		// If it fails, this function gets "jqXHR", "status", "error"
		} ).always( callback && function( jqXHR, status ) {
			self.each( function() {
				callback.apply( this, response || [ jqXHR.responseText, status, jqXHR ] );
			} );
		} );
	}

	return this;
};




jQuery.expr.pseudos.animated = function( elem ) {
	return jQuery.grep( jQuery.timers, function( fn ) {
		return elem === fn.elem;
	} ).length;
};




jQuery.offset = {
	setOffset: function( elem, options, i ) {
		var curPosition, curLeft, curCSSTop, curTop, curOffset, curCSSLeft, calculatePosition,
			position = jQuery.css( elem, "position" ),
			curElem = jQuery( elem ),
			props = {};

		// Set position first, in-case top/left are set even on static elem
		if ( position === "static" ) {
			elem.style.position = "relative";
		}

		curOffset = curElem.offset();
		curCSSTop = jQuery.css( elem, "top" );
		curCSSLeft = jQuery.css( elem, "left" );
		calculatePosition = ( position === "absolute" || position === "fixed" ) &&
			( curCSSTop + curCSSLeft ).indexOf( "auto" ) > -1;

		// Need to be able to calculate position if either
		// top or left is auto and position is either absolute or fixed
		if ( calculatePosition ) {
			curPosition = curElem.position();
			curTop = curPosition.top;
			curLeft = curPosition.left;

		} else {
			curTop = parseFloat( curCSSTop ) || 0;
			curLeft = parseFloat( curCSSLeft ) || 0;
		}

		if ( isFunction( options ) ) {

			// Use jQuery.extend here to allow modification of coordinates argument (gh-1848)
			options = options.call( elem, i, jQuery.extend( {}, curOffset ) );
		}

		if ( options.top != null ) {
			props.top = ( options.top - curOffset.top ) + curTop;
		}
		if ( options.left != null ) {
			props.left = ( options.left - curOffset.left ) + curLeft;
		}

		if ( "using" in options ) {
			options.using.call( elem, props );

		} else {
			curElem.css( props );
		}
	}
};

jQuery.fn.extend( {

	// offset() relates an element's border box to the document origin
	offset: function( options ) {

		// Preserve chaining for setter
		if ( arguments.length ) {
			return options === undefined ?
				this :
				this.each( function( i ) {
					jQuery.offset.setOffset( this, options, i );
				} );
		}

		var rect, win,
			elem = this[ 0 ];

		if ( !elem ) {
			return;
		}

		// Return zeros for disconnected and hidden (display: none) elements (gh-2310)
		// Support: IE <=11 only
		// Running getBoundingClientRect on a
		// disconnected node in IE throws an error
		if ( !elem.getClientRects().length ) {
			return { top: 0, left: 0 };
		}

		// Get document-relative position by adding viewport scroll to viewport-relative gBCR
		rect = elem.getBoundingClientRect();
		win = elem.ownerDocument.defaultView;
		return {
			top: rect.top + win.pageYOffset,
			left: rect.left + win.pageXOffset
		};
	},

	// position() relates an element's margin box to its offset parent's padding box
	// This corresponds to the behavior of CSS absolute positioning
	position: function() {
		if ( !this[ 0 ] ) {
			return;
		}

		var offsetParent, offset, doc,
			elem = this[ 0 ],
			parentOffset = { top: 0, left: 0 };

		// position:fixed elements are offset from the viewport, which itself always has zero offset
		if ( jQuery.css( elem, "position" ) === "fixed" ) {

			// Assume position:fixed implies availability of getBoundingClientRect
			offset = elem.getBoundingClientRect();

		} else {
			offset = this.offset();

			// Account for the *real* offset parent, which can be the document or its root element
			// when a statically positioned element is identified
			doc = elem.ownerDocument;
			offsetParent = elem.offsetParent || doc.documentElement;
			while ( offsetParent &&
				( offsetParent === doc.body || offsetParent === doc.documentElement ) &&
				jQuery.css( offsetParent, "position" ) === "static" ) {

				offsetParent = offsetParent.parentNode;
			}
			if ( offsetParent && offsetParent !== elem && offsetParent.nodeType === 1 ) {

				// Incorporate borders into its offset, since they are outside its content origin
				parentOffset = jQuery( offsetParent ).offset();
				parentOffset.top += jQuery.css( offsetParent, "borderTopWidth", true );
				parentOffset.left += jQuery.css( offsetParent, "borderLeftWidth", true );
			}
		}

		// Subtract parent offsets and element margins
		return {
			top: offset.top - parentOffset.top - jQuery.css( elem, "marginTop", true ),
			left: offset.left - parentOffset.left - jQuery.css( elem, "marginLeft", true )
		};
	},

	// This method will return documentElement in the following cases:
	// 1) For the element inside the iframe without offsetParent, this method will return
	//    documentElement of the parent window
	// 2) For the hidden or detached element
	// 3) For body or html element, i.e. in case of the html node - it will return itself
	//
	// but those exceptions were never presented as a real life use-cases
	// and might be considered as more preferable results.
	//
	// This logic, however, is not guaranteed and can change at any point in the future
	offsetParent: function() {
		return this.map( function() {
			var offsetParent = this.offsetParent;

			while ( offsetParent && jQuery.css( offsetParent, "position" ) === "static" ) {
				offsetParent = offsetParent.offsetParent;
			}

			return offsetParent || documentElement;
		} );
	}
} );

// Create scrollLeft and scrollTop methods
jQuery.each( { scrollLeft: "pageXOffset", scrollTop: "pageYOffset" }, function( method, prop ) {
	var top = "pageYOffset" === prop;

	jQuery.fn[ method ] = function( val ) {
		return access( this, function( elem, method, val ) {

			// Coalesce documents and windows
			var win;
			if ( isWindow( elem ) ) {
				win = elem;
			} else if ( elem.nodeType === 9 ) {
				win = elem.defaultView;
			}

			if ( val === undefined ) {
				return win ? win[ prop ] : elem[ method ];
			}

			if ( win ) {
				win.scrollTo(
					!top ? val : win.pageXOffset,
					top ? val : win.pageYOffset
				);

			} else {
				elem[ method ] = val;
			}
		}, method, val, arguments.length );
	};
} );

// Support: Safari <=7 - 9.1, Chrome <=37 - 49
// Add the top/left cssHooks using jQuery.fn.position
// Webkit bug: https://bugs.webkit.org/show_bug.cgi?id=29084
// Blink bug: https://bugs.chromium.org/p/chromium/issues/detail?id=589347
// getComputedStyle returns percent when specified for top/left/bottom/right;
// rather than make the css module depend on the offset module, just check for it here
jQuery.each( [ "top", "left" ], function( _i, prop ) {
	jQuery.cssHooks[ prop ] = addGetHookIf( support.pixelPosition,
		function( elem, computed ) {
			if ( computed ) {
				computed = curCSS( elem, prop );

				// If curCSS returns percentage, fallback to offset
				return rnumnonpx.test( computed ) ?
					jQuery( elem ).position()[ prop ] + "px" :
					computed;
			}
		}
	);
} );


// Create innerHeight, innerWidth, height, width, outerHeight and outerWidth methods
jQuery.each( { Height: "height", Width: "width" }, function( name, type ) {
	jQuery.each( {
		padding: "inner" + name,
		content: type,
		"": "outer" + name
	}, function( defaultExtra, funcName ) {

		// Margin is only for outerHeight, outerWidth
		jQuery.fn[ funcName ] = function( margin, value ) {
			var chainable = arguments.length && ( defaultExtra || typeof margin !== "boolean" ),
				extra = defaultExtra || ( margin === true || value === true ? "margin" : "border" );

			return access( this, function( elem, type, value ) {
				var doc;

				if ( isWindow( elem ) ) {

					// $( window ).outerWidth/Height return w/h including scrollbars (gh-1729)
					return funcName.indexOf( "outer" ) === 0 ?
						elem[ "inner" + name ] :
						elem.document.documentElement[ "client" + name ];
				}

				// Get document width or height
				if ( elem.nodeType === 9 ) {
					doc = elem.documentElement;

					// Either scroll[Width/Height] or offset[Width/Height] or client[Width/Height],
					// whichever is greatest
					return Math.max(
						elem.body[ "scroll" + name ], doc[ "scroll" + name ],
						elem.body[ "offset" + name ], doc[ "offset" + name ],
						doc[ "client" + name ]
					);
				}

				return value === undefined ?

					// Get width or height on the element, requesting but not forcing parseFloat
					jQuery.css( elem, type, extra ) :

					// Set width or height on the element
					jQuery.style( elem, type, value, extra );
			}, type, chainable ? margin : undefined, chainable );
		};
	} );
} );


jQuery.each( [
	"ajaxStart",
	"ajaxStop",
	"ajaxComplete",
	"ajaxError",
	"ajaxSuccess",
	"ajaxSend"
], function( _i, type ) {
	jQuery.fn[ type ] = function( fn ) {
		return this.on( type, fn );
	};
} );




jQuery.fn.extend( {

	bind: function( types, data, fn ) {
		return this.on( types, null, data, fn );
	},
	unbind: function( types, fn ) {
		return this.off( types, null, fn );
	},

	delegate: function( selector, types, data, fn ) {
		return this.on( types, selector, data, fn );
	},
	undelegate: function( selector, types, fn ) {

		// ( namespace ) or ( selector, types [, fn] )
		return arguments.length === 1 ?
			this.off( selector, "**" ) :
			this.off( types, selector || "**", fn );
	},

	hover: function( fnOver, fnOut ) {
		return this
			.on( "mouseenter", fnOver )
			.on( "mouseleave", fnOut || fnOver );
	}
} );

jQuery.each(
	( "blur focus focusin focusout resize scroll click dblclick " +
	"mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave " +
	"change select submit keydown keypress keyup contextmenu" ).split( " " ),
	function( _i, name ) {

		// Handle event binding
		jQuery.fn[ name ] = function( data, fn ) {
			return arguments.length > 0 ?
				this.on( name, null, data, fn ) :
				this.trigger( name );
		};
	}
);




// Support: Android <=4.0 only
// Make sure we trim BOM and NBSP
// Require that the "whitespace run" starts from a non-whitespace
// to avoid O(N^2) behavior when the engine would try matching "\s+$" at each space position.
var rtrim = /^[\s\uFEFF\xA0]+|([^\s\uFEFF\xA0])[\s\uFEFF\xA0]+$/g;

// Bind a function to a context, optionally partially applying any
// arguments.
// jQuery.proxy is deprecated to promote standards (specifically Function#bind)
// However, it is not slated for removal any time soon
jQuery.proxy = function( fn, context ) {
	var tmp, args, proxy;

	if ( typeof context === "string" ) {
		tmp = fn[ context ];
		context = fn;
		fn = tmp;
	}

	// Quick check to determine if target is callable, in the spec
	// this throws a TypeError, but we will just return undefined.
	if ( !isFunction( fn ) ) {
		return undefined;
	}

	// Simulated bind
	args = slice.call( arguments, 2 );
	proxy = function() {
		return fn.apply( context || this, args.concat( slice.call( arguments ) ) );
	};

	// Set the guid of unique handler to the same of original handler, so it can be removed
	proxy.guid = fn.guid = fn.guid || jQuery.guid++;

	return proxy;
};

jQuery.holdReady = function( hold ) {
	if ( hold ) {
		jQuery.readyWait++;
	} else {
		jQuery.ready( true );
	}
};
jQuery.isArray = Array.isArray;
jQuery.parseJSON = JSON.parse;
jQuery.nodeName = nodeName;
jQuery.isFunction = isFunction;
jQuery.isWindow = isWindow;
jQuery.camelCase = camelCase;
jQuery.type = toType;

jQuery.now = Date.now;

jQuery.isNumeric = function( obj ) {

	// As of jQuery 3.0, isNumeric is limited to
	// strings and numbers (primitives or objects)
	// that can be coerced to finite numbers (gh-2662)
	var type = jQuery.type( obj );
	return ( type === "number" || type === "string" ) &&

		// parseFloat NaNs numeric-cast false positives ("")
		// ...but misinterprets leading-number strings, particularly hex literals ("0x...")
		// subtraction forces infinities to NaN
		!isNaN( obj - parseFloat( obj ) );
};

jQuery.trim = function( text ) {
	return text == null ?
		"" :
		( text + "" ).replace( rtrim, "$1" );
};

jQuery.expr[ ":" ] = jQuery.expr.filters = jQuery.expr.pseudos;
jQuery.unique = jQuery.uniqueSort;

// Those methods behave like an Array's methods, not like jQuery ones.
jQuery.fn.extend( {
	push: push,
	sort: arr.sort,
	splice: arr.splice
} );




// Register as a named AMD module, since jQuery can be concatenated with other
// files that may use define, but not via a proper concatenation script that
// understands anonymous AMD modules. A named AMD is safest and most robust
// way to register. Lowercase jquery is used because AMD module names are
// derived from file names, and jQuery is normally delivered in a lowercase
// file name. Do this after creating the global so that if an AMD module wants
// to call noConflict to hide this version of jQuery, it will work.

// Note that for maximum portability, libraries that are not jQuery should
// declare themselves as anonymous modules, and avoid setting a global if an
// AMD loader is present. jQuery is a special case. For more information, see
// https://github.com/jrburke/requirejs/wiki/Updating-existing-libraries#wiki-anon

if ( true ) {
	!(__WEBPACK_AMD_DEFINE_ARRAY__ = [], __WEBPACK_AMD_DEFINE_RESULT__ = (function() {
		return jQuery;
	}).apply(exports, __WEBPACK_AMD_DEFINE_ARRAY__),
		__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));
}




var

	// Map over jQuery in case of overwrite
	_jQuery = window.jQuery,

	// Map over the $ in case of overwrite
	_$ = window.$;

jQuery.noConflict = function( deep ) {
	if ( window.$ === jQuery ) {
		window.$ = _$;
	}

	if ( deep && window.jQuery === jQuery ) {
		window.jQuery = _jQuery;
	}

	return jQuery;
};

// Expose jQuery and $ identifiers, even in AMD
// (trac-7102#comment:10, https://github.com/jquery/jquery/pull/557)
// and CommonJS for browser emulators (trac-13566)
if ( typeof noGlobal === "undefined" ) {
	window.jQuery = window.$ = jQuery;
}




return jQuery;
} );


/***/ },

/***/ "../node_modules/uikit/dist/css/components/notify.css"
/*!************************************************************!*\
  !*** ../node_modules/uikit/dist/css/components/notify.css ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../../style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../../../style-loader/dist/runtime/styleDomAPI.js */ "../node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../../../style-loader/dist/runtime/insertBySelector.js */ "../node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../../../style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../../../style-loader/dist/runtime/insertStyleElement.js */ "../node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../../../style-loader/dist/runtime/styleTagTransform.js */ "../node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _css_loader_dist_cjs_js_notify_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../../css-loader/dist/cjs.js!./notify.css */ "../node_modules/css-loader/dist/cjs.js!../node_modules/uikit/dist/css/components/notify.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_css_loader_dist_cjs_js_notify_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_css_loader_dist_cjs_js_notify_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _css_loader_dist_cjs_js_notify_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _css_loader_dist_cjs_js_notify_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "../node_modules/uikit/dist/css/uikit.css"
/*!************************************************!*\
  !*** ../node_modules/uikit/dist/css/uikit.css ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../../style-loader/dist/runtime/styleDomAPI.js */ "../node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../../style-loader/dist/runtime/insertBySelector.js */ "../node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../../style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../../style-loader/dist/runtime/insertStyleElement.js */ "../node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../../style-loader/dist/runtime/styleTagTransform.js */ "../node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _css_loader_dist_cjs_js_uikit_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../css-loader/dist/cjs.js!./uikit.css */ "../node_modules/css-loader/dist/cjs.js!../node_modules/uikit/dist/css/uikit.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_css_loader_dist_cjs_js_uikit_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_css_loader_dist_cjs_js_uikit_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _css_loader_dist_cjs_js_uikit_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _css_loader_dist_cjs_js_uikit_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "./css/style.css"
/*!***********************!*\
  !*** ./css/style.css ***!
  \***********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "../node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertBySelector.js */ "../node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "../node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "../node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../node_modules/css-loader/dist/cjs.js!./style.css */ "../node_modules/css-loader/dist/cjs.js!./css/style.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!*****************************************************************************!*\
  !*** ../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \*****************************************************************************/
(module) {

"use strict";


var stylesInDOM = [];
function getIndexByIdentifier(identifier) {
  var result = -1;
  for (var i = 0; i < stylesInDOM.length; i++) {
    if (stylesInDOM[i].identifier === identifier) {
      result = i;
      break;
    }
  }
  return result;
}
function modulesToDom(list, options) {
  var idCountMap = {};
  var identifiers = [];
  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    var id = options.base ? item[0] + options.base : item[0];
    var count = idCountMap[id] || 0;
    var identifier = "".concat(id, " ").concat(count);
    idCountMap[id] = count + 1;
    var indexByIdentifier = getIndexByIdentifier(identifier);
    var obj = {
      css: item[1],
      media: item[2],
      sourceMap: item[3],
      supports: item[4],
      layer: item[5]
    };
    if (indexByIdentifier !== -1) {
      stylesInDOM[indexByIdentifier].references++;
      stylesInDOM[indexByIdentifier].updater(obj);
    } else {
      var updater = addElementStyle(obj, options);
      options.byIndex = i;
      stylesInDOM.splice(i, 0, {
        identifier: identifier,
        updater: updater,
        references: 1
      });
    }
    identifiers.push(identifier);
  }
  return identifiers;
}
function addElementStyle(obj, options) {
  var api = options.domAPI(options);
  api.update(obj);
  var updater = function updater(newObj) {
    if (newObj) {
      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {
        return;
      }
      api.update(obj = newObj);
    } else {
      api.remove();
    }
  };
  return updater;
}
module.exports = function (list, options) {
  options = options || {};
  list = list || [];
  var lastIdentifiers = modulesToDom(list, options);
  return function update(newList) {
    newList = newList || [];
    for (var i = 0; i < lastIdentifiers.length; i++) {
      var identifier = lastIdentifiers[i];
      var index = getIndexByIdentifier(identifier);
      stylesInDOM[index].references--;
    }
    var newLastIdentifiers = modulesToDom(newList, options);
    for (var _i = 0; _i < lastIdentifiers.length; _i++) {
      var _identifier = lastIdentifiers[_i];
      var _index = getIndexByIdentifier(_identifier);
      if (stylesInDOM[_index].references === 0) {
        stylesInDOM[_index].updater();
        stylesInDOM.splice(_index, 1);
      }
    }
    lastIdentifiers = newLastIdentifiers;
  };
};

/***/ },

/***/ "../node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!*********************************************************************!*\
  !*** ../node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \*********************************************************************/
(module) {

"use strict";


var memo = {};

/* istanbul ignore next  */
function getTarget(target) {
  if (typeof memo[target] === "undefined") {
    var styleTarget = document.querySelector(target);

    // Special case to return head of iframe instead of iframe itself
    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {
      try {
        // This will throw an exception if access to iframe is blocked
        // due to cross-origin restrictions
        styleTarget = styleTarget.contentDocument.head;
      } catch (e) {
        // istanbul ignore next
        styleTarget = null;
      }
    }
    memo[target] = styleTarget;
  }
  return memo[target];
}

/* istanbul ignore next  */
function insertBySelector(insert, style) {
  var target = getTarget(insert);
  if (!target) {
    throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
  }
  target.appendChild(style);
}
module.exports = insertBySelector;

/***/ },

/***/ "../node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!***********************************************************************!*\
  !*** ../node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \***********************************************************************/
(module) {

"use strict";


/* istanbul ignore next  */
function insertStyleElement(options) {
  var element = document.createElement("style");
  options.setAttributes(element, options.attributes);
  options.insert(element, options.options);
  return element;
}
module.exports = insertStyleElement;

/***/ },

/***/ "../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!***********************************************************************************!*\
  !*** ../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \***********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

"use strict";


/* istanbul ignore next  */
function setAttributesWithoutAttributes(styleElement) {
  var nonce =  true ? __webpack_require__.nc : 0;
  if (nonce) {
    styleElement.setAttribute("nonce", nonce);
  }
}
module.exports = setAttributesWithoutAttributes;

/***/ },

/***/ "../node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!****************************************************************!*\
  !*** ../node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \****************************************************************/
(module) {

"use strict";


/* istanbul ignore next  */
function apply(styleElement, options, obj) {
  var css = "";
  if (obj.supports) {
    css += "@supports (".concat(obj.supports, ") {");
  }
  if (obj.media) {
    css += "@media ".concat(obj.media, " {");
  }
  var needLayer = typeof obj.layer !== "undefined";
  if (needLayer) {
    css += "@layer".concat(obj.layer.length > 0 ? " ".concat(obj.layer) : "", " {");
  }
  css += obj.css;
  if (needLayer) {
    css += "}";
  }
  if (obj.media) {
    css += "}";
  }
  if (obj.supports) {
    css += "}";
  }
  var sourceMap = obj.sourceMap;
  if (sourceMap && typeof btoa !== "undefined") {
    css += "\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), " */");
  }

  // For old IE
  /* istanbul ignore if  */
  options.styleTagTransform(css, styleElement, options.options);
}
function removeStyleElement(styleElement) {
  // istanbul ignore if
  if (styleElement.parentNode === null) {
    return false;
  }
  styleElement.parentNode.removeChild(styleElement);
}

/* istanbul ignore next  */
function domAPI(options) {
  if (typeof document === "undefined") {
    return {
      update: function update() {},
      remove: function remove() {}
    };
  }
  var styleElement = options.insertStyleElement(options);
  return {
    update: function update(obj) {
      apply(styleElement, options, obj);
    },
    remove: function remove() {
      removeStyleElement(styleElement);
    }
  };
}
module.exports = domAPI;

/***/ },

/***/ "../node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!**********************************************************************!*\
  !*** ../node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \**********************************************************************/
(module) {

"use strict";


/* istanbul ignore next  */
function styleTagTransform(css, styleElement) {
  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = css;
  } else {
    while (styleElement.firstChild) {
      styleElement.removeChild(styleElement.firstChild);
    }
    styleElement.appendChild(document.createTextNode(css));
  }
}
module.exports = styleTagTransform;

/***/ },

/***/ "../node_modules/uikit/dist/js/uikit.js"
/*!**********************************************!*\
  !*** ../node_modules/uikit/dist/js/uikit.js ***!
  \**********************************************/
(module, exports, __webpack_require__) {

/* provided dependency */ var __webpack_provided_window_dot_jQuery = __webpack_require__(/*! jquery */ "../node_modules/jquery/dist/jquery.js");
/* provided dependency */ var jQuery = __webpack_require__(/*! jquery */ "../node_modules/jquery/dist/jquery.js");
var __WEBPACK_AMD_DEFINE_RESULT__;/*! UIkit 2.27.4 | http://www.getuikit.com | (c) 2014 YOOtheme | MIT License */
(function(core) {

    var uikit;

    if (!__webpack_provided_window_dot_jQuery) {
        throw new Error('UIkit 2.x requires jQuery');
    } else {
        uikit = core(__webpack_provided_window_dot_jQuery);
    }

    if (true) { // AMD

        !(__WEBPACK_AMD_DEFINE_RESULT__ = (function(){

            uikit.load = function(res, req, onload, config) {

                var resources = res.split(','), load = [], i, base = (config.config && config.config.uikit && config.config.uikit.base ? config.config.uikit.base : '').replace(/\/+$/g, '');

                if (!base) {
                    throw new Error('Please define base path to UIkit in the requirejs config.');
                }

                for (i = 0; i < resources.length; i += 1) {
                    var resource = resources[i].replace(/\./g, '/');
                    load.push(base+'/components/'+resource);
                }

                req(load, function() {
                    onload(uikit);
                });
            };

            return uikit;
        }).call(exports, __webpack_require__, exports, module),
		__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));
    }

})(function($) {

    "use strict";

    if (window.UIkit2) {
        return window.UIkit2;
    }

    var UI = {}, _UI = window.UIkit || undefined;

    UI.version = '2.27.4';

    UI.noConflict = function() {
        // restore UIkit version
        if (_UI) {
            window.UIkit = _UI;
            $.UIkit      = _UI;
            $.fn.uk      = _UI.fn;
        }

        return UI;
    };

    window.UIkit2 = UI;

    if (!_UI) {
        window.UIkit = UI;
    }

    // cache jQuery
    UI.$ = $;

    UI.$doc  = UI.$(document);
    UI.$win  = UI.$(window);
    UI.$html = UI.$('html');

    UI.support = {};
    UI.support.transition = (function() {

        var transitionEnd = (function() {

            var element = document.body || document.documentElement,
                transEndEventNames = {
                    WebkitTransition : 'webkitTransitionEnd',
                    MozTransition    : 'transitionend',
                    OTransition      : 'oTransitionEnd otransitionend',
                    transition       : 'transitionend'
                }, name;

            for (name in transEndEventNames) {
                if (element.style[name] !== undefined) return transEndEventNames[name];
            }
        }());

        return transitionEnd && { end: transitionEnd };
    })();

    UI.support.animation = (function() {

        var animationEnd = (function() {

            var element = document.body || document.documentElement,
                animEndEventNames = {
                    WebkitAnimation : 'webkitAnimationEnd',
                    MozAnimation    : 'animationend',
                    OAnimation      : 'oAnimationEnd oanimationend',
                    animation       : 'animationend'
                }, name;

            for (name in animEndEventNames) {
                if (element.style[name] !== undefined) return animEndEventNames[name];
            }
        }());

        return animationEnd && { end: animationEnd };
    })();

    // requestAnimationFrame polyfill
    //https://github.com/darius/requestAnimationFrame
    (function() {

        Date.now = Date.now || function() { return new Date().getTime(); };

        var vendors = ['webkit', 'moz'];
        for (var i = 0; i < vendors.length && !window.requestAnimationFrame; ++i) {
            var vp = vendors[i];
            window.requestAnimationFrame = window[vp+'RequestAnimationFrame'];
            window.cancelAnimationFrame = (window[vp+'CancelAnimationFrame']
                                       || window[vp+'CancelRequestAnimationFrame']);
        }
        if (/iP(ad|hone|od).*OS 6/.test(window.navigator.userAgent) // iOS6 is buggy
            || !window.requestAnimationFrame || !window.cancelAnimationFrame) {
            var lastTime = 0;
            window.requestAnimationFrame = function(callback) {
                var now = Date.now();
                var nextTime = Math.max(lastTime + 16, now);
                return setTimeout(function() { callback(lastTime = nextTime); },
                                  nextTime - now);
            };
            window.cancelAnimationFrame = clearTimeout;
        }
    }());

    UI.support.touch = (
        ('ontouchstart' in document) ||
        (window.DocumentTouch && document instanceof window.DocumentTouch)  ||
        (window.navigator.msPointerEnabled && window.navigator.msMaxTouchPoints > 0) || //IE 10
        (window.navigator.pointerEnabled && window.navigator.maxTouchPoints > 0) || //IE >=11
        false
    );

    UI.support.mutationobserver = (window.MutationObserver || window.WebKitMutationObserver || null);

    UI.Utils = {};

    UI.Utils.isFullscreen = function() {
        return document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement || document.fullscreenElement || false;
    };

    UI.Utils.str2json = function(str, notevil) {
        try {
            if (notevil) {
                return JSON.parse(str
                    // wrap keys without quote with valid double quote
                    .replace(/([\$\w]+)\s*:/g, function(_, $1){return '"'+$1+'":';})
                    // replacing single quote wrapped ones to double quote
                    .replace(/'([^']+)'/g, function(_, $1){return '"'+$1+'"';})
                );
            } else {
                return (new Function('', 'var json = ' + str + '; return JSON.parse(JSON.stringify(json));'))();
            }
        } catch(e) { return false; }
    };

    UI.Utils.debounce = function(func, wait, immediate) {
        var timeout;
        return function() {
            var context = this, args = arguments;
            var later = function() {
                timeout = null;
                if (!immediate) func.apply(context, args);
            };
            var callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(context, args);
        };
    };

    UI.Utils.throttle = function (func, limit) {
        var wait = false;
        return function () {
            if (!wait) {
                func.call();
                wait = true;
                setTimeout(function () {
                    wait = false;
                }, limit);
            }
        }
    };

    UI.Utils.removeCssRules = function(selectorRegEx) {
        var idx, idxs, stylesheet, _i, _j, _k, _len, _len1, _len2, _ref;

        if(!selectorRegEx) return;

        setTimeout(function(){
            try {
              _ref = document.styleSheets;
              for (_i = 0, _len = _ref.length; _i < _len; _i++) {
                stylesheet = _ref[_i];
                idxs = [];
                stylesheet.cssRules = stylesheet.cssRules;
                for (idx = _j = 0, _len1 = stylesheet.cssRules.length; _j < _len1; idx = ++_j) {
                  if (stylesheet.cssRules[idx].type === CSSRule.STYLE_RULE && selectorRegEx.test(stylesheet.cssRules[idx].selectorText)) {
                    idxs.unshift(idx);
                  }
                }
                for (_k = 0, _len2 = idxs.length; _k < _len2; _k++) {
                  stylesheet.deleteRule(idxs[_k]);
                }
              }
            } catch (_error) {}
        }, 0);
    };

    UI.Utils.isInView = function(element, options) {

        var $element = $(element);

        if (!$element.is(':visible')) {
            return false;
        }

        var window_left = UI.$win.scrollLeft(), window_top = UI.$win.scrollTop(), offset = $element.offset(), left = offset.left, top = offset.top;

        options = $.extend({topoffset:0, leftoffset:0}, options);

        if (top + $element.height() >= window_top && top - options.topoffset <= window_top + UI.$win.height() &&
            left + $element.width() >= window_left && left - options.leftoffset <= window_left + UI.$win.width()) {
          return true;
        } else {
          return false;
        }
    };

    UI.Utils.checkDisplay = function(context, initanimation) {

        var elements = UI.$('[data-uk-margin], [data-uk-grid-match], [data-uk-grid-margin], [data-uk-check-display]', context || document), animated;

        if (context && !elements.length) {
            elements = $(context);
        }

        elements.trigger('display.uk.check');

        // fix firefox / IE animations
        if (initanimation) {

            if (typeof(initanimation)!='string') {
                initanimation = '[class*="uk-animation-"]';
            }

            elements.find(initanimation).each(function(){

                var ele  = UI.$(this),
                    cls  = ele.attr('class'),
                    anim = cls.match(/uk-animation-(.+)/);

                ele.removeClass(anim[0]).width();

                ele.addClass(anim[0]);
            });
        }

        return elements;
    };

    UI.Utils.options = function(string) {

        if ($.type(string)!='string') return string;

        if (string.indexOf(':') != -1 && string.trim().substr(-1) != '}') {
            string = '{'+string+'}';
        }

        var start = (string ? string.indexOf("{") : -1), options = {};

        if (start != -1) {
            try {
                options = UI.Utils.str2json(string.substr(start));
            } catch (e) {}
        }

        return options;
    };

    UI.Utils.animate = function(element, cls) {

        var d = $.Deferred();

        element = UI.$(element);

        element.css('display', 'none').addClass(cls).one(UI.support.animation.end, function() {
            element.removeClass(cls);
            d.resolve();
        });

        element.css('display', '');

        return d.promise();
    };

    UI.Utils.uid = function(prefix) {
        return (prefix || 'id') + (new Date().getTime())+"RAND"+(Math.ceil(Math.random() * 100000));
    };

    UI.Utils.template = function(str, data) {

        var tokens = str.replace(/\n/g, '\\n').replace(/\{\{\{\s*(.+?)\s*\}\}\}/g, "{{!$1}}").split(/(\{\{\s*(.+?)\s*\}\})/g),
            i=0, toc, cmd, prop, val, fn, output = [], openblocks = 0;

        while(i < tokens.length) {

            toc = tokens[i];

            if(toc.match(/\{\{\s*(.+?)\s*\}\}/)) {
                i = i + 1;
                toc  = tokens[i];
                cmd  = toc[0];
                prop = toc.substring(toc.match(/^(\^|\#|\!|\~|\:)/) ? 1:0);

                switch(cmd) {
                    case '~':
                        output.push('for(var $i=0;$i<'+prop+'.length;$i++) { var $item = '+prop+'[$i];');
                        openblocks++;
                        break;
                    case ':':
                        output.push('for(var $key in '+prop+') { var $val = '+prop+'[$key];');
                        openblocks++;
                        break;
                    case '#':
                        output.push('if('+prop+') {');
                        openblocks++;
                        break;
                    case '^':
                        output.push('if(!'+prop+') {');
                        openblocks++;
                        break;
                    case '/':
                        output.push('}');
                        openblocks--;
                        break;
                    case '!':
                        output.push('__ret.push('+prop+');');
                        break;
                    default:
                        output.push('__ret.push(escape('+prop+'));');
                        break;
                }
            } else {
                output.push("__ret.push('"+toc.replace(/\'/g, "\\'")+"');");
            }
            i = i + 1;
        }

        fn  = new Function('$data', [
            'var __ret = [];',
            'try {',
            'with($data){', (!openblocks ? output.join('') : '__ret = ["Not all blocks are closed correctly."]'), '};',
            '}catch(e){__ret = [e.message];}',
            'return __ret.join("").replace(/\\n\\n/g, "\\n");',
            "function escape(html) { return String(html).replace(/&/g, '&amp;').replace(/\"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');}"
        ].join("\n"));

        return data ? fn(data) : fn;
    };

    UI.Utils.focus = function(element, extra) {

        element = $(element);

        if (!element.length) {
            return element;
        }

        var autofocus = element.find('[autofocus]:first'), tabidx;

        if (autofocus.length) {
            return autofocus.focus();
        }

        autofocus = element.find(':input'+(extra && (','+extra) || '')).first();

        if (autofocus.length) {
            return autofocus.focus();
        }

        if (!element.attr('tabindex')) {
            tabidx = 1000;
            element.attr('tabindex', tabidx);
        }

        element[0].focus();

        if (tabidx) {
            element.attr('tabindex', '');
        }

        return element;
    }

    UI.Utils.events       = {};
    UI.Utils.events.click = UI.support.touch ? 'tap' : 'click';

    // deprecated

    UI.fn = function(command, options) {

        var args = arguments, cmd = command.match(/^([a-z\-]+)(?:\.([a-z]+))?/i), component = cmd[1], method = cmd[2];

        if (!UI[component]) {
            $.error('UIkit component [' + component + '] does not exist.');
            return this;
        }

        return this.each(function() {
            var $this = $(this), data = $this.data(component);
            if (!data) $this.data(component, (data = UI[component](this, method ? undefined : options)));
            if (method) data[method].apply(data, Array.prototype.slice.call(args, 1));
        });
    };

    $.UIkit          = UI;
    $.fn.uk          = UI.fn;

    UI.langdirection = UI.$html.attr("dir") == "rtl" ? "right" : "left";

    UI.components    = {};

    UI.component = function(name, def, override) {

        if (UI.components[name] && !override) {
            return UI.components[name];
        }

        var fn = function(element, options) {

            var $this = this;

            this.UIkit   = UI;
            this.element = element ? UI.$(element) : null;
            this.options = $.extend(true, {}, this.defaults, options);
            this.plugins = {};

            if (this.element) {
                this.element.data(name, this);
            }

            this.init();

            (this.options.plugins.length ? this.options.plugins : Object.keys(fn.plugins)).forEach(function(plugin) {

                if (fn.plugins[plugin].init) {
                    fn.plugins[plugin].init($this);
                    $this.plugins[plugin] = true;
                }

            });

            this.trigger('init.uk.component', [name, this]);

            return this;
        };

        fn.plugins = {};

        $.extend(true, fn.prototype, {

            defaults : {plugins: []},

            boot: function(){},
            init: function(){},

            on: function(a1,a2,a3){
                return UI.$(this.element || this).on(a1,a2,a3);
            },

            one: function(a1,a2,a3){
                return UI.$(this.element || this).one(a1,a2,a3);
            },

            off: function(evt){
                return UI.$(this.element || this).off(evt);
            },

            trigger: function(evt, params) {
                return UI.$(this.element || this).trigger(evt, params);
            },

            find: function(selector) {
                return UI.$(this.element ? this.element: []).find(selector);
            },

            proxy: function(obj, methods) {

                var $this = this;

                methods.split(' ').forEach(function(method) {
                    if (!$this[method]) $this[method] = function() { return obj[method].apply(obj, arguments); };
                });
            },

            mixin: function(obj, methods) {

                var $this = this;

                methods.split(' ').forEach(function(method) {
                    if (!$this[method]) $this[method] = obj[method].bind($this);
                });
            },

            option: function() {

                if (arguments.length == 1) {
                    return this.options[arguments[0]] || undefined;
                } else if (arguments.length == 2) {
                    this.options[arguments[0]] = arguments[1];
                }
            }

        }, def);

        this.components[name] = fn;

        this[name] = function() {

            var element, options;

            if (arguments.length) {

                switch(arguments.length) {
                    case 1:

                        if (typeof arguments[0] === 'string' || arguments[0].nodeType || arguments[0] instanceof jQuery) {
                            element = $(arguments[0]);
                        } else {
                            options = arguments[0];
                        }

                        break;
                    case 2:

                        element = $(arguments[0]);
                        options = arguments[1];
                        break;
                }
            }

            if (element && element.data(name)) {
                return element.data(name);
            }

            return (new UI.components[name](element, options));
        };

        if (UI.domready) {
            UI.component.boot(name);
        }

        return fn;
    };

    UI.plugin = function(component, name, def) {
        this.components[component].plugins[name] = def;
    };

    UI.component.boot = function(name) {

        if (UI.components[name].prototype && UI.components[name].prototype.boot && !UI.components[name].booted) {
            UI.components[name].prototype.boot.apply(UI, []);
            UI.components[name].booted = true;
        }
    };

    UI.component.bootComponents = function() {

        for (var component in UI.components) {
            UI.component.boot(component);
        }
    };


    // DOM mutation save ready helper function

    UI.domObservers = [];
    UI.domready     = false;

    UI.ready = function(fn) {

        UI.domObservers.push(fn);

        if (UI.domready) {
            fn(document);
        }
    };

    UI.on = function(a1,a2,a3){

        if (a1 && a1.indexOf('ready.uk.dom') > -1 && UI.domready) {
            a2.apply(UI.$doc);
        }

        return UI.$doc.on(a1,a2,a3);
    };

    UI.one = function(a1,a2,a3){

        if (a1 && a1.indexOf('ready.uk.dom') > -1 && UI.domready) {
            a2.apply(UI.$doc);
            return UI.$doc;
        }

        return UI.$doc.one(a1,a2,a3);
    };

    UI.trigger = function(evt, params) {
        return UI.$doc.trigger(evt, params);
    };

    UI.domObserve = function(selector, fn) {

        if(!UI.support.mutationobserver) return;

        fn = fn || function() {};

        UI.$(selector).each(function() {

            var element  = this,
                $element = UI.$(element);

            if ($element.data('observer')) {
                return;
            }

            try {

                var observer = new UI.support.mutationobserver(UI.Utils.debounce(function(mutations) {
                    fn.apply(element, [$element]);
                    $element.trigger('changed.uk.dom');
                }, 50), {childList: true, subtree: true});

                // pass in the target node, as well as the observer options
                observer.observe(element, { childList: true, subtree: true });

                $element.data('observer', observer);

            } catch(e) {}
        });
    };

    UI.init = function(root) {

        root = root || document;

        UI.domObservers.forEach(function(fn){
            fn(root);
        });
    };

    UI.on('domready.uk.dom', function(){

        UI.init();

        if (UI.domready) UI.Utils.checkDisplay();
    });

    document.addEventListener('DOMContentLoaded', function(){

        var domReady = function() {

            UI.$body = UI.$('body');

            UI.trigger('beforeready.uk.dom');

            UI.component.bootComponents();

            // custom scroll observer
            var rafToken = requestAnimationFrame((function(){

                var memory = {dir: {x:0, y:0}, x: window.pageXOffset, y:window.pageYOffset};

                var fn = function(){
                    // reading this (window.page[X|Y]Offset) causes a full page recalc of the layout in Chrome,
                    // so we only want to do this once
                    var wpxo = window.pageXOffset;
                    var wpyo = window.pageYOffset;

                    // Did the scroll position change since the last time we were here?
                    if (memory.x != wpxo || memory.y != wpyo) {

                        // Set the direction of the scroll and store the new position
                        if (wpxo != memory.x) {memory.dir.x = wpxo > memory.x ? 1:-1; } else { memory.dir.x = 0; }
                        if (wpyo != memory.y) {memory.dir.y = wpyo > memory.y ? 1:-1; } else { memory.dir.y = 0; }

                        memory.x = wpxo;
                        memory.y = wpyo;

                        // Trigger the scroll event, this could probably be sent using memory.clone() but this is
                        // more explicit and easier to see exactly what is being sent in the event.
                        UI.$doc.trigger('scrolling.uk.document', [{
                            dir: {x: memory.dir.x, y: memory.dir.y}, x: wpxo, y: wpyo
                        }]);
                    }

                    cancelAnimationFrame(rafToken);
                    rafToken = requestAnimationFrame(fn);
                };

                if (UI.support.touch) {
                    UI.$html.on('touchmove touchend MSPointerMove MSPointerUp pointermove pointerup', fn);
                }

                if (memory.x || memory.y) fn();

                return fn;

            })());

            // run component init functions on dom
            UI.trigger('domready.uk.dom');

            if (UI.support.touch) {

                // remove css hover rules for touch devices
                // UI.Utils.removeCssRules(/\.uk-(?!navbar).*:hover/);

                // viewport unit fix for uk-height-viewport - should be fixed in iOS 8
                if (navigator.userAgent.match(/(iPad|iPhone|iPod)/g)) {

                    UI.$win.on('load orientationchange resize', UI.Utils.debounce((function(){

                        var fn = function() {
                            $('.uk-height-viewport').css('height', window.innerHeight);
                            return fn;
                        };

                        return fn();

                    })(), 100));
                }
            }

            UI.trigger('afterready.uk.dom');

            // mark that domready is left behind
            UI.domready = true;

            // auto init js components
            if (UI.support.mutationobserver) {

                var initFn = UI.Utils.debounce(function(){
                    requestAnimationFrame(function(){ UI.init(document.body);});
                }, 10);

                (new UI.support.mutationobserver(function(mutations) {

                    var init = false;

                    mutations.every(function(mutation){

                        if (mutation.type != 'childList') return true;

                        for (var i = 0, node; i < mutation.addedNodes.length; ++i) {

                            node = mutation.addedNodes[i];

                            if (node.outerHTML && node.outerHTML.indexOf('data-uk-') !== -1) {
                                return (init = true) && false;
                            }
                        }
                        return true;
                    });

                    if (init) initFn();

                })).observe(document.body, {childList: true, subtree: true});
            }
        };

        if (document.readyState == 'complete' || document.readyState == 'interactive') {
            setTimeout(domReady);
        }

        return domReady;

    }());

    // add touch identifier class
    UI.$html.addClass(UI.support.touch ? 'uk-touch' : 'uk-notouch');

    // add uk-hover class on tap to support overlays on touch devices
    if (UI.support.touch) {

        var hoverset = false,
            exclude,
            hovercls = 'uk-hover',
            selector = '.uk-overlay, .uk-overlay-hover, .uk-overlay-toggle, .uk-animation-hover, .uk-has-hover';

        UI.$html.on('mouseenter touchstart MSPointerDown pointerdown', selector, function() {

            if (hoverset) $('.'+hovercls).removeClass(hovercls);

            hoverset = $(this).addClass(hovercls);

        }).on('mouseleave touchend MSPointerUp pointerup', function(e) {

            exclude = $(e.target).parents(selector);

            if (hoverset) {
                hoverset.not(exclude).removeClass(hovercls);
            }
        });
    }

    return UI;
});

//  Based on Zeptos touch.js
//  https://raw.github.com/madrobby/zepto/master/src/touch.js
//  Zepto.js may be freely distributed under the MIT license.

;(function($){

  if ($.fn.swipeLeft) {
    return;
  }


  var touch = {}, touchTimeout, tapTimeout, swipeTimeout, longTapTimeout, longTapDelay = 750, gesture;
  var hasTouchEvents = 'ontouchstart' in window,
      hasPointerEvents = window.PointerEvent,
      hasTouch = hasTouchEvents
      || window.DocumentTouch && document instanceof DocumentTouch
      || navigator.msPointerEnabled && navigator.msMaxTouchPoints > 0 // IE 10
      || navigator.pointerEnabled && navigator.maxTouchPoints > 0; // IE >=11

  function swipeDirection(x1, x2, y1, y2) {
    return Math.abs(x1 - x2) >= Math.abs(y1 - y2) ? (x1 - x2 > 0 ? 'Left' : 'Right') : (y1 - y2 > 0 ? 'Up' : 'Down');
  }

  function longTap() {
    longTapTimeout = null;
    if (touch.last) {
      if ( touch.el !== undefined ) touch.el.trigger('longTap');
      touch = {};
    }
  }

  function cancelLongTap() {
    if (longTapTimeout) clearTimeout(longTapTimeout);
    longTapTimeout = null;
  }

  function cancelAll() {
    if (touchTimeout)   clearTimeout(touchTimeout);
    if (tapTimeout)     clearTimeout(tapTimeout);
    if (swipeTimeout)   clearTimeout(swipeTimeout);
    if (longTapTimeout) clearTimeout(longTapTimeout);
    touchTimeout = tapTimeout = swipeTimeout = longTapTimeout = null;
    touch = {};
  }

  function isPrimaryTouch(event){
    return event.pointerType == event.MSPOINTER_TYPE_TOUCH && event.isPrimary;
  }

  $(function(){
    var now, delta, deltaX = 0, deltaY = 0, firstTouch;

    if ('MSGesture' in window) {
      gesture = new MSGesture();
      gesture.target = document.body;
    }

    $(document)
      .on('MSGestureEnd gestureend', function(e){

        var swipeDirectionFromVelocity = e.originalEvent.velocityX > 1 ? 'Right' : e.originalEvent.velocityX < -1 ? 'Left' : e.originalEvent.velocityY > 1 ? 'Down' : e.originalEvent.velocityY < -1 ? 'Up' : null;

        if (swipeDirectionFromVelocity && touch.el !== undefined) {
          touch.el.trigger('swipe');
          touch.el.trigger('swipe'+ swipeDirectionFromVelocity);
        }
      })
      // MSPointerDown: for IE10
      // pointerdown: for IE11
      .on('touchstart MSPointerDown pointerdown', function(e){

        if(e.type == 'MSPointerDown' && !isPrimaryTouch(e.originalEvent)) return;

        firstTouch = (e.type == 'MSPointerDown' || e.type == 'pointerdown') ? e : e.originalEvent.touches[0];

        now      = Date.now();
        delta    = now - (touch.last || now);
        touch.el = $('tagName' in firstTouch.target ? firstTouch.target : firstTouch.target.parentNode);

        if(touchTimeout) clearTimeout(touchTimeout);

        touch.x1 = firstTouch.pageX;
        touch.y1 = firstTouch.pageY;

        if (delta > 0 && delta <= 250) touch.isDoubleTap = true;

        touch.last = now;
        longTapTimeout = setTimeout(longTap, longTapDelay);

        // adds the current touch contact for IE gesture recognition
        if (e.originalEvent && e.originalEvent.pointerId && gesture && ( e.type == 'MSPointerDown' || e.type == 'pointerdown' || e.type == 'touchstart' ) ) {
          gesture.addPointer(e.originalEvent.pointerId);
        }

      })
      // MSPointerMove: for IE10
      // pointermove: for IE11
      .on('touchmove MSPointerMove pointermove', function(e){

        if (e.type == 'MSPointerMove' && !isPrimaryTouch(e.originalEvent)) return;

        firstTouch = (e.type == 'MSPointerMove' || e.type == 'pointermove') ? e : e.originalEvent.touches[0];

        cancelLongTap();
        touch.x2 = firstTouch.pageX;
        touch.y2 = firstTouch.pageY;

        deltaX += Math.abs(touch.x1 - touch.x2);
        deltaY += Math.abs(touch.y1 - touch.y2);
      })
      // MSPointerUp: for IE10
      // pointerup: for IE11
      .on('touchend MSPointerUp pointerup', function(e){

        if (e.type == 'MSPointerUp' && !isPrimaryTouch(e.originalEvent)) return;

        cancelLongTap();

        // swipe
        if ((touch.x2 && Math.abs(touch.x1 - touch.x2) > 30) || (touch.y2 && Math.abs(touch.y1 - touch.y2) > 30)){

          swipeTimeout = setTimeout(function() {
            if ( touch.el !== undefined ) {
              touch.el.trigger('swipe');
              touch.el.trigger('swipe' + (swipeDirection(touch.x1, touch.x2, touch.y1, touch.y2)));
            }
            touch = {};
          }, 0);

        // normal tap
        } else if ('last' in touch) {

          // don't fire tap when delta position changed by more than 30 pixels,
          // for instance when moving to a point and back to origin
          if (isNaN(deltaX) || (deltaX < 30 && deltaY < 30)) {
            // delay by one tick so we can cancel the 'tap' event if 'scroll' fires
            // ('tap' fires before 'scroll')
            tapTimeout = setTimeout(function() {

              // trigger universal 'tap' with the option to cancelTouch()
              // (cancelTouch cancels processing of single vs double taps for faster 'tap' response)
              var event = $.Event('tap');
              event.cancelTouch = cancelAll;
              if ( touch.el !== undefined ) touch.el.trigger(event);

              // trigger double tap immediately
              if (touch.isDoubleTap) {
                if ( touch.el !== undefined ) touch.el.trigger('doubleTap');
                touch = {};
              }

              // trigger single tap after 250ms of inactivity
              else {
                touchTimeout = setTimeout(function(){
                  touchTimeout = null;
                  if ( touch.el !== undefined ) touch.el.trigger('singleTap');
                  touch = {};
                }, 250);
              }
            }, 0);
          } else {
            touch = {};
          }
          deltaX = deltaY = 0;
        }
      })
      // when the browser window loses focus,
      // for example when a modal dialog is shown,
      // cancel all ongoing events
      .on('touchcancel MSPointerCancel pointercancel', function(e){

        // Ignore pointercancel if the event supports touch events, to prevent pointercancel in swipe gesture
        if ((e.type == 'touchcancel' && hasTouchEvents && hasTouch) || (!hasTouchEvents && e.type == 'pointercancel' && hasPointerEvents)) {
          cancelAll();
        }

    });

    // scrolling the window indicates intention of the user
    // to scroll, not tap or swipe, so cancel all ongoing events
    $(window).on('scroll', cancelAll);
  });

  ['swipe', 'swipeLeft', 'swipeRight', 'swipeUp', 'swipeDown', 'doubleTap', 'tap', 'singleTap', 'longTap'].forEach(function(eventName){
    $.fn[eventName] = function(callback){ return $(this).on(eventName, callback); };
  });
})(jQuery);

(function(UI) {

    "use strict";

    var stacks = [];

    UI.component('stackMargin', {

        defaults: {
            cls: 'uk-margin-small-top',
            rowfirst: false,
            observe: false
        },

        boot: function() {

            // init code
            UI.ready(function(context) {

                UI.$('[data-uk-margin]', context).each(function() {

                    var ele = UI.$(this);

                    if (!ele.data('stackMargin')) {
                        UI.stackMargin(ele, UI.Utils.options(ele.attr('data-uk-margin')));
                    }
                });
            });
        },

        init: function() {

            var $this = this;

            UI.$win.on('resize orientationchange', (function() {

                var fn = function() {
                    $this.process();
                };

                UI.$(function() {
                    fn();
                    UI.$win.on('load', fn);
                });

                return UI.Utils.debounce(fn, 20);
            })());

            this.on('display.uk.check', function(e) {
                if (this.element.is(':visible')) this.process();
            }.bind(this));

            if (this.options.observe) {

                UI.domObserve(this.element, function(e) {
                    if ($this.element.is(':visible')) $this.process();
                });
            }

            stacks.push(this);
        },

        process: function() {

            var $this = this, columns = this.element.children();

            UI.Utils.stackMargin(columns, this.options);

            if (!this.options.rowfirst || !columns.length) {
                return this;
            }

            // Mark first column elements
            var group = {}, minleft = false;

            columns.removeClass(this.options.rowfirst).each(function(offset, $ele){

                $ele = UI.$(this);

                if (this.style.display != 'none') {
                    offset = $ele.offset().left;
                    ((group[offset] = group[offset] || []) && group[offset]).push(this);
                    minleft = minleft === false ? offset : Math.min(minleft, offset);
                }
            });

            UI.$(group[minleft]).addClass(this.options.rowfirst);

            return this;
        }

    });


    // responsive element e.g. iframes

    (function(){

        var elements = [], check = function(ele) {

            if (!ele.is(':visible')) return;

            var width  = ele.parent().width(),
                iwidth = ele.data('width'),
                ratio  = (width / iwidth),
                height = Math.floor(ratio * ele.data('height'));

            ele.css({height: (width < iwidth) ? height : ele.data('height')});
        };

        UI.component('responsiveElement', {

            defaults: {},

            boot: function() {

                // init code
                UI.ready(function(context) {

                    UI.$('iframe.uk-responsive-width, [data-uk-responsive]', context).each(function() {

                        var ele = UI.$(this), obj;

                        if (!ele.data('responsiveElement')) {
                            obj = UI.responsiveElement(ele, {});
                        }
                    });
                });
            },

            init: function() {

                var ele = this.element;

                if (ele.attr('width') && ele.attr('height')) {

                    ele.data({
                        width : ele.attr('width'),
                        height: ele.attr('height')
                    }).on('display.uk.check', function(){
                        check(ele);
                    });

                    check(ele);

                    elements.push(ele);
                }
            }
        });

        UI.$win.on('resize load', UI.Utils.debounce(function(){

            elements.forEach(function(ele){
                check(ele);
            });

        }, 15));

    })();


    // helper

    UI.Utils.stackMargin = function(elements, options) {

        options = UI.$.extend({
            cls: 'uk-margin-small-top'
        }, options);

        elements = UI.$(elements).removeClass(options.cls);

        var min = false;

        elements.each(function(offset, height, pos, $ele){

            $ele   = UI.$(this);

            if ($ele.css('display') != 'none') {

                offset = $ele.offset();
                height = $ele.outerHeight();
                pos    = offset.top + height;

                $ele.data({
                    ukMarginPos: pos,
                    ukMarginTop: offset.top
                });

                if (min === false || (offset.top < min.top) ) {

                    min = {
                        top  : offset.top,
                        left : offset.left,
                        pos  : pos
                    };
                }
            }

        }).each(function($ele) {

            $ele   = UI.$(this);

            if ($ele.css('display') != 'none' && $ele.data('ukMarginTop') > min.top && $ele.data('ukMarginPos') > min.pos) {
                $ele.addClass(options.cls);
            }
        });
    };

    UI.Utils.matchHeights = function(elements, options) {

        elements = UI.$(elements).css('min-height', '');
        options  = UI.$.extend({ row : true }, options);

        var matchHeights = function(group){

            if (group.length < 2) return;

            var max = 0;

            group.each(function() {
                max = Math.max(max, UI.$(this).outerHeight());
            }).each(function() {

                var element = UI.$(this),
                    height  = max - (element.css('box-sizing') == 'border-box' ? 0 : (element.outerHeight() - element.height()));

                element.css('min-height', height + 'px');
            });
        };

        if (options.row) {

            elements.first().width(); // force redraw

            setTimeout(function(){

                var lastoffset = false, group = [];

                elements.each(function() {

                    var ele = UI.$(this), offset = ele.offset().top;

                    if (offset != lastoffset && group.length) {

                        matchHeights(UI.$(group));
                        group  = [];
                        offset = ele.offset().top;
                    }

                    group.push(ele);
                    lastoffset = offset;
                });

                if (group.length) {
                    matchHeights(UI.$(group));
                }

            }, 0);

        } else {
            matchHeights(elements);
        }
    };

    (function(cacheSvgs){

        UI.Utils.inlineSvg = function(selector, root) {

            var images = UI.$(selector || 'img[src$=".svg"]', root || document).each(function(){

                var img = UI.$(this),
                    src = img.attr('src');

                if (!cacheSvgs[src]) {

                    var d = UI.$.Deferred();

                    UI.$.get(src, {nc: Math.random()}, function(data){
                        d.resolve(UI.$(data).find('svg'));
                    });

                    cacheSvgs[src] = d.promise();
                }

                cacheSvgs[src].then(function(svg) {

                    var $svg = UI.$(svg).clone();

                    if (img.attr('id')) $svg.attr('id', img.attr('id'));
                    if (img.attr('class')) $svg.attr('class', img.attr('class'));
                    if (img.attr('style')) $svg.attr('style', img.attr('style'));

                    if (img.attr('width')) {
                        $svg.attr('width', img.attr('width'));
                        if (!img.attr('height'))  $svg.removeAttr('height');
                    }

                    if (img.attr('height')){
                        $svg.attr('height', img.attr('height'));
                        if (!img.attr('width')) $svg.removeAttr('width');
                    }

                    img.replaceWith($svg);
                });
            });
        };

        // init code
        UI.ready(function(context) {
            UI.Utils.inlineSvg('[data-uk-svg]', context);
        });

    })({});

    UI.Utils.getCssVar = function(name) {

        /* usage in css:  .var-name:before { content:"xyz" } */

        var val, doc = document.documentElement, element = doc.appendChild(document.createElement('div'));

        element.classList.add('var-'+name);

        try {
            val = JSON.parse(val = getComputedStyle(element, ':before').content.replace(/^["'](.*)["']$/, '$1'));
        } catch (e) {
            val = undefined;
        }

        doc.removeChild(element);

        return val;
    }

})(UIkit2);

(function(UI) {

    "use strict";

    UI.component('smoothScroll', {

        boot: function() {

            // init code
            UI.$html.on('click.smooth-scroll.uikit', '[data-uk-smooth-scroll]', function(e) {
                var ele = UI.$(this);

                if (!ele.data('smoothScroll')) {
                    var obj = UI.smoothScroll(ele, UI.Utils.options(ele.attr('data-uk-smooth-scroll')));
                    ele.trigger('click');
                }

                return false;
            });
        },

        init: function() {

            var $this = this;

            this.on('click', function(e) {
                e.preventDefault();
                scrollToElement(UI.$(this.hash).length ? UI.$(this.hash) : UI.$('body'), $this.options);
            });
        }
    });

    function scrollToElement(ele, options) {

        options = UI.$.extend({
            duration: 1000,
            transition: 'easeOutExpo',
            offset: 0,
            complete: function(){}
        }, options);

        // get / set parameters
        var target    = ele.offset().top - options.offset,
            docheight = UI.$doc.height(),
            winheight = window.innerHeight;

        if ((target + winheight) > docheight) {
            target = docheight - winheight;
        }

        // animate to target, fire callback when done
        UI.$('html,body').stop().animate({scrollTop: target}, options.duration, options.transition).promise().done(options.complete);
    }

    UI.Utils.scrollToElement = scrollToElement;

    if (!UI.$.easing.easeOutExpo) {
        UI.$.easing.easeOutExpo = function(x, t, b, c, d) { return (t == d) ? b + c : c * (-Math.pow(2, -10 * t / d) + 1) + b; };
    }

})(UIkit2);

(function(UI) {

    "use strict";

    var $win           = UI.$win,
        $doc           = UI.$doc,
        scrollspies    = [],
        checkScrollSpy = function() {
            for(var i=0; i < scrollspies.length; i++) {
                window.requestAnimationFrame.apply(window, [scrollspies[i].check]);
            }
        };

    UI.component('scrollspy', {

        defaults: {
            target     : false,
            cls        : 'uk-scrollspy-inview',
            initcls    : 'uk-scrollspy-init-inview',
            topoffset  : 0,
            leftoffset : 0,
            repeat     : false,
            delay      : 0
        },

        boot: function() {

            // listen to scroll and resize
            $doc.on('scrolling.uk.document', checkScrollSpy);
            $win.on('load resize orientationchange', UI.Utils.debounce(checkScrollSpy, 50));

            // init code
            UI.ready(function(context) {

                UI.$('[data-uk-scrollspy]', context).each(function() {

                    var element = UI.$(this);

                    if (!element.data('scrollspy')) {
                        var obj = UI.scrollspy(element, UI.Utils.options(element.attr('data-uk-scrollspy')));
                    }
                });
            });
        },

        init: function() {

            var $this = this, inviewstate, initinview, togglecls = this.options.cls.split(/,/), fn = function(){

                var elements     = $this.options.target ? $this.element.find($this.options.target) : $this.element,
                    delayIdx     = elements.length === 1 ? 1 : 0,
                    toggleclsIdx = 0;

                elements.each(function(idx){

                    var element     = UI.$(this),
                        inviewstate = element.data('inviewstate'),
                        inview      = UI.Utils.isInView(element, $this.options),
                        toggle      = element.attr('data-uk-scrollspy-cls') || togglecls[toggleclsIdx].trim();

                    if (inview && !inviewstate && !element.data('scrollspy-idle')) {

                        if (!initinview) {
                            element.addClass($this.options.initcls);
                            $this.offset = element.offset();
                            initinview = true;

                            element.trigger('init.uk.scrollspy');
                        }

                        element.data('scrollspy-idle', setTimeout(function(){

                            element.addClass('uk-scrollspy-inview').toggleClass(toggle).width();
                            element.trigger('inview.uk.scrollspy');

                            element.data('scrollspy-idle', false);
                            element.data('inviewstate', true);

                        }, $this.options.delay * delayIdx));

                        delayIdx++;
                    }

                    if (!inview && inviewstate && $this.options.repeat) {

                        if (element.data('scrollspy-idle')) {
                            clearTimeout(element.data('scrollspy-idle'));
                            element.data('scrollspy-idle', false);
                        }

                        element.removeClass('uk-scrollspy-inview').toggleClass(toggle);
                        element.data('inviewstate', false);

                        element.trigger('outview.uk.scrollspy');
                    }

                    toggleclsIdx = togglecls[toggleclsIdx + 1] ? (toggleclsIdx + 1) : 0;

                });
            };

            fn();

            this.check = fn;

            scrollspies.push(this);
        }
    });


    var scrollspynavs = [],
        checkScrollSpyNavs = function() {
            for(var i=0; i < scrollspynavs.length; i++) {
                window.requestAnimationFrame.apply(window, [scrollspynavs[i].check]);
            }
        };

    UI.component('scrollspynav', {

        defaults: {
            cls          : 'uk-active',
            closest      : false,
            topoffset    : 0,
            leftoffset   : 0,
            smoothscroll : false
        },

        boot: function() {

            // listen to scroll and resize
            $doc.on('scrolling.uk.document', checkScrollSpyNavs);
            $win.on('resize orientationchange', UI.Utils.debounce(checkScrollSpyNavs, 50));

            // init code
            UI.ready(function(context) {

                UI.$('[data-uk-scrollspy-nav]', context).each(function() {

                    var element = UI.$(this);

                    if (!element.data('scrollspynav')) {
                        var obj = UI.scrollspynav(element, UI.Utils.options(element.attr('data-uk-scrollspy-nav')));
                    }
                });
            });
        },

        init: function() {

            var ids     = [],
                links   = this.find("a[href^='#']").each(function(){ if(this.getAttribute('href').trim()!=='#') ids.push(this.getAttribute('href')); }),
                targets = UI.$(ids.join(",")),

                clsActive  = this.options.cls,
                clsClosest = this.options.closest || this.options.closest;

            var $this = this, inviews, fn = function(){

                inviews = [];

                for (var i=0 ; i < targets.length ; i++) {
                    if (UI.Utils.isInView(targets.eq(i), $this.options)) {
                        inviews.push(targets.eq(i));
                    }
                }

                if (inviews.length) {

                    var navitems,
                        scrollTop = $win.scrollTop(),
                        target = (function(){
                            for(var i=0; i< inviews.length;i++){
                                if (inviews[i].offset().top - $this.options.topoffset >= scrollTop){
                                    return inviews[i];
                                }
                            }
                        })();

                    if (!target) return;

                    if ($this.options.closest) {
                        links.blur().closest(clsClosest).removeClass(clsActive);
                        navitems = links.filter("a[href='#"+target.attr('id')+"']").closest(clsClosest).addClass(clsActive);
                    } else {
                        navitems = links.removeClass(clsActive).filter("a[href='#"+target.attr("id")+"']").addClass(clsActive);
                    }

                    $this.element.trigger('inview.uk.scrollspynav', [target, navitems]);
                }
            };

            if (this.options.smoothscroll && UI.smoothScroll) {
                links.each(function(){
                    UI.smoothScroll(this, $this.options.smoothscroll);
                });
            }

            fn();

            this.element.data('scrollspynav', this);

            this.check = fn;
            scrollspynavs.push(this);

        }
    });

})(UIkit2);

(function(UI){

    "use strict";

    var toggles = [];

    UI.component('toggle', {

        defaults: {
            target    : false,
            cls       : 'uk-hidden',
            animation : false,
            duration  : 200
        },

        boot: function(){

            // init code
            UI.ready(function(context) {

                UI.$('[data-uk-toggle]', context).each(function() {
                    var ele = UI.$(this);

                    if (!ele.data('toggle')) {
                        var obj = UI.toggle(ele, UI.Utils.options(ele.attr('data-uk-toggle')));
                    }
                });

                setTimeout(function(){

                    toggles.forEach(function(toggle){
                        toggle.getToggles();
                    });

                }, 0);
            });
        },

        init: function() {

            var $this = this;

            this.aria = (this.options.cls.indexOf('uk-hidden') !== -1);

            this.on('click', function(e) {

                if ($this.element.is('a[href="#"]')) {
                    e.preventDefault();
                }

                $this.toggle();
            });

            toggles.push(this);
        },

        toggle: function() {

            this.getToggles();

            if(!this.totoggle.length) return;

            if (this.options.animation && UI.support.animation) {

                var $this = this, animations = this.options.animation.split(',');

                if (animations.length == 1) {
                    animations[1] = animations[0];
                }

                animations[0] = animations[0].trim();
                animations[1] = animations[1].trim();

                this.totoggle.css('animation-duration', this.options.duration+'ms');

                this.totoggle.each(function(){

                    var ele = UI.$(this);

                    if (ele.hasClass($this.options.cls)) {

                        ele.toggleClass($this.options.cls);

                        UI.Utils.animate(ele, animations[0]).then(function(){
                            ele.css('animation-duration', '');
                            UI.Utils.checkDisplay(ele);
                        });

                    } else {

                        UI.Utils.animate(this, animations[1]+' uk-animation-reverse').then(function(){
                            ele.toggleClass($this.options.cls).css('animation-duration', '');
                            UI.Utils.checkDisplay(ele);
                        });

                    }

                });

            } else {
                this.totoggle.toggleClass(this.options.cls);
                UI.Utils.checkDisplay(this.totoggle);
            }

            this.updateAria();

        },

        getToggles: function() {
            this.totoggle = this.options.target ? UI.$(this.options.target):[];
            this.updateAria();
        },

        updateAria: function() {
            if (this.aria && this.totoggle.length) {
                this.totoggle.not('[aria-hidden]').each(function(){
                    UI.$(this).attr('aria-hidden', UI.$(this).hasClass('uk-hidden'));
                });
            }
        }
    });

})(UIkit2);

(function(UI) {

    "use strict";

    UI.component('alert', {

        defaults: {
            fade: true,
            duration: 200,
            trigger: '.uk-alert-close'
        },

        boot: function() {

            // init code
            UI.$html.on('click.alert.uikit', '[data-uk-alert]', function(e) {

                var ele = UI.$(this);

                if (!ele.data('alert')) {

                    var alert = UI.alert(ele, UI.Utils.options(ele.attr('data-uk-alert')));

                    if (UI.$(e.target).is(alert.options.trigger)) {
                        e.preventDefault();
                        alert.close();
                    }
                }
            });
        },

        init: function() {

            var $this = this;

            this.on('click', this.options.trigger, function(e) {
                e.preventDefault();
                $this.close();
            });
        },

        close: function() {

            var element       = this.trigger('close.uk.alert'),
                removeElement = function () {
                    this.trigger('closed.uk.alert').remove();
                }.bind(this);

            if (this.options.fade) {
                element.css('overflow', 'hidden').css("max-height", element.height()).animate({
                    height         : 0,
                    opacity        : 0,
                    paddingTop    : 0,
                    paddingBottom : 0,
                    marginTop     : 0,
                    marginBottom  : 0
                }, this.options.duration, removeElement);
            } else {
                removeElement();
            }
        }

    });

})(UIkit2);

(function(UI) {

    "use strict";

    UI.component('buttonRadio', {

        defaults: {
            activeClass: 'uk-active',
            target: '.uk-button'
        },

        boot: function() {

            // init code
            UI.$html.on('click.buttonradio.uikit', '[data-uk-button-radio]', function(e) {

                var ele = UI.$(this);

                if (!ele.data('buttonRadio')) {

                    var obj    = UI.buttonRadio(ele, UI.Utils.options(ele.attr('data-uk-button-radio'))),
                        target = UI.$(e.target);

                    if (target.is(obj.options.target)) {
                        target.trigger('click');
                    }
                }
            });
        },

        init: function() {

            var $this = this;

            // Init ARIA
            this.find($this.options.target).attr('aria-checked', 'false').filter('.' + $this.options.activeClass).attr('aria-checked', 'true');

            this.on('click', this.options.target, function(e) {

                var ele = UI.$(this);

                if (ele.is('a[href="#"]')) e.preventDefault();

                $this.find($this.options.target).not(ele).removeClass($this.options.activeClass).blur();
                ele.addClass($this.options.activeClass);

                // Update ARIA
                $this.find($this.options.target).not(ele).attr('aria-checked', 'false');
                ele.attr('aria-checked', 'true');

                $this.trigger('change.uk.button', [ele]);
            });

        },

        getSelected: function() {
            return this.find('.' + this.options.activeClass);
        }
    });

    UI.component('buttonCheckbox', {

        defaults: {
            activeClass: 'uk-active',
            target: '.uk-button'
        },

        boot: function() {

            UI.$html.on('click.buttoncheckbox.uikit', '[data-uk-button-checkbox]', function(e) {
                var ele = UI.$(this);

                if (!ele.data('buttonCheckbox')) {

                    var obj    = UI.buttonCheckbox(ele, UI.Utils.options(ele.attr('data-uk-button-checkbox'))),
                        target = UI.$(e.target);

                    if (target.is(obj.options.target)) {
                        target.trigger('click');
                    }
                }
            });
        },

        init: function() {

            var $this = this;

            // Init ARIA
            this.find($this.options.target).attr('aria-checked', 'false').filter('.' + $this.options.activeClass).attr('aria-checked', 'true');

            this.on('click', this.options.target, function(e) {
                var ele = UI.$(this);

                if (ele.is('a[href="#"]')) e.preventDefault();

                ele.toggleClass($this.options.activeClass).blur();

                // Update ARIA
                ele.attr('aria-checked', ele.hasClass($this.options.activeClass));

                $this.trigger('change.uk.button', [ele]);
            });

        },

        getSelected: function() {
            return this.find('.' + this.options.activeClass);
        }
    });


    UI.component('button', {

        defaults: {},

        boot: function() {

            UI.$html.on('click.button.uikit', '[data-uk-button]', function(e) {
                var ele = UI.$(this);

                if (!ele.data('button')) {

                    var obj = UI.button(ele, UI.Utils.options(ele.attr('data-uk-button')));
                    ele.trigger('click');
                }
            });
        },

        init: function() {

            var $this = this;

            // Init ARIA
            this.element.attr('aria-pressed', this.element.hasClass("uk-active"));

            this.on('click', function(e) {

                if ($this.element.is('a[href="#"]')) e.preventDefault();

                $this.toggle();
                $this.trigger('change.uk.button', [$this.element.blur().hasClass('uk-active')]);
            });

        },

        toggle: function() {
            this.element.toggleClass('uk-active');

            // Update ARIA
            this.element.attr('aria-pressed', this.element.hasClass('uk-active'));
        }
    });

})(UIkit2);

(function(UI) {

    "use strict";

    var active = false, hoverIdle, flips = {
        x: {
            'bottom-left'   : 'bottom-right',
            'bottom-right'  : 'bottom-left',
            'bottom-center' : 'bottom-center',
            'top-left'      : 'top-right',
            'top-right'     : 'top-left',
            'top-center'    : 'top-center',
            'left-top'      : 'right-top',
            'left-bottom'   : 'right-bottom',
            'left-center'   : 'right-center',
            'right-top'     : 'left-top',
            'right-bottom'  : 'left-bottom',
            'right-center'  : 'left-center'
        },
        y: {
            'bottom-left'   : 'top-left',
            'bottom-right'  : 'top-right',
            'bottom-center' : 'top-center',
            'top-left'      : 'bottom-left',
            'top-right'     : 'bottom-right',
            'top-center'    : 'bottom-center',
            'left-top'      : 'left-bottom',
            'left-bottom'   : 'left-top',
            'left-center'   : 'left-center',
            'right-top'     : 'right-bottom',
            'right-bottom'  : 'right-top',
            'right-center'  : 'right-center'
        },
        xy: {
            'bottom-left'   : 'top-right',
            'bottom-right'  : 'top-left',
            'bottom-center' : 'top-center',
            'top-left'      : 'bottom-right',
            'top-right'     : 'bottom-left',
            'top-center'    : 'bottom-center',
            'left-top'      : 'right-bottom',
            'left-bottom'   : 'right-top',
            'left-center'   : 'right-center',
            'right-top'     : 'left-bottom',
            'right-bottom'  : 'left-top',
            'right-center'  : 'left-center'
        }
    };

    UI.component('dropdown', {

        defaults: {
           mode            : 'hover',
           pos             : 'bottom-left',
           offset          : 0,
           remaintime      : 800,
           justify         : false,
           boundary        : UI.$win,
           delay           : 0,
           dropdownSelector: '.uk-dropdown,.uk-dropdown-blank',
           hoverDelayIdle  : 250,
           preventflip     : false
        },

        remainIdle: false,

        boot: function() {

            var triggerevent = UI.support.touch ? 'click' : 'mouseenter';

            // init code
            UI.$html.on(triggerevent+'.dropdown.uikit focus pointerdown', '[data-uk-dropdown]', function(e) {

                var ele = UI.$(this);

                if (!ele.data('dropdown')) {

                    var dropdown = UI.dropdown(ele, UI.Utils.options(ele.attr('data-uk-dropdown')));

                    if (e.type=='click' || (e.type=='mouseenter' && dropdown.options.mode=='hover')) {
                        dropdown.element.trigger(triggerevent);
                    }

                    if (dropdown.dropdown.length) {
                        e.preventDefault();
                    }
                }
            });
        },

        init: function() {

            var $this = this;

            this.dropdown     = this.find(this.options.dropdownSelector);
            this.offsetParent = this.dropdown.parents().filter(function() {
                return UI.$.inArray(UI.$(this).css('position'), ['relative', 'fixed', 'absolute']) !== -1;
            }).slice(0,1);

            if (!this.offsetParent.length) {
                this.offsetParent = this.element;
            }

            this.centered  = this.dropdown.hasClass('uk-dropdown-center');
            this.justified = this.options.justify ? UI.$(this.options.justify) : false;

            this.boundary  = UI.$(this.options.boundary);

            if (!this.boundary.length) {
                this.boundary = UI.$win;
            }

            // legacy DEPRECATED!
            if (this.dropdown.hasClass('uk-dropdown-up')) {
                this.options.pos = 'top-left';
            }
            if (this.dropdown.hasClass('uk-dropdown-flip')) {
                this.options.pos = this.options.pos.replace('left','right');
            }
            if (this.dropdown.hasClass('uk-dropdown-center')) {
                this.options.pos = this.options.pos.replace(/(left|right)/,'center');
            }
            //-- end legacy

            // Init ARIA
            this.element.attr('aria-haspopup', 'true');
            this.element.attr('aria-expanded', this.element.hasClass('uk-open'));
            this.dropdown.attr('aria-hidden', 'true');

            if (this.options.mode == 'click' || UI.support.touch) {

                this.on('click.uk.dropdown', function(e) {

                    var $target = UI.$(e.target);

                    if (!$target.parents($this.options.dropdownSelector).length) {

                        if ($target.is("a[href='#']") || $target.parent().is("a[href='#']") || ($this.dropdown.length && !$this.dropdown.is(':visible')) ){
                            e.preventDefault();
                        }

                        $target.blur();
                    }

                    if (!$this.element.hasClass('uk-open')) {

                        $this.show();

                    } else {

                        if (!$this.dropdown.find(e.target).length || $target.is('.uk-dropdown-close') || $target.parents('.uk-dropdown-close').length) {
                            $this.hide();
                        }
                    }
                });

            } else {

                this.on('mouseenter', function(e) {

                    $this.trigger('pointerenter.uk.dropdown', [$this]);

                    if ($this.remainIdle) {
                        clearTimeout($this.remainIdle);
                    }

                    if (hoverIdle) {
                        clearTimeout(hoverIdle);
                    }

                    if (active && active == $this) {
                        return;
                    }

                    // pseudo manuAim
                    if (active && active != $this) {

                        hoverIdle = setTimeout(function() {
                            hoverIdle = setTimeout($this.show.bind($this), $this.options.delay);
                        }, $this.options.hoverDelayIdle);

                    } else {

                        hoverIdle = setTimeout($this.show.bind($this), $this.options.delay);
                    }

                }).on('mouseleave', function() {

                    if (hoverIdle) {
                        clearTimeout(hoverIdle);
                    }

                    $this.remainIdle = setTimeout(function() {
                        if (active && active == $this) $this.hide();
                    }, $this.options.remaintime);

                    $this.trigger('pointerleave.uk.dropdown', [$this]);

                }).on('click', function(e){

                    var $target = UI.$(e.target);

                    if ($this.remainIdle) {
                        clearTimeout($this.remainIdle);
                    }

                    if (active && active == $this) {
                        if (!$this.dropdown.find(e.target).length || $target.is('.uk-dropdown-close') || $target.parents('.uk-dropdown-close').length) {
                            $this.hide();
                        }
                        return;
                    }

                    if ($target.is("a[href='#']") || $target.parent().is("a[href='#']")){
                        e.preventDefault();
                    }

                    $this.show();
                });
            }
        },

        show: function(){

            UI.$html.off('click.outer.dropdown');

            if (active && active != this) {
                active.hide(true);
            }

            if (hoverIdle) {
                clearTimeout(hoverIdle);
            }

            this.trigger('beforeshow.uk.dropdown', [this]);

            this.checkDimensions();
            this.element.addClass('uk-open');

            // Update ARIA
            this.element.attr('aria-expanded', 'true');
            this.dropdown.attr('aria-hidden', 'false');

            this.trigger('show.uk.dropdown', [this]);

            UI.Utils.checkDisplay(this.dropdown, true);
            UI.Utils.focus(this.dropdown);
            active = this;

            this.registerOuterClick();
        },

        hide: function(force) {

            this.trigger('beforehide.uk.dropdown', [this, force]);

            this.element.removeClass('uk-open');

            if (this.remainIdle) {
                clearTimeout(this.remainIdle);
            }

            this.remainIdle = false;

            // Update ARIA
            this.element.attr('aria-expanded', 'false');
            this.dropdown.attr('aria-hidden', 'true');

            this.trigger('hide.uk.dropdown', [this, force]);

            if (active == this) active = false;
        },

        registerOuterClick: function(){

            var $this = this;

            UI.$html.off('click.outer.dropdown');

            setTimeout(function() {

                UI.$html.on('click.outer.dropdown', function(e) {

                    if (hoverIdle) {
                        clearTimeout(hoverIdle);
                    }

                    var $target = UI.$(e.target);

                    if (active == $this && !$this.element.find(e.target).length) {
                        $this.hide(true);
                        UI.$html.off('click.outer.dropdown');
                    }
                });
            }, 10);
        },

        checkDimensions: function() {

            if (!this.dropdown.length) return;

            // reset
            this.dropdown.removeClass('uk-dropdown-top uk-dropdown-bottom uk-dropdown-left uk-dropdown-right uk-dropdown-stack uk-dropdown-autoflip').css({
                topLeft :'',
                left :'',
                marginLeft :'',
                marginRight :''
            });

            if (this.justified && this.justified.length) {
                this.dropdown.css('min-width', '');
            }

            var $this          = this,
                pos            = UI.$.extend({}, this.offsetParent.offset(), {width: this.offsetParent[0].offsetWidth, height: this.offsetParent[0].offsetHeight}),
                posoffset      = this.options.offset,
                dropdown       = this.dropdown,
                offset         = dropdown.show().offset() || {left: 0, top: 0},
                width          = dropdown.outerWidth(),
                height         = dropdown.outerHeight(),
                boundarywidth  = this.boundary.width(),
                boundaryoffset = this.boundary[0] !== window && this.boundary.offset() ? this.boundary.offset(): {top:0, left:0},
                dpos           = this.options.pos;

            var variants =  {
                    'bottom-left'   : {top: 0 + pos.height + posoffset, left: 0},
                    'bottom-right'  : {top: 0 + pos.height + posoffset, left: 0 + pos.width - width},
                    'bottom-center' : {top: 0 + pos.height + posoffset, left: 0 + pos.width / 2 - width / 2},
                    'top-left'      : {top: 0 - height - posoffset, left: 0},
                    'top-right'     : {top: 0 - height - posoffset, left: 0 + pos.width - width},
                    'top-center'    : {top: 0 - height - posoffset, left: 0 + pos.width / 2 - width / 2},
                    'left-top'      : {top: 0, left: 0 - width - posoffset},
                    'left-bottom'   : {top: 0 + pos.height - height, left: 0 - width - posoffset},
                    'left-center'   : {top: 0 + pos.height / 2 - height / 2, left: 0 - width - posoffset},
                    'right-top'     : {top: 0, left: 0 + pos.width + posoffset},
                    'right-bottom'  : {top: 0 + pos.height - height, left: 0 + pos.width + posoffset},
                    'right-center'  : {top: 0 + pos.height / 2 - height / 2, left: 0 + pos.width + posoffset}
                },
                css = {},
                pp;

            pp = dpos.split('-');
            css = variants[dpos] ? variants[dpos] : variants['bottom-left'];

            // justify dropdown
            if (this.justified && this.justified.length) {
                justify(dropdown.css({left:0}), this.justified, boundarywidth);
            } else {

                if (this.options.preventflip !== true) {

                    var fdpos;

                    switch(this.checkBoundary(pos.left + css.left, pos.top + css.top, width, height, boundarywidth)) {
                        case "x":
                            if(this.options.preventflip !=='x') fdpos = flips['x'][dpos] || 'right-top';
                            break;
                        case "y":
                            if(this.options.preventflip !=='y') fdpos = flips['y'][dpos] || 'top-left';
                            break;
                        case "xy":
                            if(!this.options.preventflip) fdpos = flips['xy'][dpos] || 'right-bottom';
                            break;
                    }

                    if (fdpos) {

                        pp  = fdpos.split('-');
                        css = variants[fdpos] ? variants[fdpos] : variants['bottom-left'];
                        dropdown.addClass('uk-dropdown-autoflip');

                        // check flipped
                        if (this.checkBoundary(pos.left + css.left, pos.top + css.top, width, height, boundarywidth)) {
                            pp  = dpos.split('-');
                            css = variants[dpos] ? variants[dpos] : variants['bottom-left'];
                        }
                    }
                }
            }

            if (width > boundarywidth) {
                dropdown.addClass('uk-dropdown-stack');
                this.trigger('stack.uk.dropdown', [this]);
            }

            dropdown.css(css).css('display', '').addClass('uk-dropdown-'+pp[0]);
        },

        checkBoundary: function(left, top, width, height, boundarywidth) {

            var axis = "";

            if (left < 0 || ((left - UI.$win.scrollLeft())+width) > boundarywidth) {
               axis += "x";
            }

            if ((top - UI.$win.scrollTop()) < 0 || ((top - UI.$win.scrollTop())+height) > window.innerHeight) {
               axis += "y";
            }

            return axis;
        }
    });


    UI.component('dropdownOverlay', {

        defaults: {
           justify : false,
           cls     : '',
           duration: 200
        },

        boot: function() {

            // init code
            UI.ready(function(context) {

                UI.$('[data-uk-dropdown-overlay]', context).each(function() {
                    var ele = UI.$(this);

                    if (!ele.data('dropdownOverlay')) {
                        UI.dropdownOverlay(ele, UI.Utils.options(ele.attr('data-uk-dropdown-overlay')));
                    }
                });
            });
        },

        init: function() {

            var $this = this;

            this.justified = this.options.justify ? UI.$(this.options.justify) : false;
            this.overlay   = this.element.find('uk-dropdown-overlay');

            if (!this.overlay.length) {
                this.overlay = UI.$('<div class="uk-dropdown-overlay"></div>').appendTo(this.element);
            }

            this.overlay.addClass(this.options.cls);

            this.on({

                'beforeshow.uk.dropdown': function(e, dropdown) {
                    $this.dropdown = dropdown;

                    if ($this.justified && $this.justified.length) {
                        justify($this.overlay.css({display:'block', marginLeft:'', marginRight:''}), $this.justified, $this.justified.outerWidth());
                    }
                },

                'show.uk.dropdown': function(e, dropdown) {

                    var h = $this.dropdown.dropdown.outerHeight(true);

                    $this.dropdown.element.removeClass('uk-open');

                    $this.overlay.stop().css('display', 'block').animate({height: h}, $this.options.duration, function() {

                       $this.dropdown.dropdown.css('visibility', '');
                       $this.dropdown.element.addClass('uk-open');

                       UI.Utils.checkDisplay($this.dropdown.dropdown, true);
                    });

                    $this.pointerleave = false;
                },

                'hide.uk.dropdown': function() {
                    $this.overlay.stop().animate({height: 0}, $this.options.duration);
                },

                'pointerenter.uk.dropdown': function(e, dropdown) {
                    clearTimeout($this.remainIdle);
                },

                'pointerleave.uk.dropdown': function(e, dropdown) {
                    $this.pointerleave = true;
                }
            });


            this.overlay.on({

                'mouseenter': function() {
                    if ($this.remainIdle) {
                        clearTimeout($this.dropdown.remainIdle);
                        clearTimeout($this.remainIdle);
                    }
                },

                'mouseleave': function(){

                    if ($this.pointerleave && active) {

                        $this.remainIdle = setTimeout(function() {
                           if(active) active.hide();
                        }, active.options.remaintime);
                    }
                }
            })
        }

    });


    function justify(ele, justifyTo, boundarywidth, offset) {

        ele           = UI.$(ele);
        justifyTo     = UI.$(justifyTo);
        boundarywidth = boundarywidth || window.innerWidth;
        offset        = offset || ele.offset();

        if (justifyTo.length) {

            var jwidth = justifyTo.outerWidth();

            ele.css('min-width', jwidth);

            if (UI.langdirection == 'right') {

                var right1   = boundarywidth - (justifyTo.offset().left + jwidth),
                    right2   = boundarywidth - (ele.offset().left + ele.outerWidth());

                ele.css('margin-right', right1 - right2);

            } else {
                ele.css('margin-left', justifyTo.offset().left - offset.left);
            }
        }
    }

})(UIkit2);

(function(UI) {

    "use strict";

    var grids = [];

    UI.component('gridMatchHeight', {

        defaults: {
            target        : false,
            row           : true,
            ignorestacked : false,
            observe       : false
        },

        boot: function() {

            // init code
            UI.ready(function(context) {

                UI.$('[data-uk-grid-match]', context).each(function() {
                    var grid = UI.$(this), obj;

                    if (!grid.data('gridMatchHeight')) {
                        obj = UI.gridMatchHeight(grid, UI.Utils.options(grid.attr('data-uk-grid-match')));
                    }
                });
            });
        },

        init: function() {

            var $this = this;

            this.columns  = this.element.children();
            this.elements = this.options.target ? this.find(this.options.target) : this.columns;

            if (!this.columns.length) return;

            UI.$win.on('load resize orientationchange', (function() {

                var fn = function() {
                    if ($this.element.is(':visible')) $this.match();
                };

                UI.$(function() { fn(); });

                return UI.Utils.debounce(fn, 50);
            })());

            if (this.options.observe) {

                UI.domObserve(this.element, function(e) {
                    if ($this.element.is(':visible')) $this.match();
                });
            }

            this.on('display.uk.check', function(e) {
                if(this.element.is(':visible')) this.match();
            }.bind(this));

            grids.push(this);
        },

        match: function() {

            var firstvisible = this.columns.filter(':visible:first');

            if (!firstvisible.length) return;

            var stacked = Math.ceil(100 * parseFloat(firstvisible.css('width')) / parseFloat(firstvisible.parent().css('width'))) >= 100;

            if (stacked && !this.options.ignorestacked) {
                this.revert();
            } else {
                UI.Utils.matchHeights(this.elements, this.options);
            }

            return this;
        },

        revert: function() {
            this.elements.css('min-height', '');
            return this;
        }
    });

    UI.component('gridMargin', {

        defaults: {
            cls      : 'uk-grid-margin',
            rowfirst : 'uk-row-first'
        },

        boot: function() {

            // init code
            UI.ready(function(context) {

                UI.$('[data-uk-grid-margin]', context).each(function() {
                    var grid = UI.$(this), obj;

                    if (!grid.data('gridMargin')) {
                        obj = UI.gridMargin(grid, UI.Utils.options(grid.attr('data-uk-grid-margin')));
                    }
                });
            });
        },

        init: function() {

            var stackMargin = UI.stackMargin(this.element, this.options);
        }
    });

})(UIkit2);

(function(UI) {

    "use strict";

    var active = false, activeCount = 0, $html = UI.$html, body;

    UI.$win.on('resize orientationchange', UI.Utils.debounce(function(){
        UI.$('.uk-modal.uk-open').each(function(){
            return UI.$(this).data('modal') && UI.$(this).data('modal').resize();
        });
    }, 150));

    UI.component('modal', {

        defaults: {
            keyboard: true,
            bgclose: true,
            minScrollHeight: 150,
            center: false,
            modal: true
        },

        scrollable: false,
        transition: false,
        hasTransitioned: true,

        init: function() {

            if (!body) body = UI.$('body');

            if (!this.element.length) return;

            var $this = this;

            this.paddingdir = 'padding-' + (UI.langdirection == 'left' ? 'right':'left');
            this.dialog     = this.find('.uk-modal-dialog');

            this.active     = false;

            // Update ARIA
            this.element.attr('aria-hidden', this.element.hasClass('uk-open'));

            this.on('click', '.uk-modal-close', function(e) {
                e.preventDefault();
                $this.hide();
            }).on('click', function(e) {

                var target = UI.$(e.target);

                if (target[0] == $this.element[0] && $this.options.bgclose) {
                    $this.hide();
                }
            });

            UI.domObserve(this.element, function(e) { $this.resize(); });
        },

        toggle: function() {
            return this[this.isActive() ? 'hide' : 'show']();
        },

        show: function() {

            if (!this.element.length) return;

            var $this = this;

            if (this.isActive()) return;

            if (this.options.modal && active) {
                active.hide(true);
            }

            this.element.removeClass('uk-open').show();
            this.resize(true);

            if (this.options.modal) {
                active = this;
            }

            this.active = true;

            activeCount++;

            if (UI.support.transition) {
                this.hasTransitioned = false;
                this.element.one(UI.support.transition.end, function(){
                    $this.hasTransitioned = true;
                    UI.Utils.focus($this.dialog, 'a[href]');
                }).addClass('uk-open');
            } else {
                this.element.addClass('uk-open');
                UI.Utils.focus(this.dialog, 'a[href]');
            }

            $html.addClass('uk-modal-page').height(); // force browser engine redraw

            // Update ARIA
            this.element.attr('aria-hidden', 'false');

            this.element.trigger('show.uk.modal');

            UI.Utils.checkDisplay(this.dialog, true);

            return this;
        },

        hide: function(force) {

            if (!force && UI.support.transition && this.hasTransitioned) {

                var $this = this;

                this.one(UI.support.transition.end, function() {
                    $this._hide();
                }).removeClass('uk-open');

            } else {

                this._hide();
            }

            return this;
        },

        resize: function(force) {

            if (!this.isActive() && !force) return;

            var bodywidth  = body.width();

            this.scrollbarwidth = window.innerWidth - bodywidth;

            body.css(this.paddingdir, this.scrollbarwidth);

            this.element.css('overflow-y', this.scrollbarwidth ? 'scroll' : 'auto');

            if (!this.updateScrollable() && this.options.center) {

                var dh  = this.dialog.outerHeight(),
                pad = parseInt(this.dialog.css('margin-top'), 10) + parseInt(this.dialog.css('margin-bottom'), 10);

                if ((dh + pad) < window.innerHeight) {
                    this.dialog.css({top: (window.innerHeight/2 - dh/2) - pad });
                } else {
                    this.dialog.css({top: ''});
                }
            }
        },

        updateScrollable: function() {

            // has scrollable?
            var scrollable = this.dialog.find('.uk-overflow-container:visible:first');

            if (scrollable.length) {

                scrollable.css('height', 0);

                var offset = Math.abs(parseInt(this.dialog.css('margin-top'), 10)),
                dh     = this.dialog.outerHeight(),
                wh     = window.innerHeight,
                h      = wh - 2*(offset < 20 ? 20:offset) - dh;

                scrollable.css({
                    maxHeight: (h < this.options.minScrollHeight ? '':h),
                    height:''
                });

                return true;
            }

            return false;
        },

        _hide: function() {

            this.active = false;
            if (activeCount > 0) activeCount--;
            else activeCount = 0;

            this.element.hide().removeClass('uk-open');

            // Update ARIA
            this.element.attr('aria-hidden', 'true');

            if (!activeCount) {
                $html.removeClass('uk-modal-page');
                body.css(this.paddingdir, "");
            }

            if (active===this) active = false;

            this.trigger('hide.uk.modal');
        },

        isActive: function() {
            return this.element.hasClass('uk-open');
        }

    });

    UI.component('modalTrigger', {

        boot: function() {

            // init code
            UI.$html.on('click.modal.uikit', '[data-uk-modal]', function(e) {

                var ele = UI.$(this);

                if (ele.is('a')) {
                    e.preventDefault();
                }

                if (!ele.data('modalTrigger')) {
                    var modal = UI.modalTrigger(ele, UI.Utils.options(ele.attr('data-uk-modal')));
                    modal.show();
                }

            });

            // close modal on esc button
            UI.$html.on('keydown.modal.uikit', function (e) {

                if (active && e.keyCode === 27 && active.options.keyboard) { // ESC
                    e.preventDefault();
                    active.hide();
                }
            });
        },

        init: function() {

            var $this = this;

            this.options = UI.$.extend({
                target: $this.element.is('a') ? $this.element.attr('href') : false
            }, this.options);

            this.modal = UI.modal(this.options.target, this.options);

            this.on("click", function(e) {
                e.preventDefault();
                $this.show();
            });

            //methods
            this.proxy(this.modal, 'show hide isActive');
        }
    });

    UI.modal.dialog = function(content, options) {

        var modal = UI.modal(UI.$(UI.modal.dialog.template).appendTo('body'), options);

        modal.on('hide.uk.modal', function(){
            if (modal.persist) {
                modal.persist.appendTo(modal.persist.data('modalPersistParent'));
                modal.persist = false;
            }
            modal.element.remove();
        });

        setContent(content, modal);

        return modal;
    };

    UI.modal.dialog.template = '<div class="uk-modal"><div class="uk-modal-dialog" style="min-height:0;"></div></div>';

    UI.modal.alert = function(content, options) {

        options = UI.$.extend(true, {bgclose:false, keyboard:false, modal:false, labels:UI.modal.labels}, options);

        var modal = UI.modal.dialog(([
            '<div class="uk-margin uk-modal-content">'+String(content)+'</div>',
            '<div class="uk-modal-footer uk-text-right"><button class="uk-button uk-button-primary uk-modal-close">'+options.labels.Ok+'</button></div>'
        ]).join(""), options);

        modal.on('show.uk.modal', function(){
            setTimeout(function(){
                modal.element.find('button:first').focus();
            }, 50);
        });

        return modal.show();
    };

    UI.modal.confirm = function(content, onconfirm, oncancel) {

        var options = arguments.length > 1 && arguments[arguments.length-1] ? arguments[arguments.length-1] : {};

        onconfirm = UI.$.isFunction(onconfirm) ? onconfirm : function(){};
        oncancel  = UI.$.isFunction(oncancel) ? oncancel : function(){};
        options   = UI.$.extend(true, {bgclose:false, keyboard:false, modal:false, labels:UI.modal.labels}, UI.$.isFunction(options) ? {}:options);

        var modal = UI.modal.dialog(([
            '<div class="uk-margin uk-modal-content">'+String(content)+'</div>',
            '<div class="uk-modal-footer uk-text-right"><button class="uk-button js-modal-confirm-cancel">'+options.labels.Cancel+'</button> <button class="uk-button uk-button-primary js-modal-confirm">'+options.labels.Ok+'</button></div>'
        ]).join(""), options);

        modal.element.find(".js-modal-confirm, .js-modal-confirm-cancel").on("click", function(){
            UI.$(this).is('.js-modal-confirm') ? onconfirm() : oncancel();
            modal.hide();
        });

        modal.on('show.uk.modal', function(){
            setTimeout(function(){
                modal.element.find('.js-modal-confirm').focus();
            }, 50);
        });

        return modal.show();
    };

    UI.modal.prompt = function(text, value, onsubmit, options) {

        onsubmit = UI.$.isFunction(onsubmit) ? onsubmit : function(value){};
        options  = UI.$.extend(true, {bgclose:false, keyboard:false, modal:false, labels:UI.modal.labels}, options);

        var modal = UI.modal.dialog(([
            text ? '<div class="uk-modal-content uk-form">'+String(text)+'</div>':'',
            '<div class="uk-margin-small-top uk-modal-content uk-form"><p><input type="text" class="uk-width-1-1"></p></div>',
            '<div class="uk-modal-footer uk-text-right"><button class="uk-button uk-modal-close">'+options.labels.Cancel+'</button> <button class="uk-button uk-button-primary js-modal-ok">'+options.labels.Ok+'</button></div>'
        ]).join(""), options),

        input = modal.element.find("input[type='text']").val(value || '').on('keyup', function(e){
            if (e.keyCode == 13) {
                modal.element.find('.js-modal-ok').trigger('click');
            }
        });

        modal.element.find('.js-modal-ok').on('click', function(){
            if (onsubmit(input.val())!==false){
                modal.hide();
            }
        });

        return modal.show();
    };

    UI.modal.blockUI = function(content, options) {

        var modal = UI.modal.dialog(([
            '<div class="uk-margin uk-modal-content">'+String(content || '<div class="uk-text-center">...</div>')+'</div>'
        ]).join(""), UI.$.extend({bgclose:false, keyboard:false, modal:false}, options));

        modal.content = modal.element.find('.uk-modal-content:first');

        return modal.show();
    };

    UI.modal.labels = {
        Ok: 'Ok',
        Cancel: 'Cancel'
    };

    // helper functions
    function setContent(content, modal){

        if(!modal) return;

        if (typeof content === 'object') {

            // convert DOM object to a jQuery object
            content = content instanceof jQuery ? content : UI.$(content);

            if(content.parent().length) {
                modal.persist = content;
                modal.persist.data('modalPersistParent', content.parent());
            }
        }else if (typeof content === 'string' || typeof content === 'number') {
                // just insert the data as innerHTML
                content = UI.$('<div></div>').html(content);
        }else {
                // unsupported data type!
                content = UI.$('<div></div>').html('UIkit2.modal Error: Unsupported data type: ' + typeof content);
        }

        content.appendTo(modal.element.find('.uk-modal-dialog'));

        return modal;
    }

})(UIkit2);

(function(UI) {

    "use strict";

    UI.component('nav', {

        defaults: {
            toggle: '>li.uk-parent > a[href="#"]',
            lists: '>li.uk-parent > ul',
            multiple: false
        },

        boot: function() {

            // init code
            UI.ready(function(context) {

                UI.$('[data-uk-nav]', context).each(function() {
                    var nav = UI.$(this);

                    if (!nav.data('nav')) {
                        var obj = UI.nav(nav, UI.Utils.options(nav.attr('data-uk-nav')));
                    }
                });
            });
        },

        init: function() {

            var $this = this;

            this.on('click.uk.nav', this.options.toggle, function(e) {
                e.preventDefault();
                var ele = UI.$(this);
                $this.open(ele.parent()[0] == $this.element[0] ? ele : ele.parent("li"));
            });

            this.update();

            UI.domObserve(this.element, function(e) {
                if ($this.element.find($this.options.lists).not('[role]').length) {
                    $this.update();
                }
            });
        },

        update: function() {

            var $this = this;

            this.find(this.options.lists).each(function() {

                var $ele   = UI.$(this).attr('role', 'menu'),
                    parent = $ele.closest('li'),
                    active = parent.hasClass("uk-active");

                if (!parent.data('list-container')) {
                    $ele.wrap('<div style="overflow:hidden;height:0;position:relative;"></div>');
                    parent.data('list-container', $ele.parent()[active ? 'removeClass':'addClass']('uk-hidden'));
                }

                // Init ARIA
                parent.attr('aria-expanded', parent.hasClass("uk-open"));

                if (active) $this.open(parent, true);
            });
        },

        open: function(li, noanimation) {

            var $this = this, element = this.element, $li = UI.$(li), $container = $li.data('list-container');

            if (!this.options.multiple) {

                element.children('.uk-open').not(li).each(function() {

                    var ele = UI.$(this);

                    if (ele.data('list-container')) {
                        ele.data('list-container').stop().animate({height: 0}, function() {
                            UI.$(this).parent().removeClass('uk-open').end().addClass('uk-hidden');
                        });
                    }
                });
            }

            $li.toggleClass('uk-open');

            // Update ARIA
            $li.attr('aria-expanded', $li.hasClass('uk-open'));

            if ($container) {

                if ($li.hasClass('uk-open')) {
                    $container.removeClass('uk-hidden');
                }

                if (noanimation) {

                    $container.stop().height($li.hasClass('uk-open') ? 'auto' : 0);

                    if (!$li.hasClass('uk-open')) {
                        $container.addClass('uk-hidden');
                    }

                    this.trigger('display.uk.check');

                } else {

                    $container.stop().animate({
                        height: ($li.hasClass('uk-open') ? getHeight($container.find('ul:first')) : 0)
                    }, function() {

                        if (!$li.hasClass('uk-open')) {
                            $container.addClass('uk-hidden');
                        } else {
                            $container.css('height', '');
                        }

                        $this.trigger('display.uk.check');
                    });
                }
            }
        }
    });


    // helper

    function getHeight(ele) {

        var $ele = UI.$(ele), height = 'auto';

        if ($ele.is(':visible')) {
            height = $ele.outerHeight();
        } else {

            var tmp = {
                position: $ele.css('position'),
                visibility: $ele.css('visibility'),
                display: $ele.css('display')
            };

            height = $ele.css({position: 'absolute', visibility: 'hidden', display: 'block'}).outerHeight();

            $ele.css(tmp); // reset element
        }

        return height;
    }

})(UIkit2);

(function(UI) {

    "use strict";

    var scrollpos = {x: window.scrollX, y: window.scrollY},
        $win      = UI.$win,
        $doc      = UI.$doc,
        $html     = UI.$html,
        Offcanvas = {

        show: function(element, options) {

            element = UI.$(element);

            if (!element.length) return;

            options = UI.$.extend({mode: 'push'}, options);

            var $body     = UI.$('body'),
                bar       = element.find('.uk-offcanvas-bar:first'),
                rtl       = (UI.langdirection == 'right'),
                flip      = bar.hasClass('uk-offcanvas-bar-flip') ? -1:1,
                dir       = flip * (rtl ? -1 : 1),

                scrollbarwidth =  window.innerWidth - $body.width();

            scrollpos = {x: window.pageXOffset, y: window.pageYOffset};

            bar.attr('mode', options.mode);
            element.addClass('uk-active');

            $body.css({width: window.innerWidth - scrollbarwidth, height: window.innerHeight}).addClass('uk-offcanvas-page');

            if (options.mode == 'push' || options.mode == 'reveal') {
                $body.css((rtl ? 'margin-right' : 'margin-left'), (rtl ? -1 : 1) * (bar.outerWidth() * dir));
            }

            if (options.mode == 'reveal') {
                bar.css('clip', 'rect(0, '+bar.outerWidth()+'px, 100vh, 0)');
            }

            $html.css('margin-top', scrollpos.y * -1).width(); // .width() - force redraw


            bar.addClass('uk-offcanvas-bar-show');

            this._initElement(element);

            bar.trigger('show.uk.offcanvas', [element, bar]);

            // Update ARIA
            element.attr('aria-hidden', 'false');
        },

        hide: function(force) {

            var $body = UI.$('body'),
                panel = UI.$('.uk-offcanvas.uk-active'),
                rtl   = (UI.langdirection == 'right'),
                bar   = panel.find('.uk-offcanvas-bar:first'),
                finalize = function() {
                    $body.removeClass('uk-offcanvas-page').css({width: '', height: '', marginLeft: '', marginRight: ''});
                    panel.removeClass('uk-active');

                    bar.removeClass('uk-offcanvas-bar-show');
                    $html.css('margin-top', '');
                    window.scrollTo(scrollpos.x, scrollpos.y);
                    bar.trigger('hide.uk.offcanvas', [panel, bar]);

                    // Update ARIA
                    panel.attr('aria-hidden', 'true');
                };

            if (!panel.length) return;
            if (bar.attr('mode') == 'none') force = true;

            if (UI.support.transition && !force) {

                $body.one(UI.support.transition.end, function() {
                    finalize();
                }).css((rtl ? 'margin-right' : 'margin-left'), '');

                if (bar.attr('mode') == 'reveal') {
                    bar.css('clip', '');
                }

                setTimeout(function(){
                    bar.removeClass('uk-offcanvas-bar-show');
                }, 0);

            } else {
                finalize();
            }
        },

        _initElement: function(element) {

            if (element.data('OffcanvasInit')) return;

            element.on('click.uk.offcanvas swipeRight.uk.offcanvas swipeLeft.uk.offcanvas', function(e) {

                var target = UI.$(e.target);

                if (!e.type.match(/swipe/)) {

                    if (!target.hasClass('uk-offcanvas-close')) {
                        if (target.hasClass('uk-offcanvas-bar')) return;
                        if (target.parents('.uk-offcanvas-bar:first').length) return;
                    }
                }

                e.stopImmediatePropagation();
                Offcanvas.hide();
            });

            element.on('click', 'a[href*="#"]', function(e){

                var link = UI.$(this),
                    href = link.attr('href');

                if (href == '#') {
                    return;
                }

                UI.$doc.one('hide.uk.offcanvas', function() {

                    var target;

                    try {
                        target = UI.$(link[0].hash);
                    } catch (e){
                        target = '';
                    }

                    if (!target.length) {
                        target = UI.$('[name="'+link[0].hash.replace('#','')+'"]');
                    }

                    if (target.length && UI.Utils.scrollToElement) {
                        UI.Utils.scrollToElement(target, UI.Utils.options(link.attr('data-uk-smooth-scroll') || '{}'));
                    } else {
                        window.location.href = href;
                    }
                });

                Offcanvas.hide();
            });

            element.data('OffcanvasInit', true);
        }
    };

    UI.component('offcanvasTrigger', {

        boot: function() {

            // init code
            $html.on('click.offcanvas.uikit', '[data-uk-offcanvas]', function(e) {

                e.preventDefault();

                var ele = UI.$(this);

                if (!ele.data('offcanvasTrigger')) {
                    var obj = UI.offcanvasTrigger(ele, UI.Utils.options(ele.attr('data-uk-offcanvas')));
                    ele.trigger("click");
                }
            });

            $html.on('keydown.uk.offcanvas', function(e) {

                if (e.keyCode === 27) { // ESC
                    Offcanvas.hide();
                }
            });
        },

        init: function() {

            var $this = this;

            this.options = UI.$.extend({
                target: $this.element.is('a') ? $this.element.attr('href') : false,
                mode: 'push'
            }, this.options);

            this.on('click', function(e) {
                e.preventDefault();
                Offcanvas.show($this.options.target, $this.options);
            });
        }
    });

    UI.offcanvas = Offcanvas;

})(UIkit2);

(function(UI) {

    "use strict";

    var Animations;

    UI.component('switcher', {

        defaults: {
            connect   : false,
            toggle    : '>*',
            active    : 0,
            animation : false,
            duration  : 200,
            swiping   : true
        },

        animating: false,

        boot: function() {

            // init code
            UI.ready(function(context) {

                UI.$('[data-uk-switcher]', context).each(function() {
                    var switcher = UI.$(this);

                    if (!switcher.data('switcher')) {
                        var obj = UI.switcher(switcher, UI.Utils.options(switcher.attr('data-uk-switcher')));
                    }
                });
            });
        },

        init: function() {

            var $this = this;

            this.on('click.uk.switcher', this.options.toggle, function(e) {
                e.preventDefault();
                $this.show(this);
            });

            if (!this.options.connect) {
                return;
            }

            this.connect = UI.$(this.options.connect);

            if (!this.connect.length) {
                return;
            }

            this.connect.on('click.uk.switcher', '[data-uk-switcher-item]', function(e) {

                e.preventDefault();

                var item = UI.$(this).attr('data-uk-switcher-item');

                if ($this.index == item) return;

                switch(item) {
                    case 'next':
                    case 'previous':
                        $this.show($this.index + (item=='next' ? 1:-1));
                        break;
                    default:
                        $this.show(parseInt(item, 10));
                }
            });

            if (this.options.swiping) {

                this.connect.on('swipeRight swipeLeft', function(e) {
                    e.preventDefault();
                    if (!window.getSelection().toString()) {
                        $this.show($this.index + (e.type == 'swipeLeft' ? 1 : -1));
                    }
                });
            }

            this.update();
        },

        update: function() {

            this.connect.children().removeClass('uk-active').attr('aria-hidden', 'true');

            var toggles = this.find(this.options.toggle),
                active  = toggles.filter('.uk-active');

            if (active.length) {
                this.show(active, false);
            } else {

                if (this.options.active===false) return;

                active = toggles.eq(this.options.active);
                this.show(active.length ? active : toggles.eq(0), false);
            }

            // Init ARIA for toggles
            toggles.not(active).attr('aria-expanded', 'false');
            active.attr('aria-expanded', 'true');
        },

        show: function(tab, animate) {

            if (this.animating) {
                return;
            }

            var toggles = this.find(this.options.toggle);

            if (isNaN(tab)) {
                tab = UI.$(tab);
            } else {
                tab = tab < 0 ? toggles.length-1 : tab;
                tab = toggles.eq(toggles[tab] ? tab : 0);
            }

            var $this     = this,
                active    = UI.$(tab),
                animation = Animations[this.options.animation] || function(current, next) {

                    if (!$this.options.animation) {
                        return Animations.none.apply($this);
                    }

                    var anim = $this.options.animation.split(',');

                    if (anim.length == 1) {
                        anim[1] = anim[0];
                    }

                    anim[0] = anim[0].trim();
                    anim[1] = anim[1].trim();

                    return coreAnimation.apply($this, [anim, current, next]);
                };

            if (animate===false || !UI.support.animation) {
                animation = Animations.none;
            }

            if (active.hasClass("uk-disabled")) return;

            // Update ARIA for Toggles
            toggles.attr('aria-expanded', 'false');
            active.attr('aria-expanded', 'true');

            toggles.filter(".uk-active").removeClass("uk-active");
            active.addClass("uk-active");

            if (this.options.connect && this.connect.length) {

                this.index = this.find(this.options.toggle).index(active);

                if (this.index == -1 ) {
                    this.index = 0;
                }

                this.connect.each(function() {

                    var container = UI.$(this),
                        children  = UI.$(container.children()),
                        current   = UI.$(children.filter('.uk-active')),
                        next      = UI.$(children.eq($this.index));

                        $this.animating = true;

                        animation.apply($this, [current, next]).then(function(){

                            current.removeClass("uk-active");
                            next.addClass("uk-active");

                            // Update ARIA for connect
                            current.attr('aria-hidden', 'true');
                            next.attr('aria-hidden', 'false');

                            UI.Utils.checkDisplay(next, true);

                            $this.animating = false;

                        });
                });
            }

            this.trigger("show.uk.switcher", [active]);
        }
    });

    Animations = {

        'none': function() {
            var d = UI.$.Deferred();
            d.resolve();
            return d.promise();
        },

        'fade': function(current, next) {
            return coreAnimation.apply(this, ['uk-animation-fade', current, next]);
        },

        'slide-bottom': function(current, next) {
            return coreAnimation.apply(this, ['uk-animation-slide-bottom', current, next]);
        },

        'slide-top': function(current, next) {
            return coreAnimation.apply(this, ['uk-animation-slide-top', current, next]);
        },

        'slide-vertical': function(current, next, dir) {

            var anim = ['uk-animation-slide-top', 'uk-animation-slide-bottom'];

            if (current && current.index() > next.index()) {
                anim.reverse();
            }

            return coreAnimation.apply(this, [anim, current, next]);
        },

        'slide-left': function(current, next) {
            return coreAnimation.apply(this, ['uk-animation-slide-left', current, next]);
        },

        'slide-right': function(current, next) {
            return coreAnimation.apply(this, ['uk-animation-slide-right', current, next]);
        },

        'slide-horizontal': function(current, next, dir) {

            var anim = ['uk-animation-slide-right', 'uk-animation-slide-left'];

            if (current && current.index() > next.index()) {
                anim.reverse();
            }

            return coreAnimation.apply(this, [anim, current, next]);
        },

        'scale': function(current, next) {
            return coreAnimation.apply(this, ['uk-animation-scale-up', current, next]);
        }
    };

    UI.switcher.animations = Animations;


    // helpers

    function coreAnimation(cls, current, next) {

        var d = UI.$.Deferred(), clsIn = cls, clsOut = cls, release;

        if (next[0]===current[0]) {
            d.resolve();
            return d.promise();
        }

        if (typeof(cls) == 'object') {
            clsIn  = cls[0];
            clsOut = cls[1] || cls[0];
        }

        UI.$body.css('overflow-x', 'hidden'); // fix scroll jumping in iOS

        release = function() {

            if (current) current.hide().removeClass('uk-active '+clsOut+' uk-animation-reverse');

            next.addClass(clsIn).one(UI.support.animation.end, function() {

                setTimeout(function () {
                    next.removeClass(''+clsIn+'').css({opacity:'', display:''});
                }, 0);

                d.resolve();

                UI.$body.css('overflow-x', '');

                if (current) current.css({opacity:'', display:''});

            }.bind(this)).show();
        };

        next.css('animation-duration', this.options.duration+'ms');

        if (current && current.length) {

            current.css('animation-duration', this.options.duration+'ms');

            current.css('display', 'none').addClass(clsOut+' uk-animation-reverse').one(UI.support.animation.end, function() {
                release();
            }.bind(this)).css('display', '');

        } else {
            next.addClass('uk-active');
            release();
        }

        return d.promise();
    }

})(UIkit2);

(function(UI) {

    "use strict";

    UI.component('tab', {

        defaults: {
            target    : '>li:not(.uk-tab-responsive, .uk-disabled)',
            connect   : false,
            active    : 0,
            animation : false,
            duration  : 200,
            swiping   : true
        },

        boot: function() {

            // init code
            UI.ready(function(context) {

                UI.$('[data-uk-tab]', context).each(function() {

                    var tab = UI.$(this);

                    if (!tab.data('tab')) {
                        var obj = UI.tab(tab, UI.Utils.options(tab.attr('data-uk-tab')));
                    }
                });
            });
        },

        init: function() {

            var $this = this;

            this.current = false;

            this.on('click.uk.tab', this.options.target, function(e) {

                e.preventDefault();

                if ($this.switcher && $this.switcher.animating) {
                    return;
                }

                var current = $this.find($this.options.target).not(this);

                current.removeClass('uk-active').blur();

                $this.trigger('change.uk.tab', [UI.$(this).addClass('uk-active'), $this.current]);

                $this.current = UI.$(this);

                // Update ARIA
                if (!$this.options.connect) {
                    current.attr('aria-expanded', 'false');
                    UI.$(this).attr('aria-expanded', 'true');
                }
            });

            if (this.options.connect) {
                this.connect = UI.$(this.options.connect);
            }

            // init responsive tab
            this.responsivetab = UI.$('<li class="uk-tab-responsive uk-active"><a></a></li>').append('<div class="uk-dropdown uk-dropdown-small"><ul class="uk-nav uk-nav-dropdown"></ul><div>');

            this.responsivetab.dropdown = this.responsivetab.find('.uk-dropdown');
            this.responsivetab.lst      = this.responsivetab.dropdown.find('ul');
            this.responsivetab.caption  = this.responsivetab.find('a:first');

            if (this.element.hasClass('uk-tab-bottom')) this.responsivetab.dropdown.addClass('uk-dropdown-up');

            // handle click
            this.responsivetab.lst.on('click.uk.tab', 'a', function(e) {

                e.preventDefault();
                e.stopPropagation();

                var link = UI.$(this);

                $this.element.children('li:not(.uk-tab-responsive)').eq(link.data('index')).trigger('click');
            });

            this.on('show.uk.switcher change.uk.tab', function(e, tab) {
                $this.responsivetab.caption.html(tab.text());
            });

            this.element.append(this.responsivetab);

            // init UIkit components
            if (this.options.connect) {

                this.switcher = UI.switcher(this.element, {
                    toggle    : '>li:not(.uk-tab-responsive)',
                    connect   : this.options.connect,
                    active    : this.options.active,
                    animation : this.options.animation,
                    duration  : this.options.duration,
                    swiping   : this.options.swiping
                });
            }

            UI.dropdown(this.responsivetab, {mode: 'click', preventflip: 'y'});

            // init
            $this.trigger('change.uk.tab', [this.element.find(this.options.target).not('.uk-tab-responsive').filter('.uk-active')]);

            this.check();

            UI.$win.on('resize orientationchange', UI.Utils.debounce(function(){
                if ($this.element.is(':visible'))  $this.check();
            }, 100));

            this.on('display.uk.check', function(){
                if ($this.element.is(':visible'))  $this.check();
            });
        },

        check: function() {

            var children = this.element.children('li:not(.uk-tab-responsive)').removeClass('uk-hidden');

            if (!children.length) {
                this.responsivetab.addClass('uk-hidden');
                return;
            }

            var top          = (children.eq(0).offset().top + Math.ceil(children.eq(0).height()/2)),
                doresponsive = false,
                item, link, clone;

            this.responsivetab.lst.empty();

            children.each(function(){

                if (UI.$(this).offset().top > top) {
                    doresponsive = true;
                }
            });

            if (doresponsive) {

                for (var i = 0; i < children.length; i++) {

                    item  = UI.$(children.eq(i));
                    link  = item.find('a');

                    if (item.css('float') != 'none' && !item.attr('uk-dropdown')) {

                        if (!item.hasClass('uk-disabled')) {

                            clone = UI.$(item[0].outerHTML);
                            clone.find('a').data('index', i);

                            this.responsivetab.lst.append(clone);
                        }

                        item.addClass('uk-hidden');
                    }
                }
            }

            this.responsivetab[this.responsivetab.lst.children('li').length ? 'removeClass':'addClass']('uk-hidden');
        }
    });

})(UIkit2);

(function(UI){

    "use strict";

    UI.component('cover', {

        defaults: {
            automute : true
        },

        boot: function() {

            // auto init
            UI.ready(function(context) {

                UI.$('[data-uk-cover]', context).each(function(){

                    var ele = UI.$(this);

                    if(!ele.data('cover')) {
                        var plugin = UI.cover(ele, UI.Utils.options(ele.attr('data-uk-cover')));
                    }
                });
            });
        },

        init: function() {

            this.parent = this.element.parent();

            UI.$win.on('load resize orientationchange', UI.Utils.debounce(function(){
                this.check();
            }.bind(this), 100));

            this.on('display.uk.check', function(e) {
                if (this.element.is(':visible')) this.check();
            }.bind(this));

            this.check();

            if (this.element.is('iframe') && this.options.automute) {

                var src = this.element.attr('src');

                this.element.attr('src', '').on('load', function(){
                    this.contentWindow.postMessage('{ "event": "command", "func": "mute", "method":"setVolume", "value":0}', '*');
                }).attr('src', [src, (src.indexOf('?') > -1 ? '&':'?'), 'enablejsapi=1&api=1'].join(''));
            }
        },

        check: function() {

            this.element.css({ width  : '', height : '' });

            this.dimension = {w: this.element.width(), h: this.element.height()};

            if (this.element.attr('width') && !isNaN(this.element.attr('width'))) {
                this.dimension.w = this.element.attr('width');
            }

            if (this.element.attr('height') && !isNaN(this.element.attr('height'))) {
                this.dimension.h = this.element.attr('height');
            }

            this.ratio = this.dimension.w / this.dimension.h;

            var w = this.parent.width(), h = this.parent.height(), width, height;

            // if element height < parent height (gap underneath)
            if ((w / this.ratio) < h) {

                width  = Math.ceil(h * this.ratio);
                height = h;

            // element width < parent width (gap to right)
            } else {

                width  = w;
                height = Math.ceil(w / this.ratio);
            }

            this.element.css({ width  : width, height : height });
        }
    });

})(UIkit2);


/***/ },

/***/ "./js/fs/webstorage.js"
/*!*****************************!*\
  !*** ./js/fs/webstorage.js ***!
  \*****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WebStorage: () => (/* binding */ WebStorage),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _model_FileContainer_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../model/FileContainer.js */ "./js/model/FileContainer.js");
/* harmony import */ var _model_FileData_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../model/FileData.js */ "./js/model/FileData.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "../node_modules/jquery/dist/jquery.js");





class WebStorage {
    constructor() {
        this.siteurl = './sample/sample_container/'
    }

    loadList(cb) {
        $.getJSON(this.siteurl + 'index.json').done((data) => {
            /*schema
                data = {
                    rows : [
                        //OUT [{description, id, public},,]
                        {description : 'index', id:'./sample/html/index.html', public:true}
                    ]
                }
            */
            return (cb) ? cb(data, "web") : data
        })
    }

    //deleteDraft(fileContainer, url) {
    //}

    saveDraft(fileContainer) {
    }

    loadDraft(fileContainer, url, cb) {
        $.getJSON(this.siteurl + url).done((data) => {
            fileContainer.setContainer(data);
            fileContainer.setId(fileContainer.getId())
            fileContainer.setProjectName(data.description.split(/\r\n|\r|\n/)[0] || "new project");
            //console.log("fileContainer:" + fileContainer.getContainerJson());
            return (cb) ? cb(fileContainer) : fileContainer.getContainerJson();
        })
    }

}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (WebStorage);

/***/ },

/***/ "./js/model/FileContainer.js"
/*!***********************************!*\
  !*** ./js/model/FileContainer.js ***!
  \***********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FileContainer: () => (/* binding */ FileContainer),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _FileData_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./FileData.js */ "./js/model/FileData.js");
/* harmony import */ var events__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! events */ "../node_modules/events/events.js");
/***********************************************
Copyright 2017 - 2018
***********************************************/
/* v1.0.0 */



/* ------------------------------------------------
  ファイル管理クラス FileContainer
------------------------------------------------ */
class FileContainer {
  constructor () {
    this.container = {
      v: 0.1,
      id: null,
      gistid: null,
      files: {},
      public: true,
      createdTime: new Date().getTime(),
      lastUpdatedTime: new Date().getTime(),
      // created_at: '2017-10-29T05:45:01Z',
      // updated_at: '2017-11-14T12:41:14Z',
      projectName: '',
      description: ''
    }
    this.fileObjects = {}
    this.ev = new events__WEBPACK_IMPORTED_MODULE_1__.EventEmitter ()
  }

  onChangeMetas (callback) {
    this.ev.on('changemeta', callback)
  }
  onChangeFiles (callback) {
    this.ev.on('change', callback)
  }

  onOpenFile (callback) {
    this.ev.on('open', callback)
  }

  onCloseFile (callback) {
    this.ev.on('close', callback)
  }

  setId (id) {
    this.container.id = id
    this.ev.emit('changemeta')
  }

  getId () {
    return this.container.id || Date.now() + Math.floor(1e4 + 9e4 * Math.random())
  }

  setGistId (gistid) {
    this.container.id = gistid
    this.ev.emit('changemeta')
  }

  getGistId () {
    return this.container.gistid || null
  }

  setProjectName (projectName) {
    this.container.projectName = projectName
    this.ev.emit('changemeta')
  }

  getProjectName () {
    return this.container.projectName || null
  }

  
  getDirectories ( parentPath = null) {
    // 配列のキーを取り出す
    let ret = {}
    for (let key in this.container.files) {
      if (!this.container.files[key].truncated) {
        if (!parentPath) {
          // let mp = key.match(/((.+?\/)+).+\.[^.]+$/)
          let mp = key.match(/(.+?\/)/)
          if(mp){
            ret[mp[1]] = mp[1]
          }
        } else {
          if(key.indexOf(parentPath)==0 && key.indexOf('/', parentPath.length) > 0 ) {
            const _key = key.substring(parentPath.length)
            let mp = _key.match(/(.+?\/)/)
            if(mp){
              ret[parentPath+mp[1]] = mp[1]
            }
          }
        }
      }
    }
    return Object.keys(ret).map(key => { return {"path": key, "name": ret[key]} });
  }

  getFiles ( parentPath = null, all = false) {
    // 配列のキーを取り出す
    let ret = {}
    for (let key in this.container.files) {
      if (!this.container.files[key].truncated) {
        if (!parentPath && (all || key.indexOf('/')==-1)) { 
          // parentPathを指定してない場合 最上位階層のファイルを返す
          // all = trueの場合は全ファイルを返す
          let mp = key.match(/\/?([^\/]+\.[^.]+)$/)
          if(mp){
            ret[key] = mp[1]
          }
        } else { 
          // parentPathを指定した場合　そのpathの直配下のファイルを返す
          // all = trueの場合は全配下のファイルを返す
          if(key.indexOf(parentPath)==0 && (all || key.indexOf('/', parentPath.length)==-1 )) {
            let mp = key.match(/\/?([^\/]+\.[^.]+)$/)
            if(mp){
              ret[key] = mp[1]
            }
          }
        }
      }
    }
    return Object.keys(ret).map(key => { return {"path": key, "name": ret[key]} });
  }

  getOpenFiles ( parentPath = null) {
    // 配列のキーを取り出す
    let ret = []
    for (let key in this.fileObjects) {
      if (!this.container.files[key].truncated) {
        if (!parentPath) {
          ret.push(key)
        } else {
          if(key.indexOf(parentPath)==0 && key.indexOf('/', parentPath.length)==-1 ) {
            ret.push(key)
          }
        }
      }
    }
    return ret
  }

  existFile (filename) {
    if (filename in this.container.files) {
      return true
    }
    return false
  }

  getFile (filename, fileCls, ...constructorParam) {
    let Cls = fileCls || _FileData_js__WEBPACK_IMPORTED_MODULE_0__["default"]
    if (filename in this.container.files) {
      return new Cls(this.container.files[filename],...constructorParam)
    }
    return null
  }

  getFileRaw (filename) {
    if (filename in this.container.files) {
      return this.container.files[filename]
    }
    return null
  }

  openFile (filename, fileCls, ...constructorParam) {
    if (filename in this.container.files) {
      if (!(filename in this.fileObjects)) {
        this.fileObjects[filename] = this.getFile(filename, fileCls, ...constructorParam)
      }
      this.ev.emit('open', filename, this.fileObjects[filename])
      return this.fileObjects[filename]
    }
    return null
  }

  closeFile (filename) {
    if (filename in this.container.files) {
      if (filename in this.fileObjects) {
        const ret = this.fileObjects[filename]
        delete this.fileObjects[filename]
        this.ev.emit('close', filename)
        return ret
      }
    }
    return null
  }

  saveFile (filename) {
    if (filename in this.container.files) {
      if (!(filename in this.fileObjects)) {
        return this.putFile(this.fileObjects[filename])
      }
    }
    return false
  }

  async putFile (file) {
    const filename = file.getFilename()
    this.container.files[filename] = file.getFileData()
    this.container.lastUpdatedTime = new Date().getTime()
    this.ev.emit('change', filename)
    return true
  }

  copyFile (src, dest, mode = 0 ) {
    if (src in this.container.files) {
      if (mode==1 || !dest in this.container.files) {
        let file = new _FileData_js__WEBPACK_IMPORTED_MODULE_0__["default"](this.container.files[src])
        file.setFilename(dest)
        this.putFile(file)
        this.container.lastUpdatedTime = new Date().getTime()
        return true
      }
    }
    return false
  }

  renameFile (filename, newName) {
    if (filename in this.container.files) {
      if (!(newName in this.container.files)) {
        let file = new _FileData_js__WEBPACK_IMPORTED_MODULE_0__["default"](this.container.files[filename])
        file.setFilename(newName)
        delete this.container.files[filename]
        delete this.fileObjects[filename]
        this.putFile(file)
        this.container.lastUpdatedTime = new Date().getTime()
        return true
      }
    }
    return false
  }

  removeFile (filename) {
    if (filename in this.container.files) {
      let file = new _FileData_js__WEBPACK_IMPORTED_MODULE_0__["default"](this.container.files[filename])
      file.remove()
      this.putFile(file)
      delete this.container.files[filename]
      delete this.fileObjects[filename]
      this.container.lastUpdatedTime = new Date().getTime()
      return true
    }
    return false
  }

  clear() {
    this.container = {
      v: 0.1,
      id: '',
      gistid: '',
      files: {},
      public: true,
      createdTime: new Date().getTime(),
      lastUpdatedTime: new Date().getTime(),
      // created_at: '2017-10-29T05:45:01Z',
      // updated_at: '2017-11-14T12:41:14Z',
      description: ''
    }
    this.fileObjects = {}
  }

  init () {
    this.clear()
  }

  setPublic (bool) {
    this.container.public = bool
    this.ev.emit('changemeta')
  }

  getPublic () {
    return this.container.public || null
  }

  setDescription (description) {
    this.container.description = description
    this.ev.emit('changemeta')
  }

  getDescription () {
    return this.container.description || null
  }

  setContainer (container) {
    this.container = container
    this.fileObjects = {}
    this.ev.emit('change', null)
    this.ev.emit('changemeta')
  }

  getContainer () {
    return this.container || null
  }

  setContainerJson (container) {
    this.setContainer(JSON.parse(container))
    this.fileObjects = {}
  }

  getContainerJson () {
    return JSON.stringify(this.getContainer())
  }

  getGistData () {
    let files = Object.entries(this.container.files).filter( (x, self) => (!x[1].content == "" && !x[1].filename.match(/^\/public\//))).map(([key, value]) => {
      return [key.replace(/\//g, '%2F'), {"filename": value.filename.replace(/\//g, '%2F'), "content": value.content}]
    })

    let gistdata = {
      description: this.container.projectName ,
      public: this.container.public,
      files: Object.fromEntries(files)
    }
    return gistdata
  }

  getGistJsonData () {
    return JSON.stringify(this.getGistData())
  }

  getCreatedTime () {
    return this.container.createdTime
  }

  getLastUpdatedTime () {
    return this.container.lastUpdatedTime
  }

  setCreatedTime (createdTime) {
    this.container.createdTime = createdTime
    this.ev.emit('changemeta')
  }

  setLastUpdatedTime (lastUpdatedTime) {
    this.container.lastUpdatedTime = lastUpdatedTime
    this.ev.emit('changemeta')
  }
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (FileContainer);
if (typeof window !== 'undefined') {
  !window.FileContainer && (window.FileContainer = FileContainer)
}

/***/ },

/***/ "./js/model/FileData.js"
/*!******************************!*\
  !*** ./js/model/FileData.js ***!
  \******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FileData: () => (/* binding */ FileData),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/***********************************************
Copyright 2017 - 2018
***********************************************/
/* v1.0.0 */

/*------------------------------------------------
  ファイル管理クラス FileContainer
------------------------------------------------*/
class FileData {
  constructor (file) {
    if (file instanceof FileData) {
      this.file = file.getFileData
    } else {
      this.file = {
        filename: file && file.filename ? file.filename : '',
        fileType: file && file.fileType ? file.fileType : 'txt',
        type: file && file.type ? file.type : 'text/plain',
        language: file && file.language ? file.language : 'Markdown',
        size: file && file.size ? file.size : 0,
        truncated: file && file.truncated ? file.truncated : false,
        content: file && file.content ? file.content : '',
        description: file && file.description ? file.description : ''
      }
      if (file && file.filename) this.setAutoType (file.filename)
    }
  }

  setLanguage (language) {
    this.file.language = language
  }

  getLanguage () {
    return this.file.language
  }

  setFileType (fileType) {
    this.file.fileType = fileType
  }

  getFileType () {
    return this.file.fileType
  }

  setType (type) {
    this.file.type = type
  }

  getType () {
    return this.file.type
  }

  getSize () {
    return this.file.size
  }

  setContent (content) {
    this.file.content = content
    return content
  }

  getContent () {
    return this.file.content || ''
  }

  setFilename (filename) {
    this.file.filename = filename
    this.setAutoType (filename)
  }

  setAutoType (filename) {
    if (filename.match(/md$/)) {
      this.setType('text/plain')
      this.setLanguage('Markdown')
       return
    } else if (filename.match(/markdown$/)) {
      this.setType('text/plain')
      this.setLanguage('Markdown')
      return
    } else if (filename.match(/txt$/)) {
      this.setType('text/plain')
      this.setLanguage('text')
      return
    } else if (filename.match(/json$/)) {
      this.setType('application/json')
      this.setLanguage('json')
      return
    } else if (filename.match(/ahtml$/)) {
      this.setType('text/html')
      this.setLanguage('ahtml')
      return
    } else if (filename.match(/htm.?$/)) {
      this.setType('text/html')
      this.setLanguage('html')
      return
    } else if (filename.match(/js$/)) {
      this.setType('text/javascript')
      this.setLanguage('JavaScript')
      return
    } else if (filename.match(/es6$/)) {
      this.setType('text/javascript')
      this.setLanguage('JavaScript')
      return
    } else if (filename.match(/scss$/)) {
      this.setType('text/scss')
      this.setLanguage('scss')
      return
    } else if (filename.match(/css$/)) {
      this.setType('text/css')
      this.setLanguage('css')
      return
    }
    return
  }

  getFilename () {
    return this.file.filename
  }

  setDescription (description) {
    this.file.description = description
  }

  getDescription () {
    return this.file.description
  }

  getFileData () {
    return this.file
  }

  getFileDataJson () {
    return JSON.stringify(this.getFileData())
  }

  remove () {
    this.file.content = ''
    this.file.truncated = true
  }
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (FileData);

if (typeof window !== 'undefined') {
  !window.FileData && (window.FileData = FileData)
}

/***/ },

/***/ "../node_modules/uikit/dist/fonts/fontawesome-webfont.ttf"
/*!****************************************************************!*\
  !*** ../node_modules/uikit/dist/fonts/fontawesome-webfont.ttf ***!
  \****************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

"use strict";
module.exports = __webpack_require__.p + "1e59d2330b4c6deb84b3.ttf";

/***/ },

/***/ "../node_modules/uikit/dist/fonts/fontawesome-webfont.woff"
/*!*****************************************************************!*\
  !*** ../node_modules/uikit/dist/fonts/fontawesome-webfont.woff ***!
  \*****************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

"use strict";
module.exports = __webpack_require__.p + "f691f37e57f04c152e23.woff";

/***/ },

/***/ "../node_modules/uikit/dist/fonts/fontawesome-webfont.woff2"
/*!******************************************************************!*\
  !*** ../node_modules/uikit/dist/fonts/fontawesome-webfont.woff2 ***!
  \******************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

"use strict";
module.exports = __webpack_require__.p + "20fd1704ea223900efa9.woff2";

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		const getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	__webpack_require__.p = "";
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		__webpack_require__.b = (typeof document !== 'undefined' && document.baseURI) || self.location.href;
/******/ 		
/******/ 		// no installed chunks
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		// no on chunks loaded
/******/ 		
/******/ 		// no jsonp function
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	__webpack_require__.nc = undefined;
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
/*!*******************************!*\
  !*** ./js/dashboard/index.js ***!
  \*******************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var uikit__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! uikit */ "../node_modules/uikit/dist/js/uikit.js");
/* harmony import */ var _fs_webstorage_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../fs/webstorage.js */ "./js/fs/webstorage.js");
/* harmony import */ var uikit_dist_css_uikit_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! uikit/dist/css/uikit.css */ "../node_modules/uikit/dist/css/uikit.css");
/* harmony import */ var uikit_dist_css_components_notify_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! uikit/dist/css/components/notify.css */ "../node_modules/uikit/dist/css/components/notify.css");
/* harmony import */ var _css_style_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../css/style.css */ "./css/style.css");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "../node_modules/jquery/dist/jquery.js");



//import notify from 'uikit/dist/js/components/notify'






var webStorage = new _fs_webstorage_js__WEBPACK_IMPORTED_MODULE_1__["default"]();

//プロジェクト一覧表示
function projectjsonCallback(json, type) {
  console.log(json);
  $("#prjlist").empty();

  const prj = $(`
<div class="uk-width-medium-1-3">
  <a target="_blank" class="uk-panel uk-panel-hover uk-panel-box file" data-url="">
    <h3 class="uk-panel-title"><i class="uk-icon-file"></i></h3>
  </a>
</div>
`);
  // [ROWID, filename, ext, timestamp, uid, scope,projectid]
  // [{description, id, public},,]
  json.rows.forEach((val, i) => {
    let _prj = prj.clone(true);
    _prj.children('.file').attr('href', 'editor.html?q=' + val.id + '&t=' + type);
    _prj.find('.uk-panel-title').append(val.description);
    $("#prjlist").append(_prj);
  });
}

//プロジェクト一覧取得
webStorage.loadList((json, type) => {
  projectjsonCallback(json, type)

});



function stringify(str) {
  var cache = [];
  return JSON.stringify(
    str,
    function (key, value) {
      if (typeof value === "object" && value !== null) {
        if (cache.indexOf(value) !== -1) {
          // Circular reference found, discard key
          return;
        }
        // Store value in our collection
        cache.push(value);
      }
      if (key == "parentNode") return;
      return value;
    },
    "\t"
  );
}
})();

/******/ })()
;
//# sourceMappingURL=map/dashboard.c1d6c35b59a3e631072f.js.map
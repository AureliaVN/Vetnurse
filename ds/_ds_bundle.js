/* @ds-bundle: {"format":4,"namespace":"AurLiaVetNurseDesignSystem_bbc17b","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"IconButton","sourcePath":"components/actions/IconButton.jsx"},{"name":"ICON_NAMES","sourcePath":"components/core/Icon.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"Accordion","sourcePath":"components/display/Accordion.jsx"},{"name":"Badge","sourcePath":"components/display/Badge.jsx"},{"name":"Card","sourcePath":"components/display/Card.jsx"},{"name":"Tag","sourcePath":"components/display/Tag.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Field","sourcePath":"components/forms/Input.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"e45f353277be","components/actions/IconButton.jsx":"4d83e1012e15","components/core/Icon.jsx":"87b4e4ab13b9","components/display/Accordion.jsx":"a24b6830feba","components/display/Badge.jsx":"cd2265d771f9","components/display/Card.jsx":"b8be3751abba","components/display/Tag.jsx":"fa32c47965c2","components/feedback/Dialog.jsx":"9ed1751ffa6c","components/feedback/Toast.jsx":"ea20d79ef7fc","components/feedback/Tooltip.jsx":"dbb815e3b83b","components/forms/Checkbox.jsx":"7a2063c07ddc","components/forms/Input.jsx":"e8bbc7a15f28","components/forms/Radio.jsx":"706c42f864a6","components/forms/Select.jsx":"60d1d3b0894d","components/forms/Switch.jsx":"64483706db8f","components/navigation/Tabs.jsx":"54382d8ae976","ui_kits/website/Bilan.jsx":"8f21d6dc7c92","ui_kits/website/Formations.jsx":"a9fe05a31e64","ui_kits/website/Home.jsx":"1486ae5cbbb8","ui_kits/website/Shell.jsx":"53bb2f5d3607"},"inlinedExternals":[],"unexposedExports":[{"name":"controlStyle","sourcePath":"components/forms/Input.jsx"}]} */

(() => {

const __ds_ns = (window.AurLiaVetNurseDesignSystem_bbc17b = window.AurLiaVetNurseDesignSystem_bbc17b || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Icon.jsx
try { (() => {
// Icônes Lucide (lucide-static@0.460.0, ISC), trait affiné à 1.5 pour s'accorder au chien au trait du logo.
const PATHS = {
  "heart": "<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\" />",
  "paw-print": "<circle cx=\"11\" cy=\"4\" r=\"2\" /> <circle cx=\"18\" cy=\"8\" r=\"2\" /> <circle cx=\"20\" cy=\"16\" r=\"2\" /> <path d=\"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z\" />",
  "dog": "<path d=\"M11.25 16.25h1.5L12 17z\" /> <path d=\"M16 14v.5\" /> <path d=\"M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.702 11.702 0 0 0-.493-3.309\" /> <path d=\"M8 14v.5\" /> <path d=\"M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.497 7.497 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5\" />",
  "cat": "<path d=\"M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7 1.39-.58 4.72.23 6.5 2.23A9.04 9.04 0 0 1 12 5Z\" /> <path d=\"M8 14v.5\" /> <path d=\"M16 14v.5\" /> <path d=\"M11.25 16.25h1.5L12 17l-.75-.75Z\" />",
  "bone": "<path d=\"M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z\" />",
  "stethoscope": "<path d=\"M11 2v2\" /> <path d=\"M5 2v2\" /> <path d=\"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1\" /> <path d=\"M8 15a6 6 0 0 0 12 0v-3\" /> <circle cx=\"20\" cy=\"10\" r=\"2\" />",
  "salad": "<path d=\"M7 21h10\" /> <path d=\"M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z\" /> <path d=\"M11.38 12a2.4 2.4 0 0 1-.4-4.77 2.4 2.4 0 0 1 3.2-2.77 2.4 2.4 0 0 1 3.47-.63 2.4 2.4 0 0 1 3.37 3.37 2.4 2.4 0 0 1-1.1 3.7 2.51 2.51 0 0 1 .03 1.1\" /> <path d=\"m13 12 4-4\" /> <path d=\"M10.9 7.25A3.99 3.99 0 0 0 4 10c0 .73.2 1.41.54 2\" />",
  "scale": "<path d=\"m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z\" /> <path d=\"m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z\" /> <path d=\"M7 21h10\" /> <path d=\"M12 3v18\" /> <path d=\"M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2\" />",
  "notebook-pen": "<path d=\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\" /> <path d=\"M2 6h4\" /> <path d=\"M2 10h4\" /> <path d=\"M2 14h4\" /> <path d=\"M2 18h4\" /> <path d=\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\" />",
  "book-open": "<path d=\"M12 7v14\" /> <path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\" />",
  "graduation-cap": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /> <path d=\"M22 10v6\" /> <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />",
  "video": "<path d=\"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5\" /> <rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\" />",
  "map-pin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" /> <circle cx=\"12\" cy=\"10\" r=\"3\" />",
  "mail": "<rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\" /> <path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\" />",
  "phone": "<path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\" />",
  "calendar": "<path d=\"M8 2v4\" /> <path d=\"M16 2v4\" /> <rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" /> <path d=\"M3 10h18\" />",
  "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <polyline points=\"12 6 12 12 16 14\" />",
  "check": "<path d=\"M20 6 9 17l-5-5\" />",
  "x": "<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />",
  "chevron-right": "<path d=\"m9 18 6-6-6-6\" />",
  "chevron-down": "<path d=\"m6 9 6 6 6-6\" />",
  "chevron-left": "<path d=\"m15 18-6-6 6-6\" />",
  "chevron-up": "<path d=\"m18 15-6-6-6 6\" />",
  "arrow-right": "<path d=\"M5 12h14\" /> <path d=\"m12 5 7 7-7 7\" />",
  "arrow-left": "<path d=\"m12 19-7-7 7-7\" /> <path d=\"M19 12H5\" />",
  "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 16v-4\" /> <path d=\"M12 8h.01\" />",
  "triangle-alert": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /> <path d=\"M12 9v4\" /> <path d=\"M12 17h.01\" />",
  "circle-check": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m9 12 2 2 4-4\" />",
  "plus": "<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />",
  "minus": "<path d=\"M5 12h14\" />",
  "search": "<circle cx=\"11\" cy=\"11\" r=\"8\" /> <path d=\"m21 21-4.3-4.3\" />",
  "menu": "<line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\" /> <line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\" /> <line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\" />",
  "user": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" /> <circle cx=\"12\" cy=\"7\" r=\"4\" />",
  "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <path d=\"M16 3.13a4 4 0 0 1 0 7.75\" />",
  "briefcase": "<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\" /> <rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" />",
  "download": "<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <polyline points=\"7 10 12 15 17 10\" /> <line x1=\"12\" x2=\"12\" y1=\"15\" y2=\"3\" />",
  "file-text": "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\" /> <path d=\"M14 2v4a2 2 0 0 0 2 2h4\" /> <path d=\"M10 9H8\" /> <path d=\"M16 13H8\" /> <path d=\"M16 17H8\" />",
  "instagram": "<rect width=\"20\" height=\"20\" x=\"2\" y=\"2\" rx=\"5\" ry=\"5\" /> <path d=\"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z\" /> <line x1=\"17.5\" x2=\"17.51\" y1=\"6.5\" y2=\"6.5\" />",
  "linkedin": "<path d=\"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z\" /> <rect width=\"4\" height=\"12\" x=\"2\" y=\"9\" /> <circle cx=\"4\" cy=\"4\" r=\"2\" />",
  "star": "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\" />",
  "shield-check": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /> <path d=\"m9 12 2 2 4-4\" />",
  "leaf": "<path d=\"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z\" /> <path d=\"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12\" />",
  "message-circle": "<path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\" />",
  "send": "<path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\" /> <path d=\"m21.854 2.147-10.94 10.939\" />",
  "external-link": "<path d=\"M15 3h6v6\" /> <path d=\"M10 14 21 3\" /> <path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\" />",
  "quote": "<path d=\"M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z\" /> <path d=\"M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z\" />",
  "heart-pulse": "<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\" /> <path d=\"M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27\" />",
  "briefcase-medical": "<path d=\"M12 11v4\" /> <path d=\"M14 13h-4\" /> <path d=\"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2\" /> <path d=\"M18 6v14\" /> <path d=\"M6 6v14\" /> <rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" />",
  "ambulance": "<path d=\"M10 10H6\" /> <path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\" /> <path d=\"M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14\" /> <path d=\"M8 8v4\" /> <path d=\"M9 18h6\" /> <circle cx=\"17\" cy=\"18\" r=\"2\" /> <circle cx=\"7\" cy=\"18\" r=\"2\" />",
  "flask-conical": "<path d=\"M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2\" /> <path d=\"M8.5 2h7\" /> <path d=\"M7 16h10\" />",
  "utensils": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\" /> <path d=\"M7 2v20\" /> <path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\" />",
  "wheat": "<path d=\"M2 22 16 8\" /> <path d=\"M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\" /> <path d=\"M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\" /> <path d=\"M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\" /> <path d=\"M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z\" /> <path d=\"M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\" /> <path d=\"M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\" /> <path d=\"M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\" />",
  "fish": "<path d=\"M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z\" /> <path d=\"M18 12v.5\" /> <path d=\"M16 17.93a9.77 9.77 0 0 1 0-11.86\" /> <path d=\"M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33\" /> <path d=\"M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4\" /> <path d=\"m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98\" />",
  "clipboard-list": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /> <path d=\"M12 11h4\" /> <path d=\"M12 16h4\" /> <path d=\"M8 11h.01\" /> <path d=\"M8 16h.01\" />",
  "badge-check": "<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z\" /> <path d=\"m9 12 2 2 4-4\" />",
  "house": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />",
  "lock": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /> <path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />",
  "eye": "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />",
  "log-out": "<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" /> <polyline points=\"16 17 21 12 16 7\" /> <line x1=\"21\" x2=\"9\" y1=\"12\" y2=\"12\" />",
  "list-checks": "<path d=\"m3 17 2 2 4-4\" /> <path d=\"m3 7 2 2 4-4\" /> <path d=\"M13 6h8\" /> <path d=\"M13 12h8\" /> <path d=\"M13 18h8\" />",
  "circle-help": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\" /> <path d=\"M12 17h.01\" />",
  "hand-heart": "<path d=\"M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16\" /> <path d=\"m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9\" /> <path d=\"m2 15 6 6\" /> <path d=\"M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z\" />",
  "calendar-check": "<path d=\"M8 2v4\" /> <path d=\"M16 2v4\" /> <rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" /> <path d=\"M3 10h18\" /> <path d=\"m9 16 2 2 4-4\" />",
  "monitor-play": "<path d=\"M10 7.75a.75.75 0 0 1 1.142-.638l3.664 2.249a.75.75 0 0 1 0 1.278l-3.664 2.25a.75.75 0 0 1-1.142-.64z\" /> <path d=\"M12 17v4\" /> <path d=\"M8 21h8\" /> <rect x=\"2\" y=\"3\" width=\"20\" height=\"14\" rx=\"2\" />",
  "presentation": "<path d=\"M2 3h20\" /> <path d=\"M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3\" /> <path d=\"m7 21 5-5 5 5\" />"
};
const ICON_NAMES = Object.keys(PATHS);
function Icon({
  name,
  size = 20,
  strokeWidth = 1.5,
  color = 'currentColor',
  label,
  style,
  ...rest
}) {
  const inner = PATHS[name];
  if (!inner) return null;
  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    role: label ? 'img' : undefined,
    'aria-label': label,
    'aria-hidden': label ? undefined : true,
    style: {
      flex: 'none',
      display: 'block',
      ...style
    },
    dangerouslySetInnerHTML: {
      __html: inner
    },
    ...rest
  });
}
Object.assign(__ds_scope, { ICON_NAMES, Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/actions/Button.jsx
try { (() => {
// Variantes relevées sur aureliavetnurse.fr : noir (CTA), lavande (sur photo/mauve), blanc (sur mauve), contour.
const VARIANTS = {
  primary: {
    bg: 'var(--black)',
    hover: '#2B2228',
    fg: 'var(--white)',
    border: 'var(--black)'
  },
  brand: {
    bg: 'var(--brand-mauve)',
    hover: 'var(--mauve-700)',
    fg: 'var(--white)',
    border: 'var(--brand-mauve)'
  },
  light: {
    bg: 'var(--brand-lavande)',
    hover: 'var(--white)',
    fg: 'var(--black)',
    border: 'var(--brand-lavande)'
  },
  white: {
    bg: 'var(--white)',
    hover: 'var(--brand-lavande)',
    fg: 'var(--black)',
    border: 'var(--white)'
  },
  outline: {
    bg: 'transparent',
    hover: 'rgba(0,0,0,.06)',
    fg: 'var(--black)',
    border: 'var(--black)'
  },
  'outline-light': {
    bg: 'transparent',
    hover: 'rgba(243,237,246,.16)',
    fg: 'var(--brand-lavande)',
    border: 'var(--brand-lavande)'
  },
  ghost: {
    bg: 'transparent',
    hover: 'var(--mauve-200)',
    fg: 'var(--black)',
    border: 'transparent'
  }
};
const SIZES = {
  sm: {
    h: 36,
    px: 18,
    fs: 14,
    icon: 16,
    gap: 6
  },
  md: {
    h: 44,
    px: 24,
    fs: 15,
    icon: 18,
    gap: 8
  },
  lg: {
    h: 52,
    px: 30,
    fs: 17,
    icon: 20,
    gap: 10
  }
};
function Button({
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  fullWidth = false,
  disabled = false,
  href,
  type = 'button',
  onClick,
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const v = VARIANTS[variant] || VARIANTS.primary;
  const s = SIZES[size] || SIZES.md;
  const css = {
    display: fullWidth ? 'flex' : 'inline-flex',
    width: fullWidth ? '100%' : undefined,
    alignItems: 'center',
    justifyContent: 'center',
    gap: s.gap,
    minHeight: s.h,
    padding: '8px ' + s.px + 'px',
    boxSizing: 'border-box',
    borderRadius: 'var(--radius-button)',
    border: '1px solid ' + v.border,
    background: hover && !disabled ? v.hover : v.bg,
    color: v.fg,
    font: '600 ' + s.fs + 'px/1.2 var(--font-body)',
    textAlign: 'center',
    textDecoration: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.4 : 1,
    transform: press && !disabled ? 'scale(0.98)' : 'none',
    transition: 'background var(--dur-fast) var(--ease-soft), transform var(--dur-fast) var(--ease-soft)',
    ...style
  };
  const handlers = disabled ? {} : {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    onClick
  };
  const content = [iconLeft ? React.createElement(__ds_scope.Icon, {
    key: 'l',
    name: iconLeft,
    size: s.icon
  }) : null, React.createElement('span', {
    key: 't'
  }, children), iconRight ? React.createElement(__ds_scope.Icon, {
    key: 'r',
    name: iconRight,
    size: s.icon
  }) : null];
  if (href && !disabled) return React.createElement('a', {
    href,
    style: css,
    ...handlers,
    ...rest
  }, content);
  return React.createElement('button', {
    type,
    disabled,
    style: css,
    ...handlers,
    ...rest
  }, content);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/IconButton.jsx
try { (() => {
const V = {
  soft: {
    bg: 'var(--brand-lavande)',
    hover: 'var(--white)',
    fg: 'var(--black)',
    border: 'transparent'
  },
  primary: {
    bg: 'var(--black)',
    hover: '#2B2228',
    fg: 'var(--white)',
    border: 'transparent'
  },
  outline: {
    bg: 'transparent',
    hover: 'var(--mauve-200)',
    fg: 'var(--black)',
    border: 'var(--black)'
  },
  ghost: {
    bg: 'transparent',
    hover: 'rgba(0,0,0,.06)',
    fg: 'currentColor',
    border: 'transparent'
  }
};
const S = {
  sm: [36, 18],
  md: [44, 20],
  lg: [52, 22]
};
function IconButton({
  icon,
  label,
  variant = 'ghost',
  size = 'md',
  disabled = false,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const v = V[variant] || V.ghost;
  const [d, is] = S[size] || S.md;
  return React.createElement('button', {
    type: 'button',
    'aria-label': label,
    title: label,
    disabled,
    onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      width: d,
      height: d,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 0,
      flex: 'none',
      borderRadius: 'var(--radius-pill)',
      border: 'var(--border-width-strong) solid ' + v.border,
      background: disabled ? 'transparent' : hover ? v.hover : v.bg,
      color: disabled ? 'var(--mauve-400)' : v.fg,
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: 'background var(--dur-fast) var(--ease-soft)',
      ...style
    },
    ...rest
  }, React.createElement(__ds_scope.Icon, {
    name: icon,
    size: is
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/display/Accordion.jsx
try { (() => {
// Repris de la FAQ du site : question en titre léger, « + » / « — », question ouverte encadrée d'un filet clair.
function Accordion({
  items = [],
  defaultOpen = -1,
  divider = 'rgba(0,0,0,.12)',
  style
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  return React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      ...style
    }
  }, items.map((it, i) => {
    const on = open === i;
    return React.createElement('div', {
      key: i,
      style: {
        borderBottom: '1px solid ' + divider,
        padding: '14px 0'
      }
    }, React.createElement('button', {
      type: 'button',
      'aria-expanded': on,
      onClick: () => setOpen(on ? -1 : i),
      style: {
        width: 'calc(100% + 24px)',
        margin: '0 -12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 20,
        padding: '14px 12px',
        background: 'transparent',
        border: '1.5px solid ' + (on ? 'rgba(243,237,246,.9)' : 'transparent'),
        boxSizing: 'border-box',
        cursor: 'pointer',
        textAlign: 'left',
        color: 'var(--black)',
        font: '400 21px/1.3 var(--font-display)',
        transition: 'border-color var(--dur-base) var(--ease-soft)'
      }
    }, React.createElement('span', null, it.question), React.createElement(__ds_scope.Icon, {
      name: on ? 'minus' : 'plus',
      size: 24,
      strokeWidth: 1.25
    })), on ? React.createElement('div', {
      style: {
        padding: '16px 40px 8px 0',
        font: '400 16px/1.75 var(--font-body)',
        color: 'var(--fg-2)',
        whiteSpace: 'pre-line'
      }
    }, it.answer) : null);
  }));
}
Object.assign(__ds_scope, { Accordion });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Accordion.jsx", error: String((e && e.message) || e) }); }

// components/display/Badge.jsx
try { (() => {
const TONES = {
  lavande: {
    bg: 'var(--brand-lavande)',
    fg: 'var(--mauve-800)'
  },
  poudre: {
    bg: 'var(--brand-poudre)',
    fg: 'var(--black)'
  },
  creme: {
    bg: 'var(--brand-creme)',
    fg: 'var(--black)'
  },
  mauve: {
    bg: 'var(--brand-mauve)',
    fg: 'var(--white)'
  },
  noir: {
    bg: 'var(--black)',
    fg: 'var(--white)'
  },
  outline: {
    bg: 'transparent',
    fg: 'var(--black)',
    border: 'var(--black)'
  }
};
function Badge({
  tone = 'lavande',
  icon,
  size = 'md',
  children,
  style
}) {
  const t = TONES[tone] || TONES.lavande;
  const sm = size === 'sm';
  return React.createElement('span', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      height: sm ? 22 : 26,
      padding: sm ? '0 9px' : '0 12px',
      boxSizing: 'border-box',
      borderRadius: 'var(--radius-button)',
      background: t.bg,
      color: t.fg,
      border: t.border ? '1px solid ' + t.border : 0,
      whiteSpace: 'nowrap',
      font: '700 ' + (sm ? 12 : 13) + 'px/1 var(--font-body)',
      ...style
    }
  }, icon ? React.createElement(__ds_scope.Icon, {
    name: icon,
    size: sm ? 12 : 14,
    strokeWidth: 2
  }) : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Badge.jsx", error: String((e && e.message) || e) }); }

// components/display/Card.jsx
try { (() => {
// Le site n'a pas de cartes ombrées : ce sont des aplats de la palette, coins droits.
const TONES = {
  white: {
    bg: 'var(--white)',
    fg: 'var(--fg-2)'
  },
  lavande: {
    bg: 'var(--brand-lavande)',
    fg: 'var(--fg-2)'
  },
  poudre: {
    bg: 'var(--brand-poudre)',
    fg: 'var(--fg-2)'
  },
  creme: {
    bg: 'var(--brand-creme)',
    fg: 'var(--fg-2)'
  },
  mauve: {
    bg: 'var(--brand-mauve)',
    fg: 'var(--white)'
  },
  outline: {
    bg: 'transparent',
    fg: 'var(--fg-2)',
    border: 'var(--mauve-300)'
  }
};
const PAD = {
  none: 0,
  sm: 'var(--space-4)',
  md: 'var(--space-6)',
  lg: 'var(--space-10)'
};
function Card({
  tone = 'white',
  padding = 'md',
  rounded = false,
  interactive = false,
  href,
  onClick,
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const t = TONES[tone] || TONES.white;
  const css = {
    display: 'block',
    boxSizing: 'border-box',
    textDecoration: 'none',
    color: t.fg,
    background: t.bg,
    border: t.border ? '1px solid ' + t.border : 0,
    borderRadius: rounded ? 'var(--radius-md)' : 0,
    padding: PAD[padding] ?? padding,
    overflow: 'hidden',
    cursor: interactive ? 'pointer' : undefined,
    opacity: interactive && hover ? 0.88 : 1,
    transition: 'opacity var(--dur-base) var(--ease-soft)',
    ...style
  };
  const p = {
    style: css,
    onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    ...rest
  };
  return React.createElement(href ? 'a' : 'div', href ? {
    href,
    ...p
  } : p, children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Card.jsx", error: String((e && e.message) || e) }); }

// components/display/Tag.jsx
try { (() => {
function Tag({
  selected = false,
  icon,
  onClick,
  onRemove,
  children,
  style
}) {
  const [hover, setHover] = React.useState(false);
  const clickable = !!onClick;
  return React.createElement(clickable ? 'button' : 'span', {
    type: clickable ? 'button' : undefined,
    onClick,
    'aria-pressed': clickable ? selected : undefined,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 34,
      padding: onRemove ? '0 8px 0 14px' : '0 14px',
      boxSizing: 'border-box',
      borderRadius: 'var(--radius-pill)',
      font: '600 14px/1 var(--font-body)',
      whiteSpace: 'nowrap',
      border: 'var(--border-width-strong) solid ' + (selected ? 'var(--black)' : 'var(--mauve-300)'),
      background: selected ? 'var(--black)' : hover && clickable ? 'var(--mauve-200)' : 'var(--white)',
      color: selected ? 'var(--white)' : 'var(--mauve-800)',
      cursor: clickable ? 'pointer' : 'default',
      transition: 'background var(--dur-fast) var(--ease-soft), border-color var(--dur-fast) var(--ease-soft)',
      ...style
    }
  }, icon ? React.createElement(__ds_scope.Icon, {
    name: selected ? 'check' : icon,
    size: 15
  }) : null, children, onRemove ? React.createElement('span', {
    role: 'button',
    'aria-label': 'Retirer',
    onClick: e => {
      e.stopPropagation();
      onRemove(e);
    },
    style: {
      display: 'inline-flex',
      width: 22,
      height: 22,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '50%',
      cursor: 'pointer'
    }
  }, React.createElement(__ds_scope.Icon, {
    name: 'x',
    size: 14
  })) : null);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function Dialog({
  open,
  onClose,
  title,
  children,
  footer,
  width = 520,
  inline = false,
  style
}) {
  React.useEffect(() => {
    if (!open || !onClose) return;
    const k = e => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, onClose]);
  if (!open) return null;
  const panel = React.createElement('div', {
    role: 'dialog',
    'aria-modal': !inline,
    'aria-label': typeof title === 'string' ? title : undefined,
    onClick: e => e.stopPropagation(),
    style: {
      width: '100%',
      maxWidth: width,
      boxSizing: 'border-box',
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-float)',
      padding: 'var(--space-8)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)',
      position: 'relative',
      ...style
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 16
    }
  }, title ? React.createElement('h3', {
    style: {
      margin: 0,
      font: 'var(--type-h3)',
      color: 'var(--fg-1)'
    }
  }, title) : React.createElement('span'), onClose ? React.createElement(__ds_scope.IconButton, {
    icon: 'x',
    label: 'Fermer',
    size: 'sm',
    onClick: onClose,
    style: {
      marginTop: -4,
      marginRight: -8
    }
  }) : null), React.createElement('div', {
    style: {
      font: 'var(--type-body)',
      color: 'var(--fg-2)'
    }
  }, children), footer ? React.createElement('div', {
    style: {
      display: 'flex',
      gap: 12,
      justifyContent: 'flex-end',
      marginTop: 'var(--space-2)',
      flexWrap: 'wrap'
    }
  }, footer) : null);
  if (inline) return panel;
  return React.createElement('div', {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      background: 'rgba(0,0,0,.55)',
      backdropFilter: 'blur(4px)',
      WebkitBackdropFilter: 'blur(4px)'
    }
  }, panel);
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
const T = {
  info: {
    icon: 'info',
    bg: 'var(--black)',
    fg: 'var(--brand-lavande)',
    ic: 'var(--poudre-300)'
  },
  success: {
    icon: 'circle-check',
    bg: 'var(--black)',
    fg: 'var(--brand-lavande)',
    ic: 'var(--brand-lavande)'
  },
  warning: {
    icon: 'triangle-alert',
    bg: 'var(--black)',
    fg: 'var(--brand-lavande)',
    ic: 'var(--creme-300)'
  },
  error: {
    icon: 'info',
    bg: 'var(--black)',
    fg: 'var(--brand-lavande)',
    ic: 'var(--brand-poudre)'
  }
};
function Toast({
  tone = 'info',
  title,
  children,
  onClose,
  action,
  style
}) {
  const t = T[tone] || T.info;
  return React.createElement('div', {
    role: 'status',
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      width: '100%',
      maxWidth: 420,
      boxSizing: 'border-box',
      padding: '14px 16px',
      background: t.bg,
      color: t.fg,
      borderRadius: 'var(--radius-sm)',
      boxShadow: 'var(--shadow-float)',
      ...style
    }
  }, React.createElement(__ds_scope.Icon, {
    name: t.icon,
    size: 20,
    color: t.ic,
    style: {
      marginTop: 1
    }
  }), React.createElement('div', {
    style: {
      flex: 1,
      minWidth: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, title ? React.createElement('div', {
    style: {
      font: '700 15px/1.4 var(--font-body)',
      color: 'var(--white)'
    }
  }, title) : null, children ? React.createElement('div', {
    style: {
      font: '400 14px/1.45 var(--font-body)'
    }
  }, children) : null, action ? React.createElement('div', {
    style: {
      marginTop: 6
    }
  }, action) : null), onClose ? React.createElement('button', {
    type: 'button',
    'aria-label': 'Fermer',
    onClick: onClose,
    style: {
      border: 0,
      background: 'transparent',
      color: t.fg,
      cursor: 'pointer',
      padding: 2,
      display: 'flex',
      borderRadius: 6
    }
  }, React.createElement(__ds_scope.Icon, {
    name: 'x',
    size: 16
  })) : null);
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function Tooltip({
  content,
  placement = 'top',
  children,
  open: forced,
  style
}) {
  const [open, setOpen] = React.useState(false);
  const show = forced !== undefined ? forced : open;
  const pos = {
    top: {
      bottom: 'calc(100% + 8px)',
      left: '50%',
      transform: 'translateX(-50%)'
    },
    bottom: {
      top: 'calc(100% + 8px)',
      left: '50%',
      transform: 'translateX(-50%)'
    },
    left: {
      right: 'calc(100% + 8px)',
      top: '50%',
      transform: 'translateY(-50%)'
    },
    right: {
      left: 'calc(100% + 8px)',
      top: '50%',
      transform: 'translateY(-50%)'
    }
  }[placement];
  return React.createElement('span', {
    style: {
      position: 'relative',
      display: 'inline-flex'
    },
    onMouseEnter: () => setOpen(true),
    onMouseLeave: () => setOpen(false),
    onFocus: () => setOpen(true),
    onBlur: () => setOpen(false)
  }, children, React.createElement('span', {
    role: 'tooltip',
    style: {
      position: 'absolute',
      ...pos,
      zIndex: 50,
      pointerEvents: 'none',
      width: 'max-content',
      maxWidth: 260,
      padding: '8px 12px',
      borderRadius: 'var(--radius-sm)',
      background: 'var(--black)',
      color: 'var(--brand-lavande)',
      font: '600 13px/1.45 var(--font-body)',
      boxShadow: 'var(--shadow-float)',
      opacity: show ? 1 : 0,
      transition: 'opacity var(--dur-fast) var(--ease-soft)',
      ...style
    }
  }, content));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  label,
  description,
  checked,
  defaultChecked,
  onChange,
  disabled,
  name,
  value,
  id,
  style
}) {
  const [inner, setInner] = React.useState(!!defaultChecked);
  const [focus, setFocus] = React.useState(false);
  const isOn = checked !== undefined ? checked : inner;
  const box = {
    width: 22,
    height: 22,
    flex: 'none',
    boxSizing: 'border-box',
    marginTop: 1,
    borderRadius: 'var(--radius-xs)',
    border: 'var(--border-width-strong) solid ' + (isOn ? 'var(--brand-mauve)' : 'var(--mauve-400)'),
    background: isOn ? 'var(--brand-mauve)' : 'var(--white)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--white)',
    boxShadow: focus ? 'var(--shadow-focus)' : 'none',
    transition: 'background var(--dur-fast) var(--ease-soft), border-color var(--dur-fast) var(--ease-soft)'
  };
  const mark = isOn ? React.createElement(__ds_scope.Icon, {
    name: 'check',
    size: 15,
    strokeWidth: 2.5
  }) : null;
  return React.createElement('label', {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, React.createElement('input', {
    type: 'checkbox',
    id,
    name,
    value,
    checked: isOn,
    disabled,
    onChange: e => {
      if (checked === undefined) setInner(e.target.checked);
      onChange && onChange(e);
    },
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      position: 'absolute',
      opacity: 0,
      width: 1,
      height: 1,
      margin: 0
    }
  }), React.createElement('span', {
    style: box,
    'aria-hidden': true
  }, mark), label || description ? React.createElement('span', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, label ? React.createElement('span', {
    style: {
      font: '600 16px/1.4 var(--font-body)',
      color: 'var(--fg-1)'
    }
  }, label) : null, description ? React.createElement('span', {
    style: {
      font: '400 14px/1.45 var(--font-body)',
      color: 'var(--fg-3)'
    }
  }, description) : null) : null);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function Field({
  label,
  hint,
  error,
  htmlFor,
  required,
  children
}) {
  return React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      minWidth: 0
    }
  }, label ? React.createElement('label', {
    htmlFor,
    style: {
      font: '700 15px/1.3 var(--font-body)',
      color: 'var(--fg-1)'
    }
  }, label, required ? React.createElement('span', {
    style: {
      color: 'var(--brand-mauve)',
      marginLeft: 3
    }
  }, '*') : null) : null, children, error ? React.createElement('div', {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center',
      font: '600 13px/1.4 var(--font-body)',
      color: 'var(--danger-fg)'
    }
  }, React.createElement(__ds_scope.Icon, {
    name: 'info',
    size: 15
  }), error) : hint ? React.createElement('div', {
    style: {
      font: '400 13px/1.4 var(--font-body)',
      color: 'var(--fg-3)'
    }
  }, hint) : null);
}
function controlStyle({
  focus,
  error,
  disabled
}) {
  return {
    width: '100%',
    boxSizing: 'border-box',
    minHeight: 48,
    padding: '12px 16px',
    font: '400 16px/1.4 var(--font-body)',
    color: 'var(--fg-1)',
    background: disabled ? 'var(--mauve-50)' : 'var(--white)',
    border: '1px solid ' + (error ? 'var(--poudre-600)' : focus ? 'var(--black)' : 'var(--mauve-400)'),
    borderRadius: 'var(--radius-xs)',
    outline: 'none',
    boxShadow: focus ? '0 0 0 4px ' + (error ? 'var(--poudre-200)' : 'var(--mauve-200)') : 'none',
    transition: 'border-color var(--dur-fast) var(--ease-soft), box-shadow var(--dur-fast) var(--ease-soft)'
  };
}
function Input({
  label,
  hint,
  error,
  icon,
  multiline = false,
  rows = 4,
  id,
  required,
  disabled,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const autoId = React.useId ? React.useId() : undefined;
  const fid = id || autoId;
  const base = controlStyle({
    focus,
    error,
    disabled
  });
  const props = {
    id: fid,
    required,
    disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    'aria-invalid': !!error,
    ...rest
  };
  let control;
  if (multiline) control = React.createElement('textarea', {
    rows,
    ...props,
    style: {
      ...base,
      resize: 'vertical',
      lineHeight: 1.6,
      ...style
    }
  });else {
    const inp = React.createElement('input', {
      ...props,
      style: {
        ...base,
        paddingLeft: icon ? 44 : 16,
        ...style
      }
    });
    control = icon ? React.createElement('div', {
      style: {
        position: 'relative'
      }
    }, React.createElement(__ds_scope.Icon, {
      name: icon,
      size: 18,
      color: 'var(--mauve-500)',
      style: {
        position: 'absolute',
        left: 16,
        top: '50%',
        transform: 'translateY(-50%)',
        pointerEvents: 'none'
      }
    }), inp) : inp;
  }
  return React.createElement(Field, {
    label,
    hint,
    error,
    htmlFor: fid,
    required
  }, control);
}
Object.assign(__ds_scope, { Field, controlStyle, Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function Radio({
  label,
  description,
  checked,
  defaultChecked,
  onChange,
  disabled,
  name,
  value,
  id,
  style
}) {
  const [inner, setInner] = React.useState(!!defaultChecked);
  const [focus, setFocus] = React.useState(false);
  const isOn = checked !== undefined ? checked : inner;
  const box = {
    width: 22,
    height: 22,
    flex: 'none',
    boxSizing: 'border-box',
    marginTop: 1,
    borderRadius: '50%',
    border: 'var(--border-width-strong) solid ' + (isOn ? 'var(--brand-mauve)' : 'var(--mauve-400)'),
    background: isOn ? 'var(--white)' : 'var(--white)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--white)',
    boxShadow: focus ? 'var(--shadow-focus)' : 'none',
    transition: 'background var(--dur-fast) var(--ease-soft), border-color var(--dur-fast) var(--ease-soft)'
  };
  const mark = isOn ? React.createElement('span', {
    style: {
      width: 10,
      height: 10,
      borderRadius: '50%',
      background: 'var(--brand-mauve)'
    }
  }) : null;
  return React.createElement('label', {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, React.createElement('input', {
    type: 'radio',
    id,
    name,
    value,
    checked: isOn,
    disabled,
    onChange: e => {
      if (checked === undefined) setInner(e.target.checked);
      onChange && onChange(e);
    },
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      position: 'absolute',
      opacity: 0,
      width: 1,
      height: 1,
      margin: 0
    }
  }), React.createElement('span', {
    style: box,
    'aria-hidden': true
  }, mark), label || description ? React.createElement('span', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, label ? React.createElement('span', {
    style: {
      font: '600 16px/1.4 var(--font-body)',
      color: 'var(--fg-1)'
    }
  }, label) : null, description ? React.createElement('span', {
    style: {
      font: '400 14px/1.45 var(--font-body)',
      color: 'var(--fg-3)'
    }
  }, description) : null) : null);
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function Select({
  label,
  hint,
  error,
  options = [],
  placeholder,
  id,
  required,
  disabled,
  value,
  defaultValue,
  onChange,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const autoId = React.useId ? React.useId() : undefined;
  const fid = id || autoId;
  const opts = options.map(o => typeof o === 'string' ? {
    value: o,
    label: o
  } : o);
  return React.createElement(__ds_scope.Field, {
    label,
    hint,
    error,
    htmlFor: fid,
    required
  }, React.createElement('div', {
    style: {
      position: 'relative'
    }
  }, React.createElement('select', {
    id: fid,
    required,
    disabled,
    value,
    defaultValue: value === undefined ? defaultValue ?? (placeholder ? '' : undefined) : undefined,
    onChange,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      ...__ds_scope.controlStyle({
        focus,
        error,
        disabled
      }),
      appearance: 'none',
      WebkitAppearance: 'none',
      paddingRight: 44,
      cursor: disabled ? 'not-allowed' : 'pointer',
      ...style
    },
    ...rest
  }, placeholder ? React.createElement('option', {
    value: '',
    disabled: true
  }, placeholder) : null, opts.map(o => React.createElement('option', {
    key: o.value,
    value: o.value
  }, o.label))), React.createElement(__ds_scope.Icon, {
    name: 'chevron-down',
    size: 18,
    color: 'var(--mauve-600)',
    style: {
      position: 'absolute',
      right: 16,
      top: '50%',
      transform: 'translateY(-50%)',
      pointerEvents: 'none'
    }
  })));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  label,
  checked,
  defaultChecked,
  onChange,
  disabled,
  id,
  style
}) {
  const [inner, setInner] = React.useState(!!defaultChecked);
  const [focus, setFocus] = React.useState(false);
  const on = checked !== undefined ? checked : inner;
  return React.createElement('label', {
    style: {
      display: 'inline-flex',
      gap: 12,
      alignItems: 'center',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, React.createElement('input', {
    type: 'checkbox',
    role: 'switch',
    id,
    checked: on,
    disabled,
    onChange: e => {
      if (checked === undefined) setInner(e.target.checked);
      onChange && onChange(e);
    },
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      position: 'absolute',
      opacity: 0,
      width: 1,
      height: 1,
      margin: 0
    }
  }), React.createElement('span', {
    'aria-hidden': true,
    style: {
      width: 46,
      height: 28,
      flex: 'none',
      borderRadius: 999,
      position: 'relative',
      boxSizing: 'border-box',
      background: on ? 'var(--brand-mauve)' : 'var(--mauve-300)',
      boxShadow: focus ? 'var(--shadow-focus)' : 'none',
      transition: 'background var(--dur-base) var(--ease-soft)'
    }
  }, React.createElement('span', {
    style: {
      position: 'absolute',
      top: 3,
      left: on ? 21 : 3,
      width: 22,
      height: 22,
      borderRadius: '50%',
      background: 'var(--white)',
      boxShadow: '0 1px 3px rgba(0,0,0,.2)',
      transition: 'left var(--dur-base) var(--ease-soft)'
    }
  })), label ? React.createElement('span', {
    style: {
      font: '600 16px/1.4 var(--font-body)',
      color: 'var(--fg-1)'
    }
  }, label) : null);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function Tabs({
  tabs = [],
  value,
  defaultValue,
  onChange,
  variant = 'pill',
  style
}) {
  const items = tabs.map(t => typeof t === 'string' ? {
    value: t,
    label: t
  } : t);
  const [inner, setInner] = React.useState(defaultValue ?? (items[0] && items[0].value));
  const cur = value !== undefined ? value : inner;
  const set = v => {
    if (value === undefined) setInner(v);
    onChange && onChange(v);
  };
  const pill = variant === 'pill';
  return React.createElement('div', {
    role: 'tablist',
    style: pill ? {
      display: 'inline-flex',
      gap: 4,
      padding: 4,
      borderRadius: 'var(--radius-pill)',
      background: 'var(--white)',
      ...style
    } : {
      display: 'flex',
      gap: 28,
      borderBottom: '1px solid var(--border-subtle)',
      ...style
    }
  }, items.map(it => {
    const on = it.value === cur;
    return React.createElement('button', {
      key: it.value,
      role: 'tab',
      type: 'button',
      'aria-selected': on,
      onClick: () => set(it.value),
      style: pill ? {
        height: 38,
        padding: '0 18px',
        border: 0,
        borderRadius: 'var(--radius-pill)',
        cursor: 'pointer',
        background: on ? 'var(--brand-lavande)' : 'transparent',
        color: on ? 'var(--mauve-900)' : 'var(--mauve-700)',
        boxShadow: on ? 'none' : 'none',
        font: '700 15px/1 var(--font-body)',
        transition: 'background var(--dur-base) var(--ease-soft), color var(--dur-base) var(--ease-soft)'
      } : {
        padding: '12px 0',
        border: 0,
        background: 'transparent',
        cursor: 'pointer',
        marginBottom: -1,
        borderBottom: '2px solid ' + (on ? 'var(--black)' : 'transparent'),
        color: on ? 'var(--mauve-900)' : 'var(--mauve-700)',
        font: (on ? 700 : 600) + ' 16px/1 var(--font-body)'
      }
    }, it.label);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Bilan.jsx
try { (() => {
const {
  Button,
  Accordion,
  Icon
} = window.AurLiaVetNurseDesignSystem_bbc17b;
const ETAPES = [{
  img: 'bilan-etape-rdv-visio.jpg',
  t: 'Le rendez-vous (30/45 min)',
  p: "On échange sur le mode de vie de ton chien ou chat, sa santé, ses antécédents, son alimentation actuelle et tes objectifs.\nJe suis entièrement disponible, aucun calcul en direct."
}, {
  img: 'bilan-etape-analyse.jpg',
  t: "L'analyse : le gros du travail",
  p: "Je calcule les besoins réels de ton chien ou chat et je les compare à ce que tu lui donnes.\nSi ça matche → ration exacte.\nSi ça ne matche pas → je fais toutes les recherches pour toi."
}, {
  img: 'bilan-etape-ecrit.jpg',
  t: 'Le bilan écrit : 3 volets',
  p: "Tu reçois un document complet par mail : résumé du rendez-vous, calculs, et recommandations personnalisées (ration, quantités, ajustements).\nLe résultat est envoyé entre 3 à 5 jours ouvrés.\nSi tu as choisi le bilan + suivi, je reste disponible jusqu'au rendez vous de suivi un mois après."
}];
const COLS = ['Appel Gratuit', 'Bilan', 'Bilan + Suivi', 'Reco Express', 'Suivi'];
const ROWS = [['Objectifs', ['Définir si je peux vous aider, et comment.', 'Analyse complète', 'Analyse complète + ajustements', "Analyse rapide de l'alimentation actuelle", 'Ajuster la ration / répondre aux questions']], ['Durée', ['15 min', '45 min', '45 + 15 min', '', '15 min']], ['Mode', [['phone'], ['video', 'house'], ['video', 'house'], ['notebook-pen'], ['video']]], ['Documents personnalisés', [0, 1, 1, 1, 1]], ['Suivi', [0, 0, 1, 0, 0]], ['Tarifs', ['GRATUIT', '60 €', '80 €', '25 €', '40 €']]];
const TEMOINS = [['Julie, propriétaire de Rocky', '"Un grand merci à Aurélia pour son accompagnement personnalisé ! Grâce à son bilan nutritionnel, j\'ai enfin compris comment équilibrer l\'alimentation de mon chien Rocky. On a adapté ses rations et depuis, il est en pleine forme et même son poids est parfait !"'], ["Clara, propriétaire d'Uma", '"J\'ai fait un bilan nutritionnel pour Uma à la suite d\'une sensibilité digestive. Aurélia a su me rassurer et a répondu à toutes mes questions. Uma n\'a plus de douleurs digestives grâce à sa nouvelle alimentation, c\'est un soulagement énorme."'], ['Cécile, propriétaire de Sira', '"J\'ai consulté Aurélia pour la nutrition de Sira qui présentait des soucis de locomotion. Après une analyse concrète, il s\'avérait que ses croquettes manquaient de protéines. Depuis le changement d\'alimentation, son état général s\'est nettement amélioré. Un véritable soulagement pour un chien sportif !"']];
const NA = /*#__PURE__*/React.createElement("em", {
  style: {
    color: 'var(--fg-3)'
  }
}, "R\xE9ponse \xE0 reprendre du site (non relev\xE9e).");
const FAQ = [{
  question: "Le bilan en ligne, c'est aussi bien qu'en présentiel ?",
  answer: "Oui. Le bilan se déroule en visio partout en France (depuis la Suisse, la Belgique ou ailleurs !). Le rendez-vous de 30/45 minutes est suivi d'une analyse complète, et tu reçois un document détaillé par mail, actionnable dès réception. La distance ne change rien à la rigueur du travail."
}, {
  question: "Quel est le tarif d'un bilan nutrition pour plusieurs animaux ?",
  answer: NA
}, {
  question: 'Et si mon animal a des besoins spécifiques ?',
  answer: "C'est souvent dans ces situations que le bilan est le plus utile. Je travaille en lien avec ton vétérinaire traitant et je prends en compte les analyses existantes pour adapter mes recommandations. Je ne pose pas de diagnostic, mais je peux ajuster l'alimentation en fonction de la réalité médicale de ton animal."
}, {
  question: 'Mon animal mange des croquettes du commerce le bilan est quand même utile ?',
  answer: NA
}, {
  question: 'Combien de temps dure le bilan et quand est-ce que je reçois les résultats ?',
  answer: "Le rendez-vous en visio dure 30/45 minutes. Après ça, je travaille sur l'analyse (calculs, comparaisons, recommandations). Tu reçois ton document complet par mail sous 5 jours ouvrés. Simple, sans surprise."
}, {
  question: 'Quelle différence entre un nutritionniste animalier et une ASV référente en nutrition ?',
  answer: "Le terme \"nutritionniste\" n'est pas réglementé en France ...  n'importe qui peut l'utiliser, y compris des commerciaux mandatés par une marque de petfood.\nEn tant qu'ASV diplômée d'État avec 13 ans d'expérience clinique, j'apporte une lecture vétérinaire réelle : je lis des analyses sanguines, des comptes rendus, et je travaille en lien avec ton vétérinaire traitant. Indépendante de toute marque et de tout laboratoire, la nutrition de ton chien ou de ton chat est pensée dans le contexte global de sa santé, pas dans celui d'une gamme à vendre."
}];
function Tarifs() {
  const cell = {
    padding: '14px 10px',
    textAlign: 'center',
    font: '400 14px/1.4 var(--font-body)',
    color: 'var(--mauve-800)'
  };
  const render = v => Array.isArray(v) ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      gap: 6,
      alignItems: 'center'
    }
  }, v.map((i, k) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, k ? 'ou' : null, /*#__PURE__*/React.createElement(Icon, {
    name: i,
    size: 20
  })))) : v === 1 ? /*#__PURE__*/React.createElement(Icon, {
    name: "circle-check",
    size: 24,
    color: "var(--brand-mauve)",
    style: {
      margin: '0 auto'
    }
  }) : v === 0 ? '' : v;
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'linear-gradient(var(--brand-mauve) 0 150px, var(--brand-lavande) 150px)',
      padding: '48px 24px 72px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1040,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      color: 'var(--white)',
      marginBottom: 28
    }
  }, "Ce tableau vous aide \xE0 choisir la formule la plus adapt\xE9e \xE0 votre animal."), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowX: 'auto'
    }
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      minWidth: 720,
      borderCollapse: 'collapse'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    style: {
      background: 'var(--brand-creme)'
    }
  }, ['Caractéristiques', ...COLS].map(c => /*#__PURE__*/React.createElement("th", {
    key: c,
    style: {
      ...cell,
      padding: '20px 10px',
      font: '700 16px/1.2 var(--font-body)'
    }
  }, c)))), /*#__PURE__*/React.createElement("tbody", null, ROWS.map(([lab, vals], r) => /*#__PURE__*/React.createElement("tr", {
    key: lab,
    style: {
      background: r % 2 ? 'var(--brand-creme)' : 'var(--brand-lavande)'
    }
  }, /*#__PURE__*/React.createElement("td", {
    style: {
      ...cell,
      color: 'var(--fg-3)'
    }
  }, lab), vals.map((v, i) => /*#__PURE__*/React.createElement("td", {
    key: i,
    style: {
      ...cell,
      fontWeight: lab === 'Tarifs' ? 700 : 400
    }
  }, render(v))))))))));
}
function BilanPage({
  notify
}) {
  const italic = {
    font: 'italic 400 15px/1.6 var(--font-body)',
    maxWidth: 640
  };
  const two = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: 48
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PhotoHero, {
    img: "bilan-hero-golden.jpg"
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      font: 'var(--type-h1)',
      color: 'var(--brand-lavande)'
    }
  }, "Bilan nutrition pour chien et chat en ligne"), /*#__PURE__*/React.createElement("p", {
    style: italic
  }, "Tu cherches un nutritionniste pour ton chien ou ton chat ?", /*#__PURE__*/React.createElement("br", null), "Je suis ASV (Auxiliaire sp\xE9cialis\xE9e v\xE9t\xE9rinaire) form\xE9e en nutrition, bas\xE9e \xE0 Thonon-les-Bains (Haute-Savoie), un profil param\xE9dical v\xE9t\xE9rinaire, form\xE9 au terrain, ind\xE9pendant de toute marque et de tout laboratoire."), /*#__PURE__*/React.createElement("p", {
    style: italic
  }, "Pas de gamme \xE0 te vendre, pas de commission derri\xE8re tes croquettes. Juste une analyse construite sur les besoins r\xE9els de ton animal, depuis n'importe o\xF9 en France et dans les pays francophones."), /*#__PURE__*/React.createElement(Button, {
    variant: "light",
    size: "sm",
    onClick: () => notify({
      tone: 'info',
      title: 'Appel découverte',
      text: 'Redirection vers la prise de rendez-vous.'
    })
  }, "Appel d\xE9couverte GRATUIT - Sans engagement")), /*#__PURE__*/React.createElement(Band, {
    bg: "var(--brand-lavande)"
  }, /*#__PURE__*/React.createElement("h3", null, "C'est quoi concr\xE8tement ?"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--type-small)',
      margin: '10px 0 48px'
    }
  }, "Le bilan se d\xE9roule en 3 \xE9tapes simples."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: 28
    }
  }, ETAPES.map(e => /*#__PURE__*/React.createElement("div", {
    key: e.t,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: PHOTOS + e.img,
    alt: "",
    style: {
      width: '100%',
      aspectRatio: '1 / 1',
      objectFit: 'cover',
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("h4", {
    style: {
      font: '600 16px/1.3 var(--font-display)'
    }
  }, e.t), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '400 14px/1.6 var(--font-body)',
      whiteSpace: 'pre-line'
    }
  }, e.p))))), /*#__PURE__*/React.createElement(Tarifs, null), /*#__PURE__*/React.createElement(Band, {
    bg: "var(--white)",
    width: 720
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      textAlign: 'center',
      marginBottom: 28
    }
  }, "Ce bilan est fait pour toi si \u2026"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--type-small)'
    }
  }, "Tu veux comprendre ce que tu donnes \xE0 ton chien ou ton chat.", /*#__PURE__*/React.createElement("br", null), "Tu es pr\xEAt(e) \xE0 remettre certaines habitudes en question.", /*#__PURE__*/React.createElement("br", null), "Tu cherches des conseils concrets, pas des dogmes.", /*#__PURE__*/React.createElement("br", null), "Tu as d\xE9j\xE0 test\xE9 plusieurs alimentations sans r\xE9sultat clair."), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '700 15px/1.6 var(--font-body)',
      color: 'var(--black)',
      marginTop: 8
    }
  }, "Ce bilan n'est pas fait pour toi si tu cherches une solution miracle en 24h ou une r\xE9ponse toute faite sans r\xE9flexion."), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "sm"
  }, "R\xE8glement des bilans nutritions"))), /*#__PURE__*/React.createElement(Band, {
    bg: "var(--brand-lavande)"
  }, /*#__PURE__*/React.createElement("div", {
    style: two
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("h3", null, "Ils ont fait le bilan, ils en parlent mieux que moi !"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'italic 400 14px/1.6 var(--font-body)'
    }
  }, "Tous les t\xE9moignages sont \xE0 retrouv\xE9 sur la page Instagram !")), /*#__PURE__*/React.createElement("div", null, TEMOINS.map(([n, q], i) => /*#__PURE__*/React.createElement("div", {
    key: n,
    style: {
      padding: '24px 0',
      borderTop: i ? '1px solid var(--mauve-300)' : 0
    }
  }, /*#__PURE__*/React.createElement("h4", {
    style: {
      font: '600 15px/1.3 var(--font-display)',
      marginBottom: 12
    }
  }, n, " \u2B50\u2B50\u2B50\u2B50\u2B50"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'italic 400 14px/1.6 var(--font-body)'
    }
  }, q)))))), /*#__PURE__*/React.createElement(Band, {
    bg: "var(--brand-creme)",
    pad: "64px 24px",
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      marginBottom: 20
    }
  }, "D\xE9couvrez ici un exemple de bilan nutrition complet."), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    iconLeft: "download"
  }, "T\xE9l\xE9charger")), /*#__PURE__*/React.createElement(Band, {
    bg: "var(--brand-poudre)"
  }, /*#__PURE__*/React.createElement("div", {
    style: two
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("h3", null, "Questions fr\xE9quentes avant bilan"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--type-small)'
    }
  }, "Tu te demande si ce bilan est vraiment fait pour ton animal ? Je r\xE9ponds \xE0 tes doutes les plus courants !")), /*#__PURE__*/React.createElement(Accordion, {
    items: FAQ,
    defaultOpen: 0
  }))), /*#__PURE__*/React.createElement(Band, {
    bg: "var(--white)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...two,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: PHOTOS + 'ebook-envers-gamelle.jpg',
    alt: "Smartphone affichant un ebook d'Aur\xE9lia Vetnurse",
    style: {
      width: '100%',
      maxWidth: 360,
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("h4", {
    style: {
      font: '600 18px/1.3 var(--font-display)'
    }
  }, "Pas encore pr\xEAt(e) pour un bilan complet ?"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--type-small)'
    }
  }, "Pas de probl\xE8me.", /*#__PURE__*/React.createElement("br", null), "Je propose aussi :", /*#__PURE__*/React.createElement("br", null), "Des ", /*#__PURE__*/React.createElement("b", null, "ebooks p\xE9dagogiques"), " pour mieux comprendre l'alimentation de ton chien ou chat, \xE0 ton rythme.", /*#__PURE__*/React.createElement("br", null), "Une ", /*#__PURE__*/React.createElement("b", null, "Reco Express"), " pour un avis professionnel rapide, sans engagement long."), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--type-small)'
    }
  }, "Et si un jour tu ressens le besoin d'aller plus loin, le bilan reste toujours disponible !"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: 12,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "sm"
  }, "D\xE9couvrir les Ebooks"), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "outline"
  }, "Formulaire Reco Express"))))));
}
Object.assign(window, {
  BilanPage
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Bilan.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Formations.jsx
try { (() => {
const {
  Button
} = window.AurLiaVetNurseDesignSystem_bbc17b;
const FORMATIONS = [{
  img: 'formation-nutrition-gamelle.jpg',
  bg: 'var(--brand-lavande)',
  h: 'Nutrition canine et féline',
  s: 'Comprendre et décrypter',
  meta: '💻 4h en visio · Professionnels 💰 130€',
  p: "Apprendre à lire une étiquette, comprendre les besoins réels de l'animal, répondre aux questions de tes clients avec nuance et confiance.",
  date: 'PROCHAINE DATE : Dimanche 31 mai de 14h00 à 18h00',
  cta: 'Découvrir la formation nutrition'
}, {
  img: 'offre-premiers-secours.png',
  bg: 'var(--white)',
  h: 'Primo sauveteur canin et félin',
  s: 'Premiers secours professionnels',
  meta: '👩🏼 8h en présentiel · Professionnels 💰 150€',
  p: "Savoir reconnaître un signe anormal, adopter les bons réflexes et passer le relais au vétérinaire au bon moment",
  date: "PROCHAINE DATE : Dimanche 5 avril au Lazy Store à Allinges (74)\nDimanche 7 juin chez Pat'à Chien à Messery (74)",
  cta: 'Découvrir la formation premiers secours'
}];
function FormationsPage({
  subscribe
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PhotoHero, {
    img: "formations-hero-neige.jpg",
    minHeight: "560px"
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      font: 'var(--type-h1)',
      color: 'var(--brand-lavande)'
    }
  }, "Formations professionnelles en nutrition canine et f\xE9line et premiers secours animaux"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--type-small)'
    }
  }, "Tu travailles aupr\xE8s d'animaux. Tu veux conseiller juste, r\xE9agir vite, exercer avec s\xE9rieux.")), FORMATIONS.map((f, i) => /*#__PURE__*/React.createElement("section", {
    key: f.h,
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
      background: f.bg
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: PHOTOS + f.img,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      minHeight: 480,
      objectFit: 'cover',
      display: 'block',
      order: i % 2
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '72px 48px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      gap: 14,
      maxWidth: 540
    }
  }, /*#__PURE__*/React.createElement("h2", null, f.h), /*#__PURE__*/React.createElement("h4", {
    style: {
      font: '400 20px/1.3 var(--font-display)',
      color: 'var(--fg-brand)'
    }
  }, f.s), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '600 15px/1.5 var(--font-body)',
      color: 'var(--black)'
    }
  }, f.meta), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--type-small)'
    }
  }, f.p), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '700 14px/1.6 var(--font-body)',
      color: 'var(--black)',
      whiteSpace: 'pre-line'
    }
  }, f.date), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "sm"
  }, f.cta))))), /*#__PURE__*/React.createElement(NewsletterBand, {
    onSubscribe: subscribe
  }));
}
Object.assign(window, {
  FormationsPage
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Formations.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Home.jsx
try { (() => {
const {
  Button,
  Input,
  Checkbox
} = window.AurLiaVetNurseDesignSystem_bbc17b;
const OFFRES = [{
  img: 'offre-bilan.jpg',
  to: 'bilan',
  t: '🐾 Bilan nutritionnel personnalisé pour chiens et chats',
  p: "Un accompagnement personnalisé, en ligne. Calculs réels, recommandations concrètes, adaptées à ton animal. Une alternative sérieuse au nutritionniste animalier, avec l'expertise clinique en plus."
}, {
  img: 'offre-formation-nutrition.jpg',
  to: 'formations',
  t: '📚 Formation nutrition canine et féline',
  p: "6h en visio pour arrêter de naviguer à vue face aux questions de tes clients sur l'alimentation. Lire une étiquette pour de vrai, comprendre les besoins réels d'un chien ou d'un chat, répondre avec nuance sans sortir de ton rôle. Une formation concrète, indépendante de toute marque et de tout laboratoire."
}, {
  img: 'offre-premiers-secours.png',
  to: 'formations',
  t: '🚨 Formation premiers secours canin et félin',
  p: "8h en présentiel en Haute-Savoie (74), à deux pas de la Suisse. Les bons gestes, dans le bon ordre, quand chaque seconde compte. Reconnaître les signes qui doivent alerter, savoir quoi faire — et surtout ne pas faire — avant d'appeler le vétérinaire. Parce que l'animal est sous ta responsabilité, autant être prêt."
}];
function HomePage({
  go,
  notify,
  subscribe
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PhotoHero, {
    img: "hero-museau-chien.jpg"
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      font: 'var(--type-h1)',
      color: 'var(--brand-lavande)'
    }
  }, "Bilan nutritionnel, formation nutrition et premiers secours pour chiens et chats"), /*#__PURE__*/React.createElement("h3", {
    style: {
      color: 'var(--brand-lavande)'
    }
  }, "Aur\xE9lia Vetnurse, ASV en Haute-Savoie"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--type-small)',
      maxWidth: 560
    }
  }, "Assistante v\xE9t\xE9rinaire form\xE9e en nutrition, Je simplifie le langage v\xE9t\xE9rinaire pour vous offrir des conseils clairs et adapt\xE9s."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      alignItems: 'center',
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "light",
    size: "sm",
    onClick: () => go('bilan')
  }, "Je suis propri\xE9taire d'un chien ou d'un chat"), /*#__PURE__*/React.createElement(Button, {
    variant: "outline-light",
    size: "sm",
    onClick: () => go('formations')
  }, "Je suis un professionnel du milieu animalier"))), /*#__PURE__*/React.createElement("section", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
      background: 'var(--brand-lavande)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: PHOTOS + 'aurelia-chiens-neige.jpg',
    alt: "Aur\xE9lia Vetnurse avec ses deux chiens dans la neige",
    style: {
      width: '100%',
      height: '100%',
      minHeight: 520,
      objectFit: 'cover',
      objectPosition: '45% center',
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '80px 48px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      gap: 16,
      maxWidth: 520
    }
  }, /*#__PURE__*/React.createElement("h3", null, "13 ans au plus pr\xE8s des animaux et des humains qui veulent bien faire."), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--type-small)'
    }
  }, "Mon parcours s'est construit entre la clinique v\xE9t\xE9rinaire, l'urgence t\xE9l\xE9phonique et le conseil terrain.", /*#__PURE__*/React.createElement("br", null), "Aujourd'hui, je mets cette exp\xE9rience au service d'une approche ind\xE9pendante, scientifique et accessible, en nutrition, en pr\xE9vention, et en premiers secours.", /*#__PURE__*/React.createElement("br", null), "Bas\xE9e \xE0 Thonon-les-Bains en Haute-Savoie, \xE0 deux pas de la Suisse romande, j'interviens partout en ligne, et en pr\xE9sentiel en Haute-Savoie."), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    onClick: () => go('apropos')
  }, "D\xE9couvrez mon parcours")))), /*#__PURE__*/React.createElement(Band, {
    bg: "var(--brand-creme)"
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      marginBottom: 48
    }
  }, "Ce que je fais pour vous :"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: 32
    }
  }, OFFRES.map(o => /*#__PURE__*/React.createElement("a", {
    key: o.t,
    href: "#",
    onClick: e => {
      e.preventDefault();
      go(o.to);
    },
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      textDecoration: 'none',
      color: 'var(--fg-2)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: PHOTOS + o.img,
    alt: "",
    style: {
      width: '100%',
      aspectRatio: '1 / 1',
      objectFit: 'cover',
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("h4", {
    style: {
      font: '600 17px/1.3 var(--font-display)',
      color: 'var(--black)'
    }
  }, o.t), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '400 14px/1.6 var(--font-body)'
    }
  }, o.p))))), /*#__PURE__*/React.createElement(NewsletterBand, {
    onSubscribe: subscribe
  }), /*#__PURE__*/React.createElement(Band, {
    bg: "var(--white)",
    width: 720
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      marginBottom: 32
    }
  }, "Un projet, une question, une formation \xE0 organiser ?"), /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      notify({
        tone: 'success',
        title: 'Message envoyé',
        text: 'Merci ! Je te réponds rapidement.'
      });
    },
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Votre nom"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Adresse e-mail",
    required: true,
    type: "email"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "T\xE9l\xE9phone"
  })), /*#__PURE__*/React.createElement(Input, {
    label: "Votre message",
    required: true,
    multiline: true,
    rows: 4
  }), /*#__PURE__*/React.createElement(Checkbox, {
    label: /*#__PURE__*/React.createElement("span", {
      style: {
        font: '400 13px/1.5 var(--font-body)'
      }
    }, "Je souhaite recevoir r\xE9guli\xE8rement la newsletter par e-mail. Je peux me d\xE9sinscrire \xE0 tout moment.")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    type: "submit",
    size: "sm",
    variant: "brand"
  }, "Envoyer")))));
}
Object.assign(window, {
  HomePage
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Shell.jsx
try { (() => {
const {
  Button,
  IconButton,
  Icon
} = window.AurLiaVetNurseDesignSystem_bbc17b;
const P = '../../assets/photos/';
const NAV = [{
  k: 'home',
  l: 'Accueil'
}, {
  k: 'bilan',
  l: 'Bilan nutrition'
}, {
  k: 'formations',
  l: 'Formations',
  sub: ['Premiers secours canin et félin', 'Nutrition canine et féline']
}, {
  k: 'pro',
  l: 'Accompagnement professionnel'
}, {
  k: 'apropos',
  l: 'À Propos',
  sub: ['Archives À Hauteur de Truffe']
}];
function Header({
  page,
  go
}) {
  const [open, setOpen] = React.useState(null);
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 30,
      background: 'var(--brand-mauve)',
      color: 'var(--white)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: '0 auto',
      padding: '0 24px',
      height: 72,
      display: 'flex',
      alignItems: 'center',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      go('home');
    },
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      textDecoration: 'none',
      color: 'var(--white)',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo/logo-aurelia-vetnurse-mark-light.svg",
    alt: "",
    style: {
      height: 48
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '400 16px/1 var(--font-display)'
    }
  }, "Aur\xE9lia Vetnurse")), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 28,
      margin: '0 auto',
      alignItems: 'center'
    }
  }, NAV.map(n => /*#__PURE__*/React.createElement("div", {
    key: n.k,
    style: {
      position: 'relative'
    },
    onMouseEnter: () => setOpen(n.sub ? n.k : null),
    onMouseLeave: () => setOpen(null)
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      go(n.k);
    },
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      padding: '26px 0',
      textDecoration: 'none',
      color: 'var(--white)',
      font: '400 14px/1 var(--font-body)',
      whiteSpace: 'nowrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      borderBottom: page === n.k ? '1px solid var(--white)' : '1px solid transparent',
      paddingBottom: 4
    }
  }, n.l), n.sub ? /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-down",
    size: 14
  }) : null), n.sub && open === n.k ? /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '100%',
      left: -16,
      minWidth: 240,
      background: 'var(--brand-lavande)',
      padding: '8px 0',
      boxShadow: 'var(--shadow-float)'
    }
  }, n.sub.map(s => /*#__PURE__*/React.createElement("a", {
    key: s,
    href: "#",
    onClick: e => {
      e.preventDefault();
      setOpen(null);
      go(n.k);
    },
    style: {
      display: 'block',
      padding: '10px 16px',
      color: 'var(--black)',
      textDecoration: 'none',
      font: '400 14px/1.3 var(--font-body)'
    }
  }, s))) : null))), /*#__PURE__*/React.createElement(IconButton, {
    icon: "instagram",
    label: "Instagram",
    size: "sm",
    style: {
      color: 'var(--white)'
    }
  })));
}
function PhotoHero({
  img,
  children,
  minHeight = 'calc(100vh - 72px)'
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      minHeight,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      background: 'linear-gradient(var(--overlay-photo), var(--overlay-photo)), url(' + P + img + ') center/cover',
      color: 'var(--brand-lavande)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 820,
      padding: '96px 24px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 18
    }
  }, children), /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-down",
    size: 22,
    color: "var(--brand-lavande)",
    style: {
      position: 'absolute',
      bottom: 18,
      left: '50%',
      marginLeft: -11
    }
  }));
}
function Band({
  bg = 'var(--white)',
  color,
  children,
  pad = '88px 24px',
  width = 1040,
  style
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: bg,
      color,
      padding: pad,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: width,
      margin: '0 auto'
    }
  }, children));
}
function NewsletterBand({
  onSubscribe
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'linear-gradient(var(--overlay-mauve), var(--overlay-mauve)), url(' + P + 'newsletter.jpg) center/cover',
      backgroundColor: 'var(--brand-mauve)',
      color: 'var(--white)',
      padding: '120px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 820,
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: 40,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      color: 'var(--white)'
    }
  }, "Inscris-toi maintenant et rejoins notre communaut\xE9 de passionn\xE9s !"), /*#__PURE__*/React.createElement("h3", {
    style: {
      color: 'var(--white)',
      fontStyle: 'italic',
      fontWeight: 400
    }
  }, "\"\xC0 hauteur de truffe\" \uD83D\uDC3E")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      font: 'var(--type-small)'
    }
  }, /*#__PURE__*/React.createElement("p", null, "Une newsletter mensuelle claire, sans jargon, sans culpabilisation."), /*#__PURE__*/React.createElement("p", null, "10 minutes de lecture. Un cadeau de bienvenue pour les nouveaux inscrits \uD83C\uDF81"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: 12,
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "white",
    size: "sm",
    onClick: onSubscribe
  }, "Je m'inscris"), /*#__PURE__*/React.createElement(Button, {
    variant: "outline-light",
    size: "sm"
  }, "Lire les anciennes \xE9ditions")))));
}
function Footer() {
  const l = {
    color: 'var(--black)',
    font: '400 13px/1 var(--font-body)'
  };
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--brand-lavande)',
      padding: '40px 24px',
      borderTop: '1px solid var(--mauve-200)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1040,
      margin: '0 auto',
      display: 'flex',
      gap: 16,
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: l
  }, "Mentions l\xE9gales"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: l
  }, "Politique de confidentialit\xE9"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: l
  }, "Param\xE8tres des cookies")));
}
Object.assign(window, {
  Header,
  PhotoHero,
  Band,
  NewsletterBand,
  Footer,
  PHOTOS: P
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Shell.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.ICON_NAMES = __ds_scope.ICON_NAMES;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Accordion = __ds_scope.Accordion;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Field = __ds_scope.Field;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

})();

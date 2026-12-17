/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ 404
() {


;// external ["wp","blocks"]
const external_wp_blocks_namespaceObject = window["wp"]["blocks"];
;// external "React"
const external_React_namespaceObject = window["React"];
;// external ["wp","i18n"]
const external_wp_i18n_namespaceObject = window["wp"]["i18n"];
;// external ["wp","element"]
const external_wp_element_namespaceObject = window["wp"]["element"];
;// external ["wp","data"]
const external_wp_data_namespaceObject = window["wp"]["data"];
;// external ["wp","blockEditor"]
const external_wp_blockEditor_namespaceObject = window["wp"]["blockEditor"];
;// external ["wp","components"]
const external_wp_components_namespaceObject = window["wp"]["components"];
;// ./src/icons.js

/**
 * Milepost icon set: SVG shapes from @wordpress/icons 21.1.0 (GPL-2.0-or-later).
 * Copied into the plugin so saved block markup never changes when that package updates.
 * Generated file: keep keys stable, they are stored in post content.
 */

const DEFAULT_ICON = 'map-marker';
const ICONS = {
  'map-marker': {
    label: (0,external_wp_i18n_namespaceObject.__)('Map marker', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",
      fill: "currentColor",
      stroke: "none"
    }))
  },
  'pin': {
    label: (0,external_wp_i18n_namespaceObject.__)('Pin', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"
    }))
  },
  'star-filled': {
    label: (0,external_wp_i18n_namespaceObject.__)('Star', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",
      fill: "currentColor"
    }))
  },
  'star-empty': {
    label: (0,external_wp_i18n_namespaceObject.__)('Star outline', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"
    }))
  },
  'flag': {
    label: (0,external_wp_i18n_namespaceObject.__)('Flag', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M6.75 19.25V4.75M6.75 5.75H17.25L15.25 9.25L17.25 12.75H6.75",
      strokeLinejoin: "round"
    }))
  },
  'trophy': {
    label: (0,external_wp_i18n_namespaceObject.__)('Trophy', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M8.25 4.75H15.75V10C15.75 12.0711 14.0711 13.75 12 13.75C9.92893 13.75 8.25 12.0711 8.25 10V4.75Z",
      strokeLinejoin: "round"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M8.25 6.75H5.75V8C5.75 9.51878 6.98122 10.75 8.5 10.75M15.75 6.75H18.25V8C18.25 9.51878 17.0188 10.75 15.5 10.75M12 13.75V16.75M8.75 19.25H15.25M9.5 19.25V16.75H14.5V19.25"
    }))
  },
  'medal': {
    label: (0,external_wp_i18n_namespaceObject.__)('Medal', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M8.25 4.75L10.5 10.5M15.75 4.75L13.5 10.5"
    }), (0,external_React_namespaceObject.createElement)("circle", {
      cx: "12",
      cy: "14.75",
      r: "4.5"
    }), (0,external_React_namespaceObject.createElement)("circle", {
      cx: "12",
      cy: "14.75",
      r: "1.5",
      fill: "currentColor",
      stroke: "none"
    }))
  },
  'rocket': {
    label: (0,external_wp_i18n_namespaceObject.__)('Rocket', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M12 4.25C14.5 6 15.5 8.75 15.5 11.5V15.25H8.5V11.5C8.5 8.75 9.5 6 12 4.25Z",
      strokeLinejoin: "round"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M8.5 11.75L6.25 13.75V17L8.5 15.25M15.5 11.75L17.75 13.75V17L15.5 15.25M10.5 17.25L12 19.75L13.5 17.25",
      strokeLinejoin: "round"
    }), (0,external_React_namespaceObject.createElement)("circle", {
      cx: "12",
      cy: "9.75",
      r: "1.25"
    }))
  },
  'heart': {
    label: (0,external_wp_i18n_namespaceObject.__)('Heart', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M12 18.5C12 18.5 4.75 14.25 4.75 9.25C4.75 7.17893 6.42893 5.5 8.5 5.5C9.95 5.5 11.25 6.3 12 7.5C12.75 6.3 14.05 5.5 15.5 5.5C17.5711 5.5 19.25 7.17893 19.25 9.25C19.25 14.25 12 18.5 12 18.5Z",
      strokeLinejoin: "round"
    }))
  },
  'cake': {
    label: (0,external_wp_i18n_namespaceObject.__)('Cake', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M5.25 19.25H18.75M6 19.25V13C6 12.3096 6.55964 11.75 7.25 11.75H16.75C17.4404 11.75 18 12.3096 18 13V19.25M6 15.25C7.5 15.25 7.5 16.25 9 16.25C10.5 16.25 10.5 15.25 12 15.25C13.5 15.25 13.5 16.25 15 16.25C16.5 16.25 16.5 15.25 18 15.25M12 11.75V8.75"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M12 7.25C12.8 7.25 13.25 6.6 13.25 5.9C13.25 5.1 12 4.25 12 4.25C12 4.25 10.75 5.1 10.75 5.9C10.75 6.6 11.2 7.25 12 7.25Z",
      strokeLinejoin: "round"
    }))
  },
  'target': {
    label: (0,external_wp_i18n_namespaceObject.__)('Target', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("circle", {
      cx: "12",
      cy: "12",
      r: "7.25"
    }), (0,external_React_namespaceObject.createElement)("circle", {
      cx: "12",
      cy: "12",
      r: "4.25"
    }), (0,external_React_namespaceObject.createElement)("circle", {
      cx: "12",
      cy: "12",
      r: "1.25",
      fill: "currentColor",
      stroke: "none"
    }))
  },
  'bolt': {
    label: (0,external_wp_i18n_namespaceObject.__)('Lightning', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M13.25 4.75L6.75 13.25H12L10.75 19.25L17.25 10.75H12L13.25 4.75Z",
      strokeLinejoin: "round"
    }))
  },
  'sparkles': {
    label: (0,external_wp_i18n_namespaceObject.__)('Sparkles', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M10 4.75L11.25 9.25L15.75 10.5L11.25 11.75L10 16.25L8.75 11.75L4.25 10.5L8.75 9.25L10 4.75Z",
      strokeLinejoin: "round"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M17 13.75L17.6 15.65L19.5 16.25L17.6 16.85L17 18.75L16.4 16.85L14.5 16.25L16.4 15.65L17 13.75Z",
      strokeLinejoin: "round"
    }))
  },
  'briefcase': {
    label: (0,external_wp_i18n_namespaceObject.__)('Briefcase', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M4.75 9C4.75 8.30964 5.30964 7.75 6 7.75H18C18.6904 7.75 19.25 8.30964 19.25 9V17.5C19.25 18.1904 18.6904 18.75 18 18.75H6C5.30964 18.75 4.75 18.1904 4.75 17.5V9Z"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M9.25 7.75V6C9.25 5.30964 9.80964 4.75 10.5 4.75H13.5C14.1904 4.75 14.75 5.30964 14.75 6V7.75M4.75 12.75H19.25M11 12.75V14.25H13V12.75"
    }))
  },
  'building': {
    label: (0,external_wp_i18n_namespaceObject.__)('Building', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M6.75 19.25V5.75C6.75 5.19772 7.19772 4.75 7.75 4.75H16.25C16.8023 4.75 17.25 5.19772 17.25 5.75V19.25M4.75 19.25H19.25M9.75 8H10.75M13.25 8H14.25M9.75 11.25H10.75M13.25 11.25H14.25M9.75 14.5H10.75M13.25 14.5H14.25M10.75 19.25V17H13.25V19.25"
    }))
  },
  'graduation-cap': {
    label: (0,external_wp_i18n_namespaceObject.__)('Graduation cap', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M12 5.25L3.75 9.25L12 13.25L20.25 9.25L12 5.25Z",
      strokeLinejoin: "round"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M7 11V15.25C7 15.25 8.75 17.25 12 17.25C15.25 17.25 17 15.25 17 15.25V11M20.25 9.25V14"
    }))
  },
  'book': {
    label: (0,external_wp_i18n_namespaceObject.__)('Book', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M12 7.25C10.5 5.9 8.5 5.25 4.75 5.25V17.25C8.5 17.25 10.5 17.9 12 19.25M12 7.25C13.5 5.9 15.5 5.25 19.25 5.25V17.25C15.5 17.25 13.5 17.9 12 19.25M12 7.25V19.25",
      strokeLinejoin: "round"
    }))
  },
  'map': {
    label: (0,external_wp_i18n_namespaceObject.__)('Map', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M9.25 5.25L4.75 7V18.75L9.25 17L14.75 18.75L19.25 17V5.25L14.75 7L9.25 5.25ZM9.25 5.25V17M14.75 7V18.75",
      strokeLinejoin: "round"
    }))
  },
  'camera': {
    label: (0,external_wp_i18n_namespaceObject.__)('Camera', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M4.75 8.75C4.75 8.05964 5.30964 7.5 6 7.5H8.25L9.5 5.5H14.5L15.75 7.5H18C18.6904 7.5 19.25 8.05964 19.25 8.75V17C19.25 17.6904 18.6904 18.25 18 18.25H6C5.30964 18.25 4.75 17.6904 4.75 17V8.75Z",
      strokeLinejoin: "round"
    }), (0,external_React_namespaceObject.createElement)("circle", {
      cx: "12",
      cy: "12.75",
      r: "3"
    }))
  },
  'coffee': {
    label: (0,external_wp_i18n_namespaceObject.__)('Coffee', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M5.75 9.75H15.25V14C15.25 16.3472 13.3472 18.25 11 18.25H10C7.65279 18.25 5.75 16.3472 5.75 14V9.75ZM15.25 11H16.5C17.4665 11 18.25 11.7835 18.25 12.75C18.25 13.7165 17.4665 14.5 16.5 14.5H15M8.5 4.75V7M11 4.75V7M13.5 4.75V7"
    }))
  },
  'leaf': {
    label: (0,external_wp_i18n_namespaceObject.__)('Leaf', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M5.75 18.25C5.75 18.25 5 11.5 9.25 8.25C13 5.4 18.25 5.75 18.25 5.75C18.25 5.75 18.75 11.5 15.25 15C11.75 18.5 5.75 18.25 5.75 18.25ZM5.75 18.25L12.5 11.5",
      strokeLinejoin: "round"
    }))
  },
  'calendar': {
    label: (0,external_wp_i18n_namespaceObject.__)('Calendar', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",
      fill: "currentColor"
    }))
  },
  'scheduled': {
    label: (0,external_wp_i18n_namespaceObject.__)('Scheduled', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",
      strokeLinejoin: "round"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M9.5 12.25H12.25V8"
    }))
  },
  'time': {
    label: (0,external_wp_i18n_namespaceObject.__)('Clock', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",
      strokeLinejoin: "round"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M15 15L11.75 12.25V8"
    }))
  },
  'check': {
    label: (0,external_wp_i18n_namespaceObject.__)('Check', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M7 12L10 15L17 8"
    }))
  },
  'published': {
    label: (0,external_wp_i18n_namespaceObject.__)('Published', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",
      strokeLinejoin: "round"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M9 12L11 14L15 10"
    }))
  },
  'plus-circle': {
    label: (0,external_wp_i18n_namespaceObject.__)('Plus', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",
      strokeLinejoin: "round"
    }))
  },
  'home': {
    label: (0,external_wp_i18n_namespaceObject.__)('Home', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"
    }))
  },
  'institution': {
    label: (0,external_wp_i18n_namespaceObject.__)('Institution', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M19.75 19.25H4.25M7 10.5V17M12 10.5V17M17 10.5V17M19.75 8.25H4.25L12 4.75L19.75 8.25Z"
    }))
  },
  'people': {
    label: (0,external_wp_i18n_namespaceObject.__)('People', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"
    }))
  },
  'globe': {
    label: (0,external_wp_i18n_namespaceObject.__)('Globe', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",
      strokeLinejoin: "round"
    }))
  },
  'megaphone': {
    label: (0,external_wp_i18n_namespaceObject.__)('Megaphone', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M13.4999 14.0178C13.4903 15.6665 12.1509 17 10.5 17C8.84315 17 7.5 15.6569 7.5 14C7.5 13.6412 7.56297 13.2972 7.67847 12.9783M7.67847 12.9783L13.4999 14.0178L19 15V7L5 10V12.5L7.67847 12.9783Z"
    }))
  },
  'gift': {
    label: (0,external_wp_i18n_namespaceObject.__)('Gift', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V10C19.25 9.30964 18.6904 8.75 18 8.75H12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V10C4.75 9.30964 5.30964 8.75 6 8.75H12M12 19.25V8.75M12 8.75V6.75M12 8.75H9.5C8.11929 8.75 7 7.85457 7 6.75C7 5.64543 8.11929 4.75 9.5 4.75C10.8807 4.75 12 5.64543 12 6.75M12 8.75H14.5C15.8807 8.75 17 7.85457 17 6.75C17 5.64543 15.8807 4.75 14.5 4.75C13.1193 4.75 12 5.64543 12 6.75"
    }))
  },
  'bell': {
    label: (0,external_wp_i18n_namespaceObject.__)('Bell', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",
      fill: "currentColor"
    }))
  },
  'tip': {
    label: (0,external_wp_i18n_namespaceObject.__)('Lightbulb', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M8 18.25L16 18.25M10 21.25H14M18 9C18 12.3137 15.3137 15 12 15C8.68629 15 6 12.3137 6 9C6 5.68629 8.68629 3 12 3C15.3137 3 18 5.68629 18 9Z"
    }))
  },
  'info': {
    label: (0,external_wp_i18n_namespaceObject.__)('Info', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",
      strokeLinejoin: "round"
    }))
  },
  'help': {
    label: (0,external_wp_i18n_namespaceObject.__)('Question', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",
      strokeLinejoin: "round"
    }))
  },
  'lifesaver': {
    label: (0,external_wp_i18n_namespaceObject.__)('Lifesaver', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M16.0659 6.51992L15.0052 8.28769L15.7123 8.9948L17.4801 7.93414L16.0659 6.51992Z",
      fill: "currentColor",
      stroke: "none"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M7.93414 17.4801L8.9948 15.7123L8.28769 15.0052L6.51992 16.0659L7.93414 17.4801Z",
      fill: "currentColor",
      stroke: "none"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M17.4801 16.0659L15.7123 15.0052L15.0052 15.7123L16.0659 17.4801L17.4801 16.0659Z",
      fill: "currentColor",
      stroke: "none"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M6.51992 7.93414L8.28769 8.9948L8.9948 8.28769L7.93414 6.51992L6.51992 7.93414Z",
      fill: "currentColor",
      stroke: "none"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99593 19.25 4.75 16.0041 4.75 12Z"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M7.75 12C7.75 9.65279 9.65279 7.75 12 7.75C14.3472 7.75 16.25 9.65279 16.25 12C16.25 14.3472 14.3472 16.25 12 16.25C9.65279 16.25 7.75 14.3472 7.75 12Z"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M16.0659 6.51992L15.0052 8.28769L15.7123 8.9948L17.4801 7.93414L16.0659 6.51992Z"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M7.93414 17.4801L8.9948 15.7123L8.28769 15.0052L6.51992 16.0659L7.93414 17.4801Z"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M17.4801 16.0659L15.7123 15.0052L15.0052 15.7123L16.0659 17.4801L17.4801 16.0659Z"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M6.51992 7.93414L8.28769 8.9948L8.9948 8.28769L7.93414 6.51992L6.51992 7.93414Z"
    }))
  },
  'shield': {
    label: (0,external_wp_i18n_namespaceObject.__)('Shield', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"
    }))
  },
  'lock': {
    label: (0,external_wp_i18n_namespaceObject.__)('Lock', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"
    }))
  },
  'unlock': {
    label: (0,external_wp_i18n_namespaceObject.__)('Unlock', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M14.75 10.75H16.25C16.5261 10.75 16.75 10.9739 16.75 11.25V17.25C16.75 17.5261 16.5261 17.75 16.25 17.75H7.75C7.47386 17.75 7.25 17.5261 7.25 17.25V11.25C7.25 10.9739 7.47386 10.75 7.75 10.75H14.75ZM14.75 10.75V7.5C14.75 5.98122 13.5188 4.75 12 4.75C10.4812 4.75 9.25 5.98122 9.25 7.5V7.7368"
    }))
  },
  'key': {
    label: (0,external_wp_i18n_namespaceObject.__)('Key', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"
    }))
  },
  'trending-up': {
    label: (0,external_wp_i18n_namespaceObject.__)('Trending up', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M3.5 15.5L9 10L13 14L19 8M14 8H19V13"
    }))
  },
  'chart-bar': {
    label: (0,external_wp_i18n_namespaceObject.__)('Bar chart', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M6.75 20V10M12 20V5M17.25 20V14"
    }))
  },
  'currency-dollar': {
    label: (0,external_wp_i18n_namespaceObject.__)('Dollar', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M14.5 10.25C14.5 9.5 13.6 8.5 12 8.5M12 8.5C8.88026 8.5 8.81164 12 12 12C15.1884 12 15.1197 15.5 12 15.5M12 8.5L12 7.5M9.5 13.75C9.5 14.5 10.4 15.5 12 15.5M12 15.5V16.5",
      strokeLinecap: "round"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",
      strokeLinecap: "round"
    }))
  },
  'currency-euro': {
    label: (0,external_wp_i18n_namespaceObject.__)('Euro', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",
      strokeLinecap: "round"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M7.5 11H11.5M7.5 13H10.5M14.469 9.51925C13.8361 8.88933 12.9635 8.5 12 8.5C10.067 8.5 8.5 10.067 8.5 12C8.5 13.933 10.067 15.5 12 15.5C12.9537 15.5 13.8182 15.1186 14.4495 14.5",
      strokeLinecap: "round"
    }))
  },
  'currency-pound': {
    label: (0,external_wp_i18n_namespaceObject.__)('Pound', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",
      strokeLinecap: "round"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M9.5 12H10.7021M10.7021 12H12.5M10.7021 12C10.7613 12.2133 10.8 12.4561 10.8 12.75C10.8 14 9.83333 15 9.25 15.25H14.5M10.7021 12C10.5095 11.306 10.1 10.923 10.1 10.1C10.1 8.6 11.5 8 12.1 8C12.6 8 13.5206 8 14.3 9.35",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }))
  },
  'payment': {
    label: (0,external_wp_i18n_namespaceObject.__)('Payment', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M4.25 10.25H20.25V11.75H4.25V10.25Z",
      fill: "currentColor"
    }))
  },
  'cart': {
    label: (0,external_wp_i18n_namespaceObject.__)('Cart', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M9 12.5L6.8 7L6 5H3.5M9 12.5L8.32692 14.1154C8.05247 14.7741 8.53642 15.5 9.25 15.5H17.5M9 12.5H14.8561C15.2482 12.5 15.6042 12.2708 15.7665 11.9138L17.6787 7.7069C17.8292 7.37585 17.5871 7 17.2235 7H6.8"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M8.5 19.25A0.75 0.75 0 1 0 8.5 17.75A0.75 0.75 0 0 0 8.5 19.25Z",
      fill: "currentColor"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M15.5 19.25A0.75 0.75 0 1 0 15.5 17.75A0.75 0.75 0 0 0 15.5 19.25Z",
      fill: "currentColor"
    }))
  },
  'store': {
    label: (0,external_wp_i18n_namespaceObject.__)('Store', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"
    }))
  },
  'shipping': {
    label: (0,external_wp_i18n_namespaceObject.__)('Shipping', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M14 15V8M14 15H14.6684M14 15H8.83159M14 8V6H5C4.44772 6 4 6.44772 4 7V15H5.66841M14 8L20 11V14C20 14.5523 19.5523 15 19 15H17.8316M17.8316 15C17.5507 14.4088 16.9481 14 16.25 14C15.5519 14 14.9493 14.4088 14.6684 15M17.8316 15C17.9396 15.2273 18 15.4816 18 15.75C18 16.7165 17.2165 17.5 16.25 17.5C15.2835 17.5 14.5 16.7165 14.5 15.75C14.5 15.4816 14.5604 15.2273 14.6684 15M14.6684 15H8.83159M8.83159 15C8.55073 14.4088 7.9481 14 7.25 14C6.5519 14 5.94927 14.4088 5.66841 15M8.83159 15C8.93958 15.2273 9 15.4816 9 15.75C9 16.7165 8.2165 17.5 7.25 17.5C6.2835 17.5 5.5 16.7165 5.5 15.75C5.5 15.4816 5.56042 15.2273 5.66841 15"
    }))
  },
  'send': {
    label: (0,external_wp_i18n_namespaceObject.__)('Send', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M4.75 13V18L19 12L4.75 6V11M4.75 13L7.5 12L4.75 11M4.75 13V11"
    }))
  },
  'envelope': {
    label: (0,external_wp_i18n_namespaceObject.__)('Envelope', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"
    }))
  },
  'comment': {
    label: (0,external_wp_i18n_namespaceObject.__)('Comment', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M18 5.5H6C5.30964 5.5 4.75 6.05964 4.75 6.75V16V18.4096C4.75 18.8725 5.32471 19.0869 5.62784 18.7371L8 16H18C18.6904 16 19.25 15.4404 19.25 14.75V6.75C19.25 6.05964 18.6904 5.5 18 5.5Z"
    }))
  },
  'quote': {
    label: (0,external_wp_i18n_namespaceObject.__)('Quote', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M10 11.25V6.75H4.75V11.25H10ZM10 11.25V16C10 17.5 9.5 19 6 19M19 11.25V6.75H13.75V11.25H19ZM19 11.25V16C19 17.5 18.5 19 15 19"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M10 6.75V11.25H4.75V6.75H10Z",
      fill: "currentColor",
      stroke: "none"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M19 6.75V11.25H13.75V6.75H19Z",
      fill: "currentColor",
      stroke: "none"
    }))
  },
  'pencil': {
    label: (0,external_wp_i18n_namespaceObject.__)('Pencil', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M5 19.25H12"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M10 15L7.5 15.5L8 13L16 5L18 7L10 15Z",
      fill: "currentColor"
    }))
  },
  'image': {
    label: (0,external_wp_i18n_namespaceObject.__)('Image', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"
    }))
  },
  'video': {
    label: (0,external_wp_i18n_namespaceObject.__)('Video', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M10 15L15 12L10 9V15Z",
      fill: "currentColor",
      stroke: "none"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V6Z"
    }))
  },
  'audio': {
    label: (0,external_wp_i18n_namespaceObject.__)('Audio', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M13.25 16.5C13.25 18.0188 12.0188 19.25 10.5 19.25C8.98122 19.25 7.75 18.0188 7.75 16.5C7.75 14.9812 8.98122 13.75 10.5 13.75C12.0188 13.75 13.25 14.9812 13.25 16.5Z",
      fill: "currentColor",
      stroke: "none"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M10.5 19.25C12.0188 19.25 13.25 18.0188 13.25 16.5C13.25 14.9812 12.0188 13.75 10.5 13.75C8.98122 13.75 7.75 14.9812 7.75 16.5C7.75 18.0188 8.98122 19.25 10.5 19.25ZM10.5 19.25C13.4867 19.25 13.75 16.5 13.75 15.1379V7.99998C13.75 4.9108 16.4 5.00254 18 5.00233"
    }))
  },
  'code': {
    label: (0,external_wp_i18n_namespaceObject.__)('Code', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",
      strokeLinejoin: "round"
    }))
  },
  'cog': {
    label: (0,external_wp_i18n_namespaceObject.__)('Settings', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M5.38646 8.95505C5.36302 8.99564 5.37092 9.04706 5.40547 9.07874L6.96476 10.509C7.08306 10.1089 7.24777 9.72864 7.45264 9.37456C7.66022 9.01579 7.90904 8.68387 8.19262 8.38527L6.17287 7.74956C6.12816 7.73549 6.07968 7.75436 6.05624 7.79495L5.38646 8.95505Z",
      fill: "currentColor",
      strokeLinejoin: "round"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M12.6698 19.25C12.7167 19.25 12.7573 19.2174 12.7674 19.1717L13.2265 17.106C12.833 17.2001 12.4223 17.25 12 17.25C11.5777 17.25 11.167 17.2001 10.7736 17.106L11.2326 19.1717C11.2428 19.2174 11.2834 19.25 11.3303 19.25L12.6698 19.25Z",
      fill: "currentColor",
      strokeLinejoin: "round"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M11.3303 4.75C11.2834 4.75 11.2428 4.78255 11.2326 4.82831L10.7736 6.89403C11.167 6.79986 11.5777 6.75 12 6.75C12.4223 6.75 12.833 6.79987 13.2265 6.89403L12.7674 4.82831C12.7573 4.78255 12.7167 4.75 12.6698 4.75L11.3303 4.75Z",
      fill: "currentColor",
      strokeLinejoin: "round"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M17.9438 7.79495C17.9204 7.75436 17.8719 7.73549 17.8272 7.74956L15.8074 8.38528C16.091 8.68388 16.3398 9.0158 16.5474 9.37457C16.7523 9.72865 16.917 10.1089 17.0353 10.509L18.5946 9.07874C18.6291 9.04706 18.637 8.99564 18.6136 8.95505L17.9438 7.79495Z",
      fill: "currentColor",
      strokeLinejoin: "round"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M6.05625 16.205C6.07968 16.2456 6.12816 16.2645 6.17287 16.2504L8.19262 15.6147C7.90904 15.3161 7.66022 14.9842 7.45264 14.6254C7.24777 14.2714 7.08307 13.8911 6.96476 13.491L5.40547 14.9213C5.37093 14.9529 5.36303 15.0044 5.38646 15.045L6.05625 16.205Z",
      fill: "currentColor",
      strokeLinejoin: "round"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M18.6136 15.0449C18.637 15.0044 18.6291 14.9529 18.5946 14.9213L17.0353 13.491C16.917 13.8911 16.7523 14.2713 16.5474 14.6254C16.3398 14.9842 16.091 15.3161 15.8074 15.6147L17.8272 16.2504C17.8719 16.2645 17.9204 16.2456 17.9438 16.205L18.6136 15.0449Z",
      fill: "currentColor",
      strokeLinejoin: "round"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M12 6.75C14.8995 6.75 17.25 9.10051 17.25 12C17.25 14.8995 14.8995 17.25 12 17.25C9.10051 17.25 6.75 14.8995 6.75 12C6.75 9.10051 9.10051 6.75 12 6.75Z"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M12 8C14.2091 8 16 9.79086 16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8Z"
    }))
  },
  'tool': {
    label: (0,external_wp_i18n_namespaceObject.__)('Tool', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"
    }))
  },
  'bug': {
    label: (0,external_wp_i18n_namespaceObject.__)('Bug', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M16.25 10.5V13.5M16.25 10.5H19M16.25 10.5C16.25 9.19911 15.6655 8.03474 14.7449 7.25515M16.25 13.5C16.25 15.8472 14.3472 17.75 12 17.75C9.65279 17.75 7.75 15.8472 7.75 13.5L7.75 10.5M7.75 10.5H5M7.75 10.5C7.75 9.19911 8.33447 8.03474 9.25515 7.25515M16.25 13.5L19 13.5M7.75 13.5L5 13.5M17 5L14.7449 7.25515M14.7449 7.25515C14.0043 6.62811 13.0463 6.25 12 6.25C10.9537 6.25 9.99566 6.62811 9.25515 7.25515M7 5L9.25515 7.25515"
    }))
  },
  'cloud': {
    label: (0,external_wp_i18n_namespaceObject.__)('Cloud', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"
    }))
  },
  'download': {
    label: (0,external_wp_i18n_namespaceObject.__)('Download', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M12 3V16M6 10.5L12 16L17.5 10.5M4.75 15V19.25H19.25V15"
    }))
  },
  'upload': {
    label: (0,external_wp_i18n_namespaceObject.__)('Upload', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"
    }))
  },
  'desktop': {
    label: (0,external_wp_i18n_namespaceObject.__)('Desktop', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M4.75 16.75V17H3.25C3.11193 17 3 17.1119 3 17.25H21C21 17.1119 20.8881 17 20.75 17H19.25V16.75M4.75 16.75V8.5C4.75 7.80964 5.30964 7.25 6 7.25H18C18.6904 7.25 19.25 7.80964 19.25 8.5V16.75M4.75 16.75H19.25"
    }))
  },
  'mobile': {
    label: (0,external_wp_i18n_namespaceObject.__)('Mobile', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M11 16.5H13M16.25 18V6C16.25 5.30964 15.6904 4.75 15 4.75H9C8.30964 4.75 7.75 5.30964 7.75 6L7.75 18C7.75 18.6904 8.30964 19.25 9 19.25H15C15.6904 19.25 16.25 18.6904 16.25 18Z"
    }))
  },
  'thumbs-up': {
    label: (0,external_wp_i18n_namespaceObject.__)('Thumbs up', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M4.00002 12L5.00001 20M13.2295 4.75C12.7709 4.75 12.3398 4.96848 12.0686 5.33829L7.06032 12.1678C7.02166 12.2205 7.00519 12.2862 7.01443 12.351L7.87735 18.3914C7.94773 18.8841 8.36965 19.25 8.8673 19.25L17.2725 19.25C17.7062 19.25 18.0905 18.9705 18.224 18.5578L20.2211 12.3848C20.4823 11.5774 19.8804 10.75 19.0318 10.75L14.9758 10.75C14.3435 10.75 13.8711 10.1689 14 9.55L14.6389 6.48326C14.8252 5.58927 14.1427 4.75 13.2295 4.75Z"
    }))
  },
  'seen': {
    label: (0,external_wp_i18n_namespaceObject.__)('Eye', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M20.0645 13C18.5918 10.0366 15.5337 8 12 8C8.46631 8 5.40825 10.0366 3.93555 13"
    }), (0,external_React_namespaceObject.createElement)("circle", {
      cx: "12",
      cy: "12.5",
      r: "3",
      fill: "currentColor"
    }))
  },
  'tag': {
    label: (0,external_wp_i18n_namespaceObject.__)('Tag', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",
      fill: "currentColor",
      stroke: "none"
    }))
  },
  'archive': {
    label: (0,external_wp_i18n_namespaceObject.__)('Archive', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"
    }))
  },
  'link': {
    label: (0,external_wp_i18n_namespaceObject.__)('Link', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M9.5 12L14.5 12M10 7.75H8.25C5.90279 7.75 4 9.65279 4 12C4 14.3472 5.90279 16.25 8.25 16.25H10M14 16.25H15.75C18.0972 16.25 20 14.3472 20 12C20 9.65279 18.0972 7.75 15.75 7.75L14 7.75"
    }))
  },
  'folder': {
    label: (0,external_wp_i18n_namespaceObject.__)('Folder', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6Z"
    }))
  },
  'file': {
    label: (0,external_wp_i18n_namespaceObject.__)('File', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",
      strokeLinejoin: "round"
    }))
  },
  'search': {
    label: (0,external_wp_i18n_namespaceObject.__)('Search', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"
    }))
  },
  'share': {
    label: (0,external_wp_i18n_namespaceObject.__)('Share', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M15.75 5.69118V7C15.75 7.13807 15.8619 7.25 16 7.25H18C18.1381 7.25 18.25 7.13807 18.25 7V5C18.25 4.86193 18.1381 4.75 18 4.75H16C15.8619 4.75 15.75 4.86193 15.75 5V5.69118ZM15.75 5.69118L8.25 11.4265M15.75 18.3088V19C15.75 19.1381 15.8619 19.25 16 19.25H18C18.1381 19.25 18.25 19.1381 18.25 19V17C18.25 16.8619 18.1381 16.75 18 16.75H16C15.8619 16.75 15.75 16.8619 15.75 17V18.3088ZM15.75 18.3088L8.25 12.5735M8.25 11.4265V11C8.25 10.8619 8.13807 10.75 8 10.75H6C5.86193 10.75 5.75 10.8619 5.75 11V13C5.75 13.1381 5.86193 13.25 6 13.25H8C8.13807 13.25 8.25 13.1381 8.25 13V12.5735M8.25 11.4265V12.5735"
    }))
  },
  'tablet': {
    label: (0,external_wp_i18n_namespaceObject.__)('Tablet', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M10 16.5H14M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"
    }))
  },
  'trending-down': {
    label: (0,external_wp_i18n_namespaceObject.__)('Trending down', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M3.5 8.5L9 14L13 10L19 16M14 16H19V11"
    }))
  },
  'thumbs-down': {
    label: (0,external_wp_i18n_namespaceObject.__)('Thumbs down', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M20 12L19 4M10.7705 19.25C11.2291 19.25 11.6602 19.0315 11.9314 18.6617L16.9397 11.8322C16.9784 11.7795 16.9948 11.7138 16.9856 11.649L16.1227 5.60858C16.0523 5.11593 15.6304 4.75 15.1327 4.75H6.72751C6.29382 4.75 5.90956 5.02955 5.77606 5.44218L3.77889 11.6152C3.51769 12.4226 4.11964 13.25 4.96819 13.25H9.02424C9.65647 13.25 10.129 13.8311 10 14.45L9.3611 17.5167C9.17485 18.4107 9.8573 19.25 10.7705 19.25Z"
    }))
  },
  'star-half': {
    label: (0,external_wp_i18n_namespaceObject.__)('Half star', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M11.4653 15.4048C11.7941 15.232 12 14.8912 12 14.5197V5.71576L10.3894 8.97924C10.2437 9.27438 9.96215 9.47895 9.63644 9.52628L6.03497 10.0496L8.64102 12.5899C8.8767 12.8196 8.98425 13.1506 8.92861 13.475L8.31341 17.0619L11.4653 15.4048Z",
      fill: "currentColor",
      stroke: "none"
    }))
  },
  'caution': {
    label: (0,external_wp_i18n_namespaceObject.__)('Caution', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",
      strokeLinejoin: "round"
    }))
  },
  'error': {
    label: (0,external_wp_i18n_namespaceObject.__)('Warning', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"
    }))
  },
  'play': {
    label: (0,external_wp_i18n_namespaceObject.__)('Play', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",
      fill: "currentColor"
    }))
  },
  'percent': {
    label: (0,external_wp_i18n_namespaceObject.__)('Percent', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M5.5 18.5L18.5 5.5M10.25 8C10.25 9.24264 9.24264 10.25 8 10.25C6.75736 10.25 5.75 9.24264 5.75 8C5.75 6.75736 6.75736 5.75 8 5.75C9.24264 5.75 10.25 6.75736 10.25 8ZM18.25 16C18.25 17.2426 17.2426 18.25 16 18.25C14.7574 18.25 13.75 17.2426 13.75 16C13.75 14.7574 14.7574 13.75 16 13.75C17.2426 13.75 18.25 14.7574 18.25 16Z"
    }))
  },
  'database': {
    label: (0,external_wp_i18n_namespaceObject.__)('Database', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M18.25 6.25C18.25 7.63071 15.4518 8.75 12 8.75C8.54822 8.75 5.75 7.63071 5.75 6.25M18.25 6.25C18.25 4.86929 15.4518 3.75 12 3.75C8.54822 3.75 5.75 4.86929 5.75 6.25M18.25 6.25V12M5.75 6.25V12M18.25 12C18.25 13.3807 15.4518 14.5 12 14.5C8.54822 14.5 5.75 13.3807 5.75 12M18.25 12V17.75C18.25 19.1307 15.4518 20.25 12 20.25C8.54822 20.25 5.75 19.1307 5.75 17.75V12"
    }))
  },
  'brush': {
    label: (0,external_wp_i18n_namespaceObject.__)('Brush', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"
    }))
  },
  'language': {
    label: (0,external_wp_i18n_namespaceObject.__)('Language', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M3 6H9.5M16 6H13.5M9.5 6V3M9.5 6H13.5M13.5 6C13.0477 7.24386 11.7361 9.79194 9.44037 12.5512M5.5 16.5C7.04336 15.2139 8.35238 13.8588 9.44037 12.5512M6.5 8C6.9232 8.9522 7.93743 10.7507 9.44037 12.5512M12.5 15.5C11.3314 14.6235 10.305 13.587 9.44037 12.5512"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M13.75 20V19.75L14.6667 17M14.6667 17L16.75 10.75H17.25L19.3333 17L20.25 19.75V20M19.3333 17H14.6667"
    }))
  },
  'receipt': {
    label: (0,external_wp_i18n_namespaceObject.__)('Receipt', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M8 10H16M8 14H16M19.25 4.75V19L16.5 17.75L14 19.25L12 17.75L10 19.25L7.5 17.75L4.75 19V4.75L7.5 6L10 4.5L12 6L14 4.5L16.5 6L19.25 4.75Z"
    }))
  },
  'reaction': {
    label: (0,external_wp_i18n_namespaceObject.__)('Smile', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",
      strokeLinejoin: "round"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M9 12.5C9 14.1569 10.3431 15.5 12 15.5C13.6569 15.5 15 14.1569 15 12.5",
      strokeLinejoin: "round"
    }), (0,external_React_namespaceObject.createElement)("circle", {
      cx: "9.5",
      cy: "10",
      r: "0.5",
      fill: "currentColor"
    }), (0,external_React_namespaceObject.createElement)("circle", {
      cx: "14.5",
      cy: "10",
      r: "0.5",
      fill: "currentColor"
    }))
  },
  'update': {
    label: (0,external_wp_i18n_namespaceObject.__)('Update', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M19.5 6V9.5H16M4.5 18V14.5H8"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M18.81277 9.52035C17.77033 6.65628 15.04789 4.75 12 4.75C8.95211 4.75 6.22967 6.65628 5.18723 9.52035M5.18723 14.47965C6.22967 17.34372 8.95211 19.25 12 19.25C15.04789 19.25 17.77033 17.34372 18.81277 14.47965"
    }))
  },
  'backup': {
    label: (0,external_wp_i18n_namespaceObject.__)('History', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M5.18723 9.52035C6.39058 6.21416 9.79402 4.24918 13.25895 4.86014C16.72388 5.4711 19.25 8.48162 19.25 12C19.25 15.51838 16.72388 18.5289 13.25895 19.13986C9.79402 19.75082 6.39058 17.78584 5.18723 14.47965M4.5 6V9.5H8M14.5 14.5L12 12V7.75"
    }))
  },
  'inbox': {
    label: (0,external_wp_i18n_namespaceObject.__)('Inbox', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M19.25 13.78H14.6378C14.3016 14.9189 13.2478 15.75 12 15.75C10.7522 15.75 9.69843 14.9189 9.36219 13.78H4.75M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"
    }))
  },
  'rss': {
    label: (0,external_wp_i18n_namespaceObject.__)('RSS', 'milepost-timeline'),
    shape: (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("path", {
      d: "M6.25 17.75L6.25 19.25L4.75 19.25L4.75 17.75L6.25 17.75Z",
      fill: "currentColor"
    }), (0,external_React_namespaceObject.createElement)("path", {
      d: "M4.75 11H5C9.41828 11 13 14.5817 13 19V19.25M19 19.25V19C19 11.268 12.732 5 5 5H4.75",
      strokeLinecap: "square"
    }))
  }
};

/**
 * Renders a Milepost icon as inline SVG. Unknown names fall back to the default icon.
 */
function MilepostIcon({
  name
}) {
  const icon = ICONS[name] || ICONS[DEFAULT_ICON];
  return (0,external_React_namespaceObject.createElement)("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    className: "milepost-item-svg",
    "aria-hidden": "true",
    focusable: "false"
  }, icon.shape);
}
;// ./src/timeline-item/link.mjs
/**
 * Link URLs a timeline item may output. Anything with another scheme
 * (javascript:, data:, vbscript:, ...) is dropped, so no link is rendered.
 */
const SAFE_PROTOCOLS = ['http', 'https', 'mailto', 'tel'];

/**
 * The URL unchanged when it is safe to put in href, else ''.
 * Relative, root-relative, protocol-relative and #anchor URLs are safe.
 *
 * @param {*} url Link URL attribute.
 * @return {string} The URL, or '' when it must not be linked.
 */
function safeLinkUrl(url) {
  if (typeof url !== 'string') {
    return '';
  }
  // Browsers ignore control characters and spaces around and inside a scheme
  // ("java\tscript:"), so look at the URL without them.
  // eslint-disable-next-line no-control-regex
  const compact = url.replace(/[\u0000- \u007f]/g, '');
  const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(compact);
  if (!scheme) {
    return url;
  }
  return SAFE_PROTOCOLS.includes(scheme[1].toLowerCase()) ? url : '';
}
;// ./src/settings.js
/**
 * Global defaults from Settings → Milepost Timeline, printed by PHP as window.milepostSettings.
 * Blocks that leave a setting empty use these in the editor preview; on the
 * frontend PHP applies the same defaults.
 */

const SETTINGS = {
  orientation: 'vertical',
  hoverEffect: 'lift',
  settingsUrl: '',
  ...(typeof window !== 'undefined' ? window.milepostSettings : {})
};
const ORIENTATIONS = {
  vertical: (0,external_wp_i18n_namespaceObject.__)('Vertical', 'milepost-timeline'),
  horizontal: (0,external_wp_i18n_namespaceObject.__)('Horizontal', 'milepost-timeline')
};
const HOVER_EFFECTS = {
  none: (0,external_wp_i18n_namespaceObject.__)('None', 'milepost-timeline'),
  lift: (0,external_wp_i18n_namespaceObject.__)('Lift', 'milepost-timeline'),
  shadow: (0,external_wp_i18n_namespaceObject.__)('Shadow', 'milepost-timeline'),
  grow: (0,external_wp_i18n_namespaceObject.__)('Grow', 'milepost-timeline'),
  outline: (0,external_wp_i18n_namespaceObject.__)('Outline', 'milepost-timeline')
};
;// ./src/lanes/graph.mjs
/**
 * Milepost lanes: the graph.
 *
 * Pure function, no WordPress imports. includes/lanes.php has a line-by-line
 * PHP port; tests/lanes-fixtures.json is run against both, so keep them in step.
 *
 * Model: every item is a row, in editor order. Lane i is drawn in column i.
 * A lane's line runs from its first marker to its last one. A lane that
 * "branches from" P starts with a curve out of P; a lane that "merges into" T
 * carries on to T's next item, or to a later T item that lists the lane in its
 * mergeIn, and ends with a curve into it. Curves are drawn
 * in the row before the fork or merge, from that row's marker height to the
 * next row's marker.
 *
 * @param {Array<{id: string, from?: string, into?: string}>} lanes
 * @param {Array<string|{lane?: string, mergeIn?: string[]}>} items Each item's
 *   lane id (or an object with its lane and the lanes that merge in at it), in order.
 * @return {{rows: Array, warnings: Array}}
 *   rows[r] = {
 *     lane:     column of the item,
 *     segments: [[lane, from, to]], from 'top'|'marker', to 'marker'|'bottom',
 *     curves:   [[fromLane, toLane, colorLane]], from this row's marker height to the next row's marker,
 *     forkFrom: lane this item's lane branches from here, or null,
 *     mergesIn: lanes that merge into this item,
 *   }
 *   warnings = [['fork'|'merge', lane, otherLane]] for links that can't be drawn.
 */
function computeGraph(lanes, items) {
  const index = {};
  lanes.forEach((lane, i) => {
    index[lane.id] = i;
  });
  const norm = items.map(item => item && typeof item === 'object' ? item : {
    lane: item
  });
  const laneOf = norm.map(({
    lane: id
  }) => id && index[id] !== undefined ? index[id] : 0);
  const mergeIn = norm.map(({
    mergeIn: ids
  }) => Array.isArray(ids) ? ids : []);
  const link = (id, self) => id && index[id] !== undefined && index[id] !== self ? index[id] : null;
  const first = lanes.map(() => -1);
  const last = lanes.map(() => -1);
  laneOf.forEach((l, r) => {
    if (first[l] === -1) {
      first[l] = r;
    }
    last[l] = r;
  });
  const rows = laneOf.map(l => ({
    lane: l,
    segments: [],
    curves: [],
    forkFrom: null,
    mergesIn: []
  }));
  const warnings = [];

  // Ends first: forks need to know how far the parent lane reaches.
  const end = lanes.map((lane, l) => last[l]);
  const mergeTo = lanes.map(() => null);
  lanes.forEach((lane, l) => {
    const t = link(lane.into, l);
    if (first[l] === -1 || t === null) {
      return;
    }
    // The first later item of T that asks for this lane, else T's next item.
    let row = -1;
    let next = -1;
    for (let r = last[l] + 1; r < laneOf.length; r++) {
      if (laneOf[r] !== t) {
        continue;
      }
      if (next === -1) {
        next = r;
      }
      if (mergeIn[r].includes(lane.id)) {
        row = r;
        break;
      }
    }
    if (row === -1) {
      row = next;
    }
    if (row === -1) {
      warnings.push(['merge', l, t]);
      return;
    }
    end[l] = row;
    mergeTo[l] = t;
  });
  lanes.forEach((lane, l) => {
    if (first[l] === -1) {
      return;
    }
    const s = first[l];
    const p = link(lane.from, l);
    if (p !== null) {
      if (first[p] !== -1 && first[p] < s && end[p] >= s) {
        rows[s - 1].curves.push([p, l, l]);
        rows[s].forkFrom = p;
      } else {
        warnings.push(['fork', l, p]);
      }
    }

    // The line runs between these two markers.
    const lineEnd = mergeTo[l] === null ? end[l] : end[l] - 1;
    for (let r = s; r <= lineEnd; r++) {
      const from = r === s ? 'marker' : 'top';
      const to = r === lineEnd ? 'marker' : 'bottom';
      if (!(from === 'marker' && to === 'marker')) {
        rows[r].segments.push([l, from, to]);
      }
    }
    if (mergeTo[l] !== null) {
      rows[end[l] - 1].curves.push([l, mergeTo[l], l]);
      rows[end[l]].mergesIn.push(l);
    }
  });
  return {
    rows,
    warnings
  };
}

/** Colours for lanes without their own, after the first lane (which uses the line colour). */
const LANE_PALETTE = ['#38a169', '#ed8936', '#805ad5'];
const MAX_LANES = 4;

/**
 * CSS colour of lane i.
 *
 * @param {Array<{color?: string}>} lanes
 * @param {number} i
 * @return {string}
 */
function laneColor(lanes, i) {
  const color = lanes[i] && lanes[i].color;
  if (color && /^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(color)) {
    return color;
  }
  return i === 0 ? 'var(--milepost-line-color, var(--milepost-default-line-color, #3858e9))' : LANE_PALETTE[(i - 1) % LANE_PALETTE.length];
}

/** True when a timeline uses the branching layout. */
function hasLanes(lanes) {
  return Array.isArray(lanes) && lanes.length >= 2;
}
;// ./src/lanes/Rail.js

/**
 * Editor preview of a lane row: the rail and the lane label.
 * Mirrors milepost_lanes_rail_html() and milepost_lanes_label_html() in includes/lanes.php.
 */



/** Display name of lane i. */
function laneLabel(lanes, i) {
  const lane = lanes[i];
  if (lane && lane.label && lane.label.trim()) {
    return lane.label;
  }
  /* translators: %d: lane number */
  return (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Lane %d', 'milepost-timeline'), i + 1);
}
function Rail({
  row,
  lanes
}) {
  return (0,external_React_namespaceObject.createElement)("div", {
    className: "milepost-rail",
    "aria-hidden": "true"
  }, row.segments.map(([lane, from, to]) => (0,external_React_namespaceObject.createElement)("span", {
    key: `l${lane}`,
    className: `milepost-rail__line is-from-${from} is-to-${to}`,
    style: {
      '--milepost-lane': lane,
      '--milepost-lane-color': laneColor(lanes, lane)
    }
  })), row.curves.map(([from, to, color]) => (0,external_React_namespaceObject.createElement)("svg", {
    key: `c${from}-${to}`,
    className: "milepost-rail__curve",
    style: {
      '--milepost-curve-start': Math.min(from, to),
      '--milepost-curve-span': Math.abs(to - from),
      '--milepost-lane-color': laneColor(lanes, color)
    },
    viewBox: "0 0 100 100",
    preserveAspectRatio: "none",
    focusable: "false"
  }, (0,external_React_namespaceObject.createElement)("path", {
    d: to > from ? 'M0 0C0 50 100 50 100 100' : 'M100 0C100 50 0 50 0 100'
  }))));
}
function LaneLabel({
  row,
  lanes,
  show
}) {
  const name = laneLabel(lanes, row.lane);
  const notes = [];
  if (row.forkFrom !== null) {
    /* translators: 1: lane name, 2: the lane it branches from */
    notes.push((0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('%1$s branches from %2$s here.', 'milepost-timeline'), name, laneLabel(lanes, row.forkFrom)));
  }
  row.mergesIn.forEach(merging => {
    /* translators: 1: lane name, 2: the lane it merges into */
    notes.push((0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('%1$s merges into %2$s here.', 'milepost-timeline'), laneLabel(lanes, merging), name));
  });
  return (0,external_React_namespaceObject.createElement)("span", {
    className: `milepost-item-lane${show ? '' : ' milepost-sr-only'}`,
    style: {
      '--milepost-lane-color': laneColor(lanes, row.lane)
    }
  }, name, notes.length > 0 && (0,external_React_namespaceObject.createElement)("span", {
    className: "milepost-sr-only"
  }, " ", notes.join(' ')));
}
;// ./src/timeline-item/edit.js














/**
 * This item's row in its timeline's lanes graph, or null when the timeline has no lanes.
 */
function useLaneRow(clientId, lanes) {
  const branching = hasLanes(lanes);
  // A string, so the component only re-renders when the lanes layout changes.
  const key = (0,external_wp_data_namespaceObject.useSelect)(select => {
    if (!branching) {
      return '';
    }
    const {
      getBlockRootClientId,
      getBlockOrder,
      getBlockAttributes
    } = select(external_wp_blockEditor_namespaceObject.store);
    const order = getBlockOrder(getBlockRootClientId(clientId));
    return JSON.stringify({
      index: order.indexOf(clientId),
      items: order.map(id => {
        const a = getBlockAttributes(id) || {};
        return {
          lane: a.lane || '',
          mergeIn: a.mergeIn || []
        };
      })
    });
  }, [clientId, branching]);
  return (0,external_wp_element_namespaceObject.useMemo)(() => {
    if (!key) {
      return null;
    }
    const {
      index,
      items
    } = JSON.parse(key);
    const {
      rows
    } = computeGraph(lanes, items);
    return rows[index] ? {
      row: rows[index],
      index,
      items
    } : null;
  }, [key, lanes]);
}
function Edit({
  attributes,
  setAttributes,
  clientId,
  context
}) {
  const {
    title,
    date,
    description,
    imageUrl,
    imageAlt,
    imageId,
    linkUrl,
    linkText,
    icon,
    customEmoji,
    iconColor,
    iconBackgroundColor,
    cardBackgroundColor,
    lane,
    mergeIn
  } = attributes;
  const lanes = context['milepost/lanes'];
  const showLaneLabels = context['milepost/showLaneLabels'] !== false;
  const laneRow = useLaneRow(clientId, lanes);
  const blockProps = (0,external_wp_blockEditor_namespaceObject.useBlockProps)({
    style: {
      '--milepost-item-card-bg-color': cardBackgroundColor,
      '--milepost-item-icon-color': iconColor,
      '--milepost-item-icon-bg-color': iconBackgroundColor,
      ...(laneRow && {
        '--milepost-lane': laneRow.row.lane,
        '--milepost-lane-color': laneColor(lanes, laneRow.row.lane)
      })
    }
  });

  // Lanes that merge into this item's lane and have ended before it: they can merge in here.
  const mergeCandidates = laneRow ? lanes.filter((other, i) => {
    if (i === laneRow.row.lane || other.into !== lanes[laneRow.row.lane].id) {
      return false;
    }
    const rows = laneRow.items.map((item, r) => (item.lane && lanes.some(l => l.id === item.lane) ? item.lane : lanes[0].id) === other.id ? r : -1).filter(r => r !== -1);
    return rows.length > 0 && rows[rows.length - 1] < laneRow.index;
  }) : [];
  const onSelectImage = media => {
    setAttributes({
      imageUrl: media.url,
      imageAlt: media.alt,
      imageId: media.id
    });
  };
  const onRemoveImage = () => {
    setAttributes({
      imageUrl: '',
      imageAlt: '',
      imageId: undefined
    });
  };
  return (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)(external_wp_blockEditor_namespaceObject.InspectorControls, null, laneRow && (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.PanelBody, {
    title: (0,external_wp_i18n_namespaceObject.__)('Lane', 'milepost-timeline'),
    initialOpen: true
  }, (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.SelectControl, {
    label: (0,external_wp_i18n_namespaceObject.__)('Lane', 'milepost-timeline'),
    value: lanes[laneRow.row.lane].id,
    options: lanes.map((l, i) => ({
      label: laneLabel(lanes, i),
      value: l.id
    })),
    onChange: value => setAttributes({
      lane: value === lanes[0].id ? undefined : value
    }),
    __nextHasNoMarginBottom: true
  }), mergeCandidates.length > 0 && (0,external_React_namespaceObject.createElement)("div", {
    className: "milepost-merge-here"
  }, mergeCandidates.map(other => (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.CheckboxControl, {
    key: other.id,
    label: (0,external_wp_i18n_namespaceObject.sprintf)(/* translators: %s: lane name */
    (0,external_wp_i18n_namespaceObject.__)('%s merges in here', 'milepost-timeline'), laneLabel(lanes, lanes.indexOf(other))),
    checked: (mergeIn || []).includes(other.id),
    onChange: checked => {
      const next = (mergeIn || []).filter(id => id !== other.id);
      if (checked) {
        next.push(other.id);
      }
      setAttributes({
        mergeIn: next.length ? next : undefined
      });
    },
    __nextHasNoMarginBottom: true
  })), (0,external_React_namespaceObject.createElement)("p", {
    className: "milepost-defaults-hint"
  }, (0,external_wp_i18n_namespaceObject.__)('Without this, a lane merges at the next item of the lane it merges into.', 'milepost-timeline')))), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.PanelBody, {
    title: (0,external_wp_i18n_namespaceObject.__)('Timeline Item Content', 'milepost-timeline'),
    initialOpen: true
  }, (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.TextControl, {
    label: (0,external_wp_i18n_namespaceObject.__)('Title', 'milepost-timeline'),
    value: title,
    onChange: value => setAttributes({
      title: value
    }),
    placeholder: (0,external_wp_i18n_namespaceObject.__)('Enter title...', 'milepost-timeline')
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.TextControl, {
    label: (0,external_wp_i18n_namespaceObject.__)('Date', 'milepost-timeline'),
    value: date,
    onChange: value => setAttributes({
      date: value
    }),
    placeholder: (0,external_wp_i18n_namespaceObject.__)('Enter date...', 'milepost-timeline'),
    help: (0,external_wp_i18n_namespaceObject.__)('e.g., January 2024', 'milepost-timeline')
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.TextareaControl, {
    label: (0,external_wp_i18n_namespaceObject.__)('Description', 'milepost-timeline'),
    value: description,
    onChange: value => setAttributes({
      description: value
    }),
    placeholder: (0,external_wp_i18n_namespaceObject.__)('Enter description...', 'milepost-timeline'),
    rows: 4
  })), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.PanelBody, {
    title: (0,external_wp_i18n_namespaceObject.__)('Image', 'milepost-timeline'),
    initialOpen: false
  }, (0,external_React_namespaceObject.createElement)(external_wp_blockEditor_namespaceObject.MediaUploadCheck, null, (0,external_React_namespaceObject.createElement)(external_wp_blockEditor_namespaceObject.MediaUpload, {
    onSelect: onSelectImage,
    allowedTypes: ['image'],
    value: imageId,
    render: ({
      open
    }) => (0,external_React_namespaceObject.createElement)("div", null, !imageUrl && (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.Button, {
      onClick: open,
      variant: "secondary"
    }, (0,external_wp_i18n_namespaceObject.__)('Select Image', 'milepost-timeline')), imageUrl && (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)("img", {
      src: imageUrl,
      alt: imageAlt || '',
      style: {
        width: '100%',
        marginBottom: '10px'
      }
    }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.Button, {
      onClick: open,
      variant: "secondary",
      style: {
        marginRight: '10px'
      }
    }, (0,external_wp_i18n_namespaceObject.__)('Replace Image', 'milepost-timeline')), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.Button, {
      onClick: onRemoveImage,
      variant: "link",
      isDestructive: true
    }, (0,external_wp_i18n_namespaceObject.__)('Remove Image', 'milepost-timeline'))))
  }))), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.PanelBody, {
    title: (0,external_wp_i18n_namespaceObject.__)('Link', 'milepost-timeline'),
    initialOpen: false
  }, (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.TextControl, {
    label: (0,external_wp_i18n_namespaceObject.__)('Link URL', 'milepost-timeline'),
    value: linkUrl,
    onChange: value => setAttributes({
      linkUrl: value
    }),
    placeholder: (0,external_wp_i18n_namespaceObject.__)('https://...', 'milepost-timeline'),
    type: "url",
    help: linkUrl && !safeLinkUrl(linkUrl) ? (0,external_wp_i18n_namespaceObject.__)('This link is not shown: use an http, https, mailto or tel link.', 'milepost-timeline') : undefined
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.TextControl, {
    label: (0,external_wp_i18n_namespaceObject.__)('Link Text', 'milepost-timeline'),
    value: linkText,
    onChange: value => setAttributes({
      linkText: value
    }),
    placeholder: (0,external_wp_i18n_namespaceObject.__)('Read more', 'milepost-timeline')
  })), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.PanelBody, {
    title: (0,external_wp_i18n_namespaceObject.__)('Icon', 'milepost-timeline'),
    initialOpen: false
  }, (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.BaseControl, {
    id: "milepost-icon-picker",
    label: (0,external_wp_i18n_namespaceObject.__)('Icon', 'milepost-timeline'),
    help: (0,external_wp_i18n_namespaceObject.__)('Pick an icon, or enter an emoji below to use instead.', 'milepost-timeline')
  }, (0,external_React_namespaceObject.createElement)("div", {
    className: "milepost-icon-picker",
    role: "listbox",
    "aria-label": (0,external_wp_i18n_namespaceObject.__)('Icon', 'milepost-timeline')
  }, Object.entries(ICONS).map(([name, {
    label
  }]) => (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.Button, {
    key: name,
    className: "milepost-icon-picker__option",
    isPressed: icon === name,
    onClick: () => setAttributes({
      icon: name
    }),
    label: label,
    showTooltip: true,
    role: "option",
    "aria-selected": icon === name
  }, (0,external_React_namespaceObject.createElement)(MilepostIcon, {
    name: name
  }))))), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.TextControl, {
    label: (0,external_wp_i18n_namespaceObject.__)('Custom Emoji', 'milepost-timeline'),
    value: customEmoji,
    onChange: value => setAttributes({
      customEmoji: value
    }),
    placeholder: (0,external_wp_i18n_namespaceObject.__)('e.g., 🚀 🎉 ⭐ 💡', 'milepost-timeline'),
    help: (0,external_wp_i18n_namespaceObject.__)('Enter any emoji to override the selected icon', 'milepost-timeline')
  }), (0,external_React_namespaceObject.createElement)("p", null, (0,external_React_namespaceObject.createElement)("strong", null, (0,external_wp_i18n_namespaceObject.__)('Icon Color', 'milepost-timeline'))), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ColorPalette, {
    value: iconColor,
    onChange: value => setAttributes({
      iconColor: value || undefined
    })
  }), (0,external_React_namespaceObject.createElement)("p", {
    style: {
      marginTop: '20px'
    }
  }, (0,external_React_namespaceObject.createElement)("strong", null, (0,external_wp_i18n_namespaceObject.__)('Icon Background Color', 'milepost-timeline'))), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ColorPalette, {
    value: iconBackgroundColor,
    onChange: value => setAttributes({
      iconBackgroundColor: value || undefined
    })
  })), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.PanelBody, {
    title: (0,external_wp_i18n_namespaceObject.__)('Card Colors', 'milepost-timeline'),
    initialOpen: false
  }, (0,external_React_namespaceObject.createElement)("p", null, (0,external_React_namespaceObject.createElement)("strong", null, (0,external_wp_i18n_namespaceObject.__)('Card Background Color', 'milepost-timeline'))), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ColorPalette, {
    value: cardBackgroundColor,
    onChange: value => setAttributes({
      cardBackgroundColor: value
    })
  }), (0,external_React_namespaceObject.createElement)("p", {
    className: "milepost-defaults-hint"
  }, (0,external_wp_i18n_namespaceObject.__)('Clear a color to use the site-wide default.', 'milepost-timeline'), ' ', SETTINGS.settingsUrl && (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ExternalLink, {
    href: SETTINGS.settingsUrl
  }, (0,external_wp_i18n_namespaceObject.__)('Settings → Milepost Timeline', 'milepost-timeline'))))), (0,external_React_namespaceObject.createElement)("div", {
    ...blockProps
  }, laneRow && (0,external_React_namespaceObject.createElement)(Rail, {
    row: laneRow.row,
    lanes: lanes
  }), (0,external_React_namespaceObject.createElement)("div", {
    className: "milepost-item-icon"
  }, customEmoji ? (0,external_React_namespaceObject.createElement)("span", {
    className: "milepost-item-emoji"
  }, customEmoji) : (0,external_React_namespaceObject.createElement)(MilepostIcon, {
    name: icon
  })), (0,external_React_namespaceObject.createElement)("div", {
    className: "milepost-item-card"
  }, laneRow && (0,external_React_namespaceObject.createElement)(LaneLabel, {
    row: laneRow.row,
    lanes: lanes,
    show: showLaneLabels
  }), date && (0,external_React_namespaceObject.createElement)("div", {
    className: "milepost-item-date"
  }, date), title && (0,external_React_namespaceObject.createElement)("h3", {
    className: "milepost-item-title"
  }, title), imageUrl && (0,external_React_namespaceObject.createElement)("div", {
    className: "milepost-item-image"
  }, (0,external_React_namespaceObject.createElement)("img", {
    src: imageUrl,
    alt: imageAlt || ''
  })), description && (0,external_React_namespaceObject.createElement)("div", {
    className: "milepost-item-description"
  }, description), safeLinkUrl(linkUrl) && linkText && (0,external_React_namespaceObject.createElement)("div", {
    className: "milepost-item-link"
  }, (0,external_React_namespaceObject.createElement)("a", {
    href: safeLinkUrl(linkUrl),
    target: "_blank",
    rel: "noopener noreferrer"
  }, linkText)))));
}
;// ./src/timeline-item/save.js




function save({
  attributes
}) {
  const {
    title,
    date,
    description,
    imageUrl,
    imageAlt,
    linkUrl,
    linkText,
    icon,
    customEmoji,
    iconColor,
    iconBackgroundColor,
    cardBackgroundColor
  } = attributes;
  const blockProps = external_wp_blockEditor_namespaceObject.useBlockProps.save({
    style: {
      '--milepost-item-card-bg-color': cardBackgroundColor,
      '--milepost-item-icon-color': iconColor,
      '--milepost-item-icon-bg-color': iconBackgroundColor
    }
  });
  return (0,external_React_namespaceObject.createElement)("div", {
    ...blockProps
  }, (0,external_React_namespaceObject.createElement)("div", {
    className: "milepost-item-icon"
  }, customEmoji ? (0,external_React_namespaceObject.createElement)("span", {
    className: "milepost-item-emoji"
  }, customEmoji) : (0,external_React_namespaceObject.createElement)(MilepostIcon, {
    name: icon
  })), (0,external_React_namespaceObject.createElement)("div", {
    className: "milepost-item-card"
  }, date && (0,external_React_namespaceObject.createElement)("div", {
    className: "milepost-item-date"
  }, date), title && (0,external_React_namespaceObject.createElement)("h3", {
    className: "milepost-item-title"
  }, title), imageUrl && (0,external_React_namespaceObject.createElement)("div", {
    className: "milepost-item-image"
  }, (0,external_React_namespaceObject.createElement)("img", {
    src: imageUrl,
    alt: imageAlt || ''
  })), description && (0,external_React_namespaceObject.createElement)("div", {
    className: "milepost-item-description"
  }, description), safeLinkUrl(linkUrl) && linkText && (0,external_React_namespaceObject.createElement)("div", {
    className: "milepost-item-link"
  }, (0,external_React_namespaceObject.createElement)("a", {
    href: safeLinkUrl(linkUrl),
    target: "_blank",
    rel: "noopener noreferrer"
  }, linkText))));
}
;// ./src/timeline-item/deprecated.js




/**
 * v1 (before global settings): icon colours always saved, with defaults of
 * #ffffff and #3858e9. Migration drops those defaults so the item follows
 * Settings → Milepost Timeline. Colours picked by hand are kept.
 */
const OLD_DEFAULTS = {
  iconColor: '#ffffff',
  iconBackgroundColor: '#3858e9'
};
const v1 = {
  attributes: {
    title: {
      type: 'string',
      default: ''
    },
    date: {
      type: 'string',
      default: ''
    },
    description: {
      type: 'string',
      default: ''
    },
    imageUrl: {
      type: 'string',
      default: ''
    },
    imageAlt: {
      type: 'string',
      default: ''
    },
    imageId: {
      type: 'number'
    },
    linkUrl: {
      type: 'string',
      default: ''
    },
    linkText: {
      type: 'string',
      default: ''
    },
    icon: {
      type: 'string',
      default: 'map-marker'
    },
    customEmoji: {
      type: 'string',
      default: ''
    },
    iconColor: {
      type: 'string',
      default: OLD_DEFAULTS.iconColor
    },
    iconBackgroundColor: {
      type: 'string',
      default: OLD_DEFAULTS.iconBackgroundColor
    },
    cardBackgroundColor: {
      type: 'string'
    }
  },
  supports: {
    html: false,
    reusable: false
  },
  migrate(attributes) {
    const migrated = {
      ...attributes
    };
    Object.entries(OLD_DEFAULTS).forEach(([key, value]) => {
      if (!migrated[key] || migrated[key].toLowerCase() === value) {
        delete migrated[key];
      }
    });
    return migrated;
  },
  save({
    attributes
  }) {
    const {
      title,
      date,
      description,
      imageUrl,
      imageAlt,
      linkUrl,
      linkText,
      icon,
      customEmoji,
      iconColor,
      iconBackgroundColor,
      cardBackgroundColor
    } = attributes;
    const blockProps = external_wp_blockEditor_namespaceObject.useBlockProps.save({
      style: {
        '--milepost-item-card-bg-color': cardBackgroundColor,
        '--milepost-item-icon-color': iconColor,
        '--milepost-item-icon-bg-color': iconBackgroundColor
      }
    });
    return (0,external_React_namespaceObject.createElement)("div", {
      ...blockProps
    }, (0,external_React_namespaceObject.createElement)("div", {
      className: "milepost-item-icon"
    }, customEmoji ? (0,external_React_namespaceObject.createElement)("span", {
      className: "milepost-item-emoji"
    }, customEmoji) : (0,external_React_namespaceObject.createElement)(MilepostIcon, {
      name: icon
    })), (0,external_React_namespaceObject.createElement)("div", {
      className: "milepost-item-card"
    }, date && (0,external_React_namespaceObject.createElement)("div", {
      className: "milepost-item-date"
    }, date), title && (0,external_React_namespaceObject.createElement)("h3", {
      className: "milepost-item-title"
    }, title), imageUrl && (0,external_React_namespaceObject.createElement)("div", {
      className: "milepost-item-image"
    }, (0,external_React_namespaceObject.createElement)("img", {
      src: imageUrl,
      alt: imageAlt || ''
    })), description && (0,external_React_namespaceObject.createElement)("div", {
      className: "milepost-item-description"
    }, description), linkUrl && linkText && (0,external_React_namespaceObject.createElement)("div", {
      className: "milepost-item-link"
    }, (0,external_React_namespaceObject.createElement)("a", {
      href: linkUrl,
      target: "_blank",
      rel: "noopener noreferrer"
    }, linkText))));
  }
};
/* harmony default export */ const deprecated = ([v1]);
;// ./src/timeline-item/block.json
const block_namespaceObject = /*#__PURE__*/JSON.parse('{"$schema":"https://schemas.wp.org/trunk/block.json","apiVersion":3,"name":"milepost/timeline-item","version":"1.0.0","title":"Timeline Item","category":"design","parent":["milepost/timeline"],"icon":"marker","description":"A single item in the timeline.","keywords":["timeline","event","milestone"],"textdomain":"milepost-timeline","attributes":{"title":{"type":"string","default":""},"date":{"type":"string","default":""},"description":{"type":"string","default":""},"imageUrl":{"type":"string","default":""},"imageAlt":{"type":"string","default":""},"imageId":{"type":"number"},"linkUrl":{"type":"string","default":""},"linkText":{"type":"string","default":""},"icon":{"type":"string","default":"map-marker"},"customEmoji":{"type":"string","default":""},"iconColor":{"type":"string"},"iconBackgroundColor":{"type":"string"},"cardBackgroundColor":{"type":"string"},"lane":{"type":"string"},"mergeIn":{"type":"array","items":{"type":"string"}}},"usesContext":["milepost/lanes","milepost/showLaneLabels"],"supports":{"html":false,"reusable":false},"editorScript":"file:./index.js","editorStyle":"file:./index.css","style":"file:./style-index.css"}');
;// ./src/timeline-item/index.js






(0,external_wp_blocks_namespaceObject.registerBlockType)(block_namespaceObject, {
  edit: Edit,
  save: save,
  deprecated: deprecated
});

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
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		const deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn) => {
/******/ 			if(chunkIds) {
/******/ 				deferred.push([chunkIds, fn]);
/******/ 				return;
/******/ 			}
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				let [chunkIds, fn] = deferred[i];
/******/ 				let fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if (__webpack_require__.O.j(chunkIds[j])) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					const r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.hasOwn(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		const installedChunks = {
/******/ 			535: 0,
/******/ 			303: 0
/******/ 		};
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
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		const webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			let [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		const chunkLoadingGlobal = Array.isArray(globalThis["webpackChunkmilepost_timeline"]) ? globalThis["webpackChunkmilepost_timeline"] : (globalThis["webpackChunkmilepost_timeline"] = []);
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, [303], () => (__webpack_require__(404)))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ 341
() {


;// external ["wp","blocks"]
const external_wp_blocks_namespaceObject = window["wp"]["blocks"];
;// external "React"
const external_React_namespaceObject = window["React"];
;// external ["wp","i18n"]
const external_wp_i18n_namespaceObject = window["wp"]["i18n"];
;// external ["wp","blockEditor"]
const external_wp_blockEditor_namespaceObject = window["wp"]["blockEditor"];
;// external ["wp","components"]
const external_wp_components_namespaceObject = window["wp"]["components"];
;// ./src/icons.js

/**
 * Milepost icon set — SVG shapes from @wordpress/icons 21.1.0 (GPL-2.0-or-later).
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
;// ./src/timeline-item/edit.js







function Edit({
  attributes,
  setAttributes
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
    cardBackgroundColor
  } = attributes;
  const blockProps = (0,external_wp_blockEditor_namespaceObject.useBlockProps)({
    style: {
      '--milepost-item-card-bg-color': cardBackgroundColor,
      '--milepost-item-icon-color': iconColor,
      '--milepost-item-icon-bg-color': iconBackgroundColor
    }
  });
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
  return (0,external_React_namespaceObject.createElement)(external_React_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)(external_wp_blockEditor_namespaceObject.InspectorControls, null, (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.PanelBody, {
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
    type: "url"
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
      iconColor: value || '#ffffff'
    })
  }), (0,external_React_namespaceObject.createElement)("p", {
    style: {
      marginTop: '20px'
    }
  }, (0,external_React_namespaceObject.createElement)("strong", null, (0,external_wp_i18n_namespaceObject.__)('Icon Background Color', 'milepost-timeline'))), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ColorPalette, {
    value: iconBackgroundColor,
    onChange: value => setAttributes({
      iconBackgroundColor: value || '#3858e9'
    })
  })), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.PanelBody, {
    title: (0,external_wp_i18n_namespaceObject.__)('Card Colors', 'milepost-timeline'),
    initialOpen: false
  }, (0,external_React_namespaceObject.createElement)("p", null, (0,external_React_namespaceObject.createElement)("strong", null, (0,external_wp_i18n_namespaceObject.__)('Card Background Color', 'milepost-timeline'))), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ColorPalette, {
    value: cardBackgroundColor,
    onChange: value => setAttributes({
      cardBackgroundColor: value
    })
  }))), (0,external_React_namespaceObject.createElement)("div", {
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
  }, description), linkUrl && linkText && (0,external_React_namespaceObject.createElement)("div", {
    className: "milepost-item-link"
  }, (0,external_React_namespaceObject.createElement)("a", {
    href: linkUrl,
    target: "_blank",
    rel: "noopener noreferrer"
  }, linkText))));
}
;// ./src/timeline-item/block.json
const block_namespaceObject = /*#__PURE__*/JSON.parse('{"UU":"milepost/timeline-item"}');
;// ./src/timeline-item/index.js





(0,external_wp_blocks_namespaceObject.registerBlockType)(block_namespaceObject.UU, {
  edit: Edit,
  save: save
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
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, [303], () => (__webpack_require__(341)))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;
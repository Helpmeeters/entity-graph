// Wonderwood Entity-Area-Automation Force-Directed Graph Card (D3.js v7)
// Custom Lovelace card: custom:wonderwood-graph-card

const CARD_TAG = "wonderwood-graph-card";
const MODAL_TAG = "wonderwood-graph-fullscreen";
const JUNK_HELPER = "input_boolean.wonderwood_graph_junk_filter";
const FLOOR_HELPER = "input_select.wonderwood_graph_floor_filter";
const LAYOUT_STORAGE_KEY = "wonderwood_graph_layouts";

// Material Design 24x24 SVG path data for crisp 60fps vector icons inside SVG circles
const ICONS = {
  area: "M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z",
  automation: "M11,15H6L13,1V9H18L11,23V15Z",
  entity: "M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8Z",
  sofa: "M4,18V21H7V18H17V21H20V18H21V11A3,3 0 0,0 18,8H17V6A3,3 0 0,0 14,3H10A3,3 0 0,0 7,6V8H6A3,3 0 0,0 3,11V18H4M9,6A1,1 0 0,1 10,5H14A1,1 0 0,1 15,6V8H9V6M5,11A1,1 0 0,1 6,10H18A1,1 0 0,1 19,11V16H5V11Z",
  bed: "M7,13C8.66,13 10,11.66 10,10C10,8.34 8.66,7 7,7C5.34,7 4,8.34 4,10C4,11.66 5.34,13 7,13M19,7H11V14H3V5H1V20H3V17H21V20H23V11A4,4 0 0,0 19,7Z",
  stove: "M4,3H20A2,2 0 0,1 22,5V19A2,2 0 0,1 20,21H4A2,2 0 0,1 2,19V5A2,2 0 0,1 4,3M6,6A1.5,1.5 0 0,0 4.5,7.5A1.5,1.5 0 0,0 6,9A1.5,1.5 0 0,0 7.5,7.5A1.5,1.5 0 0,0 6,6M10,6A1.5,1.5 0 0,0 8.5,7.5A1.5,1.5 0 0,0 10,9A1.5,1.5 0 0,0 11.5,7.5A1.5,1.5 0 0,0 10,6M14,6A1.5,1.5 0 0,0 12.5,7.5A1.5,1.5 0 0,0 14,9A1.5,1.5 0 0,0 15.5,7.5A1.5,1.5 0 0,0 14,6M18,6A1.5,1.5 0 0,0 16.5,7.5A1.5,1.5 0 0,0 18,9A1.5,1.5 0 0,0 19.5,7.5A1.5,1.5 0 0,0 18,6M5,11V19H19V11H5Z",
  cabin: "M12,3L2,21H6L12,10L18,21H22L12,3M12,14L9,21H15L12,14Z",
  office: "M4,3H20V21H14V16H10V21H4V3M6,5V7H8V5H6M10,5V7H12V5H10M14,5V7H16V5H14M6,9V11H8V9H6M10,9V11H12V9H10M14,9V11H16V9H14Z",
  dining: "M11,9H9V2H7V9H5V2H3V9C3,11.12 4.66,12.84 6.75,12.97V22H9.25V12.97C11.34,12.84 13,11.12 13,9V2H11V9M16,6V14H18.5V22H21V2C18.24,2 16,4.24 16,6Z",
  shower: "M9,17A1,1 0 0,1 8,18A1,1 0 0,1 7,17A1,1 0 0,1 8,16A1,1 0 0,1 9,17M13,17A1,1 0 0,1 12,18A1,1 0 0,1 11,17A1,1 0 0,1 12,16A1,1 0 0,1 13,17M17,17A1,1 0 0,1 16,18A1,1 0 0,1 15,17A1,1 0 0,1 16,16A1,1 0 0,1 17,17M19,12V13H5V12C5,8.69 7.69,6 11,6V4H13V6C16.31,6 19,8.69 19,12Z",
  stairs: "M15,5V9H11V13H7V17H3V20H10V16H14V12H18V8H22V5H15Z",
  tree: "M11,21V16.74C10.53,16.91 10.03,17 9.5,17C7,17 5,15 5,12.5C5,11.23 5.5,10.07 6.36,9.22C6.13,8.68 6,8.09 6,7.5A4.5,4.5 0 0,1 10.5,3C12.39,3 14,4.16 14.66,5.8C15.07,5.6 15.52,5.5 16,5.5A3.5,3.5 0 0,1 19.5,9C19.5,9.62 19.34,10.2 19.05,10.7C19.65,11.4 20,12.31 20,13.3C20,15.5 18.2,17.3 16,17.3C14.87,17.3 13.85,16.82 13.13,16.06L13,16.17V21H11Z",
  garage: "M19,20H17V11H7V20H5V9L12,5L19,9V20M8,12H16V14H8V12M8,15H16V17H8V15M16,18V20H8V18H16Z",
  light: "M12,2A7,7 0 0,0 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H15A1,1 0 0,0 16,17V14.74C17.81,13.47 19,11.38 19,9A7,7 0 0,0 12,2M9,21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9V21Z",
  switch: "M17,7H7A5,5 0 0,0 2,12A5,5 0 0,0 7,17H17A5,5 0 0,0 22,12A5,5 0 0,0 17,7M17,15A3,3 0 0,1 14,12A3,3 0 0,1 17,9A3,3 0 0,1 20,12A3,3 0 0,1 17,15Z",
  input_boolean: "M17,7H7A5,5 0 0,0 2,12A5,5 0 0,0 7,17H17A5,5 0 0,0 22,12A5,5 0 0,0 17,7M7,15A3,3 0 0,1 4,12A3,3 0 0,1 7,9A3,3 0 0,1 10,12A3,3 0 0,1 7,15Z",
  motion: "M13.5,5.5C14.59,5.5 15.5,4.58 15.5,3.5C15.5,2.38 14.59,1.5 13.5,1.5C12.39,1.5 11.5,2.38 11.5,3.5C11.5,4.58 12.39,5.5 13.5,5.5M9.89,19.38L10.89,15L13,17V23H15V15.5L12.89,13.5L13.5,10.5C14.79,12 16.79,13 19,13V11C17.09,11 15.5,10 14.69,8.58L13.69,7C13.29,6.38 12.69,6 12,6C11.69,6 11.5,6.08 11.19,6.08L6,8.28V13H8V9.58L9.79,8.88L8.19,17L3.29,16L2.89,18L9.89,19.38Z",
  occupancy: "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z",
  door: "M8,3C6.89,3 6,3.89 6,5V21H18V5C18,3.89 17.11,3 16,3H8M8,5H16V19H8V5M13,11V13H15V11H13Z",
  window: "M3,3H21V21H3V3M5,5V11H11V5H5M13,5V11H19V5H13M5,13V19H11V13H5M13,13V19H19V13H13Z",
  opening: "M12,3C10.89,3 10,3.89 10,5H3V19H2V21H22V19H21V5C21,3.89 20.11,3 19,3H12M12,5H19V19H12V5M5,11H8V13H5V11Z",
  binary_sensor: "M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5Z",
  temperature: "M15,13V5A3,3 0 0,0 9,5V13A5,5 0 1,0 15,13M12,4A1,1 0 0,1 13,5V8H11V5A1,1 0 0,1 12,4Z",
  humidity: "M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25Z",
  power: "M7,2V13H10V22L17,10H13L17,2H7Z",
  energy: "M16,6L18.29,8.29L13.41,13.17L9.41,9.17L2,16.59L3.41,18L9.41,12L13.41,16L19.71,9.71L22,12V6H16Z",
  illuminance: "M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M3.36,17L5.12,13.23C5.26,14 5.53,14.78 5.95,15.5C6.37,16.24 6.91,16.86 7.5,17.37L3.36,17M20.65,7L18.88,10.77C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7M20.64,17L16.5,17.36C17.09,16.85 17.62,16.22 18.04,15.5C18.46,14.77 18.73,14 18.87,13.21L20.64,17M12,22L9.59,18.56C10.33,18.83 11.14,19 12,19C12.82,19 13.63,18.83 14.37,18.56L12,22Z",
  battery: "M16,20H8V6H16M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z",
  timestamp: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z",
  sensor: "M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12C20,14.4 19,16.5 17.3,18L15.9,16.6C17.2,15.5 18,13.8 18,12A6,6 0 0,0 12,6A6,6 0 0,0 6,12C6,13.8 6.8,15.5 8.1,16.6L6.7,18C5,16.5 4,14.4 4,12A8,8 0 0,1 12,4M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9Z",
  tv: "M21,3H3C1.89,3 1,3.89 1,5V17A2,2 0 0,0 3,19H8V21H16V19H21A2,2 0 0,0 23,17V5C23,3.89 22.1,3 21,3M21,17H3V5H21V17Z",
  speaker: "M12,12A3,3 0 0,0 9,15A3,3 0 0,0 12,18A3,3 0 0,0 15,15A3,3 0 0,0 12,12M12,20A5,5 0 0,1 7,15A5,5 0 0,1 12,10A5,5 0 0,1 17,15A5,5 0 0,1 12,20M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8C10.89,8 10,7.1 10,6C10,4.89 10.89,4 12,4M17,2H7C5.89,2 5,2.89 5,4V20A2,2 0 0,0 7,22H17A2,2 0 0,0 19,20V4C19,2.89 18.1,2 17,2Z",
  media_player: "M12,3V13.55C11.41,13.21 10.73,13 10,13A4,4 0 0,0 6,17A4,4 0 0,0 10,21A4,4 0 0,0 14,17V7H18V3H12Z",
  climate: "M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6A6,6 0 0,0 6,12H8A4,4 0 0,1 12,8A4,4 0 0,1 16,12H18A6,6 0 0,0 12,6M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10Z",
  camera: "M17,10.5V7A1,1 0 0,0 16,6H4A1,1 0 0,0 3,7V17A1,1 0 0,0 4,18H16A1,1 0 0,0 17,17V13.5L21,17.5V6.5L17,10.5Z",
  image: "M8.5,13.5L11,16.5L14.5,12L19,18H5M21,19V5C21,3.89 20.1,3 19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19Z",
  tap_button: "M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,6A6,6 0 0,1 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9Z",
  remote: "M17,5H7A2,2 0 0,0 5,7V17A2,2 0 0,0 7,19H17A2,2 0 0,0 19,17V7A2,2 0 0,0 17,5M12,7A2,2 0 0,1 14,9A2,2 0 0,1 12,11A2,2 0 0,1 10,9A2,2 0 0,1 12,7M9,15A1,1 0 0,1 8,14A1,1 0 0,1 9,13A1,1 0 0,1 10,14A1,1 0 0,1 9,15M15,15A1,1 0 0,1 14,14A1,1 0 0,1 15,13A1,1 0 0,1 16,14A1,1 0 0,1 15,15Z",
  microphone: "M12,2A3,3 0 0,1 15,5V11A3,3 0 0,1 12,14A3,3 0 0,1 9,11V5A3,3 0 0,1 12,2M19,11C19,14.53 16.39,17.44 13,17.93V21H11V17.93C7.61,17.44 5,14.53 5,11H7A5,5 0 0,0 12,16A5,5 0 0,0 17,11H19Z",
  weather: "M6,19A5,5 0 0,1 1,14A5,5 0 0,1 6,9C7,6.65 9.3,5 12,5C15.43,5 18.24,7.66 18.5,11.03L19,11A4,4 0 0,1 23,15A4,4 0 0,1 19,19H6Z",
  alarm: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,7A3,3 0 0,1 15,10C15,11.31 14.17,12.42 13,12.83V16H11V12.83C9.83,12.42 9,11.31 9,10A3,3 0 0,1 12,7Z",
  lock: "M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z",
  fan: "M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z",
  cover: "M20,19V3H4V19H2V21H22V19H20M6,5H18V7H6V5M6,9H18V11H6V9M6,13H18V15H6V13Z",
  number: "M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z",
  select: "M3,4H21V8H3V4M3,10H21V14H3V10M3,16H21V20H3V16Z",
  update: "M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,7L7,12H10V16H14V12H17L12,7Z",
  scene: "M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12Z",
  script: "M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M13,9V3.5L18.5,9H13M8,13H16V15H8V13M8,17H13V19H8V17Z",
  todo: "M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M10,17L5,12L6.41,10.59L10,14.17L17.59,6.58L19,8L10,17Z",
  calendar: "M19,4H18V2H16V4H8V2H6V4H5A2,2 0 0,0 3,6V20A2,2 0 0,0 5,22H19A2,2 0 0,0 21,20V6A2,2 0 0,0 19,4M19,20H5V10H19V20M19,8H5V6H19V8Z",
  person: "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z",
  sparkle: "M12,2L14.5,9.5L22,12L14.5,14.5L12,22L9.5,14.5L2,12L9.5,9.5L12,2Z",
  wifi: "M12,21L15.6,16.2C14.6,15.45 13.35,15 12,15C10.65,15 9.4,15.45 8.4,16.2L12,21M12,3C7.95,3 4.21,4.34 1.2,6.6L3,9C5.5,7.12 8.62,6 12,6C15.38,6 18.5,7.12 21,9L22.8,6.6C19.79,4.34 16.05,3 12,3M12,9C9.3,9 6.81,9.89 4.8,11.4L6.6,13.8C8.1,12.67 9.97,12 12,12C14.03,12 15.9,12.67 17.4,13.8L19.2,11.4C17.19,9.89 14.7,9 12,9Z",
  ruler: "M1.39,18.36L3.16,16.6L4.58,18L5.64,16.95L4.22,15.54L5.64,14.12L8.11,16.6L9.17,15.54L6.7,13.06L8.11,11.65L9.53,13.06L10.59,12L9.17,10.59L10.59,9.17L13.06,11.65L14.12,10.59L11.65,8.11L13.06,6.7L14.47,8.11L15.54,7.05L14.12,5.64L15.54,4.22L18,6.7L19.07,5.64L16.6,3.16L18.36,1.39L22.61,5.64L5.64,22.61L1.39,18.36Z",
};

const COLORS = {
  area: { fill: "#10b981", stroke: "#6ee7b7", active: "#34d399", badgeBg: "rgba(16,185,129,0.22)", badgeText: "#6ee7b7" },
  entity: { fill: "#0ea5e9", stroke: "#7dd3fc", active: "#38bdf8", badgeBg: "rgba(14,165,233,0.22)", badgeText: "#7dd3fc" },
  automation: { fill: "#f59e0b", stroke: "#fcd34d", active: "#fbbf24", badgeBg: "rgba(245,158,11,0.22)", badgeText: "#fcd34d" },
};

const EDGE_COLORS = {
  area_member: "rgba(148, 163, 184, 0.24)",
  automation_entity: "rgba(245, 158, 11, 0.34)",
  automation_area: "rgba(52, 211, 153, 0.34)",
  automation_automation: "rgba(251, 191, 36, 0.42)",
  group_member: "rgba(56, 189, 248, 0.40)",
};

const REL_LABELS = {
  area_member: "in area",
  automation_entity: "automation",
  automation_area: "targets area",
  automation_automation: "chains",
  group_member: "group member",
};

// Mirrors Repos/area-card/src/sections.ts classification for primary vs secondary device entities
const OCCUPANCY_CLASSES = new Set(["occupancy", "motion", "presence", "chair", "bed"]);
const OPENING_CLASSES = new Set(["door", "window", "opening", "garage_door"]);
const DIRECT_CLIMATE_CLASSES = new Set([
  "temperature",
  "humidity",
  "illuminance",
  "carbon_dioxide",
  "carbon_monoxide",
  "pm1",
  "pm25",
  "pm10",
  "aqi",
  "volatile_organic_compounds",
  "volatile_organic_compounds_parts",
  "moisture",
]);
const PRIMARY_DEVICE_DOMAINS = new Set([
  "climate",
  "humidifier",
  "water_heater",
  "light",
  "media_player",
  "camera",
  "switch",
  "cover",
  "lock",
  "alarm_control_panel",
  "vacuum",
  "fan",
  "assist_satellite",
]);
const JUNK_AUX_DOMAINS = new Set([
  "update",
  "button",
  "number",
  "select",
  "image",
  "remote",
  "ai_task",
  "conversation",
]);
const TROUBLE_RE = /(?:_trouble|_malfunction|_failure|_alert|_not_responding|_not_reachable|_alarm_in_memory|_low_battery|_battery_charging|_smoke_sensor_reset|_keyboard_focus|_overheat_protection|_internal_temperature|_battery_status)(?:_\d+)?$/;

let _d3Promise = null;
function loadD3() {
  if (!_d3Promise) {
    _d3Promise = import("https://cdn.jsdelivr.net/npm/d3@7/+esm")
      .catch(() => import("https://esm.sh/d3@7"));
  }
  return _d3Promise;
}

// --- Server-side persistence for filters & node layouts ---

function normalizeFloorFilters(floorFilters) {
  if (!Array.isArray(floorFilters)) {
    if (typeof floorFilters === "string" && floorFilters && floorFilters !== "All") {
      return [floorFilters];
    }
    return [];
  }
  return [...new Set(floorFilters.filter((f) => f && f !== "All"))].sort();
}

function getFloorLayoutKey(floorFilters) {
  const norm = normalizeFloorFilters(floorFilters);
  return norm.length ? norm.join("+") : "All";
}

function formatFloorLabel(floorFilters) {
  const norm = normalizeFloorFilters(floorFilters);
  if (norm.length === 0) return "All Floors";
  if (norm.length <= 2) return norm.join(", ");
  return `${norm.length} floors`;
}

function readPersistedFilters(hass, layoutStore = null) {
  const junkState = hass?.states?.[JUNK_HELPER]?.state;
  const floorState = hass?.states?.[FLOOR_HELPER]?.state;
  const floorOptions = hass?.states?.[FLOOR_HELPER]?.attributes?.options;
  const storeFloors = layoutStore?.floorFilters;
  let floorFilters;
  if (Array.isArray(storeFloors)) {
    floorFilters = normalizeFloorFilters(storeFloors);
  } else if (floorState && floorState !== "unknown" && floorState !== "unavailable" && floorState !== "All") {
    floorFilters = [floorState];
  } else {
    floorFilters = [];
  }
  return {
    junkFilter: junkState ? junkState === "on" : true,
    floorFilters,
    floorOptions: Array.isArray(floorOptions) && floorOptions.length ? floorOptions : null,
  };
}

async function saveJunkFilter(hass, enabled) {
  if (!hass?.callService) return;
  try {
    await hass.callService("input_boolean", enabled ? "turn_on" : "turn_off", {
      entity_id: JUNK_HELPER,
    });
  } catch (e) {
    console.warn("Failed to persist junk filter:", e);
  }
}

function setPersistedFloorFilters(hass, store, floorFilters) {
  const norm = normalizeFloorFilters(floorFilters);
  store.floorFilters = norm;
  scheduleSaveLayoutStore(hass, store, true);
  if (hass?.callService) {
    const helperVal = norm.length === 1 ? norm[0] : "All";
    hass.callService("input_select", "select_option", {
      entity_id: FLOOR_HELPER,
      option: helperVal,
    }).catch(() => {});
  }
}

function setPersistedBundleSimilar(hass, store, enabled) {
  store.bundleSimilar = Boolean(enabled);
  scheduleSaveLayoutStore(hass, store, true);
}

function getBundleSimilarFlag(layoutStore) {
  return layoutStore?.bundleSimilar !== false;
}

// Layout store shape in HA frontend user_data:
// {
//   kindFilters: { area: true, entity: true, automation: true },
//   floors: {
//     "<floorName>": {
//       positions: { "<nodeId>": [x, y], ... }
//     }
//   }
// }
async function loadLayoutStore(hass, force = false) {
  if (!force && window.__wonderwoodLayoutStore) {
    return window.__wonderwoodLayoutStore;
  }
  let store = null;
  if (hass?.callWS) {
    try {
      const res = await hass.callWS({ type: "frontend/get_user_data", key: LAYOUT_STORAGE_KEY });
      if (res?.value && typeof res.value === "object") {
        store = res.value;
      }
    } catch (e) {
      console.warn("frontend/get_user_data failed:", e);
    }
  }
  if (!store) {
    try {
      const raw = localStorage.getItem(LAYOUT_STORAGE_KEY);
      if (raw) store = JSON.parse(raw);
    } catch (_) {}
  }
  if (!store || typeof store !== "object") {
    store = { kindFilters: { area: true, entity: true, automation: true }, floors: {} };
  }
  if (!store.floors) store.floors = {};
  if (!store.kindFilters) store.kindFilters = { area: true, entity: true, automation: true };
  window.__wonderwoodLayoutStore = store;
  return store;
}

let _saveLayoutTimer = null;
function scheduleSaveLayoutStore(hass, store, immediate = false) {
  window.__wonderwoodLayoutStore = store;
  try {
    localStorage.setItem(LAYOUT_STORAGE_KEY, JSON.stringify(store));
  } catch (_) {}

  const doSave = async () => {
    if (!hass?.callWS) return;
    try {
      await hass.callWS({
        type: "frontend/set_user_data",
        key: LAYOUT_STORAGE_KEY,
        value: store,
      });
    } catch (e) {
      console.warn("frontend/set_user_data failed:", e);
    }
  };

  if (_saveLayoutTimer) clearTimeout(_saveLayoutTimer);
  if (immediate) {
    doSave();
  } else {
    _saveLayoutTimer = setTimeout(doSave, 350);
  }
}

function getFloorPositions(store, floorKey) {
  return store?.floors?.[floorKey]?.positions || null;
}

function setFloorPositions(hass, store, floorKey, positions, immediate = false) {
  if (!store.floors) store.floors = {};
  if (positions) {
    store.floors[floorKey] = { positions };
  } else {
    delete store.floors[floorKey];
  }
  scheduleSaveLayoutStore(hass, store, immediate);
}

function setPersistedKindFilters(hass, store, kindFilters) {
  store.kindFilters = { ...kindFilters };
  scheduleSaveLayoutStore(hass, store, true);
}

function pickAreaIcon(mdiIcon) {
  const s = (mdiIcon || "").toLowerCase();
  if (s.includes("sofa") || s.includes("couch")) return ICONS.sofa;
  if (s.includes("bed")) return ICONS.bed;
  if (s.includes("stove") || s.includes("silverware") || s.includes("kitchen")) return ICONS.stove;
  if (s.includes("cabin") || s.includes("home-variant")) return ICONS.cabin;
  if (s.includes("office") || s.includes("desk")) return ICONS.office;
  if (s.includes("food") || s.includes("table") || s.includes("dining")) return ICONS.dining;
  if (s.includes("shower") || s.includes("toilet") || s.includes("bathtub")) return ICONS.shower;
  if (s.includes("stairs")) return ICONS.stairs;
  if (s.includes("tree") || s.includes("pine") || s.includes("flower")) return ICONS.tree;
  if (s.includes("garage") || s.includes("car")) return ICONS.garage;
  if (s.includes("door")) return ICONS.door;
  return ICONS.area;
}

function pickEntityIcon(domain, deviceClass) {
  const dc = (deviceClass || "").toLowerCase();
  if (domain === "light") return ICONS.light;
  if (domain === "switch") return ICONS.switch;
  if (domain === "input_boolean") return ICONS.input_boolean;
  if (domain === "climate") return ICONS.climate;
  if (domain === "camera") return ICONS.camera;
  if (domain === "image") return ICONS.image;
  if (domain === "cover") return ICONS.cover;
  if (domain === "fan") return ICONS.fan;
  if (domain === "lock") return ICONS.lock;
  if (domain === "button" || domain === "input_button") return ICONS.tap_button;
  if (domain === "remote") return ICONS.remote;
  if (domain === "assist_satellite" || domain === "conversation") return ICONS.microphone;
  if (domain === "ai_task") return ICONS.sparkle;
  if (domain === "weather") return ICONS.weather;
  if (domain === "alarm_control_panel") return ICONS.alarm;
  if (domain === "number" || domain === "input_number") return ICONS.number;
  if (domain === "select" || domain === "input_select") return ICONS.select;
  if (domain === "update") return ICONS.update;
  if (domain === "scene") return ICONS.scene;
  if (domain === "script") return ICONS.script;
  if (domain === "todo") return ICONS.todo;
  if (domain === "calendar") return ICONS.calendar;
  if (domain === "person" || domain === "device_tracker") return ICONS.person;

  if (domain === "media_player") {
    if (dc === "tv") return ICONS.tv;
    if (dc === "speaker") return ICONS.speaker;
    return ICONS.media_player;
  }
  if (domain === "binary_sensor") {
    if (dc === "motion") return ICONS.motion;
    if (dc === "occupancy" || dc === "presence") return ICONS.occupancy;
    if (dc === "door") return ICONS.door;
    if (dc === "window") return ICONS.window;
    if (dc === "opening" || dc === "garage_door") return ICONS.opening;
    if (dc === "lock") return ICONS.lock;
    if (dc === "battery" || dc === "battery_charging") return ICONS.battery;
    if (dc === "connectivity") return ICONS.wifi;
    if (dc === "moisture") return ICONS.humidity;
    if (dc === "power" || dc === "plug") return ICONS.power;
    return ICONS.binary_sensor;
  }
  if (domain === "sensor") {
    if (dc === "temperature") return ICONS.temperature;
    if (dc === "humidity" || dc === "moisture") return ICONS.humidity;
    if (dc === "power" || dc === "voltage" || dc === "current" || dc === "power_factor" || dc === "frequency") return ICONS.power;
    if (dc === "energy") return ICONS.energy;
    if (dc === "illuminance") return ICONS.illuminance;
    if (dc === "battery") return ICONS.battery;
    if (dc === "timestamp" || dc === "duration") return ICONS.timestamp;
    if (dc === "distance") return ICONS.ruler;
    if (dc === "data_rate" || dc === "data_size" || dc === "signal_strength") return ICONS.wifi;
    return ICONS.sensor;
  }
  return ICONS.entity;
}

function relativeTime(iso) {
  if (!iso) return "Never";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return String(iso);
  const diff = Math.max(0, Math.floor((Date.now() - d.getTime()) / 1000));
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isKioskSatelliteDevice(dev) {
  return /kiosk[\s_-]*satellite/i.test(dev?.manufacturer || "");
}

function isPrimaryDeviceEntity(eid, domain, deviceClass, reg, dev, satelliteDevices) {
  if (reg?.entity_category === "diagnostic" || reg?.entity_category === "config") return false;
  if (reg?.platform === "bermuda") return false;
  if (eid.includes("led_control") || /^switch\..*_led$/.test(eid)) return false;
  if (reg?.device_id && satelliteDevices.has(reg.device_id)) {
    return domain === "assist_satellite";
  }
  if (PRIMARY_DEVICE_DOMAINS.has(domain)) return true;
  if (domain === "binary_sensor") {
    if (deviceClass && (OCCUPANCY_CLASSES.has(deviceClass) || OPENING_CLASSES.has(deviceClass))) return true;
    return false;
  }
  if (domain === "sensor") {
    if (deviceClass && DIRECT_CLIMATE_CLASSES.has(deviceClass) && !TROUBLE_RE.test(eid)) return true;
    return false;
  }
  return false;
}

function isSecondaryJunkEntity(eid, domain, deviceClass, reg, dev, satelliteDevices, devicesWithPrimary) {
  if (reg?.entity_category === "diagnostic" || reg?.entity_category === "config") return true;
  if (reg?.platform === "bermuda") return true;
  if (eid.includes("led_control") || /^switch\..*_led$/.test(eid)) return true;
  if (TROUBLE_RE.test(eid)) return true;
  if (reg?.device_id && satelliteDevices.has(reg.device_id) && domain !== "assist_satellite") return true;
  if (JUNK_AUX_DOMAINS.has(domain)) return true;
  if (domain === "sensor" || domain === "binary_sensor") {
    if (deviceClass === "battery") return true;
    if (isPrimaryDeviceEntity(eid, domain, deviceClass, reg, dev, satelliteDevices)) return false;
    if (reg?.device_id && devicesWithPrimary.has(reg.device_id)) return true;
    if (reg?.device_id && ["power", "energy", "voltage", "current", "power_factor", "frequency", "timestamp", "duration", "data_rate", "data_size", "signal_strength", "distance"].includes(deviceClass || "")) {
      return true;
    }
    if (reg?.device_id) return true;
  }
  return false;
}

async function fetchBaseGraphData(hass, forceRefresh = false) {
  if (!forceRefresh && window.__wonderwoodGraphBase && (Date.now() - window.__wonderwoodGraphBase.ts < 60000)) {
    return window.__wonderwoodGraphBase.data;
  }

  const [areas, devices, entities, floors] = await Promise.all([
    hass.callWS({ type: "config/area_registry/list" }),
    hass.callWS({ type: "config/device_registry/list" }),
    hass.callWS({ type: "config/entity_registry/list" }),
    hass.callWS({ type: "config/floor_registry/list" }).catch(() => []),
  ]);

  const floorMap = new Map(floors.map((f) => [f.floor_id, f.name]));
  const floorNames = floors.map((f) => f.name).filter(Boolean);
  const areaMap = new Map(areas.map((a) => [a.area_id, a]));
  const deviceMap = new Map(devices.map((d) => [d.id, d]));
  const entRegMap = new Map(entities.map((e) => [e.entity_id, e]));
  const states = hass.states || {};

  const satelliteDevices = new Set();
  for (const e of entities) {
    if (!e.device_id) continue;
    const dom = e.entity_id.split(".")[0];
    if (dom === "assist_satellite" || isKioskSatelliteDevice(deviceMap.get(e.device_id))) {
      satelliteDevices.add(e.device_id);
    }
  }

  const devicesWithPrimary = new Set();
  for (const [eid, st] of Object.entries(states)) {
    if (eid.startsWith("automation.")) continue;
    const reg = entRegMap.get(eid);
    if (!reg?.device_id || reg.disabled_by || reg.hidden_by) continue;
    const dom = eid.split(".")[0];
    const dc = st.attributes?.device_class || reg.original_device_class || null;
    if (isPrimaryDeviceEntity(eid, dom, dc, reg, deviceMap.get(reg.device_id), satelliteDevices)) {
      devicesWithPrimary.add(reg.device_id);
    }
  }

  const autoIds = Object.keys(states).filter((eid) => eid.startsWith("automation."));
  const autoRelated = new Map();
  const BATCH = 25;
  for (let i = 0; i < autoIds.length; i += BATCH) {
    const chunk = autoIds.slice(i, i + BATCH);
    const results = await Promise.all(
      chunk.map((eid) =>
        hass.callWS({ type: "search/related", item_type: "automation", item_id: eid }).catch(() => ({}))
      )
    );
    chunk.forEach((eid, idx) => autoRelated.set(eid, results[idx] || {}));
  }

  const autoReferencedEntities = new Set();
  for (const rel of autoRelated.values()) {
    for (const eid of rel.entity || []) autoReferencedEntities.add(eid);
  }

  const nodesMap = new Map();
  const edgeMap = new Map();

  function addEdge(source, target, rel) {
    if (!source || !target || source === target) return;
    if (!nodesMap.has(source) || !nodesMap.has(target)) return;
    const key = source < target ? `${source}|${target}|${rel}` : `${target}|${source}|${rel}`;
    if (!edgeMap.has(key)) {
      edgeMap.set(key, { source, target, rel });
    }
  }

  for (const a of areas) {
    const id = `area:${a.area_id}`;
    nodesMap.set(id, {
      id,
      rawId: a.area_id,
      kind: "area",
      name: a.name || a.area_id,
      iconPath: pickAreaIcon(a.icon),
      mdiIcon: a.icon || "mdi:home-outline",
      floorId: a.floor_id || null,
      floor: a.floor_id ? (floorMap.get(a.floor_id) || a.floor_id) : null,
      radius: 16,
      active: true,
      isSecondaryJunk: false,
    });
  }

  for (const eid of autoIds) {
    const st = states[eid];
    const reg = entRegMap.get(eid);
    const attrs = st.attributes || {};
    const areaId = reg?.area_id || null;
    const areaObj = areaId ? areaMap.get(areaId) : null;
    nodesMap.set(eid, {
      id: eid,
      rawId: eid,
      kind: "automation",
      domain: "automation",
      name: attrs.friendly_name || reg?.name || eid,
      iconPath: ICONS.automation,
      state: st.state,
      mode: attrs.mode || "single",
      lastTriggered: attrs.last_triggered || null,
      areaId,
      areaName: areaObj ? areaObj.name : null,
      floor: areaObj?.floor_id ? (floorMap.get(areaObj.floor_id) || areaObj.floor_id) : null,
      radius: 13,
      active: st.state === "on",
      isSecondaryJunk: false,
    });
  }

  for (const [eid, st] of Object.entries(states)) {
    if (eid.startsWith("automation.")) continue;
    if (eid === JUNK_HELPER || eid === FLOOR_HELPER) continue;
    const reg = entRegMap.get(eid);
    const isReferencedByAuto = autoReferencedEntities.has(eid);
    if (!isReferencedByAuto) {
      if (reg?.disabled_by || reg?.hidden_by) continue;
      if (reg?.entity_category === "config" || reg?.entity_category === "diagnostic") continue;
    }
    const domain = eid.split(".")[0];
    const attrs = st.attributes || {};
    const deviceClass = attrs.device_class || reg?.original_device_class || null;
    const dev = reg?.device_id ? deviceMap.get(reg.device_id) : null;
    const areaId = reg?.area_id || dev?.area_id || null;
    const areaObj = areaId ? areaMap.get(areaId) : null;
    const isActive = ["on", "playing", "open", "home", "active", "unlocked", "heat", "cool"].includes(String(st.state).toLowerCase());
    const junk = isSecondaryJunkEntity(eid, domain, deviceClass, reg, dev, satelliteDevices, devicesWithPrimary);

    nodesMap.set(eid, {
      id: eid,
      rawId: eid,
      kind: "entity",
      domain,
      deviceClass,
      name: attrs.friendly_name || reg?.name || reg?.original_name || eid,
      iconPath: pickEntityIcon(domain, deviceClass),
      state: st.state,
      unit: attrs.unit_of_measurement || null,
      areaId,
      areaName: areaObj ? areaObj.name : null,
      floor: areaObj?.floor_id ? (floorMap.get(areaObj.floor_id) || areaObj.floor_id) : null,
      deviceId: reg?.device_id || null,
      deviceName: dev?.name_by_user || dev?.name || null,
      brightness: attrs.brightness != null ? Math.round((attrs.brightness / 255) * 100) + "%" : null,
      temperature: attrs.current_temperature != null ? attrs.current_temperature : null,
      radius: 10.5,
      active: isActive,
      isSecondaryJunk: junk,
    });
  }

  for (const node of nodesMap.values()) {
    if (node.kind === "entity" && node.areaId && areaMap.has(node.areaId)) {
      addEdge(node.id, `area:${node.areaId}`, "area_member");
    }
    if (node.kind === "automation" && node.areaId && areaMap.has(node.areaId)) {
      addEdge(node.id, `area:${node.areaId}`, "automation_area");
    }
  }

  for (const [aid, rel] of autoRelated.entries()) {
    for (const targetEid of rel.entity || []) {
      if (targetEid === aid) continue;
      if (targetEid.startsWith("automation.")) {
        addEdge(aid, targetEid, "automation_automation");
      } else {
        addEdge(aid, targetEid, "automation_entity");
      }
    }
    for (const targetAuto of rel.automation || []) {
      if (targetAuto !== aid) addEdge(aid, targetAuto, "automation_automation");
    }
    for (const targetArea of rel.area || []) {
      addEdge(aid, `area:${targetArea}`, "automation_area");
    }
  }

  for (const [eid, st] of Object.entries(states)) {
    const members = st.attributes?.entity_id;
    if (Array.isArray(members) && nodesMap.has(eid)) {
      for (const m of members) {
        if (typeof m === "string" && nodesMap.has(m)) {
          addEdge(m, eid, "group_member");
        }
      }
    }
  }

  const baseData = {
    nodesMap,
    edges: Array.from(edgeMap.values()),
    floors: floorNames,
  };
  window.__wonderwoodGraphBase = { ts: Date.now(), data: baseData };
  return baseData;
}

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

function buildFilteredGraph(baseData, { junkFilter = true, floorFilters = [], floorFilter = "All", bundleSimilar = false } = {}) {
  const { nodesMap, edges, floors } = baseData;

  const hasNonAreaRel = new Set();
  for (const e of edges) {
    if (e.rel !== "area_member") {
      hasNonAreaRel.add(e.source);
      hasNonAreaRel.add(e.target);
    }
  }

  let kept = new Set();
  for (const [id, node] of nodesMap.entries()) {
    if (junkFilter && node.kind === "entity" && node.isSecondaryJunk && !hasNonAreaRel.has(id)) {
      continue;
    }
    kept.add(id);
  }

  const activeFloors = normalizeFloorFilters(
    Array.isArray(floorFilters) && floorFilters.length ? floorFilters : floorFilter
  );
  if (activeFloors.length > 0) {
    const activeFloorSet = new Set(activeFloors);
    const floorAreaIds = new Set();
    const floorKeep = new Set();

    for (const id of kept) {
      const n = nodesMap.get(id);
      if (n.kind === "area" && n.floor && activeFloorSet.has(n.floor)) {
        floorAreaIds.add(n.rawId);
        floorKeep.add(id);
      }
    }

    for (const id of kept) {
      const n = nodesMap.get(id);
      if (n.kind === "entity" && n.areaId && floorAreaIds.has(n.areaId)) {
        floorKeep.add(id);
      }
    }

    for (const e of edges) {
      if (!kept.has(e.source) || !kept.has(e.target)) continue;
      const ns = nodesMap.get(e.source);
      const nt = nodesMap.get(e.target);
      if (ns.kind === "automation" && floorKeep.has(e.target)) floorKeep.add(e.source);
      if (nt.kind === "automation" && floorKeep.has(e.source)) floorKeep.add(e.target);
    }
    for (const id of kept) {
      const n = nodesMap.get(id);
      if (n.kind === "automation" && n.areaId && floorAreaIds.has(n.areaId)) {
        floorKeep.add(id);
      }
    }

    for (const e of edges) {
      if (!kept.has(e.source) || !kept.has(e.target)) continue;
      const ns = nodesMap.get(e.source);
      const nt = nodesMap.get(e.target);
      if (floorKeep.has(e.source) && nt.kind === "entity" && !nt.areaId) floorKeep.add(e.target);
      if (floorKeep.has(e.target) && ns.kind === "entity" && !ns.areaId) floorKeep.add(e.source);
    }

    kept = floorKeep;
  }

  const keptEdges = [];
  const adj = new Map();
  for (const e of edges) {
    if (kept.has(e.source) && kept.has(e.target)) {
      keptEdges.push({ source: e.source, target: e.target, rel: e.rel });
      if (!adj.has(e.source)) adj.set(e.source, []);
      if (!adj.has(e.target)) adj.set(e.target, []);
      adj.get(e.source).push({ id: e.target, rel: e.rel });
      adj.get(e.target).push({ id: e.source, rel: e.rel });
    }
  }

  const order = { area: 0, automation: 1, entity: 2 };
  let workingNodesMap = new Map();
  let workingEdges = keptEdges;

  if (bundleSimilar) {
    const sigGroups = new Map();
    for (const id of kept) {
      const conns = adj.get(id);
      if (!conns || conns.length === 0) continue;
      const base = nodesMap.get(id);
      if (base.kind !== "entity") continue;
      const sig = conns
        .map((c) => `${c.id}|${c.rel}`)
        .sort()
        .join(";");
      if (!sigGroups.has(sig)) sigGroups.set(sig, []);
      sigGroups.get(sig).push(id);
    }

    const bundledIds = new Set();
    const idRemap = new Map();
    for (const [sig, memberIds] of sigGroups.entries()) {
      if (memberIds.length < 2) continue;
      const members = memberIds
        .map((mid) => nodesMap.get(mid))
        .sort((a, b) => a.name.localeCompare(b.name));
      const bundleId = `bundle:${hashString(sig)}`;
      for (const mid of memberIds) {
        bundledIds.add(mid);
        idRemap.set(mid, bundleId);
      }
      const domains = [...new Set(members.map((m) => m.domain).filter(Boolean))];
      const areaNames = [...new Set(members.map((m) => m.areaName).filter(Boolean))];
      const labelType = domains.length === 1 ? `${domains[0].replace(/_/g, " ")}s` : "entities";
      const activeCount = members.filter((m) => m.active).length;
      const radius = Math.min(30, Math.round((14 + Math.sqrt(members.length) * 3.5) * 10) / 10);
      workingNodesMap.set(bundleId, {
        id: bundleId,
        rawId: `${members.length} ${labelType}`,
        kind: "entity",
        domain: domains.length === 1 ? domains[0] : "bundle",
        name: `${members.length}x ${labelType}`,
        iconPath: ICONS.entity,
        state: `${activeCount}/${members.length} active`,
        areaId: members[0]?.areaId || null,
        areaName: areaNames.length === 1 ? areaNames[0] : null,
        floor: members[0]?.floor || null,
        radius,
        active: activeCount > 0,
        isSecondaryJunk: false,
        isBundle: true,
        bundleCount: members.length,
        bundleDomains: domains,
        bundleMembers: members,
      });
    }

    for (const id of kept) {
      if (!bundledIds.has(id)) {
        workingNodesMap.set(id, nodesMap.get(id));
      }
    }

    const dedupEdges = new Map();
    for (const e of keptEdges) {
      const s = idRemap.get(e.source) || e.source;
      const t = idRemap.get(e.target) || e.target;
      if (s === t) continue;
      const key = s < t ? `${s}|${t}|${e.rel}` : `${t}|${s}|${e.rel}`;
      if (!dedupEdges.has(key)) {
        dedupEdges.set(key, { source: s, target: t, rel: e.rel });
      }
    }
    workingEdges = [...dedupEdges.values()];
  } else {
    for (const id of kept) {
      workingNodesMap.set(id, nodesMap.get(id));
    }
  }

  const workingAdj = new Map();
  for (const e of workingEdges) {
    if (!workingAdj.has(e.source)) workingAdj.set(e.source, []);
    if (!workingAdj.has(e.target)) workingAdj.set(e.target, []);
    workingAdj.get(e.source).push({ id: e.target, rel: e.rel });
    workingAdj.get(e.target).push({ id: e.source, rel: e.rel });
  }

  const finalNodes = [];
  const finalIds = new Set();
  for (const [id, base] of workingNodesMap.entries()) {
    const conns = workingAdj.get(id);
    if (!conns || conns.length === 0) continue;
    const node = {
      ...base,
      degree: conns.length,
      connections: conns
        .map((c) => {
          const other = workingNodesMap.get(c.id);
          return {
            id: c.id,
            name: other?.name || c.id,
            kind: other?.kind || "entity",
            rel: c.rel,
            relLabel: REL_LABELS[c.rel] || c.rel,
          };
        })
        .sort((a, b) => (order[a.kind] - order[b.kind]) || a.name.localeCompare(b.name)),
    };
    finalNodes.push(node);
    finalIds.add(id);
  }

  const finalEdges = workingEdges.filter((e) => finalIds.has(e.source) && finalIds.has(e.target));
  const counts = {
    area: finalNodes.filter((n) => n.kind === "area").length,
    entity: finalNodes.filter((n) => n.kind === "entity").length,
    automation: finalNodes.filter((n) => n.kind === "automation").length,
    edges: finalEdges.length,
  };

  return { nodes: finalNodes, edges: finalEdges, counts, floors };
}

function buildTooltipHtml(node, maxConns = 12, interactive = false) {
  const c = COLORS[node.kind] || COLORS.entity;
  const kindLabel = node.isBundle
    ? `${node.bundleCount}x Bundle`
    : node.kind.charAt(0).toUpperCase() + node.kind.slice(1);
  const props = [];

  if (node.isBundle) {
    props.push(["Entities", node.bundleCount]);
    props.push(["Status", node.state]);
    if (node.areaName) props.push(["Area", node.areaName]);
    if (node.bundleDomains?.length) props.push(["Domains", node.bundleDomains.join(", ")]);
  } else if (node.kind === "entity") {
    const stateVal = node.unit ? `${node.state} ${node.unit}` : node.state;
    props.push(["State", stateVal]);
    props.push(["Domain", node.domain]);
    if (node.deviceClass) props.push(["Class", node.deviceClass]);
    if (node.areaName) props.push(["Area", node.areaName]);
    if (node.brightness) props.push(["Brightness", node.brightness]);
    if (node.temperature != null) props.push(["Temp", `${node.temperature}°`]);
    if (node.deviceName) props.push(["Device", node.deviceName]);
  } else if (node.kind === "area") {
    if (node.floor) props.push(["Floor", node.floor]);
    const entCount = node.connections.filter((x) => x.kind === "entity").length;
    const autoCount = node.connections.filter((x) => x.kind === "automation").length;
    props.push(["Entities", entCount]);
    props.push(["Automations", autoCount]);
    props.push(["Total Links", node.degree]);
  } else if (node.kind === "automation") {
    props.push(["State", node.state]);
    props.push(["Triggered", relativeTime(node.lastTriggered)]);
    props.push(["Mode", node.mode]);
    if (node.areaName) props.push(["Area", node.areaName]);
  }

  const propsHtml = props
    .map(
      ([k, v]) =>
        `<div class="tt-prop"><span class="tt-k">${escapeHtml(k)}</span><span class="tt-v">${escapeHtml(v)}</span></div>`
    )
    .join("");

  const shown = node.connections.slice(0, maxConns);
  const extra = node.connections.length - shown.length;
  const connsHtml = shown
    .map((conn) => {
      const cc = COLORS[conn.kind] || COLORS.entity;
      const cls = interactive ? "tt-conn tt-conn-btn" : "tt-conn";
      const dataAttr = interactive ? ` data-node-id="${escapeHtml(conn.id)}"` : "";
      return `<div class="${cls}"${dataAttr}>
        <span class="tt-dot" style="background:${cc.fill}"></span>
        <span class="tt-cname">${escapeHtml(conn.name)}</span>
        <span class="tt-crel">${escapeHtml(conn.relLabel)}</span>
      </div>`;
    })
    .join("");

  let membersHtml = "";
  if (node.isBundle && Array.isArray(node.bundleMembers)) {
    const shownMembers = node.bundleMembers.slice(0, maxConns);
    const extraMembers = node.bundleMembers.length - shownMembers.length;
    const mRows = shownMembers
      .map((m) => {
        const stText = m.unit ? `${m.state} ${m.unit}` : m.state;
        return `<div class="tt-conn">
          <span class="tt-dot" style="background:${m.active ? COLORS.entity.active : "#0369a1"}"></span>
          <span class="tt-cname">${escapeHtml(m.name)}</span>
          <span class="tt-crel">${escapeHtml(stText)}</span>
        </div>`;
      })
      .join("");
    membersHtml = `
      <div class="tt-sec-title">Bundled Entities (${node.bundleMembers.length})</div>
      <div class="tt-conns" style="margin-bottom:8px">${mRows}${extraMembers > 0 ? `<div class="tt-more">+${extraMembers} more</div>` : ""}</div>
    `;
  }

  return `
    <div class="tt-head">
      <div class="tt-icon" style="background:${c.fill}">
        ${node.isBundle ? `<span style="color:#fff;font-weight:700;font-size:11px">${node.bundleCount}x</span>` : `<svg viewBox="0 0 24 24"><path d="${node.iconPath}" fill="#fff"/></svg>`}
      </div>
      <div class="tt-titles">
        <div class="tt-name">${escapeHtml(node.name)}</div>
        <div class="tt-id">${escapeHtml(node.rawId)}</div>
      </div>
      <span class="tt-badge" style="background:${c.badgeBg};color:${c.badgeText}">${kindLabel}</span>
    </div>
    <div class="tt-props">${propsHtml}</div>
    ${membersHtml}
    <div class="tt-sec-title">${node.isBundle ? "Shared Connections" : "Connections"} (${node.connections.length})</div>
    <div class="tt-conns">${connsHtml}${extra > 0 ? `<div class="tt-more">+${extra} more</div>` : ""}</div>
  `;
}

const TOOLTIP_STYLES = `
  .tooltip {
    position: fixed;
    z-index: 100001;
    pointer-events: none;
    width: 290px;
    max-width: calc(100vw - 24px);
    background: #0f172a;
    border: 1px solid rgba(148, 163, 184, 0.32);
    border-radius: 14px;
    padding: 12px;
    color: #f8fafc;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.75);
    font-family: var(--paper-font-body1_-_font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
    font-size: 12px;
    line-height: 1.35;
    display: none;
  }
  .tooltip.visible { display: block; }
  .tt-head { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
  .tt-icon {
    width: 28px; height: 28px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  }
  .tt-icon svg { width: 16px; height: 16px; }
  .tt-titles { min-width: 0; flex: 1; }
  .tt-name { font-weight: 600; font-size: 13px; color: #f8fafc; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .tt-id { font-size: 10.5px; color: #94a3b8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .tt-badge { font-size: 10px; font-weight: 600; padding: 2px 7px; border-radius: 999px; flex-shrink: 0; letter-spacing: 0.02em; }
  .tt-props {
    display: grid; grid-template-columns: 1fr 1fr; gap: 4px 10px;
    padding: 8px 0; border-top: 1px solid rgba(255, 255, 255, 0.08);
    border-bottom: 1px solid rgba(255, 255, 255, 0.08); margin-bottom: 8px;
  }
  .tt-prop { display: flex; flex-direction: column; min-width: 0; }
  .tt-k { font-size: 10px; text-transform: uppercase; letter-spacing: 0.04em; color: #94a3b8; }
  .tt-v { font-size: 11.5px; color: #e2e8f0; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .tt-sec-title { font-size: 10.5px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: #94a3b8; margin-bottom: 5px; }
  .tt-conns { display: flex; flex-direction: column; gap: 3px; max-height: 210px; overflow-y: auto; }
  .tt-conn { display: flex; align-items: center; gap: 6px; padding: 2px 4px; border-radius: 6px; }
  .tt-conn-btn { cursor: pointer; }
  .tt-conn-btn:hover { background: rgba(255, 255, 255, 0.08); }
  .tt-dot { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; }
  .tt-cname { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #e2e8f0; font-size: 11.5px; }
  .tt-crel { font-size: 10px; color: #64748b; flex-shrink: 0; }
  .tt-more { font-size: 11px; color: #94a3b8; padding: 2px 4px; font-style: italic; }
`;

function snapshotPositions(nodes) {
  const out = {};
  for (const n of nodes) {
    if (Number.isFinite(n.x) && Number.isFinite(n.y)) {
      out[n.id] = [Math.round(n.x * 10) / 10, Math.round(n.y * 10) / 10];
    }
  }
  return out;
}

// Shared D3 force-graph renderer in canonical (0, 0)-centered coordinates so
// full-screen layouts map 1-to-1 onto the collapsed square card.
function mountForceGraph({
  d3,
  svgEl,
  tooltipEl,
  rawData,
  isFullscreen,
  savedPositions,
  initialKindFilters,
  onNodeClick,
  onPositionsSaved,
}) {
  const nodes = rawData.nodes.map((n) => ({ ...n }));
  const edges = rawData.edges.map((e) => ({ ...e }));

  // Compute circle-packed child coordinates for bundled entity nodes before simulation & fitToView
  for (const n of nodes) {
    if (n.isBundle && Array.isArray(n.bundleMembers) && n.bundleMembers.length >= 2) {
      const count = n.bundleMembers.length;
      const miniR = count <= 4 ? 7.5 : count <= 9 ? 6.5 : count <= 16 ? 5.5 : 4.5;
      const padR = miniR + 1.1;
      const packed = d3.packSiblings(
        n.bundleMembers.map((m) => ({
          member: m,
          cr: miniR,
          r: padR,
        }))
      );
      const enc = d3.packEnclose(packed);
      n._packedChildren = packed.map((p) => ({
        member: p.member,
        cx: p.x - enc.x,
        cy: p.y - enc.y,
        cr: p.cr,
      }));
      n.radius = Math.max(18, Math.ceil(enc.r + 3.5));
    }
  }

  const rect = svgEl.getBoundingClientRect();
  let width = Math.max(rect.width || (isFullscreen ? window.innerWidth : 352), 200);
  let height = Math.max(rect.height || (isFullscreen ? window.innerHeight : 352), 200);

  // Seed node positions from savedPositions (in canonical 0,0 space)
  let savedCount = 0;
  let newCount = 0;
  const savedSet = new Set();
  if (savedPositions && typeof savedPositions === "object") {
    for (const n of nodes) {
      const p = savedPositions[n.id];
      if (Array.isArray(p) && p.length === 2 && Number.isFinite(p[0]) && Number.isFinite(p[1])) {
        n.x = p[0];
        n.y = p[1];
        savedCount++;
        savedSet.add(n.id);
      } else {
        newCount++;
      }
    }
    // Place brand-new nodes near the centroid of their already-positioned neighbors
    if (savedCount > 0 && newCount > 0) {
      const nodeById = new Map(nodes.map((n) => [n.id, n]));
      for (const n of nodes) {
        if (savedSet.has(n.id)) continue;
        let sx = 0, sy = 0, cnt = 0;
        for (const c of n.connections || []) {
          const nb = nodeById.get(c.id);
          if (nb && savedSet.has(nb.id)) {
            sx += nb.x;
            sy += nb.y;
            cnt++;
          }
        }
        if (cnt > 0) {
          n.x = sx / cnt + (Math.random() - 0.5) * 40;
          n.y = sy / cnt + (Math.random() - 0.5) * 40;
        }
      }
    }
  } else {
    newCount = nodes.length;
  }

  const svg = d3.select(svgEl);
  svg.selectAll("*").remove();
  svg.attr("viewBox", [0, 0, width, height]);

  const g = svg.append("g").attr("class", "graph-root");
  const linkLayer = g.append("g").attr("class", "links");
  const nodeLayer = g.append("g").attr("class", "nodes");

  const linkSel = linkLayer
    .selectAll("line")
    .data(edges)
    .join("line")
    .attr("stroke", (d) => EDGE_COLORS[d.rel] || "rgba(148,163,184,0.22)")
    .attr("stroke-width", isFullscreen ? 1.15 : 0.9)
    .attr("stroke-dasharray", (d) => (d.rel === "automation_area" || d.rel === "group_member" ? "3,3" : null));

  const scaleFactor = 1;
  const nodeSel = nodeLayer
    .selectAll("g")
    .data(nodes, (d) => d.id)
    .join("g")
    .attr("class", "node")
    .style("cursor", isFullscreen ? "grab" : "pointer");

  nodeSel
    .append("circle")
    .attr("r", (d) => d.radius * scaleFactor)
    .attr("fill", (d) => {
      const c = COLORS[d.kind] || COLORS.entity;
      return d.active ? c.fill : d.kind === "entity" ? "#0369a1" : c.fill;
    })
    .attr("fill-opacity", (d) => (d.active ? 0.94 : 0.62))
    .attr("stroke", (d) => (COLORS[d.kind] || COLORS.entity).stroke)
    .attr("stroke-width", (d) => (d.kind === "area" ? 1.8 : d.active ? 1.4 : 0.9))
    .attr("stroke-opacity", (d) => (d.active ? 0.9 : 0.45));

  // Icon-only node circles (or circle-packed member circles for bundled entity nodes)
  nodeSel
    .filter((d) => !d.isBundle)
    .append("path")
    .attr("d", (d) => d.iconPath)
    .attr("fill", "#ffffff")
    .attr("fill-opacity", (d) => (d.active ? 0.98 : 0.78))
    .attr("pointer-events", "none")
    .attr("transform", (d) => {
      const r = d.radius * scaleFactor;
      const iconSize = r * 1.18;
      const s = iconSize / 24;
      const off = -iconSize / 2;
      return `translate(${off},${off}) scale(${s})`;
    });

  const bundleGroups = nodeSel.filter((d) => d.isBundle && Array.isArray(d._packedChildren));
  const childSel = bundleGroups
    .selectAll("g.bundle-child")
    .data((d) => d._packedChildren.map((c) => ({ ...c, parentBundle: d })))
    .join("g")
    .attr("class", "bundle-child")
    .attr("transform", (c) => `translate(${c.cx},${c.cy})`)
    .style("cursor", "pointer");

  childSel
    .append("circle")
    .attr("r", (c) => c.cr)
    .attr("fill", (c) => (c.member.active ? COLORS.entity.active : "#0369a1"))
    .attr("fill-opacity", (c) => (c.member.active ? 0.96 : 0.78))
    .attr("stroke", COLORS.entity.stroke)
    .attr("stroke-width", (c) => (c.member.active ? 1.1 : 0.7))
    .attr("stroke-opacity", (c) => (c.member.active ? 0.95 : 0.55));

  childSel
    .append("path")
    .attr("d", (c) => c.member.iconPath)
    .attr("fill", "#ffffff")
    .attr("fill-opacity", (c) => (c.member.active ? 0.98 : 0.85))
    .attr("pointer-events", "none")
    .attr("transform", (c) => {
      // Reduced internal padding around the icon inside packed mini-circles
      const iconSize = c.cr * 1.48;
      const s = iconSize / 24;
      const off = -iconSize / 2;
      return `translate(${off},${off}) scale(${s})`;
    });

  const nodeById = new Map(nodes.map((n) => [n.id, n]));
  const neighborMap = new Map();
  for (const n of nodes) neighborMap.set(n.id, new Set([n.id]));
  for (const e of edges) {
    neighborMap.get(e.source)?.add(e.target);
    neighborMap.get(e.target)?.add(e.source);
  }

  let activeFilters = { area: true, entity: true, automation: true, ...(initialKindFilters || {}) };
  let searchQuery = "";
  let hoveredId = null;

  function computeHighlightSets(centerId) {
    if (!centerId) return { hovNodes: null, hovAutos: null };
    const hovNodes = new Set([centerId]);
    const direct = neighborMap.get(centerId);
    const hovAutos = new Set();
    if (direct) {
      for (const nid of direct) {
        hovNodes.add(nid);
        const nb = nodeById.get(nid);
        if (nb && nb.kind === "automation" && nid !== centerId) {
          hovAutos.add(nid);
        }
      }
    }
    // Expand 1 more hop from any highlighted automation node so its connected nodes also highlight
    for (const autoId of hovAutos) {
      const autoNeighbors = neighborMap.get(autoId);
      if (autoNeighbors) {
        for (const nid of autoNeighbors) {
          hovNodes.add(nid);
        }
      }
    }
    return { hovNodes, hovAutos };
  }

  function applyVisibility() {
    const q = searchQuery.trim().toLowerCase();
    const visibleIds = new Set();
    for (const n of nodes) {
      if (!activeFilters[n.kind]) continue;
      visibleIds.add(n.id);
    }

    const matchesSearch = (n) =>
      !q ||
      n.name.toLowerCase().includes(q) ||
      n.rawId.toLowerCase().includes(q) ||
      (n.domain && n.domain.toLowerCase().includes(q)) ||
      (n.isBundle && n.bundleMembers?.some((m) => m.name.toLowerCase().includes(q) || m.rawId.toLowerCase().includes(q)));

    const { hovNodes, hovAutos } = computeHighlightSets(hoveredId);
    const isHighlightedEdge = (sid, tid) => {
      if (!hoveredId) return false;
      if (sid === hoveredId || tid === hoveredId) return true;
      return Boolean(hovAutos && (hovAutos.has(sid) || hovAutos.has(tid)));
    };

    nodeSel
      .style("display", (d) => (visibleIds.has(d.id) ? null : "none"))
      .style("opacity", (d) => {
        if (hovNodes) return hovNodes.has(d.id) ? 1 : 0.12;
        if (q) return matchesSearch(d) ? 1 : 0.12;
        return 1;
      });

    linkSel
      .style("display", (d) => {
        const sid = typeof d.source === "object" ? d.source.id : d.source;
        const tid = typeof d.target === "object" ? d.target.id : d.target;
        return visibleIds.has(sid) && visibleIds.has(tid) ? null : "none";
      })
      .style("stroke-opacity", (d) => {
        const sid = typeof d.source === "object" ? d.source.id : d.source;
        const tid = typeof d.target === "object" ? d.target.id : d.target;
        if (hoveredId) {
          return isHighlightedEdge(sid, tid) ? 0.95 : 0.04;
        }
        if (q) return 0.1;
        return 1;
      })
      .attr("stroke-width", (d) => {
        const sid = typeof d.source === "object" ? d.source.id : d.source;
        const tid = typeof d.target === "object" ? d.target.id : d.target;
        if (hoveredId && isHighlightedEdge(sid, tid)) {
          return isFullscreen ? 2.2 : 1.6;
        }
        return isFullscreen ? 1.15 : 0.9;
      });
  }

  function positionTooltip(evt) {
    if (!tooltipEl || isFullscreen) return;
    const pad = 14;
    const tw = tooltipEl.offsetWidth || 290;
    const th = tooltipEl.offsetHeight || 260;
    let x = evt.clientX + pad;
    let y = evt.clientY + pad;
    if (x + tw > window.innerWidth - 10) x = evt.clientX - tw - pad;
    if (y + th > window.innerHeight - 10) y = window.innerHeight - th - 10;
    if (x < 10) x = 10;
    if (y < 10) y = 10;
    tooltipEl.style.left = `${x}px`;
    tooltipEl.style.top = `${y}px`;
  }

  function showNodeTooltip(evt, targetNode) {
    if (!tooltipEl) return;
    tooltipEl.innerHTML = buildTooltipHtml(targetNode, isFullscreen ? 14 : 8, false);
    tooltipEl.classList.add("visible");
    positionTooltip(evt);
  }

  function makeChildViewNode(c) {
    return {
      ...c.member,
      connections: c.parentBundle.connections,
      degree: c.parentBundle.degree,
    };
  }

  nodeSel
    .on("mouseover", (evt, d) => {
      hoveredId = d.id;
      applyVisibility();
      showNodeTooltip(evt, d);
    })
    .on("mousemove", (evt) => positionTooltip(evt))
    .on("mouseleave", () => {
      hoveredId = null;
      applyVisibility();
      if (tooltipEl) tooltipEl.classList.remove("visible");
    });

  childSel
    .on("mouseover", (evt, c) => {
      evt.stopPropagation();
      hoveredId = c.parentBundle.id;
      applyVisibility();
      showNodeTooltip(evt, makeChildViewNode(c));
    })
    .on("mousemove", (evt) => {
      evt.stopPropagation();
      positionTooltip(evt);
    });

  if (onNodeClick) {
    nodeSel.on("click", (evt, d) => {
      evt.stopPropagation();
      onNodeClick(d);
    });
    childSel.on("click", (evt, c) => {
      evt.stopPropagation();
      onNodeClick(makeChildViewNode(c));
    });
  }

  // Canonical (0, 0)-centered force simulation
  const sim = d3
    .forceSimulation(nodes)
    .force(
      "link",
      d3
        .forceLink(edges)
        .id((d) => d.id)
        .distance((d) => (d.rel === "area_member" ? 58 : 95))
        .strength((d) => (d.rel === "area_member" ? 0.55 : 0.18))
    )
    .force("charge", d3.forceManyBody().strength((d) => (d.kind === "area" ? -220 : -75)).distanceMax(420))
    .force("x", d3.forceX(0).strength(0.05))
    .force("y", d3.forceY(0).strength(0.05))
    .force("collide", d3.forceCollide().radius((d) => d.radius + 5).iterations(2));

  sim.stop();

  if (savedCount === 0) {
    // Brand-new layout: run full pre-ticks
    for (let i = 0; i < 95; i++) sim.tick();
  } else if (newCount > 0) {
    // Saved starting positions exist, plus some newly added nodes:
    // Run gentle relaxation so new nodes settle into place and neighbors adjust slightly.
    sim.alpha(0.32);
    for (let i = 0; i < 45; i++) sim.tick();
    if (onPositionsSaved) onPositionsSaved(snapshotPositions(nodes), false);
  }
  // If savedCount > 0 && newCount === 0: 0 pre-ticks — preserve exact saved positions!

  function renderPositions() {
    linkSel
      .attr("x1", (d) => d.source.x)
      .attr("y1", (d) => d.source.y)
      .attr("x2", (d) => d.target.x)
      .attr("y2", (d) => d.target.y);
    nodeSel.attr("transform", (d) => `translate(${d.x},${d.y})`);
  }

  renderPositions();
  applyVisibility();
  sim.on("tick", renderPositions);

  const zoom = d3
    .zoom()
    .scaleExtent([0.12, 6])
    .on("zoom", (evt) => g.attr("transform", evt.transform));

  if (isFullscreen) {
    svg.call(zoom);
    let saveAfterDragTimer = null;
    const drag = d3
      .drag()
      .on("start", (evt, d) => {
        if (!evt.active) sim.alphaTarget(0.22).restart();
        d.fx = d.x;
        d.fy = d.y;
      })
      .on("drag", (evt, d) => {
        d.fx = evt.x;
        d.fy = evt.y;
      })
      .on("end", (evt, d) => {
        // Keep the moved node where the user dropped it during this session
        // while neighbors finish settling around it, then persist all positions.
        d.fx = d.x;
        d.fy = d.y;
        if (!evt.active) sim.alphaTarget(0);
        if (saveAfterDragTimer) clearTimeout(saveAfterDragTimer);
        saveAfterDragTimer = setTimeout(() => {
          sim.stop();
          if (onPositionsSaved) onPositionsSaved(snapshotPositions(nodes), false);
        }, 450);
      });
    nodeSel.call(drag);
  }

  function fitToView(animate = false) {
    if (!nodes.length) return;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const n of nodes) {
      if (!activeFilters[n.kind]) continue;
      const r = n.radius || 12;
      if (n.x - r < minX) minX = n.x - r;
      if (n.x + r > maxX) maxX = n.x + r;
      if (n.y - r < minY) minY = n.y - r;
      if (n.y + r > maxY) maxY = n.y + r;
    }
    if (!isFinite(minX)) return;
    const padX = isFullscreen ? 72 : 34;
    const padTop = isFullscreen ? 80 : 52;
    const padBottom = isFullscreen ? 64 : 44;
    const availW = Math.max(width - padX * 2, 40);
    const availH = Math.max(height - padTop - padBottom, 40);
    const bw = Math.max(maxX - minX, 1);
    const bh = Math.max(maxY - minY, 1);
    const rawScale = Math.min(availW / bw, availH / bh, isFullscreen ? 2.2 : 1.15);
    const scale = isFullscreen ? rawScale : rawScale * 0.86;
    const cx = padX + availW / 2;
    const cy = padTop + availH / 2;
    const tx = cx - ((minX + maxX) / 2) * scale;
    const ty = cy - ((minY + maxY) / 2) * scale;
    const t = d3.zoomIdentity.translate(tx, ty).scale(scale);
    if (isFullscreen) {
      if (animate) svg.transition().duration(420).call(zoom.transform, t);
      else svg.call(zoom.transform, t);
    } else {
      g.attr("transform", t.toString());
    }
  }

  fitToView(false);

  // Keep viewBox & framing synced with actual rendered container size (e.g. sidebar toggle / grid settle)
  let resizeObs = null;
  if (typeof ResizeObserver !== "undefined") {
    resizeObs = new ResizeObserver((entries) => {
      const cr = entries[0]?.contentRect;
      if (!cr || cr.width < 50 || cr.height < 50) return;
      const nw = Math.round(cr.width);
      const nh = Math.round(cr.height);
      if (Math.abs(nw - width) > 2 || Math.abs(nh - height) > 2) {
        width = nw;
        height = nh;
        svg.attr("viewBox", [0, 0, width, height]);
        fitToView(false);
      }
    });
    resizeObs.observe(svgEl);
  }

  function focusNode(nodeId) {
    const target = nodes.find((n) => n.id === nodeId);
    if (!target || !isFullscreen) return;
    const scale = 2.0;
    const tx = width / 2 - target.x * scale;
    const ty = height / 2 - target.y * scale;
    svg.transition().duration(450).call(zoom.transform, d3.zoomIdentity.translate(tx, ty).scale(scale));
    hoveredId = target.id;
    applyVisibility();
  }

  return {
    stop: () => {
      sim.stop();
      if (resizeObs) resizeObs.disconnect();
    },
    fit: () => fitToView(true),
    getPositions: () => snapshotPositions(nodes),
    setFilters: (f) => {
      activeFilters = { ...activeFilters, ...f };
      applyVisibility();
      if (!isFullscreen) fitToView(false);
    },
    setSearch: (q) => {
      searchQuery = q;
      applyVisibility();
    },
    focusNode,
    findFirstMatch: (q) => {
      const s = q.trim().toLowerCase();
      if (!s) return null;
      return nodes.find((n) => activeFilters[n.kind] && (n.name.toLowerCase().includes(s) || n.rawId.toLowerCase().includes(s))) || null;
    },
  };
}

// Full-screen overlay custom element (mounted on document.body to avoid sections clipping)
if (!customElements.get(MODAL_TAG)) {
  class WonderwoodGraphFullscreen extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this._controller = null;
      this._hass = null;
      this._baseData = null;
      this._layoutStore = null;
      this._data = null;
      this._onSyncCollapsed = null;
      this._kindFilters = { area: true, entity: true, automation: true };
      this._junkFilter = true;
      this._bundleSimilar = true;
      this._floorFilters = [];
      this._floorMenuOpen = false;
      this._onKeyDown = (e) => {
        if (e.key === "Escape") {
          if (this._floorMenuOpen) {
            this._setFloorMenuOpen(false);
          } else {
            this.close();
          }
        }
      };
    }

    async open(hass, baseData, layoutStore, { onSyncCollapsed } = {}) {
      this._hass = hass;
      this._baseData = baseData;
      this._layoutStore = layoutStore;
      this._onSyncCollapsed = onSyncCollapsed || null;
      this._kindFilters = { area: true, entity: true, automation: true, ...(layoutStore?.kindFilters || {}) };
      const persisted = readPersistedFilters(hass, layoutStore);
      this._junkFilter = persisted.junkFilter;
      this._bundleSimilar = getBundleSimilarFlag(layoutStore);
      this._floorFilters = persisted.floorFilters;
      const rawOpts = (baseData.floors && baseData.floors.length)
        ? baseData.floors
        : (persisted.floorOptions || []);
      this._floorOptions = rawOpts.filter((o) => o && o !== "All");
      this._floorMenuOpen = false;
      this._data = buildFilteredGraph(baseData, {
        junkFilter: this._junkFilter,
        floorFilters: this._floorFilters,
        bundleSimilar: this._bundleSimilar,
      });
      this._render();
      document.addEventListener("keydown", this._onKeyDown);
      document.body.style.overflow = "hidden";
      await this._mountGraph(this._data);
    }

    close() {
      document.removeEventListener("keydown", this._onKeyDown);
      document.body.style.overflow = "";
      if (this._controller) {
        // Persist latest positions immediately on close and sync collapsed card
        const pos = this._controller.getPositions();
        if (pos && Object.keys(pos).length > 0) {
          setFloorPositions(this._hass, this._layoutStore, getFloorLayoutKey(this._floorFilters), pos, true);
        }
        this._controller.stop();
        this._controller = null;
      }
      if (this._onSyncCollapsed) {
        this._onSyncCollapsed({
          junkFilter: this._junkFilter,
          floorFilters: this._floorFilters,
          kindFilters: this._kindFilters,
          bundleSimilar: this._bundleSimilar,
        });
      }
      if (this.parentNode) this.parentNode.removeChild(this);
    }

    _updateStats() {
      const c = this._data?.counts || { area: 0, entity: 0, automation: 0, edges: 0 };
      const el = this.shadowRoot?.getElementById("stats");
      if (el) el.textContent = `${c.area} areas · ${c.entity} entities · ${c.automation} automations · ${c.edges} links`;
    }

    _setFloorMenuOpen(open) {
      this._floorMenuOpen = open;
      const menu = this.shadowRoot?.getElementById("floor-menu");
      const btn = this.shadowRoot?.getElementById("floor-btn");
      if (menu) menu.classList.toggle("open", open);
      if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
    }

    _updateFloorDropdownUI() {
      const btn = this.shadowRoot?.getElementById("floor-btn");
      const labelEl = this.shadowRoot?.getElementById("floor-btn-label");
      const menu = this.shadowRoot?.getElementById("floor-menu");
      const norm = normalizeFloorFilters(this._floorFilters);
      const selectedSet = new Set(norm);
      if (labelEl) labelEl.textContent = formatFloorLabel(norm);
      if (btn) {
        btn.classList.toggle("active-filter", norm.length > 0);
        btn.title = norm.length ? `Floors: ${norm.join(", ")}` : "Filter by floor";
      }
      if (menu) {
        menu.querySelectorAll(".floor-opt").forEach((el) => {
          const val = el.getAttribute("data-floor");
          const isChecked = val === "__ALL__" ? norm.length === 0 : selectedSet.has(val);
          el.classList.toggle("checked", isChecked);
        });
      }
    }

    async _applyServerFiltersAndRemount() {
      this._hidePinned();
      this._data = buildFilteredGraph(this._baseData, {
        junkFilter: this._junkFilter,
        floorFilters: this._floorFilters,
        bundleSimilar: this._bundleSimilar,
      });
      this._updateStats();
      await this._mountGraph(this._data);
      if (this._onSyncCollapsed) {
        setTimeout(() => {
          this._onSyncCollapsed({
            junkFilter: this._junkFilter,
            floorFilters: this._floorFilters,
            kindFilters: this._kindFilters,
            bundleSimilar: this._bundleSimilar,
          });
        }, 60);
      }
    }

    _render() {
      const c = this._data?.counts || { area: 0, entity: 0, automation: 0, edges: 0 };
      const selectedSet = new Set(normalizeFloorFilters(this._floorFilters));
      const floorItemsHtml = (this._floorOptions || [])
        .map((opt) => {
          const checked = selectedSet.has(opt) ? " checked" : "";
          return `
            <button type="button" class="floor-opt${checked}" data-floor="${escapeHtml(opt)}">
              <span class="chk">✓</span>
              <span class="opt-label">${escapeHtml(opt)}</span>
            </button>
          `;
        })
        .join("");
      const allChecked = selectedSet.size === 0 ? " checked" : "";
      const floorLabel = formatFloorLabel(this._floorFilters);
      const floorActiveClass = selectedSet.size > 0 ? " active-filter" : "";

      this.shadowRoot.innerHTML = `
        <style>
          :host { position: fixed; inset: 0; z-index: 99999; display: block; }
          .overlay {
            position: fixed; inset: 0;
            background: radial-gradient(circle at 50% 45%, #111827, #070b14);
            display: flex; flex-direction: column; color: #f8fafc;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            isolation: isolate;
          }
          .topbar {
            position: absolute; top: 14px; left: 16px; right: 16px; z-index: 10;
            display: flex; flex-wrap: wrap; align-items: center; gap: 8px; pointer-events: none;
          }
          .bar-group {
            display: flex; align-items: center; gap: 6px;
            background: rgba(15, 23, 42, 0.88); border: 1px solid rgba(255, 255, 255, 0.14);
            border-radius: 999px; padding: 5px 10px; pointer-events: auto;
          }
          .title { font-weight: 600; font-size: 13.5px; padding: 0 4px; white-space: nowrap; }
          .stats { font-size: 11.5px; color: #94a3b8; padding-right: 4px; white-space: nowrap; }
          .search {
            background: transparent; border: none; outline: none; color: #f8fafc;
            font-size: 16px; width: 140px; padding: 2px 4px;
          }
          .search::placeholder { color: #64748b; }
          .floor-dropdown {
            position: relative; display: inline-flex; align-items: center;
          }
          .floor-btn {
            display: inline-flex; align-items: center; gap: 6px;
            background: rgba(255, 255, 255, 0.08); color: #f8fafc;
            border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 999px;
            padding: 4px 10px; font-size: 12px; outline: none; cursor: pointer;
            white-space: nowrap; transition: background 0.15s, border-color 0.15s;
          }
          .floor-btn:hover { background: rgba(255, 255, 255, 0.14); }
          .floor-btn.active-filter {
            background: rgba(16, 185, 129, 0.22); border-color: rgba(52, 211, 153, 0.55); color: #a7f3d0;
          }
          .floor-btn .chev { font-size: 10px; opacity: 0.75; }
          .floor-menu {
            position: absolute; top: calc(100% + 8px); left: 0; min-width: 190px;
            background: #0f172a; border: 1px solid rgba(148, 163, 184, 0.28);
            border-radius: 12px; padding: 6px; z-index: 30;
            box-shadow: 0 16px 36px rgba(0, 0, 0, 0.65);
            display: none; flex-direction: column; gap: 2px;
          }
          .floor-menu.open { display: flex; }
          .floor-divider {
            height: 1px; background: rgba(148, 163, 184, 0.16); margin: 4px 2px;
          }
          .floor-opt {
            display: flex; align-items: center; gap: 8px; width: 100%;
            background: transparent; border: none; color: #cbd5e1;
            border-radius: 8px; padding: 6px 8px; font-size: 12.5px;
            text-align: left; cursor: pointer; transition: background 0.12s, color 0.12s;
          }
          .floor-opt:hover { background: rgba(255, 255, 255, 0.08); color: #f8fafc; }
          .floor-opt .chk {
            width: 16px; height: 16px; border-radius: 4px;
            border: 1px solid rgba(148, 163, 184, 0.45);
            display: inline-flex; align-items: center; justify-content: center;
            font-size: 11px; color: transparent; flex-shrink: 0;
            transition: background 0.12s, border-color 0.12s, color 0.12s;
          }
          .floor-opt.checked { color: #f8fafc; font-weight: 500; }
          .floor-opt.checked .chk {
            background: #10b981; border-color: #34d399; color: #052e16; font-weight: 700;
          }
          .pill {
            display: inline-flex; align-items: center; gap: 5px;
            border: 1px solid rgba(255, 255, 255, 0.12); background: rgba(255, 255, 255, 0.06);
            color: #e2e8f0; border-radius: 999px; padding: 4px 10px; font-size: 12px;
            cursor: pointer; transition: opacity 0.15s, background 0.15s, border-color 0.15s; white-space: nowrap;
          }
          .pill.off { opacity: 0.38; background: transparent; }
          .pill.active-filter {
            background: rgba(16, 185, 129, 0.22); border-color: rgba(52, 211, 153, 0.55); color: #a7f3d0;
          }
          .pill:hover { background: rgba(255, 255, 255, 0.14); }
          .pill.active-filter:hover { background: rgba(16, 185, 129, 0.32); }
          .dot { width: 8px; height: 8px; border-radius: 50%; }
          .spacer { flex: 1; }
          .btn {
            border: 1px solid rgba(255, 255, 255, 0.12); background: rgba(255, 255, 255, 0.07);
            color: #f8fafc; border-radius: 999px; padding: 5px 11px; font-size: 12px;
            cursor: pointer; white-space: nowrap;
          }
          .btn:hover { background: rgba(255, 255, 255, 0.16); }
          .btn-close {
            width: 32px; height: 32px; padding: 0;
            display: inline-flex; align-items: center; justify-content: center;
            font-size: 16px; font-weight: 600;
          }
          svg.canvas { position: relative; z-index: 1; width: 100%; height: 100%; display: block; }
          .legend {
            position: absolute; left: 16px; bottom: 16px; z-index: 10;
            display: flex; align-items: center; gap: 12px;
            background: rgba(15, 23, 42, 0.82); border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 999px; padding: 6px 14px; font-size: 11.5px; color: #cbd5e1;
          }
          .leg-item { display: inline-flex; align-items: center; gap: 6px; }
          .inspector-stack {
            position: absolute; right: 16px; top: 68px; width: 300px;
            max-height: calc(100vh - 96px); z-index: 12;
            display: flex; flex-direction: column; gap: 10px;
            pointer-events: none;
          }
          .pinned {
            width: 100%; box-sizing: border-box;
            flex: 0 1 auto; min-height: 0; overflow-y: auto;
            background: #0f172a; border: 1px solid rgba(148, 163, 184, 0.28);
            border-radius: 14px; padding: 12px; box-shadow: 0 18px 42px rgba(0, 0, 0, 0.65);
            display: none; pointer-events: auto;
          }
          .pinned.open { display: block; }
          .pinned-bar {
            display: flex; justify-content: space-between; align-items: center;
            margin-bottom: 6px; font-size: 10.5px; text-transform: uppercase;
            letter-spacing: 0.05em; color: #94a3b8;
          }
          .pinned-close { background: none; border: none; color: #94a3b8; cursor: pointer; font-size: 14px; padding: 0 4px; }
          .pinned-close:hover { color: #fff; }
          ${TOOLTIP_STYLES}
          .inspector-stack .tooltip {
            position: static; width: 100%; max-width: none; box-sizing: border-box;
            flex: 0 1 auto; min-height: 0; overflow-y: auto;
            pointer-events: none;
          }
        </style>
        <div class="overlay">
          <div class="topbar">
            <div class="bar-group">
              <span class="title">Wonderwood Graph</span>
              <span class="stats" id="stats">${c.area} areas · ${c.entity} entities · ${c.automation} automations · ${c.edges} links</span>
            </div>
            <div class="bar-group">
              <div class="floor-dropdown" id="floor-dropdown">
                <button type="button" class="floor-btn${floorActiveClass}" id="floor-btn" aria-haspopup="listbox" aria-expanded="false" title="Filter by floor">
                  <span id="floor-btn-label">${escapeHtml(floorLabel)}</span>
                  <span class="chev">▾</span>
                </button>
                <div class="floor-menu" id="floor-menu" role="listbox" aria-multiselectable="true">
                  <button type="button" class="floor-opt${allChecked}" data-floor="__ALL__">
                    <span class="chk">✓</span>
                    <span class="opt-label">All Floors</span>
                  </button>
                  <div class="floor-divider"></div>
                  ${floorItemsHtml}
                </div>
              </div>
              <button class="pill ${this._junkFilter ? "active-filter" : "off"}" id="btn-junk" title="Hide secondary device entities that have no relationships other than their area">
                Hide Junk
              </button>
              <button class="pill ${this._bundleSimilar ? "active-filter" : "off"}" id="btn-bundle" title="Bundle entities that share the exact same set of relationships into Nx circles">
                Bundle
              </button>
            </div>
            <div class="bar-group">
              <input class="search" id="search" type="text" placeholder="Search…" />
            </div>
            <div class="bar-group">
              <button class="pill ${this._kindFilters.area ? "" : "off"}" data-kind="area"><span class="dot" style="background:${COLORS.area.fill}"></span>Areas</button>
              <button class="pill ${this._kindFilters.entity ? "" : "off"}" data-kind="entity"><span class="dot" style="background:${COLORS.entity.fill}"></span>Entities</button>
              <button class="pill ${this._kindFilters.automation ? "" : "off"}" data-kind="automation"><span class="dot" style="background:${COLORS.automation.fill}"></span>Automations</button>
            </div>
            <div class="spacer"></div>
            <div class="bar-group">
              <button class="btn" id="btn-fit">Fit</button>
              <button class="btn" id="btn-reset" title="Clear saved node positions for this floor and re-layout">Reset Layout</button>
              <button class="btn" id="btn-refresh">Refresh</button>
              <button class="btn btn-close" id="btn-close" title="Close (Esc)">✕</button>
            </div>
          </div>
          <svg class="canvas" id="svg"></svg>
          <div class="legend">
            <span class="leg-item"><span class="dot" style="background:${COLORS.area.fill}"></span>Area</span>
            <span class="leg-item"><span class="dot" style="background:${COLORS.entity.fill}"></span>Entity</span>
            <span class="leg-item"><span class="dot" style="background:${COLORS.automation.fill}"></span>Automation</span>
            <span style="color:#64748b">· Drag nodes (auto-saved) · Scroll to zoom · Click node to inspect</span>
          </div>
          <div class="inspector-stack">
            <div class="pinned" id="pinned"></div>
            <div class="tooltip" id="tooltip"></div>
          </div>
        </div>
      `;

      const root = this.shadowRoot;
      root.getElementById("btn-close").addEventListener("click", () => this.close());
      root.getElementById("btn-fit").addEventListener("click", () => this._controller?.fit());

      root.getElementById("btn-reset").addEventListener("click", async () => {
        const floorKey = getFloorLayoutKey(this._floorFilters);
        setFloorPositions(this._hass, this._layoutStore, floorKey, null, true);
        await this._mountGraph(this._data);
        const freshPos = this._controller?.getPositions();
        if (freshPos) setFloorPositions(this._hass, this._layoutStore, floorKey, freshPos, true);
        if (this._onSyncCollapsed) {
          this._onSyncCollapsed({
            junkFilter: this._junkFilter,
            floorFilters: this._floorFilters,
            kindFilters: this._kindFilters,
            bundleSimilar: this._bundleSimilar,
          });
        }
      });

      const floorDropdown = root.getElementById("floor-dropdown");
      const floorBtn = root.getElementById("floor-btn");
      const floorMenu = root.getElementById("floor-menu");
      floorBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this._setFloorMenuOpen(!this._floorMenuOpen);
      });
      floorMenu.addEventListener("click", async (e) => {
        const optBtn = e.target.closest(".floor-opt");
        if (!optBtn) return;
        e.stopPropagation();
        const val = optBtn.getAttribute("data-floor");
        if (this._controller) {
          const prevPos = this._controller.getPositions();
          if (prevPos && Object.keys(prevPos).length) {
            setFloorPositions(this._hass, this._layoutStore, getFloorLayoutKey(this._floorFilters), prevPos, false);
          }
        }
        if (val === "__ALL__") {
          this._floorFilters = [];
        } else {
          const set = new Set(normalizeFloorFilters(this._floorFilters));
          if (set.has(val)) {
            set.delete(val);
          } else {
            set.add(val);
          }
          this._floorFilters = normalizeFloorFilters([...set]);
        }
        this._updateFloorDropdownUI();
        setPersistedFloorFilters(this._hass, this._layoutStore, this._floorFilters);
        await this._applyServerFiltersAndRemount();
      });
      root.querySelector(".overlay").addEventListener("click", (e) => {
        if (this._floorMenuOpen && !floorDropdown.contains(e.target)) {
          this._setFloorMenuOpen(false);
        }
      });

      const junkBtn = root.getElementById("btn-junk");
      junkBtn.addEventListener("click", async () => {
        this._junkFilter = !this._junkFilter;
        junkBtn.classList.toggle("active-filter", this._junkFilter);
        junkBtn.classList.toggle("off", !this._junkFilter);
        saveJunkFilter(this._hass, this._junkFilter);
        await this._applyServerFiltersAndRemount();
      });

      const bundleBtn = root.getElementById("btn-bundle");
      bundleBtn.addEventListener("click", async () => {
        this._bundleSimilar = !this._bundleSimilar;
        bundleBtn.classList.toggle("active-filter", this._bundleSimilar);
        bundleBtn.classList.toggle("off", !this._bundleSimilar);
        setPersistedBundleSimilar(this._hass, this._layoutStore, this._bundleSimilar);
        await this._applyServerFiltersAndRemount();
      });

      root.getElementById("btn-refresh").addEventListener("click", async () => {
        const statsEl = root.getElementById("stats");
        statsEl.textContent = "Refreshing…";
        this._baseData = await fetchBaseGraphData(this._hass, true);
        await this._applyServerFiltersAndRemount();
      });

      const searchEl = root.getElementById("search");
      searchEl.addEventListener("input", () => {
        this._controller?.setSearch(searchEl.value);
      });
      searchEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          const hit = this._controller?.findFirstMatch(searchEl.value);
          if (hit) {
            this._controller.focusNode(hit.id);
            this._showPinned(hit);
          }
        }
      });

      root.querySelectorAll(".pill[data-kind]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const k = btn.getAttribute("data-kind");
          this._kindFilters[k] = !this._kindFilters[k];
          btn.classList.toggle("off", !this._kindFilters[k]);
          setPersistedKindFilters(this._hass, this._layoutStore, this._kindFilters);
          this._controller?.setFilters(this._kindFilters);
          if (this._onSyncCollapsed) {
            this._onSyncCollapsed({
              junkFilter: this._junkFilter,
              floorFilters: this._floorFilters,
              kindFilters: this._kindFilters,
              bundleSimilar: this._bundleSimilar,
            });
          }
        });
      });

      root.getElementById("svg").addEventListener("click", () => this._hidePinned());
    }

    _showPinned(node) {
      const el = this.shadowRoot.getElementById("pinned");
      if (!el) return;
      el.innerHTML = `
        <div class="pinned-bar"><span>Selected Node</span><button class="pinned-close" id="p-close">✕</button></div>
        ${buildTooltipHtml(node, 100, true)}
      `;
      el.classList.add("open");
      el.querySelector("#p-close")?.addEventListener("click", () => this._hidePinned());
      el.querySelectorAll(".tt-conn-btn").forEach((item) => {
        item.addEventListener("click", () => {
          const targetId = item.getAttribute("data-node-id");
          const targetNode = this._data?.nodes.find((n) => n.id === targetId);
          if (targetNode) {
            this._controller?.focusNode(targetId);
            this._showPinned(targetNode);
          }
        });
      });
    }

    _hidePinned() {
      const el = this.shadowRoot.getElementById("pinned");
      if (el) el.classList.remove("open");
    }

    async _mountGraph(data) {
      if (this._controller) {
        this._controller.stop();
        this._controller = null;
      }
      const d3 = await loadD3();
      const svgEl = this.shadowRoot.getElementById("svg");
      const tooltipEl = this.shadowRoot.getElementById("tooltip");
      const floorKey = getFloorLayoutKey(this._floorFilters);
      const savedPositions = getFloorPositions(this._layoutStore, floorKey);
      this._controller = mountForceGraph({
        d3,
        svgEl,
        tooltipEl,
        rawData: data,
        isFullscreen: true,
        savedPositions,
        initialKindFilters: this._kindFilters,
        onNodeClick: (node) => this._showPinned(node),
        onPositionsSaved: (positions, immediate) => {
          setFloorPositions(this._hass, this._layoutStore, floorKey, positions, immediate);
          if (this._onSyncCollapsed) {
            this._onSyncCollapsed({
              junkFilter: this._junkFilter,
              floorFilters: this._floorFilters,
              kindFilters: this._kindFilters,
              bundleSimilar: this._bundleSimilar,
            });
          }
        },
      });
      const searchEl = this.shadowRoot.getElementById("search");
      if (searchEl?.value) this._controller.setSearch(searchEl.value);
    }
  }
  customElements.define(MODAL_TAG, WonderwoodGraphFullscreen);
}

// Compact square Lovelace card
if (!customElements.get(CARD_TAG)) {
  class WonderwoodGraphCard extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this._config = {};
      this._hass = null;
      this._initialized = false;
      this._loading = false;
      this._baseData = null;
      this._layoutStore = null;
      this._data = null;
      this._controller = null;
      this._lastFilterKey = null;
    }

    setConfig(config) {
      this._config = config || {};
      this._renderShell();
    }

    getCardSize() {
      return 7;
    }

    getGridOptions() {
      return {
        columns: 12,
        rows: 7,
        min_columns: 6,
        min_rows: 5,
      };
    }

    set hass(hass) {
      this._hass = hass;
      if (!hass) return;
      if (!this._initialized && !this._loading) {
        this._loadAndRender();
        return;
      }
      if (this._initialized && this._baseData) {
        const f = readPersistedFilters(hass, this._layoutStore);
        const bundleSimilar = getBundleSimilarFlag(this._layoutStore);
        const key = `${f.junkFilter}|${getFloorLayoutKey(f.floorFilters)}|${bundleSimilar}`;
        if (key !== this._lastFilterKey) {
          this._renderFilteredMini({ ...f, kindFilters: this._layoutStore?.kindFilters, bundleSimilar });
        }
      }
    }

    disconnectedCallback() {
      if (this._controller) {
        this._controller.stop();
        this._controller = null;
      }
    }

    _renderShell() {
      const title = this._config.title || "Entity Graph";
      this.shadowRoot.innerHTML = `
        <style>
          :host { display: block; width: 100%; height: 100%; }
          ha-card {
            position: relative; width: 100%; height: 100%;
            box-sizing: border-box; overflow: hidden; cursor: pointer;
            display: flex; flex-direction: column;
            background: var(--ha-card-background, rgba(15, 23, 42, 0.72));
            border-radius: var(--ha-card-border-radius, 16px);
          }
          .canvas-wrap {
            position: relative; flex: 1; min-height: 0; width: 100%; height: 100%;
            background: radial-gradient(circle at 50% 50%, rgba(15, 23, 42, 0.55), rgba(7, 11, 20, 0.82));
          }
          svg.mini { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
          .hdr {
            position: absolute; top: 10px; left: 10px; right: 10px;
            display: flex; align-items: center; justify-content: space-between;
            gap: 6px; pointer-events: none; z-index: 3;
          }
          .hdr-left { display: inline-flex; align-items: center; gap: 6px; min-width: 0; }
          .badge {
            display: inline-flex; align-items: center; gap: 6px;
            background: rgba(15, 23, 42, 0.78); border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 999px; padding: 4px 10px; color: #f8fafc;
            font-size: 12px; font-weight: 600; white-space: nowrap;
          }
          .filter-tag {
            display: none; align-items: center; gap: 4px;
            background: rgba(16, 185, 129, 0.22); border: 1px solid rgba(52, 211, 153, 0.45);
            border-radius: 999px; padding: 3px 8px; color: #a7f3d0;
            font-size: 11px; font-weight: 600; white-space: nowrap;
          }
          .filter-tag.show { display: inline-flex; }
          .expand-btn {
            width: 30px; height: 30px; border-radius: 50%;
            background: rgba(15, 23, 42, 0.78); border: 1px solid rgba(255, 255, 255, 0.14);
            color: #e2e8f0; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
          }
          .expand-btn svg { width: 16px; height: 16px; }
          .footer {
            position: absolute; left: 10px; right: 10px; bottom: 10px;
            display: flex; align-items: center; justify-content: space-between;
            pointer-events: none; z-index: 3;
          }
          .counts {
            display: inline-flex; align-items: center; gap: 8px;
            background: rgba(15, 23, 42, 0.78); border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 999px; padding: 3px 10px; font-size: 11px; color: #cbd5e1;
          }
          .c-item { display: inline-flex; align-items: center; gap: 4px; }
          .dot { width: 7px; height: 7px; border-radius: 50%; }
          .loading {
            position: absolute; inset: 0; display: flex; align-items: center;
            justify-content: center; color: #94a3b8; font-size: 13px;
          }
          ${TOOLTIP_STYLES}
        </style>
        <ha-card id="card">
          <div class="canvas-wrap">
            <div class="hdr">
              <div class="hdr-left">
                <span class="badge">${escapeHtml(title)}</span>
                <span class="filter-tag" id="floor-tag"></span>
              </div>
              <span class="expand-btn" title="Open Full Screen">
                <svg viewBox="0 0 24 24"><path fill="currentColor" d="M5,5H10V7H7V10H5V5M14,5H19V10H17V7H14V5M17,14H19V19H14V17H17V14M10,17V19H5V14H7V17H10Z"/></svg>
              </span>
            </div>
            <svg class="mini" id="svg"></svg>
            <div class="loading" id="loading">Building graph…</div>
            <div class="footer">
              <span class="counts" id="counts">Loading…</span>
              <span style="display:inline-flex;align-items:center;gap:6px">
                <span class="filter-tag" id="bundle-tag">Bundled</span>
                <span class="filter-tag" id="junk-tag">Clean</span>
              </span>
            </div>
          </div>
          <div class="tooltip" id="tooltip"></div>
        </ha-card>
      `;

      this.shadowRoot.getElementById("card").addEventListener("click", () => {
        if (this._baseData && this._hass) this._openFullscreen();
      });
    }

    async _renderFilteredMini(filters) {
      if (!this._baseData) return;
      const d3 = await loadD3();
      const floorFilters = normalizeFloorFilters(filters.floorFilters ?? filters.floorFilter);
      const floorKey = getFloorLayoutKey(floorFilters);
      const kindFilters = filters.kindFilters || this._layoutStore?.kindFilters || { area: true, entity: true, automation: true };
      const bundleSimilar = filters.bundleSimilar !== undefined ? Boolean(filters.bundleSimilar) : getBundleSimilarFlag(this._layoutStore);
      this._lastFilterKey = `${filters.junkFilter}|${floorKey}|${bundleSimilar}`;
      this._data = buildFilteredGraph(this._baseData, { junkFilter: filters.junkFilter, floorFilters, bundleSimilar });

      const floorTag = this.shadowRoot.getElementById("floor-tag");
      if (floorTag) {
        if (floorFilters.length > 0) {
          floorTag.textContent = formatFloorLabel(floorFilters);
          floorTag.title = floorFilters.join(", ");
          floorTag.classList.add("show");
        } else {
          floorTag.classList.remove("show");
        }
      }
      const bundleTag = this.shadowRoot.getElementById("bundle-tag");
      if (bundleTag) {
        bundleTag.classList.toggle("show", bundleSimilar);
      }
      const junkTag = this.shadowRoot.getElementById("junk-tag");
      if (junkTag) {
        junkTag.classList.toggle("show", Boolean(filters.junkFilter));
      }

      const countsEl = this.shadowRoot.getElementById("counts");
      if (countsEl) {
        countsEl.innerHTML = `
          <span class="c-item"><span class="dot" style="background:${COLORS.area.fill}"></span>${this._data.counts.area}</span>
          <span class="c-item"><span class="dot" style="background:${COLORS.entity.fill}"></span>${this._data.counts.entity}</span>
          <span class="c-item"><span class="dot" style="background:${COLORS.automation.fill}"></span>${this._data.counts.automation}</span>
        `;
      }

      if (this._controller) {
        this._controller.stop();
        this._controller = null;
      }
      const svgEl = this.shadowRoot.getElementById("svg");
      const tooltipEl = this.shadowRoot.getElementById("tooltip");
      const savedPositions = getFloorPositions(this._layoutStore, floorKey);
      this._controller = mountForceGraph({
        d3,
        svgEl,
        tooltipEl,
        rawData: this._data,
        isFullscreen: false,
        savedPositions,
        initialKindFilters: kindFilters,
        onNodeClick: () => this._openFullscreen(),
      });
    }

    async _loadAndRender() {
      this._loading = true;
      try {
        const [, baseData, layoutStore] = await Promise.all([
          loadD3(),
          fetchBaseGraphData(this._hass, false),
          loadLayoutStore(this._hass, false),
        ]);
        this._baseData = baseData;
        this._layoutStore = layoutStore;
        this._initialized = true;

        const loadingEl = this.shadowRoot.getElementById("loading");
        if (loadingEl) loadingEl.style.display = "none";

        const filters = readPersistedFilters(this._hass, layoutStore);
        await this._renderFilteredMini({
          ...filters,
          kindFilters: layoutStore.kindFilters,
          bundleSimilar: getBundleSimilarFlag(layoutStore),
        });
      } catch (err) {
        const loadingEl = this.shadowRoot.getElementById("loading");
        if (loadingEl) loadingEl.textContent = `Graph error: ${err?.message || err}`;
      } finally {
        this._loading = false;
      }
    }

    _openFullscreen() {
      const tooltipEl = this.shadowRoot.getElementById("tooltip");
      if (tooltipEl) tooltipEl.classList.remove("visible");
      const existing = document.querySelector(MODAL_TAG);
      if (existing) existing.remove();
      const modal = document.createElement(MODAL_TAG);
      document.body.appendChild(modal);
      modal.open(this._hass, this._baseData, this._layoutStore, {
        onSyncCollapsed: (filters) => {
          this._renderFilteredMini(filters);
        },
      });
    }
  }

  customElements.define(CARD_TAG, WonderwoodGraphCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: CARD_TAG,
    name: "Wonderwood Force Graph Card",
    description: "Interactive D3.js force-directed graph of areas, entities, and automations.",
  });
}

import type { EdgeRel, NodeKind } from "./types";

// Material Design 24x24 SVG path data for crisp 60fps vector icons inside SVG circles
export const ICONS = {
  floor: "M12,16L19.36,10.27L21,9L12,2L3,9L4.63,10.27M12,18.54L4.62,12.81L3,14.07L12,21.07L21,14.07L19.37,12.8L12,18.54Z",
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
} as const;

export const COLORS: Record<
  NodeKind,
  { fill: string; stroke: string; active: string; badgeBg: string; badgeText: string }
> = {
  floor: {
    fill: "#8b5cf6",
    stroke: "#c4b5fd",
    active: "#a78bfa",
    badgeBg: "rgba(139,92,246,0.24)",
    badgeText: "#c4b5fd",
  },
  area: {
    fill: "#10b981",
    stroke: "#6ee7b7",
    active: "#34d399",
    badgeBg: "rgba(16,185,129,0.22)",
    badgeText: "#6ee7b7",
  },
  entity: {
    fill: "#0ea5e9",
    stroke: "#7dd3fc",
    active: "#38bdf8",
    badgeBg: "rgba(14,165,233,0.22)",
    badgeText: "#7dd3fc",
  },
  automation: {
    fill: "#f59e0b",
    stroke: "#fcd34d",
    active: "#fbbf24",
    badgeBg: "rgba(245,158,11,0.22)",
    badgeText: "#fcd34d",
  },
};

export const EDGE_COLORS: Record<EdgeRel, string> = {
  floor_area: "rgba(167, 139, 250, 0.42)",
  area_member: "rgba(148, 163, 184, 0.24)",
  automation_entity: "rgba(245, 158, 11, 0.34)",
  automation_area: "rgba(52, 211, 153, 0.34)",
  automation_automation: "rgba(251, 191, 36, 0.42)",
  group_member: "rgba(56, 189, 248, 0.40)",
};

export const REL_LABELS: Record<EdgeRel, string> = {
  floor_area: "on floor",
  area_member: "in area",
  automation_entity: "automation",
  automation_area: "targets area",
  automation_automation: "chains",
  group_member: "group member",
};

export function pickAreaIcon(mdiIcon?: string | null): string {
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

export function pickEntityIcon(domain: string, deviceClass?: string | null): string {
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
    if (
      dc === "power" ||
      dc === "voltage" ||
      dc === "current" ||
      dc === "power_factor" ||
      dc === "frequency"
    ) {
      return ICONS.power;
    }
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

export function relativeTime(iso?: string | null): string {
  if (!iso) return "Never";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  const diff = Math.max(0, Math.floor((Date.now() - d.getTime()) / 1000));
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export function escapeHtml(str: unknown): string {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const DEFAULT_ICON_VIEWBOX = "0 0 24 24";

export interface ResolvedHaIcon {
  path: string;
  secondaryPath?: string | null;
  viewBox: string;
}

interface HaSvgIconElement extends HTMLElement {
  path?: string;
  secondaryPath?: string;
  viewBox?: string;
}

interface HaIconElement extends HTMLElement {
  icon?: string;
  _path?: string;
  _secondaryPath?: string;
  _viewBox?: string;
  updateComplete?: Promise<unknown>;
}

const HA_ICON_RESOLVER_CONTAINER_ID = "__entity_graph_ha_icon_resolver";
const haIconCache = new Map<string, ResolvedHaIcon | null>();
const haIconInFlight = new Map<string, Promise<ResolvedHaIcon | null>>();

export function normalizeHaIcon(icon?: string | null): string | null {
  if (typeof icon !== "string") return null;
  const trimmed = icon.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function parseViewBox(viewBox?: string | null): {
  minX: number;
  minY: number;
  width: number;
  height: number;
} {
  if (typeof viewBox === "string") {
    const parts = viewBox
      .trim()
      .split(/[\s,]+/)
      .map(Number);
    if (
      parts.length === 4 &&
      parts.every((n) => Number.isFinite(n)) &&
      parts[2] > 0 &&
      parts[3] > 0
    ) {
      return { minX: parts[0], minY: parts[1], width: parts[2], height: parts[3] };
    }
  }
  return { minX: 0, minY: 0, width: 24, height: 24 };
}

export function buildIconTransform(iconSize: number, viewBox?: string | null): string {
  const vb = parseViewBox(viewBox);
  const maxDim = Math.max(vb.width, vb.height) || 24;
  const s = iconSize / maxDim;
  const tx = -(vb.minX + vb.width / 2) * s;
  const ty = -(vb.minY + vb.height / 2) * s;
  return `translate(${tx},${ty}) scale(${s})`;
}

export function getCachedHaIcon(icon?: string | null): ResolvedHaIcon | null | undefined {
  const key = normalizeHaIcon(icon);
  if (!key) return null;
  return haIconCache.get(key);
}

export function getNodeIconData(node: {
  icon?: string | null;
  iconPath: string;
}): ResolvedHaIcon {
  const cached = getCachedHaIcon(node.icon);
  if (cached && cached.path) {
    return cached;
  }
  return { path: node.iconPath, viewBox: DEFAULT_ICON_VIEWBOX };
}

export function resetHaIconCache(): void {
  haIconCache.clear();
  haIconInFlight.clear();
  if (typeof document !== "undefined") {
    document.getElementById(HA_ICON_RESOLVER_CONTAINER_ID)?.remove();
  }
}

function getResolverContainer(): HTMLElement | null {
  if (typeof document === "undefined") return null;
  let container = document.getElementById(HA_ICON_RESOLVER_CONTAINER_ID);
  if (!container) {
    const host = document.body || document.documentElement;
    if (!host) return null;
    container = document.createElement("div");
    container.id = HA_ICON_RESOLVER_CONTAINER_ID;
    container.setAttribute("aria-hidden", "true");
    container.style.position = "fixed";
    container.style.left = "-9999px";
    container.style.top = "-9999px";
    container.style.width = "0";
    container.style.height = "0";
    container.style.overflow = "hidden";
    container.style.pointerEvents = "none";
    container.style.visibility = "hidden";
    host.appendChild(container);
  }
  return container;
}

function extractHaIconFromElement(el: HaIconElement): ResolvedHaIcon | null {
  const svgIcon = el.shadowRoot?.querySelector("ha-svg-icon") as HaSvgIconElement | null | undefined;
  const svgEl = svgIcon?.shadowRoot?.querySelector("svg");
  const svgPaths = svgEl ? Array.from(svgEl.querySelectorAll("path")) : [];

  const path =
    (typeof el._path === "string" && el._path.trim()) ||
    (typeof svgIcon?.path === "string" && svgIcon.path.trim()) ||
    (svgPaths[0]?.getAttribute("d")?.trim() ?? "");

  if (!path) return null;

  const secondaryPath =
    (typeof el._secondaryPath === "string" && el._secondaryPath.trim()) ||
    (typeof svgIcon?.secondaryPath === "string" && svgIcon.secondaryPath.trim()) ||
    (svgPaths[1]?.getAttribute("d")?.trim() ?? "") ||
    null;

  const viewBox =
    (typeof el._viewBox === "string" && el._viewBox.trim()) ||
    (typeof svgIcon?.viewBox === "string" && svgIcon.viewBox.trim()) ||
    (svgEl?.getAttribute("viewBox")?.trim() ?? "") ||
    DEFAULT_ICON_VIEWBOX;

  return { path, secondaryPath, viewBox };
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function resolveHaIcon(
  icon?: string | null,
  timeoutMs = 2500,
): Promise<ResolvedHaIcon | null> {
  const key = normalizeHaIcon(icon);
  if (!key) return null;

  if (haIconCache.has(key)) {
    return haIconCache.get(key) ?? null;
  }

  const existing = haIconInFlight.get(key);
  if (existing) {
    return existing;
  }

  if (typeof document === "undefined" || typeof customElements === "undefined") {
    return null;
  }

  const task = (async (): Promise<ResolvedHaIcon | null> => {
    const deadline = Date.now() + Math.max(timeoutMs, 50);

    if (!customElements.get("ha-icon")) {
      const remaining = deadline - Date.now();
      if (remaining <= 0) return null;
      await Promise.race([
        customElements.whenDefined("ha-icon").catch(() => undefined),
        sleep(remaining),
      ]);
      if (!customElements.get("ha-icon")) {
        return null;
      }
    }

    const container = getResolverContainer();
    if (!container) return null;

    const el = document.createElement("ha-icon") as HaIconElement;
    el.setAttribute("icon", key);
    el.icon = key;
    container.appendChild(el);

    try {
      let resolved = extractHaIconFromElement(el);
      if (resolved) return resolved;

      if (el.updateComplete && typeof el.updateComplete.then === "function") {
        const remaining = deadline - Date.now();
        if (remaining > 0) {
          await Promise.race([el.updateComplete.catch(() => undefined), sleep(remaining)]);
        }
        resolved = extractHaIconFromElement(el);
        if (resolved) return resolved;
      }

      while (Date.now() < deadline) {
        await sleep(30);
        resolved = extractHaIconFromElement(el);
        if (resolved) return resolved;
      }

      return null;
    } finally {
      el.remove();
    }
  })()
    .then((res) => {
      haIconCache.set(key, res);
      haIconInFlight.delete(key);
      return res;
    })
    .catch(() => {
      haIconCache.set(key, null);
      haIconInFlight.delete(key);
      return null;
    });

  haIconInFlight.set(key, task);
  return task;
}

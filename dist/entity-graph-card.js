// Material Design 24x24 SVG path data for crisp 60fps vector icons inside SVG circles
const ICONS = {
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
};
const COLORS = {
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
const EDGE_COLORS = {
    floor_area: "rgba(167, 139, 250, 0.42)",
    area_member: "rgba(148, 163, 184, 0.24)",
    automation_entity: "rgba(245, 158, 11, 0.34)",
    automation_area: "rgba(52, 211, 153, 0.34)",
    automation_automation: "rgba(251, 191, 36, 0.42)",
    group_member: "rgba(56, 189, 248, 0.40)",
};
const REL_LABELS = {
    floor_area: "on floor",
    area_member: "in area",
    automation_entity: "automation",
    automation_area: "targets area",
    automation_automation: "chains",
    group_member: "group member",
};
function pickAreaIcon(mdiIcon) {
    const s = (mdiIcon || "").toLowerCase();
    if (s.includes("sofa") || s.includes("couch"))
        return ICONS.sofa;
    if (s.includes("bed"))
        return ICONS.bed;
    if (s.includes("stove") || s.includes("silverware") || s.includes("kitchen"))
        return ICONS.stove;
    if (s.includes("cabin") || s.includes("home-variant"))
        return ICONS.cabin;
    if (s.includes("office") || s.includes("desk"))
        return ICONS.office;
    if (s.includes("food") || s.includes("table") || s.includes("dining"))
        return ICONS.dining;
    if (s.includes("shower") || s.includes("toilet") || s.includes("bathtub"))
        return ICONS.shower;
    if (s.includes("stairs"))
        return ICONS.stairs;
    if (s.includes("tree") || s.includes("pine") || s.includes("flower"))
        return ICONS.tree;
    if (s.includes("garage") || s.includes("car"))
        return ICONS.garage;
    if (s.includes("door"))
        return ICONS.door;
    return ICONS.area;
}
function pickEntityIcon(domain, deviceClass) {
    const dc = (deviceClass || "").toLowerCase();
    if (domain === "light")
        return ICONS.light;
    if (domain === "switch")
        return ICONS.switch;
    if (domain === "input_boolean")
        return ICONS.input_boolean;
    if (domain === "climate")
        return ICONS.climate;
    if (domain === "camera")
        return ICONS.camera;
    if (domain === "image")
        return ICONS.image;
    if (domain === "cover")
        return ICONS.cover;
    if (domain === "fan")
        return ICONS.fan;
    if (domain === "lock")
        return ICONS.lock;
    if (domain === "button" || domain === "input_button")
        return ICONS.tap_button;
    if (domain === "remote")
        return ICONS.remote;
    if (domain === "assist_satellite" || domain === "conversation")
        return ICONS.microphone;
    if (domain === "ai_task")
        return ICONS.sparkle;
    if (domain === "weather")
        return ICONS.weather;
    if (domain === "alarm_control_panel")
        return ICONS.alarm;
    if (domain === "number" || domain === "input_number")
        return ICONS.number;
    if (domain === "select" || domain === "input_select")
        return ICONS.select;
    if (domain === "update")
        return ICONS.update;
    if (domain === "scene")
        return ICONS.scene;
    if (domain === "script")
        return ICONS.script;
    if (domain === "todo")
        return ICONS.todo;
    if (domain === "calendar")
        return ICONS.calendar;
    if (domain === "person" || domain === "device_tracker")
        return ICONS.person;
    if (domain === "media_player") {
        if (dc === "tv")
            return ICONS.tv;
        if (dc === "speaker")
            return ICONS.speaker;
        return ICONS.media_player;
    }
    if (domain === "binary_sensor") {
        if (dc === "motion")
            return ICONS.motion;
        if (dc === "occupancy" || dc === "presence")
            return ICONS.occupancy;
        if (dc === "door")
            return ICONS.door;
        if (dc === "window")
            return ICONS.window;
        if (dc === "opening" || dc === "garage_door")
            return ICONS.opening;
        if (dc === "lock")
            return ICONS.lock;
        if (dc === "battery" || dc === "battery_charging")
            return ICONS.battery;
        if (dc === "connectivity")
            return ICONS.wifi;
        if (dc === "moisture")
            return ICONS.humidity;
        if (dc === "power" || dc === "plug")
            return ICONS.power;
        return ICONS.binary_sensor;
    }
    if (domain === "sensor") {
        if (dc === "temperature")
            return ICONS.temperature;
        if (dc === "humidity" || dc === "moisture")
            return ICONS.humidity;
        if (dc === "power" ||
            dc === "voltage" ||
            dc === "current" ||
            dc === "power_factor" ||
            dc === "frequency") {
            return ICONS.power;
        }
        if (dc === "energy")
            return ICONS.energy;
        if (dc === "illuminance")
            return ICONS.illuminance;
        if (dc === "battery")
            return ICONS.battery;
        if (dc === "timestamp" || dc === "duration")
            return ICONS.timestamp;
        if (dc === "distance")
            return ICONS.ruler;
        if (dc === "data_rate" || dc === "data_size" || dc === "signal_strength")
            return ICONS.wifi;
        return ICONS.sensor;
    }
    return ICONS.entity;
}
function relativeTime(iso) {
    if (!iso)
        return "Never";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime()))
        return String(iso);
    const diff = Math.max(0, Math.floor((Date.now() - d.getTime()) / 1000));
    if (diff < 60)
        return `${diff}s ago`;
    if (diff < 3600)
        return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400)
        return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
}
function escapeHtml(str) {
    return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}
const DEFAULT_ICON_VIEWBOX = "0 0 24 24";
const HA_ICON_RESOLVER_CONTAINER_ID = "__entity_graph_ha_icon_resolver";
const haIconCache = new Map();
const haIconInFlight = new Map();
function normalizeHaIcon(icon) {
    if (typeof icon !== "string")
        return null;
    const trimmed = icon.trim();
    return trimmed.length > 0 ? trimmed : null;
}
function parseViewBox(viewBox) {
    if (typeof viewBox === "string") {
        const parts = viewBox
            .trim()
            .split(/[\s,]+/)
            .map(Number);
        if (parts.length === 4 &&
            parts.every((n) => Number.isFinite(n)) &&
            parts[2] > 0 &&
            parts[3] > 0) {
            return { minX: parts[0], minY: parts[1], width: parts[2], height: parts[3] };
        }
    }
    return { minX: 0, minY: 0, width: 24, height: 24 };
}
function buildIconTransform(iconSize, viewBox) {
    const vb = parseViewBox(viewBox);
    const maxDim = Math.max(vb.width, vb.height) || 24;
    const s = iconSize / maxDim;
    const tx = -(vb.minX + vb.width / 2) * s;
    const ty = -(vb.minY + vb.height / 2) * s;
    return `translate(${tx},${ty}) scale(${s})`;
}
function getCachedHaIcon(icon) {
    const key = normalizeHaIcon(icon);
    if (!key)
        return null;
    return haIconCache.get(key);
}
function getNodeIconData(node) {
    const cached = getCachedHaIcon(node.icon);
    if (cached && cached.path) {
        return cached;
    }
    return { path: node.iconPath, viewBox: DEFAULT_ICON_VIEWBOX };
}
function getResolverContainer() {
    if (typeof document === "undefined")
        return null;
    let container = document.getElementById(HA_ICON_RESOLVER_CONTAINER_ID);
    if (!container) {
        const host = document.body || document.documentElement;
        if (!host)
            return null;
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
function extractHaIconFromElement(el) {
    const svgIcon = el.shadowRoot?.querySelector("ha-svg-icon");
    const svgEl = svgIcon?.shadowRoot?.querySelector("svg");
    const svgPaths = svgEl ? Array.from(svgEl.querySelectorAll("path")) : [];
    const path = (typeof el._path === "string" && el._path.trim()) ||
        (typeof svgIcon?.path === "string" && svgIcon.path.trim()) ||
        (svgPaths[0]?.getAttribute("d")?.trim() ?? "");
    if (!path)
        return null;
    const secondaryPath = (typeof el._secondaryPath === "string" && el._secondaryPath.trim()) ||
        (typeof svgIcon?.secondaryPath === "string" && svgIcon.secondaryPath.trim()) ||
        (svgPaths[1]?.getAttribute("d")?.trim() ?? "") ||
        null;
    const viewBox = (typeof el._viewBox === "string" && el._viewBox.trim()) ||
        (typeof svgIcon?.viewBox === "string" && svgIcon.viewBox.trim()) ||
        (svgEl?.getAttribute("viewBox")?.trim() ?? "") ||
        DEFAULT_ICON_VIEWBOX;
    return { path, secondaryPath, viewBox };
}
function sleep$1(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
async function resolveHaIcon(icon, timeoutMs = 2500) {
    const key = normalizeHaIcon(icon);
    if (!key)
        return null;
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
    const task = (async () => {
        const deadline = Date.now() + Math.max(timeoutMs, 50);
        if (!customElements.get("ha-icon")) {
            const remaining = deadline - Date.now();
            if (remaining <= 0)
                return null;
            await Promise.race([
                customElements.whenDefined("ha-icon").catch(() => undefined),
                sleep$1(remaining),
            ]);
            if (!customElements.get("ha-icon")) {
                return null;
            }
        }
        const container = getResolverContainer();
        if (!container)
            return null;
        const el = document.createElement("ha-icon");
        el.setAttribute("icon", key);
        el.icon = key;
        container.appendChild(el);
        try {
            let resolved = extractHaIconFromElement(el);
            if (resolved)
                return resolved;
            if (el.updateComplete && typeof el.updateComplete.then === "function") {
                const remaining = deadline - Date.now();
                if (remaining > 0) {
                    await Promise.race([el.updateComplete.catch(() => undefined), sleep$1(remaining)]);
                }
                resolved = extractHaIconFromElement(el);
                if (resolved)
                    return resolved;
            }
            while (Date.now() < deadline) {
                await sleep$1(30);
                resolved = extractHaIconFromElement(el);
                if (resolved)
                    return resolved;
            }
            return null;
        }
        finally {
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

const EDITOR_TAG = "entity-graph-card-editor";
class EntityGraphCardEditor extends HTMLElement {
    constructor() {
        super();
        this._config = {};
        this._rendered = false;
        this.attachShadow({ mode: "open" });
    }
    set hass(hass) {
        this._hass = hass;
    }
    get hass() {
        return this._hass;
    }
    setConfig(config) {
        this._config = { ...(config || {}) };
        if (!this._rendered) {
            this._render();
        }
        else {
            this._syncInputs();
        }
    }
    _render() {
        if (!this.shadowRoot)
            return;
        this._rendered = true;
        const titleVal = typeof this._config.title === "string" ? this._config.title : "";
        const junkDefault = this._config.junk_filter_default !== false;
        this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--paper-font-body1_-_font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
          color: var(--primary-text-color, #e2e8f0);
        }
        .form {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding: 4px 0;
        }
        .field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .field label {
          font-size: 13px;
          font-weight: 500;
          color: var(--primary-text-color, #e2e8f0);
        }
        .text-input {
          width: 100%;
          box-sizing: border-box;
          padding: 10px 12px;
          border-radius: 8px;
          border: 1px solid var(--divider-color, rgba(148, 163, 184, 0.35));
          background: var(--secondary-background-color, rgba(15, 23, 42, 0.06));
          color: var(--primary-text-color, inherit);
          font-size: 14px;
          outline: none;
        }
        .text-input:focus {
          border-color: var(--primary-color, #0ea5e9);
        }
        .toggle-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 8px 0;
          border-top: 1px solid var(--divider-color, rgba(148, 163, 184, 0.2));
          cursor: pointer;
        }
        .toggle-text {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .toggle-title {
          font-size: 14px;
          font-weight: 500;
          color: var(--primary-text-color, #e2e8f0);
        }
        .toggle-desc {
          font-size: 12px;
          color: var(--secondary-text-color, #94a3b8);
        }
        .toggle-input {
          width: 18px;
          height: 18px;
          accent-color: var(--primary-color, #0ea5e9);
          cursor: pointer;
          flex-shrink: 0;
        }
      </style>
      <div class="form">
        <div class="field">
          <label for="ed-title">Title</label>
          <input
            id="ed-title"
            class="text-input"
            type="text"
            placeholder="Entity Graph"
            value="${escapeHtml(titleVal)}"
          />
        </div>
        <label class="toggle-row" for="ed-junk">
          <span class="toggle-text">
            <span class="toggle-title">Hide secondary device entities by default</span>
            <span class="toggle-desc">Default state for the Hide Junk filter before per-user preferences are saved.</span>
          </span>
          <input id="ed-junk" class="toggle-input" type="checkbox"${junkDefault ? " checked" : ""} />
        </label>
      </div>
    `;
        const titleEl = this.shadowRoot.getElementById("ed-title");
        const junkEl = this.shadowRoot.getElementById("ed-junk");
        titleEl?.addEventListener("input", () => {
            const val = titleEl.value.trim();
            const next = { ...this._config };
            if (val) {
                next.title = val;
            }
            else {
                delete next.title;
            }
            this._emitChange(next);
        });
        junkEl?.addEventListener("change", () => {
            this._emitChange({
                ...this._config,
                junk_filter_default: junkEl.checked,
            });
        });
    }
    _syncInputs() {
        if (!this.shadowRoot)
            return;
        const titleEl = this.shadowRoot.getElementById("ed-title");
        const junkEl = this.shadowRoot.getElementById("ed-junk");
        const titleVal = typeof this._config.title === "string" ? this._config.title : "";
        if (titleEl && titleEl.value !== titleVal)
            titleEl.value = titleVal;
        if (junkEl)
            junkEl.checked = this._config.junk_filter_default !== false;
    }
    _emitChange(nextConfig) {
        this._config = nextConfig;
        this.dispatchEvent(new CustomEvent("config-changed", {
            detail: { config: nextConfig },
            bubbles: true,
            composed: true,
        }));
    }
}
function registerEntityGraphEditor() {
    if (!customElements.get(EDITOR_TAG)) {
        customElements.define(EDITOR_TAG, EntityGraphCardEditor);
    }
}

// https://d3js.org/d3-dispatch/ v3.0.2 Copyright 2010-2026 Mike Bostock
var noop = {value: () => {}};

function dispatch() {
  for (var i = 0, n = arguments.length, _ = {}, t; i < n; ++i) {
    if (!(t = arguments[i] + "") || (t in _) || /[\s.]/.test(t)) throw new Error("illegal type: " + t);
    _[t] = [];
  }
  return new Dispatch(_);
}

function Dispatch(_) {
  this._ = _;
}

function parseTypenames$1(typenames, types) {
  return typenames.trim().split(/^|\s+/).map(function(t) {
    var name = "", i = t.indexOf(".");
    if (i >= 0) name = t.slice(i + 1), t = t.slice(0, i);
    if (t && !types.hasOwnProperty(t)) throw new Error("unknown type: " + t);
    return {type: t, name: name};
  });
}

Dispatch.prototype = dispatch.prototype = {
  constructor: Dispatch,
  on: function(typename, callback) {
    var _ = this._,
        T = parseTypenames$1(typename + "", _),
        t,
        i = -1,
        n = T.length;

    // If no callback was specified, return the callback of the given type and name.
    if (arguments.length < 2) {
      while (++i < n) if ((t = (typename = T[i]).type) && (t = get$1(_[t], typename.name))) return t;
      return;
    }

    // If a type was specified, set the callback for the given type and name.
    // Otherwise, if a null callback was specified, remove callbacks of the given name.
    if (callback != null && typeof callback !== "function") throw new Error("invalid callback: " + callback);
    while (++i < n) {
      if (t = (typename = T[i]).type) _[t] = set$1(_[t], typename.name, callback);
      else if (callback == null) for (t in _) _[t] = set$1(_[t], typename.name, null);
    }

    return this;
  },
  copy: function() {
    var copy = {}, _ = this._;
    for (var t in _) copy[t] = _[t].slice();
    return new Dispatch(copy);
  },
  call: function(type, that) {
    if ((n = arguments.length - 2) > 0) for (var args = new Array(n), i = 0, n, t; i < n; ++i) args[i] = arguments[i + 2];
    if (!this._.hasOwnProperty(type)) throw new Error("unknown type: " + type);
    for (t = this._[type], i = 0, n = t.length; i < n; ++i) t[i].value.apply(that, args);
  },
  apply: function(type, that, args) {
    if (!this._.hasOwnProperty(type)) throw new Error("unknown type: " + type);
    for (var t = this._[type], i = 0, n = t.length; i < n; ++i) t[i].value.apply(that, args);
  }
};

function get$1(type, name) {
  for (var i = 0, n = type.length, c; i < n; ++i) {
    if ((c = type[i]).name === name) {
      return c.value;
    }
  }
}

function set$1(type, name, callback) {
  for (var i = 0, n = type.length; i < n; ++i) {
    if (type[i].name === name) {
      type[i] = noop, type = type.slice(0, i).concat(type.slice(i + 1));
      break;
    }
  }
  if (callback != null) type.push({name: name, value: callback});
  return type;
}

// https://d3js.org/d3-selection/ v3.0.1 Copyright 2010-2026 Mike Bostock
var xhtml = "http://www.w3.org/1999/xhtml";

var namespaces = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: xhtml,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};

function namespace(name) {
  var prefix = name += "", i = prefix.indexOf(":");
  if (i >= 0 && (prefix = name.slice(0, i)) !== "xmlns") name = name.slice(i + 1);
  return namespaces.hasOwnProperty(prefix) ? {space: namespaces[prefix], local: name} : name; // eslint-disable-line no-prototype-builtins
}

function creatorInherit(name) {
  return function() {
    var document = this.ownerDocument,
        uri = this.namespaceURI;
    return uri === xhtml && document.documentElement.namespaceURI === xhtml
        ? document.createElement(name)
        : document.createElementNS(uri, name);
  };
}

function creatorFixed(fullname) {
  return function() {
    return this.ownerDocument.createElementNS(fullname.space, fullname.local);
  };
}

function creator(name) {
  var fullname = namespace(name);
  return (fullname.local
      ? creatorFixed
      : creatorInherit)(fullname);
}

function none() {}

function selector(selector) {
  return selector == null ? none : function() {
    return this.querySelector(selector);
  };
}

function selection_select(select) {
  if (typeof select !== "function") select = selector(select);

  for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, subgroup = subgroups[j] = new Array(n), node, subnode, i = 0; i < n; ++i) {
      if ((node = group[i]) && (subnode = select.call(node, node.__data__, i, group))) {
        if ("__data__" in node) subnode.__data__ = node.__data__;
        subgroup[i] = subnode;
      }
    }
  }

  return new Selection$1(subgroups, this._parents);
}

// Given something array like (or null), returns something that is strictly an
// array. This is used to ensure that array-like objects passed to d3.selectAll
// or selection.selectAll are converted into proper arrays when creating a
// selection; we don’t ever want to create a selection backed by a live
// HTMLCollection or NodeList. However, note that selection.selectAll will use a
// static NodeList as a group, since it safely derived from querySelectorAll.
function array$1(x) {
  return x == null ? [] : Array.isArray(x) ? x : Array.from(x);
}

function empty() {
  return [];
}

function selectorAll(selector) {
  return selector == null ? empty : function() {
    return this.querySelectorAll(selector);
  };
}

function arrayAll(select) {
  return function() {
    return array$1(select.apply(this, arguments));
  };
}

function selection_selectAll(select) {
  if (typeof select === "function") select = arrayAll(select);
  else select = selectorAll(select);

  for (var groups = this._groups, m = groups.length, subgroups = [], parents = [], j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) {
      if (node = group[i]) {
        subgroups.push(select.call(node, node.__data__, i, group));
        parents.push(node);
      }
    }
  }

  return new Selection$1(subgroups, parents);
}

function matcher(selector) {
  return function() {
    return this.matches(selector);
  };
}

function childMatcher(selector) {
  return function(node) {
    return node.matches(selector);
  };
}

var find$1 = Array.prototype.find;

function childFind(match) {
  return function() {
    return find$1.call(this.children, match);
  };
}

function childFirst() {
  return this.firstElementChild;
}

function selection_selectChild(match) {
  return this.select(match == null ? childFirst
      : childFind(typeof match === "function" ? match : childMatcher(match)));
}

var filter = Array.prototype.filter;

function children() {
  return Array.from(this.children);
}

function childrenFilter(match) {
  return function() {
    return filter.call(this.children, match);
  };
}

function selection_selectChildren(match) {
  return this.selectAll(match == null ? children
      : childrenFilter(typeof match === "function" ? match : childMatcher(match)));
}

function selection_filter(match) {
  if (typeof match !== "function") match = matcher(match);

  for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, subgroup = subgroups[j] = [], node, i = 0; i < n; ++i) {
      if ((node = group[i]) && match.call(node, node.__data__, i, group)) {
        subgroup.push(node);
      }
    }
  }

  return new Selection$1(subgroups, this._parents);
}

function sparse(update) {
  return new Array(update.length);
}

function selection_enter() {
  return new Selection$1(this._enter || this._groups.map(sparse), this._parents);
}

function EnterNode(parent, datum) {
  this.ownerDocument = parent.ownerDocument;
  this.namespaceURI = parent.namespaceURI;
  this._next = null;
  this._parent = parent;
  this.__data__ = datum;
}

EnterNode.prototype = {
  constructor: EnterNode,
  appendChild: function(child) { return this._parent.insertBefore(child, this._next); },
  insertBefore: function(child, next) { return this._parent.insertBefore(child, next); },
  querySelector: function(selector) { return this._parent.querySelector(selector); },
  querySelectorAll: function(selector) { return this._parent.querySelectorAll(selector); }
};

function constant$4(x) {
  return function() {
    return x;
  };
}

function bindIndex(parent, group, enter, update, exit, data) {
  var i = 0,
      node,
      groupLength = group.length,
      dataLength = data.length;

  // Put any non-null nodes that fit into update.
  // Put any null nodes into enter.
  // Put any remaining data into enter.
  for (; i < dataLength; ++i) {
    if (node = group[i]) {
      node.__data__ = data[i];
      update[i] = node;
    } else {
      enter[i] = new EnterNode(parent, data[i]);
    }
  }

  // Put any non-null nodes that don’t fit into exit.
  for (; i < groupLength; ++i) {
    if (node = group[i]) {
      exit[i] = node;
    }
  }
}

function bindKey(parent, group, enter, update, exit, data, key) {
  var i,
      node,
      nodeByKeyValue = new Map,
      groupLength = group.length,
      dataLength = data.length,
      keyValues = new Array(groupLength),
      keyValue;

  // Compute the key for each node.
  // If multiple nodes have the same key, the duplicates are added to exit.
  for (i = 0; i < groupLength; ++i) {
    if (node = group[i]) {
      keyValues[i] = keyValue = key.call(node, node.__data__, i, group) + "";
      if (nodeByKeyValue.has(keyValue)) {
        exit[i] = node;
      } else {
        nodeByKeyValue.set(keyValue, node);
      }
    }
  }

  // Compute the key for each datum.
  // If there a node associated with this key, join and add it to update.
  // If there is not (or the key is a duplicate), add it to enter.
  for (i = 0; i < dataLength; ++i) {
    keyValue = key.call(parent, data[i], i, data) + "";
    if (node = nodeByKeyValue.get(keyValue)) {
      update[i] = node;
      node.__data__ = data[i];
      nodeByKeyValue.delete(keyValue);
    } else {
      enter[i] = new EnterNode(parent, data[i]);
    }
  }

  // Add any remaining nodes that were not bound to data to exit.
  for (i = 0; i < groupLength; ++i) {
    if ((node = group[i]) && (nodeByKeyValue.get(keyValues[i]) === node)) {
      exit[i] = node;
    }
  }
}

function datum(node) {
  return node.__data__;
}

function selection_data(value, key) {
  if (!arguments.length) return Array.from(this, datum);

  var bind = key ? bindKey : bindIndex,
      parents = this._parents,
      groups = this._groups;

  if (typeof value !== "function") value = constant$4(value);

  for (var m = groups.length, update = new Array(m), enter = new Array(m), exit = new Array(m), j = 0; j < m; ++j) {
    var parent = parents[j],
        group = groups[j],
        groupLength = group.length,
        data = arraylike(value.call(parent, parent && parent.__data__, j, parents)),
        dataLength = data.length,
        enterGroup = enter[j] = new Array(dataLength),
        updateGroup = update[j] = new Array(dataLength),
        exitGroup = exit[j] = new Array(groupLength);

    bind(parent, group, enterGroup, updateGroup, exitGroup, data, key);

    // Now connect the enter nodes to their following update node, such that
    // appendChild can insert the materialized enter node before this node,
    // rather than at the end of the parent node.
    for (var i0 = 0, i1 = 0, previous, next; i0 < dataLength; ++i0) {
      if (previous = enterGroup[i0]) {
        if (i0 >= i1) i1 = i0 + 1;
        while (!(next = updateGroup[i1]) && ++i1 < dataLength);
        previous._next = next || null;
      }
    }
  }

  update = new Selection$1(update, parents);
  update._enter = enter;
  update._exit = exit;
  return update;
}

// Given some data, this returns an array-like view of it: an object that
// exposes a length property and allows numeric indexing. Note that unlike
// selectAll, this isn’t worried about “live” collections because the resulting
// array will only be used briefly while data is being bound. (It is possible to
// cause the data to change while iterating by using a key function, but please
// don’t; we’d rather avoid a gratuitous copy.)
function arraylike(data) {
  return typeof data === "object" && "length" in data
    ? data // Array, TypedArray, NodeList, array-like
    : Array.from(data); // Map, Set, iterable, string, or anything else
}

function selection_exit() {
  return new Selection$1(this._exit || this._groups.map(sparse), this._parents);
}

function selection_join(onenter, onupdate, onexit) {
  var enter = this.enter(), update = this, exit = this.exit();
  if (typeof onenter === "function") {
    enter = onenter(enter);
    if (enter) enter = enter.selection();
  } else {
    enter = enter.append(onenter + "");
  }
  if (onupdate != null) {
    update = onupdate(update);
    if (update) update = update.selection();
  }
  if (onexit == null) exit.remove(); else onexit(exit);
  return enter && update ? enter.merge(update).order() : update;
}

function selection_merge(context) {
  var selection = context.selection ? context.selection() : context;

  for (var groups0 = this._groups, groups1 = selection._groups, m0 = groups0.length, m1 = groups1.length, m = Math.min(m0, m1), merges = new Array(m0), j = 0; j < m; ++j) {
    for (var group0 = groups0[j], group1 = groups1[j], n = group0.length, merge = merges[j] = new Array(n), node, i = 0; i < n; ++i) {
      if (node = group0[i] || group1[i]) {
        merge[i] = node;
      }
    }
  }

  for (; j < m0; ++j) {
    merges[j] = groups0[j];
  }

  return new Selection$1(merges, this._parents);
}

function selection_order() {

  for (var groups = this._groups, j = -1, m = groups.length; ++j < m;) {
    for (var group = groups[j], i = group.length - 1, next = group[i], node; --i >= 0;) {
      if (node = group[i]) {
        if (next && node.compareDocumentPosition(next) ^ 4) next.parentNode.insertBefore(node, next);
        next = node;
      }
    }
  }

  return this;
}

function selection_sort(compare) {
  if (!compare) compare = ascending;

  function compareNode(a, b) {
    return a && b ? compare(a.__data__, b.__data__) : !a - !b;
  }

  for (var groups = this._groups, m = groups.length, sortgroups = new Array(m), j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, sortgroup = sortgroups[j] = new Array(n), node, i = 0; i < n; ++i) {
      if (node = group[i]) {
        sortgroup[i] = node;
      }
    }
    sortgroup.sort(compareNode);
  }

  return new Selection$1(sortgroups, this._parents).order();
}

function ascending(a, b) {
  return a < b ? -1 : a > b ? 1 : a >= b ? 0 : NaN;
}

function selection_call() {
  var callback = arguments[0];
  arguments[0] = this;
  callback.apply(null, arguments);
  return this;
}

function selection_nodes() {
  return Array.from(this);
}

function selection_node() {

  for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) {
    for (var group = groups[j], i = 0, n = group.length; i < n; ++i) {
      var node = group[i];
      if (node) return node;
    }
  }

  return null;
}

function selection_size() {
  let size = 0;
  for (const node of this) ++size; // eslint-disable-line no-unused-vars
  return size;
}

function selection_empty() {
  return !this.node();
}

function selection_each(callback) {

  for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) {
    for (var group = groups[j], i = 0, n = group.length, node; i < n; ++i) {
      if (node = group[i]) callback.call(node, node.__data__, i, group);
    }
  }

  return this;
}

function attrRemove$1(name) {
  return function() {
    this.removeAttribute(name);
  };
}

function attrRemoveNS$1(fullname) {
  return function() {
    this.removeAttributeNS(fullname.space, fullname.local);
  };
}

function attrConstant$1(name, value) {
  return function() {
    this.setAttribute(name, value);
  };
}

function attrConstantNS$1(fullname, value) {
  return function() {
    this.setAttributeNS(fullname.space, fullname.local, value);
  };
}

function attrFunction$1(name, value) {
  return function() {
    var v = value.apply(this, arguments);
    if (v == null) this.removeAttribute(name);
    else this.setAttribute(name, v);
  };
}

function attrFunctionNS$1(fullname, value) {
  return function() {
    var v = value.apply(this, arguments);
    if (v == null) this.removeAttributeNS(fullname.space, fullname.local);
    else this.setAttributeNS(fullname.space, fullname.local, v);
  };
}

function selection_attr(name, value) {
  var fullname = namespace(name);

  if (arguments.length < 2) {
    var node = this.node();
    return fullname.local
        ? node.getAttributeNS(fullname.space, fullname.local)
        : node.getAttribute(fullname);
  }

  return this.each((value == null
      ? (fullname.local ? attrRemoveNS$1 : attrRemove$1) : (typeof value === "function"
      ? (fullname.local ? attrFunctionNS$1 : attrFunction$1)
      : (fullname.local ? attrConstantNS$1 : attrConstant$1)))(fullname, value));
}

function defaultView(node) {
  return (node.ownerDocument && node.ownerDocument.defaultView) // node is a Node
      || (node.document && node) // node is a Window
      || node.defaultView; // node is a Document
}

function styleRemove$1(name) {
  return function() {
    this.style.removeProperty(name);
  };
}

function styleConstant$1(name, value, priority) {
  return function() {
    this.style.setProperty(name, value, priority);
  };
}

function styleFunction$1(name, value, priority) {
  return function() {
    var v = value.apply(this, arguments);
    if (v == null) this.style.removeProperty(name);
    else this.style.setProperty(name, v, priority);
  };
}

function selection_style(name, value, priority) {
  return arguments.length > 1
      ? this.each((value == null
            ? styleRemove$1 : typeof value === "function"
            ? styleFunction$1
            : styleConstant$1)(name, value, priority == null ? "" : priority))
      : styleValue(this.node(), name);
}

function styleValue(node, name) {
  return node.style.getPropertyValue(name)
      || defaultView(node).getComputedStyle(node, null).getPropertyValue(name);
}

function propertyRemove(name) {
  return function() {
    delete this[name];
  };
}

function propertyConstant(name, value) {
  return function() {
    this[name] = value;
  };
}

function propertyFunction(name, value) {
  return function() {
    var v = value.apply(this, arguments);
    if (v == null) delete this[name];
    else this[name] = v;
  };
}

function selection_property(name, value) {
  return arguments.length > 1
      ? this.each((value == null
          ? propertyRemove : typeof value === "function"
          ? propertyFunction
          : propertyConstant)(name, value))
      : this.node()[name];
}

function classArray(string) {
  return string.trim().split(/^|\s+/);
}

function classList(node) {
  return node.classList || new ClassList(node);
}

function ClassList(node) {
  this._node = node;
  this._names = classArray(node.getAttribute("class") || "");
}

ClassList.prototype = {
  add: function(name) {
    var i = this._names.indexOf(name);
    if (i < 0) {
      this._names.push(name);
      this._node.setAttribute("class", this._names.join(" "));
    }
  },
  remove: function(name) {
    var i = this._names.indexOf(name);
    if (i >= 0) {
      this._names.splice(i, 1);
      this._node.setAttribute("class", this._names.join(" "));
    }
  },
  contains: function(name) {
    return this._names.indexOf(name) >= 0;
  }
};

function classedAdd(node, names) {
  var list = classList(node), i = -1, n = names.length;
  while (++i < n) list.add(names[i]);
}

function classedRemove(node, names) {
  var list = classList(node), i = -1, n = names.length;
  while (++i < n) list.remove(names[i]);
}

function classedTrue(names) {
  return function() {
    classedAdd(this, names);
  };
}

function classedFalse(names) {
  return function() {
    classedRemove(this, names);
  };
}

function classedFunction(names, value) {
  return function() {
    (value.apply(this, arguments) ? classedAdd : classedRemove)(this, names);
  };
}

function selection_classed(name, value) {
  var names = classArray(name + "");

  if (arguments.length < 2) {
    var list = classList(this.node()), i = -1, n = names.length;
    while (++i < n) if (!list.contains(names[i])) return false;
    return true;
  }

  return this.each((typeof value === "function"
      ? classedFunction : value
      ? classedTrue
      : classedFalse)(names, value));
}

function textRemove() {
  this.textContent = "";
}

function textConstant$1(value) {
  return function() {
    this.textContent = value;
  };
}

function textFunction$1(value) {
  return function() {
    var v = value.apply(this, arguments);
    this.textContent = v == null ? "" : v;
  };
}

function selection_text(value) {
  return arguments.length
      ? this.each(value == null
          ? textRemove : (typeof value === "function"
          ? textFunction$1
          : textConstant$1)(value))
      : this.node().textContent;
}

function htmlRemove() {
  this.innerHTML = "";
}

function htmlConstant(value) {
  return function() {
    this.innerHTML = value;
  };
}

function htmlFunction(value) {
  return function() {
    var v = value.apply(this, arguments);
    this.innerHTML = v == null ? "" : v;
  };
}

function selection_html(value) {
  return arguments.length
      ? this.each(value == null
          ? htmlRemove : (typeof value === "function"
          ? htmlFunction
          : htmlConstant)(value))
      : this.node().innerHTML;
}

function raise() {
  if (this.nextSibling) this.parentNode.appendChild(this);
}

function selection_raise() {
  return this.each(raise);
}

function lower() {
  if (this.previousSibling) this.parentNode.insertBefore(this, this.parentNode.firstChild);
}

function selection_lower() {
  return this.each(lower);
}

function selection_append(name) {
  var create = typeof name === "function" ? name : creator(name);
  return this.select(function() {
    return this.appendChild(create.apply(this, arguments));
  });
}

function constantNull() {
  return null;
}

function selection_insert(name, before) {
  var create = typeof name === "function" ? name : creator(name),
      select = before == null ? constantNull : typeof before === "function" ? before : selector(before);
  return this.select(function() {
    return this.insertBefore(create.apply(this, arguments), select.apply(this, arguments) || null);
  });
}

function remove() {
  var parent = this.parentNode;
  if (parent) parent.removeChild(this);
}

function selection_remove() {
  return this.each(remove);
}

function selection_cloneShallow() {
  var clone = this.cloneNode(false), parent = this.parentNode;
  return parent ? parent.insertBefore(clone, this.nextSibling) : clone;
}

function selection_cloneDeep() {
  var clone = this.cloneNode(true), parent = this.parentNode;
  return parent ? parent.insertBefore(clone, this.nextSibling) : clone;
}

function selection_clone(deep) {
  return this.select(deep ? selection_cloneDeep : selection_cloneShallow);
}

function selection_datum(value) {
  return arguments.length
      ? this.property("__data__", value)
      : this.node().__data__;
}

function contextListener(listener) {
  return function(event) {
    listener.call(this, event, this.__data__);
  };
}

function parseTypenames(typenames) {
  return typenames.trim().split(/^|\s+/).map(function(t) {
    var name = "", i = t.indexOf(".");
    if (i >= 0) name = t.slice(i + 1), t = t.slice(0, i);
    return {type: t, name: name};
  });
}

function onRemove(typename) {
  return function() {
    var on = this.__on;
    if (!on) return;
    for (var j = 0, i = -1, m = on.length, o; j < m; ++j) {
      if (o = on[j], (!typename.type || o.type === typename.type) && o.name === typename.name) {
        this.removeEventListener(o.type, o.listener, o.options);
      } else {
        on[++i] = o;
      }
    }
    if (++i) on.length = i;
    else delete this.__on;
  };
}

function onAdd(typename, value, options) {
  return function() {
    var on = this.__on, o, listener = contextListener(value);
    if (on) for (var j = 0, m = on.length; j < m; ++j) {
      if ((o = on[j]).type === typename.type && o.name === typename.name) {
        this.removeEventListener(o.type, o.listener, o.options);
        this.addEventListener(o.type, o.listener = listener, o.options = options);
        o.value = value;
        return;
      }
    }
    this.addEventListener(typename.type, listener, options);
    o = {type: typename.type, name: typename.name, value: value, listener: listener, options: options};
    if (!on) this.__on = [o];
    else on.push(o);
  };
}

function selection_on(typename, value, options) {
  var typenames = parseTypenames(typename + ""), i, n = typenames.length, t;

  if (arguments.length < 2) {
    var on = this.node().__on;
    if (on) for (var j = 0, m = on.length, o; j < m; ++j) {
      for (i = 0, o = on[j]; i < n; ++i) {
        if ((t = typenames[i]).type === o.type && t.name === o.name) {
          return o.value;
        }
      }
    }
    return;
  }

  on = value ? onAdd : onRemove;
  for (i = 0; i < n; ++i) this.each(on(typenames[i], value, options));
  return this;
}

function dispatchEvent(node, type, params) {
  var window = defaultView(node),
      event = window.CustomEvent;

  if (typeof event === "function") {
    event = new event(type, params);
  } else {
    event = window.document.createEvent("Event");
    if (params) event.initEvent(type, params.bubbles, params.cancelable), event.detail = params.detail;
    else event.initEvent(type, false, false);
  }

  node.dispatchEvent(event);
}

function dispatchConstant(type, params) {
  return function() {
    return dispatchEvent(this, type, params);
  };
}

function dispatchFunction(type, params) {
  return function() {
    return dispatchEvent(this, type, params.apply(this, arguments));
  };
}

function selection_dispatch(type, params) {
  return this.each((typeof params === "function"
      ? dispatchFunction
      : dispatchConstant)(type, params));
}

function* selection_iterator() {
  for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) {
    for (var group = groups[j], i = 0, n = group.length, node; i < n; ++i) {
      if (node = group[i]) yield node;
    }
  }
}

var root = [null];

function Selection$1(groups, parents) {
  this._groups = groups;
  this._parents = parents;
}

function selection() {
  return new Selection$1([[document.documentElement]], root);
}

function selection_selection() {
  return this;
}

Selection$1.prototype = selection.prototype = {
  constructor: Selection$1,
  select: selection_select,
  selectAll: selection_selectAll,
  selectChild: selection_selectChild,
  selectChildren: selection_selectChildren,
  filter: selection_filter,
  data: selection_data,
  enter: selection_enter,
  exit: selection_exit,
  join: selection_join,
  merge: selection_merge,
  selection: selection_selection,
  order: selection_order,
  sort: selection_sort,
  call: selection_call,
  nodes: selection_nodes,
  node: selection_node,
  size: selection_size,
  empty: selection_empty,
  each: selection_each,
  attr: selection_attr,
  style: selection_style,
  property: selection_property,
  classed: selection_classed,
  text: selection_text,
  html: selection_html,
  raise: selection_raise,
  lower: selection_lower,
  append: selection_append,
  insert: selection_insert,
  remove: selection_remove,
  clone: selection_clone,
  datum: selection_datum,
  on: selection_on,
  dispatch: selection_dispatch,
  [Symbol.iterator]: selection_iterator
};

function select(selector) {
  return typeof selector === "string"
      ? new Selection$1([[document.querySelector(selector)]], [document.documentElement])
      : new Selection$1([[selector]], root);
}

var nextId = 0;

function Local() {
  this._ = "@" + (++nextId).toString(36);
}

Local.prototype = {
  constructor: Local,
  get: function(node) {
    var id = this._;
    while (!(id in node)) if (!(node = node.parentNode)) return;
    return node[id];
  },
  set: function(node, value) {
    return node[this._] = value;
  },
  remove: function(node) {
    return this._ in node && delete node[this._];
  },
  toString: function() {
    return this._;
  }
};

function sourceEvent(event) {
  let sourceEvent;
  while (sourceEvent = event.sourceEvent) event = sourceEvent;
  return event;
}

function pointer(event, node) {
  event = sourceEvent(event);
  if (node === undefined) node = event.currentTarget;
  if (node) {
    var svg = node.ownerSVGElement || node;
    if (svg.createSVGPoint) {
      var point = svg.createSVGPoint();
      point.x = event.clientX, point.y = event.clientY;
      point = point.matrixTransform(node.getScreenCTM().inverse());
      return [point.x, point.y];
    }
    if (node.getBoundingClientRect) {
      var rect = node.getBoundingClientRect();
      return [event.clientX - rect.left - node.clientLeft, event.clientY - rect.top - node.clientTop];
    }
  }
  return [event.pageX, event.pageY];
}

// https://d3js.org/d3-drag/ v3.0.1 Copyright 2010-2026 Mike Bostock

// These are typically used in conjunction with noevent to ensure that we can
// preventDefault on the event.
const nonpassive = {passive: false};
const nonpassivecapture = {capture: true, passive: false};

function nopropagation$1(event) {
  event.stopImmediatePropagation();
}

function noevent$1(event) {
  event.preventDefault();
  event.stopImmediatePropagation();
}

function nodrag(view) {
  var root = view.document.documentElement,
      selection = select(view).on("dragstart.drag", noevent$1, nonpassivecapture);
  if ("onselectstart" in root) {
    selection.on("selectstart.drag", noevent$1, nonpassivecapture);
  } else {
    root.__noselect = root.style.MozUserSelect;
    root.style.MozUserSelect = "none";
  }
}

function yesdrag(view, noclick) {
  var root = view.document.documentElement,
      selection = select(view).on("dragstart.drag", null);
  if (noclick) {
    selection.on("click.drag", noevent$1, nonpassivecapture);
    setTimeout(function() { selection.on("click.drag", null); }, 0);
  }
  if ("onselectstart" in root) {
    selection.on("selectstart.drag", null);
  } else {
    root.style.MozUserSelect = root.__noselect;
    delete root.__noselect;
  }
}

var constant$3 = x => () => x;

function DragEvent(type, {
  sourceEvent,
  subject,
  target,
  identifier,
  active,
  x, y, dx, dy,
  dispatch
}) {
  Object.defineProperties(this, {
    type: {value: type, enumerable: true, configurable: true},
    sourceEvent: {value: sourceEvent, enumerable: true, configurable: true},
    subject: {value: subject, enumerable: true, configurable: true},
    target: {value: target, enumerable: true, configurable: true},
    identifier: {value: identifier, enumerable: true, configurable: true},
    active: {value: active, enumerable: true, configurable: true},
    x: {value: x, enumerable: true, configurable: true},
    y: {value: y, enumerable: true, configurable: true},
    dx: {value: dx, enumerable: true, configurable: true},
    dy: {value: dy, enumerable: true, configurable: true},
    _: {value: dispatch}
  });
}

DragEvent.prototype.on = function() {
  var value = this._.on.apply(this._, arguments);
  return value === this._ ? this : value;
};

// Ignore right-click, since that should open the context menu.
function defaultFilter$1(event) {
  return !event.ctrlKey && !event.button;
}

function defaultContainer() {
  return this.parentNode;
}

function defaultSubject(event, d) {
  return d == null ? {x: event.x, y: event.y} : d;
}

function defaultTouchable$1() {
  return navigator.maxTouchPoints || ("ontouchstart" in this);
}

function drag() {
  var filter = defaultFilter$1,
      container = defaultContainer,
      subject = defaultSubject,
      touchable = defaultTouchable$1,
      gestures = {},
      listeners = dispatch("start", "drag", "end"),
      active = 0,
      mousedownx,
      mousedowny,
      mousemoving,
      touchending,
      clickDistance2 = 0;

  function drag(selection) {
    selection
        .on("mousedown.drag", mousedowned)
      .filter(touchable)
        .on("touchstart.drag", touchstarted)
        .on("touchmove.drag", touchmoved, nonpassive)
        .on("touchend.drag touchcancel.drag", touchended)
        .style("touch-action", "none")
        .style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }

  function mousedowned(event, d) {
    if (touchending || !filter.call(this, event, d)) return;
    var gesture = beforestart(this, container.call(this, event, d), event, d, "mouse");
    if (!gesture) return;
    select(event.view)
      .on("mousemove.drag", mousemoved, nonpassivecapture)
      .on("mouseup.drag", mouseupped, nonpassivecapture);
    nodrag(event.view);
    nopropagation$1(event);
    mousemoving = false;
    mousedownx = event.clientX;
    mousedowny = event.clientY;
    gesture("start", event);
  }

  function mousemoved(event) {
    noevent$1(event);
    if (!mousemoving) {
      var dx = event.clientX - mousedownx, dy = event.clientY - mousedowny;
      mousemoving = dx * dx + dy * dy > clickDistance2;
    }
    gestures.mouse("drag", event);
  }

  function mouseupped(event) {
    select(event.view).on("mousemove.drag mouseup.drag", null);
    yesdrag(event.view, mousemoving);
    noevent$1(event);
    gestures.mouse("end", event);
  }

  function touchstarted(event, d) {
    if (!filter.call(this, event, d)) return;
    var touches = event.changedTouches,
        c = container.call(this, event, d),
        n = touches.length, i, gesture;

    for (i = 0; i < n; ++i) {
      if (gesture = beforestart(this, c, event, d, touches[i].identifier, touches[i])) {
        nopropagation$1(event);
        gesture("start", event, touches[i]);
      }
    }
  }

  function touchmoved(event) {
    var touches = event.changedTouches,
        n = touches.length, i, gesture;

    for (i = 0; i < n; ++i) {
      if (gesture = gestures[touches[i].identifier]) {
        noevent$1(event);
        gesture("drag", event, touches[i]);
      }
    }
  }

  function touchended(event) {
    var touches = event.changedTouches,
        n = touches.length, i, gesture;

    if (touchending) clearTimeout(touchending);
    touchending = setTimeout(function() { touchending = null; }, 500); // Ghost clicks are delayed!
    for (i = 0; i < n; ++i) {
      if (gesture = gestures[touches[i].identifier]) {
        nopropagation$1(event);
        gesture("end", event, touches[i]);
      }
    }
  }

  function beforestart(that, container, event, d, identifier, touch) {
    var dispatch = listeners.copy(),
        p = pointer(touch || event, container), dx, dy,
        s;

    if ((s = subject.call(that, new DragEvent("beforestart", {
        sourceEvent: event,
        target: drag,
        identifier,
        active,
        x: p[0],
        y: p[1],
        dx: 0,
        dy: 0,
        dispatch
      }), d)) == null) return;

    dx = s.x - p[0] || 0;
    dy = s.y - p[1] || 0;

    return function gesture(type, event, touch) {
      var p0 = p, n;
      switch (type) {
        case "start": gestures[identifier] = gesture, n = active++; break;
        case "end": delete gestures[identifier], --active; // falls through
        case "drag": p = pointer(touch || event, container), n = active; break;
      }
      dispatch.call(
        type,
        that,
        new DragEvent(type, {
          sourceEvent: event,
          subject: s,
          target: drag,
          identifier,
          active: n,
          x: p[0] + dx,
          y: p[1] + dy,
          dx: p[0] - p0[0],
          dy: p[1] - p0[1],
          dispatch
        }),
        d
      );
    };
  }

  drag.filter = function(_) {
    return arguments.length ? (filter = typeof _ === "function" ? _ : constant$3(!!_), drag) : filter;
  };

  drag.container = function(_) {
    return arguments.length ? (container = typeof _ === "function" ? _ : constant$3(_), drag) : container;
  };

  drag.subject = function(_) {
    return arguments.length ? (subject = typeof _ === "function" ? _ : constant$3(_), drag) : subject;
  };

  drag.touchable = function(_) {
    return arguments.length ? (touchable = typeof _ === "function" ? _ : constant$3(!!_), drag) : touchable;
  };

  drag.on = function() {
    var value = listeners.on.apply(listeners, arguments);
    return value === listeners ? drag : value;
  };

  drag.clickDistance = function(_) {
    return arguments.length ? (clickDistance2 = (_ = +_) * _, drag) : Math.sqrt(clickDistance2);
  };

  return drag;
}

// https://d3js.org/d3-quadtree/ v3.0.2 Copyright 2010-2026 Mike Bostock
function tree_add(d) {
  const x = +this._x.call(null, d),
      y = +this._y.call(null, d);
  return add(this.cover(x, y), x, y, d);
}

function add(tree, x, y, d) {
  if (isNaN(x) || isNaN(y)) return tree; // ignore invalid points

  var parent,
      node = tree._root,
      leaf = {data: d},
      x0 = tree._x0,
      y0 = tree._y0,
      x1 = tree._x1,
      y1 = tree._y1,
      xm,
      ym,
      xp,
      yp,
      right,
      bottom,
      i,
      j;

  // If the tree is empty, initialize the root as a leaf.
  if (!node) return tree._root = leaf, tree;

  // Find the existing leaf for the new point, or add it.
  while (node.length) {
    if (right = x >= (xm = (x0 + x1) / 2)) x0 = xm; else x1 = xm;
    if (bottom = y >= (ym = (y0 + y1) / 2)) y0 = ym; else y1 = ym;
    if (parent = node, !(node = node[i = bottom << 1 | right])) return parent[i] = leaf, tree;
  }

  // Is the new point is exactly coincident with the existing point?
  xp = +tree._x.call(null, node.data);
  yp = +tree._y.call(null, node.data);
  if (x === xp && y === yp) return leaf.next = node, parent ? parent[i] = leaf : tree._root = leaf, tree;

  // Otherwise, split the leaf node until the old and new point are separated.
  do {
    parent = parent ? parent[i] = new Array(4) : tree._root = new Array(4);
    if (right = x >= (xm = (x0 + x1) / 2)) x0 = xm; else x1 = xm;
    if (bottom = y >= (ym = (y0 + y1) / 2)) y0 = ym; else y1 = ym;
  } while ((i = bottom << 1 | right) === (j = (yp >= ym) << 1 | (xp >= xm)));
  return parent[j] = node, parent[i] = leaf, tree;
}

function addAll(data) {
  if (!Array.isArray(data)) data = Array.from(data);
  const n = data.length;
  const xz = new Float64Array(n);
  const yz = new Float64Array(n);
  let x0 = Infinity, y0 = x0, x1 = -x0, y1 = x1;

  // Compute the points and their extent.
  for (let i = 0, d, x, y; i < n; ++i) {
    if (isNaN(x = +this._x.call(null, d = data[i])) || isNaN(y = +this._y.call(null, d))) {
      xz[i] = NaN;
      continue;
    }
    xz[i] = x;
    yz[i] = y;
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y < y0) y0 = y;
    if (y > y1) y1 = y;
  }

  // If there were no (valid) points, abort.
  if (x0 > x1 || y0 > y1) return this;

  // Expand the tree to cover the new points.
  this.cover(x0, y0).cover(x1, y1);

  // Add the new points.
  for (let i = 0; i < n; ++i) {
    add(this, xz[i], yz[i], data[i]);
  }

  return this;
}

function tree_cover(x, y) {
  if (isNaN(x = +x) || isNaN(y = +y)) return this; // ignore invalid points

  var x0 = this._x0,
      y0 = this._y0,
      x1 = this._x1,
      y1 = this._y1;

  // If the quadtree has no extent, initialize them.
  // Integer extent are necessary so that if we later double the extent,
  // the existing quadrant boundaries don’t change due to floating point error!
  if (isNaN(x0)) {
    x1 = (x0 = Math.floor(x)) + 1;
    y1 = (y0 = Math.floor(y)) + 1;
  }

  // Otherwise, double repeatedly to cover.
  else {
    var z = x1 - x0 || 1,
        node = this._root,
        parent,
        i;

    while (x0 > x || x >= x1 || y0 > y || y >= y1) {
      i = (y < y0) << 1 | (x < x0);
      parent = new Array(4), parent[i] = node, node = parent, z *= 2;
      switch (i) {
        case 0: x1 = x0 + z, y1 = y0 + z; break;
        case 1: x0 = x1 - z, y1 = y0 + z; break;
        case 2: x1 = x0 + z, y0 = y1 - z; break;
        case 3: x0 = x1 - z, y0 = y1 - z; break;
      }
    }

    if (this._root && this._root.length) this._root = node;
  }

  this._x0 = x0;
  this._y0 = y0;
  this._x1 = x1;
  this._y1 = y1;
  return this;
}

function tree_data() {
  var data = [];
  this.visit(function(node) {
    if (!node.length) do data.push(node.data); while (node = node.next)
  });
  return data;
}

function tree_extent(_) {
  return arguments.length
      ? this.cover(+_[0][0], +_[0][1]).cover(+_[1][0], +_[1][1])
      : isNaN(this._x0) ? undefined : [[this._x0, this._y0], [this._x1, this._y1]];
}

function Quad(node, x0, y0, x1, y1) {
  this.node = node;
  this.x0 = x0;
  this.y0 = y0;
  this.x1 = x1;
  this.y1 = y1;
}

function tree_find(x, y, radius) {
  var data,
      x0 = this._x0,
      y0 = this._y0,
      x1,
      y1,
      x2,
      y2,
      x3 = this._x1,
      y3 = this._y1,
      quads = [],
      node = this._root,
      q,
      i;

  if (node) quads.push(new Quad(node, x0, y0, x3, y3));
  if (radius == null) radius = Infinity;
  else {
    x0 = x - radius, y0 = y - radius;
    x3 = x + radius, y3 = y + radius;
    radius *= radius;
  }

  while (q = quads.pop()) {

    // Stop searching if this quadrant can’t contain a closer node.
    if (!(node = q.node)
        || (x1 = q.x0) > x3
        || (y1 = q.y0) > y3
        || (x2 = q.x1) < x0
        || (y2 = q.y1) < y0) continue;

    // Bisect the current quadrant.
    if (node.length) {
      var xm = (x1 + x2) / 2,
          ym = (y1 + y2) / 2;

      quads.push(
        new Quad(node[3], xm, ym, x2, y2),
        new Quad(node[2], x1, ym, xm, y2),
        new Quad(node[1], xm, y1, x2, ym),
        new Quad(node[0], x1, y1, xm, ym)
      );

      // Visit the closest quadrant first.
      if (i = (y >= ym) << 1 | (x >= xm)) {
        q = quads[quads.length - 1];
        quads[quads.length - 1] = quads[quads.length - 1 - i];
        quads[quads.length - 1 - i] = q;
      }
    }

    // Visit this point. (Visiting coincident points isn’t necessary!)
    else {
      var dx = x - +this._x.call(null, node.data),
          dy = y - +this._y.call(null, node.data),
          d2 = dx * dx + dy * dy;
      if (d2 < radius) {
        var d = Math.sqrt(radius = d2);
        x0 = x - d, y0 = y - d;
        x3 = x + d, y3 = y + d;
        data = node.data;
      }
    }
  }

  return data;
}

function tree_remove(d) {
  if (isNaN(x = +this._x.call(null, d)) || isNaN(y = +this._y.call(null, d))) return this; // ignore invalid points

  var parent,
      node = this._root,
      retainer,
      previous,
      next,
      x0 = this._x0,
      y0 = this._y0,
      x1 = this._x1,
      y1 = this._y1,
      x,
      y,
      xm,
      ym,
      right,
      bottom,
      i,
      j;

  // If the tree is empty, initialize the root as a leaf.
  if (!node) return this;

  // Find the leaf node for the point.
  // While descending, also retain the deepest parent with a non-removed sibling.
  if (node.length) while (true) {
    if (right = x >= (xm = (x0 + x1) / 2)) x0 = xm; else x1 = xm;
    if (bottom = y >= (ym = (y0 + y1) / 2)) y0 = ym; else y1 = ym;
    if (!(parent = node, node = node[i = bottom << 1 | right])) return this;
    if (!node.length) break;
    if (parent[(i + 1) & 3] || parent[(i + 2) & 3] || parent[(i + 3) & 3]) retainer = parent, j = i;
  }

  // Find the point to remove.
  while (node.data !== d) if (!(previous = node, node = node.next)) return this;
  if (next = node.next) delete node.next;

  // If there are multiple coincident points, remove just the point.
  if (previous) return (next ? previous.next = next : delete previous.next), this;

  // If this is the root point, remove it.
  if (!parent) return this._root = next, this;

  // Remove this leaf.
  next ? parent[i] = next : delete parent[i];

  // If the parent now contains exactly one leaf, collapse superfluous parents.
  if ((node = parent[0] || parent[1] || parent[2] || parent[3])
      && node === (parent[3] || parent[2] || parent[1] || parent[0])
      && !node.length) {
    if (retainer) retainer[j] = node;
    else this._root = node;
  }

  return this;
}

function removeAll(data) {
  for (var i = 0, n = data.length; i < n; ++i) this.remove(data[i]);
  return this;
}

function tree_root() {
  return this._root;
}

function tree_size() {
  var size = 0;
  this.visit(function(node) {
    if (!node.length) do ++size; while (node = node.next)
  });
  return size;
}

function tree_visit(callback) {
  var quads = [], q, node = this._root, child, x0, y0, x1, y1;
  if (node) quads.push(new Quad(node, this._x0, this._y0, this._x1, this._y1));
  while (q = quads.pop()) {
    if (!callback(node = q.node, x0 = q.x0, y0 = q.y0, x1 = q.x1, y1 = q.y1) && node.length) {
      var xm = (x0 + x1) / 2, ym = (y0 + y1) / 2;
      if (child = node[3]) quads.push(new Quad(child, xm, ym, x1, y1));
      if (child = node[2]) quads.push(new Quad(child, x0, ym, xm, y1));
      if (child = node[1]) quads.push(new Quad(child, xm, y0, x1, ym));
      if (child = node[0]) quads.push(new Quad(child, x0, y0, xm, ym));
    }
  }
  return this;
}

function tree_visitAfter(callback) {
  var quads = [], next = [], q;
  if (this._root) quads.push(new Quad(this._root, this._x0, this._y0, this._x1, this._y1));
  while (q = quads.pop()) {
    var node = q.node;
    if (node.length) {
      var child, x0 = q.x0, y0 = q.y0, x1 = q.x1, y1 = q.y1, xm = (x0 + x1) / 2, ym = (y0 + y1) / 2;
      if (child = node[0]) quads.push(new Quad(child, x0, y0, xm, ym));
      if (child = node[1]) quads.push(new Quad(child, xm, y0, x1, ym));
      if (child = node[2]) quads.push(new Quad(child, x0, ym, xm, y1));
      if (child = node[3]) quads.push(new Quad(child, xm, ym, x1, y1));
    }
    next.push(q);
  }
  while (q = next.pop()) {
    callback(q.node, q.x0, q.y0, q.x1, q.y1);
  }
  return this;
}

function defaultX(d) {
  return d[0];
}

function tree_x(_) {
  return arguments.length ? (this._x = _, this) : this._x;
}

function defaultY(d) {
  return d[1];
}

function tree_y(_) {
  return arguments.length ? (this._y = _, this) : this._y;
}

function quadtree(nodes, x, y) {
  var tree = new Quadtree(x == null ? defaultX : x, y == null ? defaultY : y, NaN, NaN, NaN, NaN);
  return nodes == null ? tree : tree.addAll(nodes);
}

function Quadtree(x, y, x0, y0, x1, y1) {
  this._x = x;
  this._y = y;
  this._x0 = x0;
  this._y0 = y0;
  this._x1 = x1;
  this._y1 = y1;
  this._root = undefined;
}

function leaf_copy(leaf) {
  var copy = {data: leaf.data}, next = copy;
  while (leaf = leaf.next) next = next.next = {data: leaf.data};
  return copy;
}

var treeProto = quadtree.prototype = Quadtree.prototype;

treeProto.copy = function() {
  var copy = new Quadtree(this._x, this._y, this._x0, this._y0, this._x1, this._y1),
      node = this._root,
      nodes,
      child;

  if (!node) return copy;

  if (!node.length) return copy._root = leaf_copy(node), copy;

  nodes = [{source: node, target: copy._root = new Array(4)}];
  while (node = nodes.pop()) {
    for (var i = 0; i < 4; ++i) {
      if (child = node.source[i]) {
        if (child.length) nodes.push({source: child, target: node.target[i] = new Array(4)});
        else node.target[i] = leaf_copy(child);
      }
    }
  }

  return copy;
};

treeProto.add = tree_add;
treeProto.addAll = addAll;
treeProto.cover = tree_cover;
treeProto.data = tree_data;
treeProto.extent = tree_extent;
treeProto.find = tree_find;
treeProto.remove = tree_remove;
treeProto.removeAll = removeAll;
treeProto.root = tree_root;
treeProto.size = tree_size;
treeProto.visit = tree_visit;
treeProto.visitAfter = tree_visitAfter;
treeProto.x = tree_x;
treeProto.y = tree_y;

// https://d3js.org/d3-timer/ v3.0.2 Copyright 2010-2026 Mike Bostock
var frame = 0, // is an animation frame pending?
    timeout$1 = 0, // is a timeout pending?
    interval$1 = 0, // are any timers active?
    pokeDelay = 1000, // how frequently we check for clock skew
    taskHead,
    taskTail,
    clockLast = 0,
    clockNow = 0,
    clockSkew = 0,
    clock = typeof performance === "object" && performance.now ? performance : Date,
    setFrame = typeof window === "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(f) { setTimeout(f, 17); };

function now() {
  return clockNow || (setFrame(clearNow), clockNow = clock.now() + clockSkew);
}

function clearNow() {
  clockNow = 0;
}

function Timer() {
  this._call =
  this._time =
  this._next = null;
}

Timer.prototype = timer.prototype = {
  constructor: Timer,
  restart: function(callback, delay, time) {
    if (typeof callback !== "function") throw new TypeError("callback is not a function");
    time = (time == null ? now() : +time) + (delay == null ? 0 : +delay);
    if (!this._next && taskTail !== this) {
      if (taskTail) taskTail._next = this;
      else taskHead = this;
      taskTail = this;
    }
    this._call = callback;
    this._time = time;
    sleep();
  },
  stop: function() {
    if (this._call) {
      this._call = null;
      this._time = Infinity;
      sleep();
    }
  }
};

function timer(callback, delay, time) {
  var t = new Timer;
  t.restart(callback, delay, time);
  return t;
}

function timerFlush() {
  now(); // Get the current time, if not already set.
  ++frame; // Pretend we’ve set an alarm, if we haven’t already.
  var t = taskHead, e;
  while (t) {
    if ((e = clockNow - t._time) >= 0) t._call.call(undefined, e);
    t = t._next;
  }
  --frame;
}

function wake() {
  clockNow = (clockLast = clock.now()) + clockSkew;
  frame = timeout$1 = 0;
  try {
    timerFlush();
  } finally {
    frame = 0;
    nap();
    clockNow = 0;
  }
}

function poke() {
  var now = clock.now(), delay = now - clockLast;
  if (delay > pokeDelay) clockSkew -= delay, clockLast = now;
}

function nap() {
  var t0, t1 = taskHead, t2, time = Infinity;
  while (t1) {
    if (t1._call) {
      if (time > t1._time) time = t1._time;
      t0 = t1, t1 = t1._next;
    } else {
      t2 = t1._next, t1._next = null;
      t1 = t0 ? t0._next = t2 : taskHead = t2;
    }
  }
  taskTail = t0;
  sleep(time);
}

function sleep(time) {
  if (frame) return; // Soonest alarm already set, or will be.
  if (timeout$1) timeout$1 = clearTimeout(timeout$1);
  var delay = time - clockNow; // Strictly less than if we recomputed clockNow.
  if (delay > 24) {
    if (time < Infinity) timeout$1 = setTimeout(wake, Math.ceil(time - clock.now() - clockSkew) + 1);
    if (interval$1) interval$1 = clearInterval(interval$1);
  } else {
    if (!interval$1) clockLast = clock.now(), interval$1 = setInterval(poke, pokeDelay);
    frame = 1, setFrame(wake);
  }
}

function timeout(callback, delay, time) {
  var t = new Timer;
  delay = delay == null ? 0 : +delay;
  t.restart(elapsed => {
    t.stop();
    callback(elapsed + delay);
  }, delay, time);
  return t;
}

// https://d3js.org/d3-force/ v3.0.1 Copyright 2010-2026 Mike Bostock

function constant$2(x) {
  return function() {
    return x;
  };
}

function jiggle(random) {
  return (random() - 0.5) * 1e-6;
}

function x$2(d) {
  return d.x + d.vx;
}

function y$2(d) {
  return d.y + d.vy;
}

function collide(radius) {
  var nodes,
      radii,
      random,
      strength = 1,
      iterations = 1;

  if (typeof radius !== "function") radius = constant$2(radius == null ? 1 : +radius);

  function force() {
    var i, n = nodes.length,
        tree,
        node,
        xi,
        yi,
        ri,
        ri2;

    for (var k = 0; k < iterations; ++k) {
      tree = quadtree(nodes, x$2, y$2).visitAfter(prepare);
      for (i = 0; i < n; ++i) {
        node = nodes[i];
        ri = radii[node.index], ri2 = ri * ri;
        xi = node.x + node.vx;
        yi = node.y + node.vy;
        tree.visit(apply);
      }
    }

    function apply(quad, x0, y0, x1, y1) {
      var data = quad.data, rj = quad.r, r = ri + rj;
      if (data) {
        if (data.index > node.index) {
          var x = xi - data.x - data.vx,
              y = yi - data.y - data.vy,
              l = x * x + y * y;
          if (l < r * r) {
            if (x === 0) x = jiggle(random), l += x * x;
            if (y === 0) y = jiggle(random), l += y * y;
            l = (r - (l = Math.sqrt(l))) / l * strength;
            node.vx += (x *= l) * (r = (rj *= rj) / (ri2 + rj));
            node.vy += (y *= l) * r;
            data.vx -= x * (r = 1 - r);
            data.vy -= y * r;
          }
        }
        return;
      }
      return x0 > xi + r || x1 < xi - r || y0 > yi + r || y1 < yi - r;
    }
  }

  function prepare(quad) {
    if (quad.data) return quad.r = radii[quad.data.index];
    for (var i = quad.r = 0; i < 4; ++i) {
      if (quad[i] && quad[i].r > quad.r) {
        quad.r = quad[i].r;
      }
    }
  }

  function initialize() {
    if (!nodes) return;
    var i, n = nodes.length, node;
    radii = new Array(n);
    for (i = 0; i < n; ++i) node = nodes[i], radii[node.index] = +radius(node, i, nodes);
  }

  force.initialize = function(_nodes, _random) {
    nodes = _nodes;
    random = _random;
    initialize();
  };

  force.iterations = function(_) {
    return arguments.length ? (iterations = +_, force) : iterations;
  };

  force.strength = function(_) {
    return arguments.length ? (strength = +_, force) : strength;
  };

  force.radius = function(_) {
    return arguments.length ? (radius = typeof _ === "function" ? _ : constant$2(+_), initialize(), force) : radius;
  };

  return force;
}

function index(d) {
  return d.index;
}

function find(nodeById, nodeId) {
  var node = nodeById.get(nodeId);
  if (!node) throw new Error("node not found: " + nodeId);
  return node;
}

function link(links) {
  var id = index,
      strength = defaultStrength,
      strengths,
      distance = constant$2(30),
      distances,
      nodes,
      count,
      bias,
      random,
      iterations = 1;

  if (links == null) links = [];

  function defaultStrength(link) {
    return 1 / Math.min(count[link.source.index], count[link.target.index]);
  }

  function force(alpha) {
    for (var k = 0, n = links.length; k < iterations; ++k) {
      for (var i = 0, link, source, target, x, y, l, b; i < n; ++i) {
        link = links[i], source = link.source, target = link.target;
        x = target.x + target.vx - source.x - source.vx || jiggle(random);
        y = target.y + target.vy - source.y - source.vy || jiggle(random);
        l = Math.sqrt(x * x + y * y);
        l = (l - distances[i]) / l * alpha * strengths[i];
        x *= l, y *= l;
        target.vx -= x * (b = bias[i]);
        target.vy -= y * b;
        source.vx += x * (b = 1 - b);
        source.vy += y * b;
      }
    }
  }

  function initialize() {
    if (!nodes) return;

    var i,
        n = nodes.length,
        m = links.length,
        nodeById = new Map(nodes.map((d, i) => [id(d, i, nodes), d])),
        link;

    for (i = 0, count = new Array(n); i < m; ++i) {
      link = links[i], link.index = i;
      if (typeof link.source !== "object") link.source = find(nodeById, link.source);
      if (typeof link.target !== "object") link.target = find(nodeById, link.target);
      count[link.source.index] = (count[link.source.index] || 0) + 1;
      count[link.target.index] = (count[link.target.index] || 0) + 1;
    }

    for (i = 0, bias = new Array(m); i < m; ++i) {
      link = links[i], bias[i] = count[link.source.index] / (count[link.source.index] + count[link.target.index]);
    }

    strengths = new Array(m), initializeStrength();
    distances = new Array(m), initializeDistance();
  }

  function initializeStrength() {
    if (!nodes) return;

    for (var i = 0, n = links.length; i < n; ++i) {
      strengths[i] = +strength(links[i], i, links);
    }
  }

  function initializeDistance() {
    if (!nodes) return;

    for (var i = 0, n = links.length; i < n; ++i) {
      distances[i] = +distance(links[i], i, links);
    }
  }

  force.initialize = function(_nodes, _random) {
    nodes = _nodes;
    random = _random;
    initialize();
  };

  force.links = function(_) {
    return arguments.length ? (links = _, initialize(), force) : links;
  };

  force.id = function(_) {
    return arguments.length ? (id = _, force) : id;
  };

  force.iterations = function(_) {
    return arguments.length ? (iterations = +_, force) : iterations;
  };

  force.strength = function(_) {
    return arguments.length ? (strength = typeof _ === "function" ? _ : constant$2(+_), initializeStrength(), force) : strength;
  };

  force.distance = function(_) {
    return arguments.length ? (distance = typeof _ === "function" ? _ : constant$2(+_), initializeDistance(), force) : distance;
  };

  return force;
}

// https://en.wikipedia.org/wiki/Linear_congruential_generator#Parameters_in_common_use
const a$1 = 1664525;
const c$1 = 1013904223;
const m$1 = 4294967296; // 2^32

function lcg$1() {
  let s = 1;
  return () => (s = (a$1 * s + c$1) % m$1) / m$1;
}

function x$1(d) {
  return d.x;
}

function y$1(d) {
  return d.y;
}

var initialRadius = 10,
    initialAngle = Math.PI * (3 - Math.sqrt(5));

function simulation(nodes) {
  var simulation,
      alpha = 1,
      alphaMin = 0.001,
      alphaDecay = 1 - Math.pow(alphaMin, 1 / 300),
      alphaTarget = 0,
      velocityDecay = 0.6,
      forces = new Map(),
      stepper = timer(step),
      event = dispatch("tick", "end"),
      random = lcg$1();

  if (nodes == null) nodes = [];

  function step() {
    tick();
    event.call("tick", simulation);
    if (alpha < alphaMin) {
      stepper.stop();
      event.call("end", simulation);
    }
  }

  function tick(iterations) {
    var i, n = nodes.length, node;

    if (iterations === undefined) iterations = 1;

    for (var k = 0; k < iterations; ++k) {
      alpha += (alphaTarget - alpha) * alphaDecay;

      forces.forEach(function(force) {
        force(alpha);
      });

      for (i = 0; i < n; ++i) {
        node = nodes[i];
        if (node.fx == null) node.x += node.vx *= velocityDecay;
        else node.x = node.fx, node.vx = 0;
        if (node.fy == null) node.y += node.vy *= velocityDecay;
        else node.y = node.fy, node.vy = 0;
      }
    }

    return simulation;
  }

  function initializeNodes() {
    for (var i = 0, n = nodes.length, node; i < n; ++i) {
      node = nodes[i], node.index = i;
      if (node.fx != null) node.x = node.fx;
      if (node.fy != null) node.y = node.fy;
      if (isNaN(node.x) || isNaN(node.y)) {
        var radius = initialRadius * Math.sqrt(0.5 + i), angle = i * initialAngle;
        node.x = radius * Math.cos(angle);
        node.y = radius * Math.sin(angle);
      }
      if (isNaN(node.vx) || isNaN(node.vy)) {
        node.vx = node.vy = 0;
      }
    }
  }

  function initializeForce(force) {
    if (force.initialize) force.initialize(nodes, random);
    return force;
  }

  initializeNodes();

  return simulation = {
    tick: tick,

    restart: function() {
      return stepper.restart(step), simulation;
    },

    stop: function() {
      return stepper.stop(), simulation;
    },

    nodes: function(_) {
      return arguments.length ? (nodes = _, initializeNodes(), forces.forEach(initializeForce), simulation) : nodes;
    },

    alpha: function(_) {
      return arguments.length ? (alpha = +_, simulation) : alpha;
    },

    alphaMin: function(_) {
      return arguments.length ? (alphaMin = +_, simulation) : alphaMin;
    },

    alphaDecay: function(_) {
      return arguments.length ? (alphaDecay = +_, simulation) : +alphaDecay;
    },

    alphaTarget: function(_) {
      return arguments.length ? (alphaTarget = +_, simulation) : alphaTarget;
    },

    velocityDecay: function(_) {
      return arguments.length ? (velocityDecay = 1 - _, simulation) : 1 - velocityDecay;
    },

    randomSource: function(_) {
      return arguments.length ? (random = _, forces.forEach(initializeForce), simulation) : random;
    },

    force: function(name, _) {
      return arguments.length > 1 ? ((_ == null ? forces.delete(name) : forces.set(name, initializeForce(_))), simulation) : forces.get(name);
    },

    find: function(x, y, radius) {
      var i = 0,
          n = nodes.length,
          dx,
          dy,
          d2,
          node,
          closest;

      if (radius == null) radius = Infinity;
      else radius *= radius;

      for (i = 0; i < n; ++i) {
        node = nodes[i];
        dx = x - node.x;
        dy = y - node.y;
        d2 = dx * dx + dy * dy;
        if (d2 < radius) closest = node, radius = d2;
      }

      return closest;
    },

    on: function(name, _) {
      return arguments.length > 1 ? (event.on(name, _), simulation) : event.on(name);
    }
  };
}

function manyBody() {
  var nodes,
      node,
      random,
      alpha,
      strength = constant$2(-30),
      strengths,
      distanceMin2 = 1,
      distanceMax2 = Infinity,
      theta2 = 0.81;

  function force(_) {
    var i, n = nodes.length, tree = quadtree(nodes, x$1, y$1).visitAfter(accumulate);
    for (alpha = _, i = 0; i < n; ++i) node = nodes[i], tree.visit(apply);
  }

  function initialize() {
    if (!nodes) return;
    var i, n = nodes.length, node;
    strengths = new Array(n);
    for (i = 0; i < n; ++i) node = nodes[i], strengths[node.index] = +strength(node, i, nodes);
  }

  function accumulate(quad) {
    var strength = 0, q, c, weight = 0, x, y, i;

    // For internal nodes, accumulate forces from child quadrants.
    if (quad.length) {
      for (x = y = i = 0; i < 4; ++i) {
        if ((q = quad[i]) && (c = Math.abs(q.value))) {
          strength += q.value, weight += c, x += c * q.x, y += c * q.y;
        }
      }
      quad.x = x / weight;
      quad.y = y / weight;
    }

    // For leaf nodes, accumulate forces from coincident quadrants.
    else {
      q = quad;
      q.x = q.data.x;
      q.y = q.data.y;
      do strength += strengths[q.data.index];
      while (q = q.next);
    }

    quad.value = strength;
  }

  function apply(quad, x1, _, x2) {
    if (!quad.value) return true;

    var x = quad.x - node.x,
        y = quad.y - node.y,
        w = x2 - x1,
        l = x * x + y * y;

    // Apply the Barnes-Hut approximation if possible.
    // Limit forces for very close nodes; randomize direction if coincident.
    if (w * w / theta2 < l) {
      if (l < distanceMax2) {
        if (x === 0) x = jiggle(random), l += x * x;
        if (y === 0) y = jiggle(random), l += y * y;
        if (l < distanceMin2) l = Math.sqrt(distanceMin2 * l);
        node.vx += x * quad.value * alpha / l;
        node.vy += y * quad.value * alpha / l;
      }
      return true;
    }

    // Otherwise, process points directly.
    else if (quad.length || l >= distanceMax2) return;

    // Limit forces for very close nodes; randomize direction if coincident.
    if (quad.data !== node || quad.next) {
      if (x === 0) x = jiggle(random), l += x * x;
      if (y === 0) y = jiggle(random), l += y * y;
      if (l < distanceMin2) l = Math.sqrt(distanceMin2 * l);
    }

    do if (quad.data !== node) {
      w = strengths[quad.data.index] * alpha / l;
      node.vx += x * w;
      node.vy += y * w;
    } while (quad = quad.next);
  }

  force.initialize = function(_nodes, _random) {
    nodes = _nodes;
    random = _random;
    initialize();
  };

  force.strength = function(_) {
    return arguments.length ? (strength = typeof _ === "function" ? _ : constant$2(+_), initialize(), force) : strength;
  };

  force.distanceMin = function(_) {
    return arguments.length ? (distanceMin2 = _ * _, force) : Math.sqrt(distanceMin2);
  };

  force.distanceMax = function(_) {
    return arguments.length ? (distanceMax2 = _ * _, force) : Math.sqrt(distanceMax2);
  };

  force.theta = function(_) {
    return arguments.length ? (theta2 = _ * _, force) : Math.sqrt(theta2);
  };

  return force;
}

function x(x) {
  var strength = constant$2(0.1),
      nodes,
      strengths,
      xz;

  if (typeof x !== "function") x = constant$2(x == null ? 0 : +x);

  function force(alpha) {
    for (var i = 0, n = nodes.length, node; i < n; ++i) {
      node = nodes[i], node.vx += (xz[i] - node.x) * strengths[i] * alpha;
    }
  }

  function initialize() {
    if (!nodes) return;
    var i, n = nodes.length;
    strengths = new Array(n);
    xz = new Array(n);
    for (i = 0; i < n; ++i) {
      strengths[i] = isNaN(xz[i] = +x(nodes[i], i, nodes)) ? 0 : +strength(nodes[i], i, nodes);
    }
  }

  force.initialize = function(_) {
    nodes = _;
    initialize();
  };

  force.strength = function(_) {
    return arguments.length ? (strength = typeof _ === "function" ? _ : constant$2(+_), initialize(), force) : strength;
  };

  force.x = function(_) {
    return arguments.length ? (x = typeof _ === "function" ? _ : constant$2(+_), initialize(), force) : x;
  };

  return force;
}

function y(y) {
  var strength = constant$2(0.1),
      nodes,
      strengths,
      yz;

  if (typeof y !== "function") y = constant$2(y == null ? 0 : +y);

  function force(alpha) {
    for (var i = 0, n = nodes.length, node; i < n; ++i) {
      node = nodes[i], node.vy += (yz[i] - node.y) * strengths[i] * alpha;
    }
  }

  function initialize() {
    if (!nodes) return;
    var i, n = nodes.length;
    strengths = new Array(n);
    yz = new Array(n);
    for (i = 0; i < n; ++i) {
      strengths[i] = isNaN(yz[i] = +y(nodes[i], i, nodes)) ? 0 : +strength(nodes[i], i, nodes);
    }
  }

  force.initialize = function(_) {
    nodes = _;
    initialize();
  };

  force.strength = function(_) {
    return arguments.length ? (strength = typeof _ === "function" ? _ : constant$2(+_), initialize(), force) : strength;
  };

  force.y = function(_) {
    return arguments.length ? (y = typeof _ === "function" ? _ : constant$2(+_), initialize(), force) : y;
  };

  return force;
}

// https://d3js.org/d3-hierarchy/ v3.1.3 Copyright 2010-2026 Mike Bostock

function count(node) {
  var sum = 0,
      children = node.children,
      i = children && children.length;
  if (!i) sum = 1;
  else while (--i >= 0) sum += children[i].value;
  node.value = sum;
}

function node_count() {
  return this.eachAfter(count);
}

function node_each(callback, that) {
  let index = -1;
  for (const node of this) {
    callback.call(that, node, ++index, this);
  }
  return this;
}

function node_eachBefore(callback, that) {
  var node = this, nodes = [node], children, i, index = -1;
  while (node = nodes.pop()) {
    callback.call(that, node, ++index, this);
    if (children = node.children) {
      for (i = children.length - 1; i >= 0; --i) {
        nodes.push(children[i]);
      }
    }
  }
  return this;
}

function node_eachAfter(callback, that) {
  var node = this, nodes = [node], next = [], children, i, n, index = -1;
  while (node = nodes.pop()) {
    next.push(node);
    if (children = node.children) {
      for (i = 0, n = children.length; i < n; ++i) {
        nodes.push(children[i]);
      }
    }
  }
  while (node = next.pop()) {
    callback.call(that, node, ++index, this);
  }
  return this;
}

function node_find(callback, that) {
  let index = -1;
  for (const node of this) {
    if (callback.call(that, node, ++index, this)) {
      return node;
    }
  }
}

function node_sum(value) {
  return this.eachAfter(function(node) {
    var sum = +value(node.data) || 0,
        children = node.children,
        i = children && children.length;
    while (--i >= 0) sum += children[i].value;
    node.value = sum;
  });
}

function node_sort(compare) {
  return this.eachBefore(function(node) {
    if (node.children) {
      node.children.sort(compare);
    }
  });
}

function node_path(end) {
  var start = this,
      ancestor = leastCommonAncestor(start, end),
      nodes = [start];
  while (start !== ancestor) {
    start = start.parent;
    nodes.push(start);
  }
  var k = nodes.length;
  while (end !== ancestor) {
    nodes.splice(k, 0, end);
    end = end.parent;
  }
  return nodes;
}

function leastCommonAncestor(a, b) {
  if (a === b) return a;
  var aNodes = a.ancestors(),
      bNodes = b.ancestors(),
      c = null;
  a = aNodes.pop();
  b = bNodes.pop();
  while (a === b) {
    c = a;
    a = aNodes.pop();
    b = bNodes.pop();
  }
  return c;
}

function node_ancestors() {
  var node = this, nodes = [node];
  while (node = node.parent) {
    nodes.push(node);
  }
  return nodes;
}

function node_descendants() {
  return Array.from(this);
}

function node_leaves() {
  var leaves = [];
  this.eachBefore(function(node) {
    if (!node.children) {
      leaves.push(node);
    }
  });
  return leaves;
}

function node_links() {
  var root = this, links = [];
  root.each(function(node) {
    if (node !== root) { // Don’t include the root’s parent, if any.
      links.push({source: node.parent, target: node});
    }
  });
  return links;
}

function* node_iterator() {
  var node = this, current, next = [node], children, i, n;
  do {
    current = next.reverse(), next = [];
    while (node = current.pop()) {
      yield node;
      if (children = node.children) {
        for (i = 0, n = children.length; i < n; ++i) {
          next.push(children[i]);
        }
      }
    }
  } while (next.length);
}

function hierarchy(data, children) {
  if (data instanceof Map) {
    data = [undefined, data];
    if (children === undefined) children = mapChildren;
  } else if (children === undefined) {
    children = objectChildren;
  }

  var root = new Node$1(data),
      node,
      nodes = [root],
      child,
      childs,
      i,
      n;

  while (node = nodes.pop()) {
    if ((childs = children(node.data)) && (n = (childs = Array.from(childs)).length)) {
      node.children = childs;
      for (i = n - 1; i >= 0; --i) {
        nodes.push(child = childs[i] = new Node$1(childs[i]));
        child.parent = node;
        child.depth = node.depth + 1;
      }
    }
  }

  return root.eachBefore(computeHeight);
}

function node_copy() {
  return hierarchy(this).eachBefore(copyData);
}

function objectChildren(d) {
  return d.children;
}

function mapChildren(d) {
  return Array.isArray(d) ? d[1] : null;
}

function copyData(node) {
  if (node.data.value !== undefined) node.value = node.data.value;
  node.data = node.data.data;
}

function computeHeight(node) {
  var height = 0;
  do node.height = height;
  while ((node = node.parent) && (node.height < ++height));
}

function Node$1(data) {
  this.data = data;
  this.depth =
  this.height = 0;
  this.parent = null;
}

Node$1.prototype = hierarchy.prototype = {
  constructor: Node$1,
  count: node_count,
  each: node_each,
  eachAfter: node_eachAfter,
  eachBefore: node_eachBefore,
  find: node_find,
  sum: node_sum,
  sort: node_sort,
  path: node_path,
  ancestors: node_ancestors,
  descendants: node_descendants,
  leaves: node_leaves,
  links: node_links,
  copy: node_copy,
  [Symbol.iterator]: node_iterator
};

// https://en.wikipedia.org/wiki/Linear_congruential_generator#Parameters_in_common_use
const a = 1664525;
const c = 1013904223;
const m = 4294967296; // 2^32

function lcg() {
  let s = 1;
  return () => (s = (a * s + c) % m) / m;
}

function array(x) {
  return typeof x === "object" && "length" in x
    ? x // Array, TypedArray, NodeList, array-like
    : Array.from(x); // Map, Set, iterable, string, or anything else
}

function shuffle(array, random) {
  let m = array.length,
      t,
      i;

  while (m) {
    i = random() * m-- | 0;
    t = array[m];
    array[m] = array[i];
    array[i] = t;
  }

  return array;
}

function enclose(circles) {
  return packEncloseRandom(circles, lcg());
}

function packEncloseRandom(circles, random) {
  var i = 0, n = (circles = shuffle(Array.from(circles), random)).length, B = [], p, e;

  while (i < n) {
    p = circles[i];
    if (e && enclosesWeak(e, p)) ++i;
    else e = encloseBasis(B = extendBasis(B, p)), i = 0;
  }

  return e;
}

function extendBasis(B, p) {
  var i, j;

  if (enclosesWeakAll(p, B)) return [p];

  // If we get here then B must have at least one element.
  for (i = 0; i < B.length; ++i) {
    if (enclosesNot(p, B[i])
        && enclosesWeakAll(encloseBasis2(B[i], p), B)) {
      return [B[i], p];
    }
  }

  // If we get here then B must have at least two elements.
  for (i = 0; i < B.length - 1; ++i) {
    for (j = i + 1; j < B.length; ++j) {
      if (enclosesNot(encloseBasis2(B[i], B[j]), p)
          && enclosesNot(encloseBasis2(B[i], p), B[j])
          && enclosesNot(encloseBasis2(B[j], p), B[i])
          && enclosesWeakAll(encloseBasis3(B[i], B[j], p), B)) {
        return [B[i], B[j], p];
      }
    }
  }

  // If we get here then something is very wrong.
  throw new Error;
}

function enclosesNot(a, b) {
  var dr = a.r - b.r, dx = b.x - a.x, dy = b.y - a.y;
  return dr < 0 || dr * dr < dx * dx + dy * dy;
}

function enclosesWeak(a, b) {
  var dr = a.r - b.r + Math.max(a.r, b.r, 1) * 1e-9, dx = b.x - a.x, dy = b.y - a.y;
  return dr > 0 && dr * dr > dx * dx + dy * dy;
}

function enclosesWeakAll(a, B) {
  for (var i = 0; i < B.length; ++i) {
    if (!enclosesWeak(a, B[i])) {
      return false;
    }
  }
  return true;
}

function encloseBasis(B) {
  switch (B.length) {
    case 1: return encloseBasis1(B[0]);
    case 2: return encloseBasis2(B[0], B[1]);
    case 3: return encloseBasis3(B[0], B[1], B[2]);
  }
}

function encloseBasis1(a) {
  return {
    x: a.x,
    y: a.y,
    r: a.r
  };
}

function encloseBasis2(a, b) {
  var x1 = a.x, y1 = a.y, r1 = a.r,
      x2 = b.x, y2 = b.y, r2 = b.r,
      x21 = x2 - x1, y21 = y2 - y1, r21 = r2 - r1,
      l = Math.sqrt(x21 * x21 + y21 * y21);
  return {
    x: (x1 + x2 + x21 / l * r21) / 2,
    y: (y1 + y2 + y21 / l * r21) / 2,
    r: (l + r1 + r2) / 2
  };
}

function encloseBasis3(a, b, c) {
  var x1 = a.x, y1 = a.y, r1 = a.r,
      x2 = b.x, y2 = b.y, r2 = b.r,
      x3 = c.x, y3 = c.y, r3 = c.r,
      a2 = x1 - x2,
      a3 = x1 - x3,
      b2 = y1 - y2,
      b3 = y1 - y3,
      c2 = r2 - r1,
      c3 = r3 - r1,
      d1 = x1 * x1 + y1 * y1 - r1 * r1,
      d2 = d1 - x2 * x2 - y2 * y2 + r2 * r2,
      d3 = d1 - x3 * x3 - y3 * y3 + r3 * r3,
      ab = a3 * b2 - a2 * b3,
      xa = (b2 * d3 - b3 * d2) / (ab * 2) - x1,
      xb = (b3 * c2 - b2 * c3) / ab,
      ya = (a3 * d2 - a2 * d3) / (ab * 2) - y1,
      yb = (a2 * c3 - a3 * c2) / ab,
      A = xb * xb + yb * yb - 1,
      B = 2 * (r1 + xa * xb + ya * yb),
      C = xa * xa + ya * ya - r1 * r1,
      r = -(Math.abs(A) > 1e-6 ? (B + Math.sqrt(B * B - 4 * A * C)) / (2 * A) : C / B);
  return {
    x: x1 + xa + xb * r,
    y: y1 + ya + yb * r,
    r: r
  };
}

function place(b, a, c) {
  var dx = b.x - a.x, x, a2,
      dy = b.y - a.y, y, b2,
      d2 = dx * dx + dy * dy;
  if (d2) {
    a2 = a.r + c.r, a2 *= a2;
    b2 = b.r + c.r, b2 *= b2;
    if (a2 > b2) {
      x = (d2 + b2 - a2) / (2 * d2);
      y = Math.sqrt(Math.max(0, b2 / d2 - x * x));
      c.x = b.x - x * dx - y * dy;
      c.y = b.y - x * dy + y * dx;
    } else {
      x = (d2 + a2 - b2) / (2 * d2);
      y = Math.sqrt(Math.max(0, a2 / d2 - x * x));
      c.x = a.x + x * dx - y * dy;
      c.y = a.y + x * dy + y * dx;
    }
  } else {
    c.x = a.x + c.r;
    c.y = a.y;
  }
}

function intersects(a, b) {
  var dr = a.r + b.r - 1e-6, dx = b.x - a.x, dy = b.y - a.y;
  return dr > 0 && dr * dr > dx * dx + dy * dy;
}

function score(node) {
  var a = node._,
      b = node.next._,
      ab = a.r + b.r,
      dx = (a.x * b.r + b.x * a.r) / ab,
      dy = (a.y * b.r + b.y * a.r) / ab;
  return dx * dx + dy * dy;
}

function Node(circle) {
  this._ = circle;
  this.next = null;
  this.previous = null;
}

function packSiblingsRandom(circles, random) {
  if (!(n = (circles = array(circles)).length)) return 0;

  var a, b, c, n, aa, ca, i, j, k, sj, sk;

  // Place the first circle.
  a = circles[0], a.x = 0, a.y = 0;
  if (!(n > 1)) return a.r;

  // Place the second circle.
  b = circles[1], a.x = -b.r, b.x = a.r, b.y = 0;
  if (!(n > 2)) return a.r + b.r;

  // Place the third circle.
  place(b, a, c = circles[2]);

  // Initialize the front-chain using the first three circles a, b and c.
  a = new Node(a), b = new Node(b), c = new Node(c);
  a.next = c.previous = b;
  b.next = a.previous = c;
  c.next = b.previous = a;

  // Attempt to place each remaining circle…
  pack: for (i = 3; i < n; ++i) {
    place(a._, b._, c = circles[i]), c = new Node(c);

    // Find the closest intersecting circle on the front-chain, if any.
    // “Closeness” is determined by linear distance along the front-chain.
    // “Ahead” or “behind” is likewise determined by linear distance.
    j = b.next, k = a.previous, sj = b._.r, sk = a._.r;
    do {
      if (sj <= sk) {
        if (intersects(j._, c._)) {
          b = j, a.next = b, b.previous = a, --i;
          continue pack;
        }
        sj += j._.r, j = j.next;
      } else {
        if (intersects(k._, c._)) {
          a = k, a.next = b, b.previous = a, --i;
          continue pack;
        }
        sk += k._.r, k = k.previous;
      }
    } while (j !== k.next);

    // Success! Insert the new circle c between a and b.
    c.previous = a, c.next = b, a.next = b.previous = b = c;

    // Compute the new closest circle pair to the centroid.
    aa = score(a);
    while ((c = c.next) !== b) {
      if ((ca = score(c)) < aa) {
        a = c, aa = ca;
      }
    }
    b = a.next;
  }

  // Compute the enclosing circle of the front chain.
  a = [b._], c = b; while ((c = c.next) !== b) a.push(c._); c = packEncloseRandom(a, random);

  // Translate the circles to put the enclosing circle around the origin.
  for (i = 0; i < n; ++i) a = circles[i], a.x -= c.x, a.y -= c.y;

  return c.r;
}

function siblings(circles) {
  packSiblingsRandom(circles, lcg());
  return circles;
}

function treemapDice(parent, x0, y0, x1, y1) {
  var nodes = parent.children,
      node,
      i = -1,
      n = nodes.length,
      k = parent.value && (x1 - x0) / parent.value;

  while (++i < n) {
    node = nodes[i], node.y0 = y0, node.y1 = y1;
    node.x0 = x0, node.x1 = x0 += node.value * k;
  }
}

Object.create(Node$1.prototype);

function treemapSlice(parent, x0, y0, x1, y1) {
  var nodes = parent.children,
      node,
      i = -1,
      n = nodes.length,
      k = parent.value && (y1 - y0) / parent.value;

  while (++i < n) {
    node = nodes[i], node.x0 = x0, node.x1 = x1;
    node.y0 = y0, node.y1 = y0 += node.value * k;
  }
}

var phi = (1 + Math.sqrt(5)) / 2;

function squarifyRatio(ratio, parent, x0, y0, x1, y1) {
  var rows = [],
      nodes = parent.children,
      row,
      nodeValue,
      i0 = 0,
      i1 = 0,
      n = nodes.length,
      dx, dy,
      value = parent.value,
      sumValue,
      minValue,
      maxValue,
      newRatio,
      minRatio,
      alpha,
      beta;

  while (i0 < n) {
    dx = x1 - x0, dy = y1 - y0;

    // Find the next non-empty node.
    do sumValue = nodes[i1++].value; while (!sumValue && i1 < n);
    minValue = maxValue = sumValue;
    alpha = Math.max(dy / dx, dx / dy) / (value * ratio);
    beta = sumValue * sumValue * alpha;
    minRatio = Math.max(maxValue / beta, beta / minValue);

    // Keep adding nodes while the aspect ratio maintains or improves.
    for (; i1 < n; ++i1) {
      sumValue += nodeValue = nodes[i1].value;
      if (nodeValue < minValue) minValue = nodeValue;
      if (nodeValue > maxValue) maxValue = nodeValue;
      beta = sumValue * sumValue * alpha;
      newRatio = Math.max(maxValue / beta, beta / minValue);
      if (newRatio > minRatio) { sumValue -= nodeValue; break; }
      minRatio = newRatio;
    }

    // Position and record the row orientation.
    rows.push(row = {value: sumValue, dice: dx < dy, children: nodes.slice(i0, i1)});
    if (row.dice) treemapDice(row, x0, y0, x1, value ? y0 += dy * sumValue / value : y1);
    else treemapSlice(row, x0, y0, value ? x0 += dx * sumValue / value : x1, y1);
    value -= sumValue, i0 = i1;
  }

  return rows;
}

((function custom(ratio) {

  function squarify(parent, x0, y0, x1, y1) {
    squarifyRatio(ratio, parent, x0, y0, x1, y1);
  }

  squarify.ratio = function(x) {
    return custom((x = +x) > 1 ? x : 1);
  };

  return squarify;
}))(phi);

((function custom(ratio) {

  function resquarify(parent, x0, y0, x1, y1) {
    if ((rows = parent._squarify) && (rows.ratio === ratio)) {
      var rows,
          row,
          nodes,
          i,
          j = -1,
          n,
          m = rows.length,
          value = parent.value;

      while (++j < m) {
        row = rows[j], nodes = row.children;
        for (i = row.value = 0, n = nodes.length; i < n; ++i) row.value += nodes[i].value;
        if (row.dice) treemapDice(row, x0, y0, x1, value ? y0 += (y1 - y0) * row.value / value : y1);
        else treemapSlice(row, x0, y0, value ? x0 += (x1 - x0) * row.value / value : x1, y1);
        value -= row.value;
      }
    } else {
      parent._squarify = rows = squarifyRatio(ratio, parent, x0, y0, x1, y1);
      rows.ratio = ratio;
    }
  }

  resquarify.ratio = function(x) {
    return custom((x = +x) > 1 ? x : 1);
  };

  return resquarify;
}))(phi);

// https://d3js.org/d3-color/ v3.1.1 Copyright 2010-2026 Mike Bostock
function define(constructor, factory, prototype) {
  constructor.prototype = factory.prototype = prototype;
  prototype.constructor = constructor;
}

function extend(parent, definition) {
  var prototype = Object.create(parent.prototype);
  for (var key in definition) prototype[key] = definition[key];
  return prototype;
}

function Color() {}

var darker = 0.7;
var brighter = 1 / darker;

var reI = "\\s*([+-]?\\d+)\\s*",
    reN = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
    reP = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
    reHex = /^#([0-9a-f]{3,8})$/,
    reRgbInteger = new RegExp(`^rgb\\(${reI},${reI},${reI}\\)$`),
    reRgbPercent = new RegExp(`^rgb\\(${reP},${reP},${reP}\\)$`),
    reRgbaInteger = new RegExp(`^rgba\\(${reI},${reI},${reI},${reN}\\)$`),
    reRgbaPercent = new RegExp(`^rgba\\(${reP},${reP},${reP},${reN}\\)$`),
    reHslPercent = new RegExp(`^hsl\\(${reN},${reP},${reP}\\)$`),
    reHslaPercent = new RegExp(`^hsla\\(${reN},${reP},${reP},${reN}\\)$`);

var named = {
  aliceblue: 0xf0f8ff,
  antiquewhite: 0xfaebd7,
  aqua: 0x00ffff,
  aquamarine: 0x7fffd4,
  azure: 0xf0ffff,
  beige: 0xf5f5dc,
  bisque: 0xffe4c4,
  black: 0x000000,
  blanchedalmond: 0xffebcd,
  blue: 0x0000ff,
  blueviolet: 0x8a2be2,
  brown: 0xa52a2a,
  burlywood: 0xdeb887,
  cadetblue: 0x5f9ea0,
  chartreuse: 0x7fff00,
  chocolate: 0xd2691e,
  coral: 0xff7f50,
  cornflowerblue: 0x6495ed,
  cornsilk: 0xfff8dc,
  crimson: 0xdc143c,
  cyan: 0x00ffff,
  darkblue: 0x00008b,
  darkcyan: 0x008b8b,
  darkgoldenrod: 0xb8860b,
  darkgray: 0xa9a9a9,
  darkgreen: 0x006400,
  darkgrey: 0xa9a9a9,
  darkkhaki: 0xbdb76b,
  darkmagenta: 0x8b008b,
  darkolivegreen: 0x556b2f,
  darkorange: 0xff8c00,
  darkorchid: 0x9932cc,
  darkred: 0x8b0000,
  darksalmon: 0xe9967a,
  darkseagreen: 0x8fbc8f,
  darkslateblue: 0x483d8b,
  darkslategray: 0x2f4f4f,
  darkslategrey: 0x2f4f4f,
  darkturquoise: 0x00ced1,
  darkviolet: 0x9400d3,
  deeppink: 0xff1493,
  deepskyblue: 0x00bfff,
  dimgray: 0x696969,
  dimgrey: 0x696969,
  dodgerblue: 0x1e90ff,
  firebrick: 0xb22222,
  floralwhite: 0xfffaf0,
  forestgreen: 0x228b22,
  fuchsia: 0xff00ff,
  gainsboro: 0xdcdcdc,
  ghostwhite: 0xf8f8ff,
  gold: 0xffd700,
  goldenrod: 0xdaa520,
  gray: 0x808080,
  green: 0x008000,
  greenyellow: 0xadff2f,
  grey: 0x808080,
  honeydew: 0xf0fff0,
  hotpink: 0xff69b4,
  indianred: 0xcd5c5c,
  indigo: 0x4b0082,
  ivory: 0xfffff0,
  khaki: 0xf0e68c,
  lavender: 0xe6e6fa,
  lavenderblush: 0xfff0f5,
  lawngreen: 0x7cfc00,
  lemonchiffon: 0xfffacd,
  lightblue: 0xadd8e6,
  lightcoral: 0xf08080,
  lightcyan: 0xe0ffff,
  lightgoldenrodyellow: 0xfafad2,
  lightgray: 0xd3d3d3,
  lightgreen: 0x90ee90,
  lightgrey: 0xd3d3d3,
  lightpink: 0xffb6c1,
  lightsalmon: 0xffa07a,
  lightseagreen: 0x20b2aa,
  lightskyblue: 0x87cefa,
  lightslategray: 0x778899,
  lightslategrey: 0x778899,
  lightsteelblue: 0xb0c4de,
  lightyellow: 0xffffe0,
  lime: 0x00ff00,
  limegreen: 0x32cd32,
  linen: 0xfaf0e6,
  magenta: 0xff00ff,
  maroon: 0x800000,
  mediumaquamarine: 0x66cdaa,
  mediumblue: 0x0000cd,
  mediumorchid: 0xba55d3,
  mediumpurple: 0x9370db,
  mediumseagreen: 0x3cb371,
  mediumslateblue: 0x7b68ee,
  mediumspringgreen: 0x00fa9a,
  mediumturquoise: 0x48d1cc,
  mediumvioletred: 0xc71585,
  midnightblue: 0x191970,
  mintcream: 0xf5fffa,
  mistyrose: 0xffe4e1,
  moccasin: 0xffe4b5,
  navajowhite: 0xffdead,
  navy: 0x000080,
  oldlace: 0xfdf5e6,
  olive: 0x808000,
  olivedrab: 0x6b8e23,
  orange: 0xffa500,
  orangered: 0xff4500,
  orchid: 0xda70d6,
  palegoldenrod: 0xeee8aa,
  palegreen: 0x98fb98,
  paleturquoise: 0xafeeee,
  palevioletred: 0xdb7093,
  papayawhip: 0xffefd5,
  peachpuff: 0xffdab9,
  peru: 0xcd853f,
  pink: 0xffc0cb,
  plum: 0xdda0dd,
  powderblue: 0xb0e0e6,
  purple: 0x800080,
  rebeccapurple: 0x663399,
  red: 0xff0000,
  rosybrown: 0xbc8f8f,
  royalblue: 0x4169e1,
  saddlebrown: 0x8b4513,
  salmon: 0xfa8072,
  sandybrown: 0xf4a460,
  seagreen: 0x2e8b57,
  seashell: 0xfff5ee,
  sienna: 0xa0522d,
  silver: 0xc0c0c0,
  skyblue: 0x87ceeb,
  slateblue: 0x6a5acd,
  slategray: 0x708090,
  slategrey: 0x708090,
  snow: 0xfffafa,
  springgreen: 0x00ff7f,
  steelblue: 0x4682b4,
  tan: 0xd2b48c,
  teal: 0x008080,
  thistle: 0xd8bfd8,
  tomato: 0xff6347,
  turquoise: 0x40e0d0,
  violet: 0xee82ee,
  wheat: 0xf5deb3,
  white: 0xffffff,
  whitesmoke: 0xf5f5f5,
  yellow: 0xffff00,
  yellowgreen: 0x9acd32
};

define(Color, color, {
  copy(channels) {
    return Object.assign(new this.constructor, this, channels);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: color_formatHex, // Deprecated! Use color.formatHex.
  formatHex: color_formatHex,
  formatHex8: color_formatHex8,
  formatHsl: color_formatHsl,
  formatRgb: color_formatRgb,
  toString: color_formatRgb
});

function color_formatHex() {
  return this.rgb().formatHex();
}

function color_formatHex8() {
  return this.rgb().formatHex8();
}

function color_formatHsl() {
  return hslConvert(this).formatHsl();
}

function color_formatRgb() {
  return this.rgb().formatRgb();
}

function color(format) {
  var m, l;
  format = (format + "").trim().toLowerCase();
  return (m = reHex.exec(format)) ? (l = m[1].length, m = parseInt(m[1], 16), l === 6 ? rgbn(m) // #ff0000
      : l === 3 ? new Rgb((m >> 8 & 0xf) | (m >> 4 & 0xf0), (m >> 4 & 0xf) | (m & 0xf0), ((m & 0xf) << 4) | (m & 0xf), 1) // #f00
      : l === 8 ? rgba(m >> 24 & 0xff, m >> 16 & 0xff, m >> 8 & 0xff, (m & 0xff) / 0xff) // #ff000000
      : l === 4 ? rgba((m >> 12 & 0xf) | (m >> 8 & 0xf0), (m >> 8 & 0xf) | (m >> 4 & 0xf0), (m >> 4 & 0xf) | (m & 0xf0), (((m & 0xf) << 4) | (m & 0xf)) / 0xff) // #f000
      : null) // invalid hex
      : (m = reRgbInteger.exec(format)) ? new Rgb(m[1], m[2], m[3], 1) // rgb(255, 0, 0)
      : (m = reRgbPercent.exec(format)) ? new Rgb(m[1] * 255 / 100, m[2] * 255 / 100, m[3] * 255 / 100, 1) // rgb(100%, 0%, 0%)
      : (m = reRgbaInteger.exec(format)) ? rgba(m[1], m[2], m[3], m[4]) // rgba(255, 0, 0, 1)
      : (m = reRgbaPercent.exec(format)) ? rgba(m[1] * 255 / 100, m[2] * 255 / 100, m[3] * 255 / 100, m[4]) // rgb(100%, 0%, 0%, 1)
      : (m = reHslPercent.exec(format)) ? hsla(m[1], m[2] / 100, m[3] / 100, 1) // hsl(120, 50%, 50%)
      : (m = reHslaPercent.exec(format)) ? hsla(m[1], m[2] / 100, m[3] / 100, m[4]) // hsla(120, 50%, 50%, 1)
      : named.hasOwnProperty(format) ? rgbn(named[format]) // eslint-disable-line no-prototype-builtins
      : format === "transparent" ? new Rgb(NaN, NaN, NaN, 0)
      : null;
}

function rgbn(n) {
  return new Rgb(n >> 16 & 0xff, n >> 8 & 0xff, n & 0xff, 1);
}

function rgba(r, g, b, a) {
  if (a <= 0) r = g = b = NaN;
  return new Rgb(r, g, b, a);
}

function rgbConvert(o) {
  if (!(o instanceof Color)) o = color(o);
  if (!o) return new Rgb;
  o = o.rgb();
  return new Rgb(o.r, o.g, o.b, o.opacity);
}

function rgb$1(r, g, b, opacity) {
  return arguments.length === 1 ? rgbConvert(r) : new Rgb(r, g, b, opacity == null ? 1 : opacity);
}

function Rgb(r, g, b, opacity) {
  this.r = +r;
  this.g = +g;
  this.b = +b;
  this.opacity = +opacity;
}

define(Rgb, rgb$1, extend(Color, {
  brighter(k) {
    k = k == null ? brighter : Math.pow(brighter, k);
    return new Rgb(this.r * k, this.g * k, this.b * k, this.opacity);
  },
  darker(k) {
    k = k == null ? darker : Math.pow(darker, k);
    return new Rgb(this.r * k, this.g * k, this.b * k, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Rgb(clampi(this.r), clampi(this.g), clampi(this.b), clampa(this.opacity));
  },
  displayable() {
    return (-0.5 <= this.r && this.r < 255.5)
        && (-0.5 <= this.g && this.g < 255.5)
        && (-0.5 <= this.b && this.b < 255.5)
        && (0 <= this.opacity && this.opacity <= 1);
  },
  hex: rgb_formatHex, // Deprecated! Use color.formatHex.
  formatHex: rgb_formatHex,
  formatHex8: rgb_formatHex8,
  formatRgb: rgb_formatRgb,
  toString: rgb_formatRgb
}));

function rgb_formatHex() {
  return `#${hex(this.r)}${hex(this.g)}${hex(this.b)}`;
}

function rgb_formatHex8() {
  return `#${hex(this.r)}${hex(this.g)}${hex(this.b)}${hex((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}

function rgb_formatRgb() {
  const a = clampa(this.opacity);
  return `${a === 1 ? "rgb(" : "rgba("}${clampi(this.r)}, ${clampi(this.g)}, ${clampi(this.b)}${a === 1 ? ")" : `, ${a})`}`;
}

function clampa(opacity) {
  return isNaN(opacity) ? 1 : Math.max(0, Math.min(1, opacity));
}

function clampi(value) {
  return Math.max(0, Math.min(255, Math.round(value) || 0));
}

function hex(value) {
  value = clampi(value);
  return (value < 16 ? "0" : "") + value.toString(16);
}

function hsla(h, s, l, a) {
  if (a <= 0) h = s = l = NaN;
  else if (l <= 0 || l >= 1) h = s = NaN;
  else if (s <= 0) h = NaN;
  return new Hsl(h, s, l, a);
}

function hslConvert(o) {
  if (o instanceof Hsl) return new Hsl(o.h, o.s, o.l, o.opacity);
  if (!(o instanceof Color)) o = color(o);
  if (!o) return new Hsl;
  if (o instanceof Hsl) return o;
  o = o.rgb();
  var r = o.r / 255,
      g = o.g / 255,
      b = o.b / 255,
      min = Math.min(r, g, b),
      max = Math.max(r, g, b),
      h = NaN,
      s = max - min,
      l = (max + min) / 2;
  if (s) {
    if (r === max) h = (g - b) / s + (g < b) * 6;
    else if (g === max) h = (b - r) / s + 2;
    else h = (r - g) / s + 4;
    s /= l < 0.5 ? max + min : 2 - max - min;
    h *= 60;
  } else {
    s = l > 0 && l < 1 ? 0 : h;
  }
  return new Hsl(h, s, l, o.opacity);
}

function hsl(h, s, l, opacity) {
  return arguments.length === 1 ? hslConvert(h) : new Hsl(h, s, l, opacity == null ? 1 : opacity);
}

function Hsl(h, s, l, opacity) {
  this.h = +h;
  this.s = +s;
  this.l = +l;
  this.opacity = +opacity;
}

define(Hsl, hsl, extend(Color, {
  brighter(k) {
    k = k == null ? brighter : Math.pow(brighter, k);
    return new Hsl(this.h, this.s, this.l * k, this.opacity);
  },
  darker(k) {
    k = k == null ? darker : Math.pow(darker, k);
    return new Hsl(this.h, this.s, this.l * k, this.opacity);
  },
  rgb() {
    var h = this.h % 360 + (this.h < 0) * 360,
        s = isNaN(h) || isNaN(this.s) ? 0 : this.s,
        l = this.l,
        m2 = l + (l < 0.5 ? l : 1 - l) * s,
        m1 = 2 * l - m2;
    return new Rgb(
      hsl2rgb(h >= 240 ? h - 240 : h + 120, m1, m2),
      hsl2rgb(h, m1, m2),
      hsl2rgb(h < 120 ? h + 240 : h - 120, m1, m2),
      this.opacity
    );
  },
  clamp() {
    return new Hsl(clamph(this.h), clampt(this.s), clampt(this.l), clampa(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s))
        && (0 <= this.l && this.l <= 1)
        && (0 <= this.opacity && this.opacity <= 1);
  },
  formatHsl() {
    const a = clampa(this.opacity);
    return `${a === 1 ? "hsl(" : "hsla("}${clamph(this.h)}, ${clampt(this.s) * 100}%, ${clampt(this.l) * 100}%${a === 1 ? ")" : `, ${a})`}`;
  }
}));

function clamph(value) {
  value = (value || 0) % 360;
  return value < 0 ? value + 360 : value;
}

function clampt(value) {
  return Math.max(0, Math.min(1, value || 0));
}

/* From FvD 13.37, CSS Color Module Level 3 */
function hsl2rgb(h, m1, m2) {
  return (h < 60 ? m1 + (m2 - m1) * h / 60
      : h < 180 ? m2
      : h < 240 ? m1 + (m2 - m1) * (240 - h) / 60
      : m1) * 255;
}

const radians = Math.PI / 180;
const degrees$1 = 180 / Math.PI;

// https://observablehq.com/@mbostock/lab-and-rgb
const K = 18,
    Xn = 0.96422,
    Yn = 1,
    Zn = 0.82521,
    t0 = 4 / 29,
    t1 = 6 / 29,
    t2 = 3 * t1 * t1,
    t3 = t1 * t1 * t1;

function labConvert(o) {
  if (o instanceof Lab) return new Lab(o.l, o.a, o.b, o.opacity);
  if (o instanceof Hcl) return hcl2lab(o);
  if (!(o instanceof Rgb)) o = rgbConvert(o);
  var r = rgb2lrgb(o.r),
      g = rgb2lrgb(o.g),
      b = rgb2lrgb(o.b),
      y = xyz2lab((0.2225045 * r + 0.7168786 * g + 0.0606169 * b) / Yn), x, z;
  if (r === g && g === b) x = z = y; else {
    x = xyz2lab((0.4360747 * r + 0.3850649 * g + 0.1430804 * b) / Xn);
    z = xyz2lab((0.0139322 * r + 0.0971045 * g + 0.7141733 * b) / Zn);
  }
  return new Lab(116 * y - 16, 500 * (x - y), 200 * (y - z), o.opacity);
}

function lab(l, a, b, opacity) {
  return arguments.length === 1 ? labConvert(l) : new Lab(l, a, b, opacity == null ? 1 : opacity);
}

function Lab(l, a, b, opacity) {
  this.l = +l;
  this.a = +a;
  this.b = +b;
  this.opacity = +opacity;
}

define(Lab, lab, extend(Color, {
  brighter(k) {
    return new Lab(this.l + K * (k == null ? 1 : k), this.a, this.b, this.opacity);
  },
  darker(k) {
    return new Lab(this.l - K * (k == null ? 1 : k), this.a, this.b, this.opacity);
  },
  rgb() {
    var y = (this.l + 16) / 116,
        x = isNaN(this.a) ? y : y + this.a / 500,
        z = isNaN(this.b) ? y : y - this.b / 200;
    x = Xn * lab2xyz(x);
    y = Yn * lab2xyz(y);
    z = Zn * lab2xyz(z);
    return new Rgb(
      lrgb2rgb( 3.1338561 * x - 1.6168667 * y - 0.4906146 * z),
      lrgb2rgb(-0.9787684 * x + 1.9161415 * y + 0.0334540 * z),
      lrgb2rgb( 0.0719453 * x - 0.2289914 * y + 1.4052427 * z),
      this.opacity
    );
  }
}));

function xyz2lab(t) {
  return t > t3 ? Math.pow(t, 1 / 3) : t / t2 + t0;
}

function lab2xyz(t) {
  return t > t1 ? t * t * t : t2 * (t - t0);
}

function lrgb2rgb(x) {
  return 255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055);
}

function rgb2lrgb(x) {
  return (x /= 255) <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
}

function hclConvert(o) {
  if (o instanceof Hcl) return new Hcl(o.h, o.c, o.l, o.opacity);
  if (!(o instanceof Lab)) o = labConvert(o);
  if (o.a === 0 && o.b === 0) return new Hcl(NaN, 0 < o.l && o.l < 100 ? 0 : NaN, o.l, o.opacity);
  var h = Math.atan2(o.b, o.a) * degrees$1;
  return new Hcl(h < 0 ? h + 360 : h, Math.sqrt(o.a * o.a + o.b * o.b), o.l, o.opacity);
}

function hcl(h, c, l, opacity) {
  return arguments.length === 1 ? hclConvert(h) : new Hcl(h, c, l, opacity == null ? 1 : opacity);
}

function Hcl(h, c, l, opacity) {
  this.h = +h;
  this.c = +c;
  this.l = +l;
  this.opacity = +opacity;
}

function hcl2lab(o) {
  if (isNaN(o.h)) return new Lab(o.l, 0, 0, o.opacity);
  var h = o.h * radians;
  return new Lab(o.l, Math.cos(h) * o.c, Math.sin(h) * o.c, o.opacity);
}

define(Hcl, hcl, extend(Color, {
  brighter(k) {
    return new Hcl(this.h, this.c, this.l + K * (k == null ? 1 : k), this.opacity);
  },
  darker(k) {
    return new Hcl(this.h, this.c, this.l - K * (k == null ? 1 : k), this.opacity);
  },
  rgb() {
    return hcl2lab(this).rgb();
  }
}));

var A = -0.14861,
    B = 1.78277,
    C = -0.29227,
    D = -0.90649,
    E = 1.97294,
    ED = E * D,
    EB = E * B,
    BC_DA = B * C - D * A;

function cubehelixConvert(o) {
  if (o instanceof Cubehelix) return new Cubehelix(o.h, o.s, o.l, o.opacity);
  if (!(o instanceof Rgb)) o = rgbConvert(o);
  var r = o.r / 255,
      g = o.g / 255,
      b = o.b / 255,
      l = (BC_DA * b + ED * r - EB * g) / (BC_DA + ED - EB),
      bl = b - l,
      k = (E * (g - l) - C * bl) / D,
      s = Math.sqrt(k * k + bl * bl) / (E * l * (1 - l)), // NaN if l=0 or l=1
      h = s ? Math.atan2(k, bl) * degrees$1 - 120 : NaN;
  return new Cubehelix(h < 0 ? h + 360 : h, s, l, o.opacity);
}

function cubehelix$1(h, s, l, opacity) {
  return arguments.length === 1 ? cubehelixConvert(h) : new Cubehelix(h, s, l, opacity == null ? 1 : opacity);
}

function Cubehelix(h, s, l, opacity) {
  this.h = +h;
  this.s = +s;
  this.l = +l;
  this.opacity = +opacity;
}

define(Cubehelix, cubehelix$1, extend(Color, {
  brighter(k) {
    k = k == null ? brighter : Math.pow(brighter, k);
    return new Cubehelix(this.h, this.s, this.l * k, this.opacity);
  },
  darker(k) {
    k = k == null ? darker : Math.pow(darker, k);
    return new Cubehelix(this.h, this.s, this.l * k, this.opacity);
  },
  rgb() {
    var h = isNaN(this.h) ? 0 : (this.h + 120) * radians,
        l = +this.l,
        a = isNaN(this.s) ? 0 : this.s * l * (1 - l),
        cosh = Math.cos(h),
        sinh = Math.sin(h);
    return new Rgb(
      255 * (l + a * (A * cosh + B * sinh)),
      255 * (l + a * (C * cosh + D * sinh)),
      255 * (l + a * (E * cosh)),
      this.opacity
    );
  }
}));

// https://d3js.org/d3-interpolate/ v3.0.2 Copyright 2010-2026 Mike Bostock

var constant$1 = x => () => x;

function linear(a, d) {
  return function(t) {
    return a + t * d;
  };
}

function exponential(a, b, y) {
  return a = Math.pow(a, y), b = Math.pow(b, y) - a, y = 1 / y, function(t) {
    return Math.pow(a + t * b, y);
  };
}

function hue$1(a, b) {
  var d = b - a;
  return d ? linear(a, d > 180 || d < -180 ? d - 360 * Math.round(d / 360) : d) : constant$1(isNaN(a) ? b : a);
}

function gamma(y) {
  return (y = +y) === 1 ? nogamma : function(a, b) {
    return b - a ? exponential(a, b, y) : constant$1(isNaN(a) ? b : a);
  };
}

function nogamma(a, b) {
  var d = b - a;
  return d ? linear(a, d) : constant$1(isNaN(a) ? b : a);
}

var rgb = (function rgbGamma(y) {
  var color = gamma(y);

  function rgb(start, end) {
    var r = color((start = rgb$1(start)).r, (end = rgb$1(end)).r),
        g = color(start.g, end.g),
        b = color(start.b, end.b),
        opacity = nogamma(start.opacity, end.opacity);
    return function(t) {
      start.r = r(t);
      start.g = g(t);
      start.b = b(t);
      start.opacity = opacity(t);
      return start + "";
    };
  }

  rgb.gamma = rgbGamma;

  return rgb;
})(1);

function number(a, b) {
  return a = +a, b = +b, function(t) {
    return a * (1 - t) + b * t;
  };
}

var reA = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
    reB = new RegExp(reA.source, "g");

function zero(b) {
  return function() {
    return b;
  };
}

function one(b) {
  return function(t) {
    return b(t) + "";
  };
}

function string(a, b) {
  var bi = reA.lastIndex = reB.lastIndex = 0, // scan index for next number in b
      am, // current match in a
      bm, // current match in b
      bs, // string preceding current number in b, if any
      i = -1, // index in s
      s = [], // string constants and placeholders
      q = []; // number interpolators

  // Coerce inputs to strings.
  a = a + "", b = b + "";

  // Interpolate pairs of numbers in a & b.
  while ((am = reA.exec(a))
      && (bm = reB.exec(b))) {
    if ((bs = bm.index) > bi) { // a string precedes the next number in b
      bs = b.slice(bi, bs);
      if (s[i]) s[i] += bs; // coalesce with previous string
      else s[++i] = bs;
    }
    if ((am = am[0]) === (bm = bm[0])) { // numbers in a & b match
      if (s[i]) s[i] += bm; // coalesce with previous string
      else s[++i] = bm;
    } else { // interpolate non-matching numbers
      s[++i] = null;
      q.push({i: i, x: number(am, bm)});
    }
    bi = reB.lastIndex;
  }

  // Add remains of b.
  if (bi < b.length) {
    bs = b.slice(bi);
    if (s[i]) s[i] += bs; // coalesce with previous string
    else s[++i] = bs;
  }

  // Special optimization for only a single match.
  // Otherwise, interpolate each of the numbers and rejoin the string.
  return s.length < 2 ? (q[0]
      ? one(q[0].x)
      : zero(b))
      : (b = q.length, function(t) {
          for (var i = 0, o; i < b; ++i) s[(o = q[i]).i] = o.x(t);
          return s.join("");
        });
}

var degrees = 180 / Math.PI;

var identity$1 = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};

function decompose(a, b, c, d, e, f) {
  var scaleX, scaleY, skewX;
  if (scaleX = Math.sqrt(a * a + b * b)) a /= scaleX, b /= scaleX;
  if (skewX = a * c + b * d) c -= a * skewX, d -= b * skewX;
  if (scaleY = Math.sqrt(c * c + d * d)) c /= scaleY, d /= scaleY, skewX /= scaleY;
  if (a * d < b * c) a = -a, b = -b, skewX = -skewX, scaleX = -scaleX;
  return {
    translateX: e,
    translateY: f,
    rotate: Math.atan2(b, a) * degrees,
    skewX: Math.atan(skewX) * degrees,
    scaleX: scaleX,
    scaleY: scaleY
  };
}

var svgNode;

/* eslint-disable no-undef */
function parseCss(value) {
  const m = new (typeof DOMMatrix === "function" ? DOMMatrix : WebKitCSSMatrix)(value + "");
  return m.isIdentity ? identity$1 : decompose(m.a, m.b, m.c, m.d, m.e, m.f);
}

function parseSvg(value) {
  if (value == null) return identity$1;
  if (!svgNode) svgNode = document.createElementNS("http://www.w3.org/2000/svg", "g");
  svgNode.setAttribute("transform", value);
  if (!(value = svgNode.transform.baseVal.consolidate())) return identity$1;
  value = value.matrix;
  return decompose(value.a, value.b, value.c, value.d, value.e, value.f);
}

function interpolateTransform(parse, pxComma, pxParen, degParen) {

  function pop(s) {
    return s.length ? s.pop() + " " : "";
  }

  function translate(xa, ya, xb, yb, s, q) {
    if (xa !== xb || ya !== yb) {
      var i = s.push("translate(", null, pxComma, null, pxParen);
      q.push({i: i - 4, x: number(xa, xb)}, {i: i - 2, x: number(ya, yb)});
    } else if (xb || yb) {
      s.push("translate(" + xb + pxComma + yb + pxParen);
    }
  }

  function rotate(a, b, s, q) {
    if (a !== b) {
      if (a - b > 180) b += 360; else if (b - a > 180) a += 360; // shortest path
      q.push({i: s.push(pop(s) + "rotate(", null, degParen) - 2, x: number(a, b)});
    } else if (b) {
      s.push(pop(s) + "rotate(" + b + degParen);
    }
  }

  function skewX(a, b, s, q) {
    if (a !== b) {
      q.push({i: s.push(pop(s) + "skewX(", null, degParen) - 2, x: number(a, b)});
    } else if (b) {
      s.push(pop(s) + "skewX(" + b + degParen);
    }
  }

  function scale(xa, ya, xb, yb, s, q) {
    if (xa !== xb || ya !== yb) {
      var i = s.push(pop(s) + "scale(", null, ",", null, ")");
      q.push({i: i - 4, x: number(xa, xb)}, {i: i - 2, x: number(ya, yb)});
    } else if (xb !== 1 || yb !== 1) {
      s.push(pop(s) + "scale(" + xb + "," + yb + ")");
    }
  }

  return function(a, b) {
    var s = [], // string constants and placeholders
        q = []; // number interpolators
    a = parse(a), b = parse(b);
    translate(a.translateX, a.translateY, b.translateX, b.translateY, s, q);
    rotate(a.rotate, b.rotate, s, q);
    skewX(a.skewX, b.skewX, s, q);
    scale(a.scaleX, a.scaleY, b.scaleX, b.scaleY, s, q);
    a = b = null; // gc
    return function(t) {
      var i = -1, n = q.length, o;
      while (++i < n) s[(o = q[i]).i] = o.x(t);
      return s.join("");
    };
  };
}

var interpolateTransformCss = interpolateTransform(parseCss, "px, ", "px)", "deg)");
var interpolateTransformSvg = interpolateTransform(parseSvg, ", ", ")", ")");

var epsilon2 = 1e-12;

function cosh(x) {
  return ((x = Math.exp(x)) + 1 / x) / 2;
}

function sinh(x) {
  return ((x = Math.exp(x)) - 1 / x) / 2;
}

function tanh(x) {
  return ((x = Math.exp(2 * x)) - 1) / (x + 1);
}

var zoom$1 = (function zoomRho(rho, rho2, rho4) {

  // p0 = [ux0, uy0, w0]
  // p1 = [ux1, uy1, w1]
  function zoom(p0, p1) {
    var ux0 = p0[0], uy0 = p0[1], w0 = p0[2],
        ux1 = p1[0], uy1 = p1[1], w1 = p1[2],
        dx = ux1 - ux0,
        dy = uy1 - uy0,
        d2 = dx * dx + dy * dy,
        i,
        S;

    // Special case for u0 ≅ u1.
    if (d2 < epsilon2) {
      S = Math.log(w1 / w0) / rho;
      i = function(t) {
        return [
          ux0 + t * dx,
          uy0 + t * dy,
          w0 * Math.exp(rho * t * S)
        ];
      };
    }

    // General case.
    else {
      var d1 = Math.sqrt(d2),
          b0 = (w1 * w1 - w0 * w0 + rho4 * d2) / (2 * w0 * rho2 * d1),
          b1 = (w1 * w1 - w0 * w0 - rho4 * d2) / (2 * w1 * rho2 * d1),
          r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0),
          r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1);
      S = (r1 - r0) / rho;
      i = function(t) {
        var s = t * S,
            coshr0 = cosh(r0),
            u = w0 / (rho2 * d1) * (coshr0 * tanh(rho * s + r0) - sinh(r0));
        return [
          ux0 + u * dx,
          uy0 + u * dy,
          w0 * coshr0 / cosh(rho * s + r0)
        ];
      };
    }

    i.duration = Math.abs(S) * 1000 * rho / Math.SQRT2;

    return i;
  }

  zoom.rho = function(_) {
    var _1 = Math.max(1e-3, +_), _2 = _1 * _1, _4 = _2 * _2;
    return zoomRho(_1, _2, _4);
  };

  return zoom;
})(Math.SQRT2, 2, 4);

function cubehelix(hue) {
  return (function cubehelixGamma(y) {
    y = +y;

    function cubehelix(start, end) {
      var h = hue((start = cubehelix$1(start)).h, (end = cubehelix$1(end)).h),
          s = nogamma(start.s, end.s),
          l = nogamma(start.l, end.l),
          opacity = nogamma(start.opacity, end.opacity);
      return function(t) {
        start.h = h(t);
        start.s = s(t);
        start.l = l(Math.pow(t, y));
        start.opacity = opacity(t);
        return start + "";
      };
    }

    cubehelix.gamma = cubehelixGamma;

    return cubehelix;
  })(1);
}

cubehelix(hue$1);
cubehelix(nogamma);

// https://d3js.org/d3-ease/ v3.0.2 Copyright 2010-2026 Mike Bostock, 2001 Robert Penner

function cubicInOut(t) {
  return ((t *= 2) <= 1 ? t * t * t : (t -= 2) * t * t + 2) / 2;
}

var exponent = 3;

((function custom(e) {
  e = +e;

  function polyIn(t) {
    return Math.pow(t, e);
  }

  polyIn.exponent = custom;

  return polyIn;
}))(exponent);

((function custom(e) {
  e = +e;

  function polyOut(t) {
    return 1 - Math.pow(1 - t, e);
  }

  polyOut.exponent = custom;

  return polyOut;
}))(exponent);

((function custom(e) {
  e = +e;

  function polyInOut(t) {
    return ((t *= 2) <= 1 ? Math.pow(t, e) : 2 - Math.pow(2 - t, e)) / 2;
  }

  polyInOut.exponent = custom;

  return polyInOut;
}))(exponent);

// tpmt is two power minus ten times t scaled to [0,1]
function tpmt(x) {
  return (Math.pow(2, -10 * x) - 0.0009765625) * 1.0009775171065494;
}

var overshoot = 1.70158;

((function custom(s) {
  s = +s;

  function backIn(t) {
    return (t = +t) * t * (s * (t - 1) + t);
  }

  backIn.overshoot = custom;

  return backIn;
}))(overshoot);

((function custom(s) {
  s = +s;

  function backOut(t) {
    return --t * t * ((t + 1) * s + t) + 1;
  }

  backOut.overshoot = custom;

  return backOut;
}))(overshoot);

((function custom(s) {
  s = +s;

  function backInOut(t) {
    return ((t *= 2) < 1 ? t * t * ((s + 1) * t - s) : (t -= 2) * t * ((s + 1) * t + s) + 2) / 2;
  }

  backInOut.overshoot = custom;

  return backInOut;
}))(overshoot);

var tau = 2 * Math.PI,
    amplitude = 1,
    period = 0.3;

((function custom(a, p) {
  var s = Math.asin(1 / (a = Math.max(1, a))) * (p /= tau);

  function elasticIn(t) {
    return a * tpmt(-(--t)) * Math.sin((s - t) / p);
  }

  elasticIn.amplitude = function(a) { return custom(a, p * tau); };
  elasticIn.period = function(p) { return custom(a, p); };

  return elasticIn;
}))(amplitude, period);

((function custom(a, p) {
  var s = Math.asin(1 / (a = Math.max(1, a))) * (p /= tau);

  function elasticOut(t) {
    return 1 - a * tpmt(t = +t) * Math.sin((t + s) / p);
  }

  elasticOut.amplitude = function(a) { return custom(a, p * tau); };
  elasticOut.period = function(p) { return custom(a, p); };

  return elasticOut;
}))(amplitude, period);

((function custom(a, p) {
  var s = Math.asin(1 / (a = Math.max(1, a))) * (p /= tau);

  function elasticInOut(t) {
    return ((t = t * 2 - 1) < 0
        ? a * tpmt(-t) * Math.sin((s - t) / p)
        : 2 - a * tpmt(t) * Math.sin((s + t) / p)) / 2;
  }

  elasticInOut.amplitude = function(a) { return custom(a, p * tau); };
  elasticInOut.period = function(p) { return custom(a, p); };

  return elasticInOut;
}))(amplitude, period);

// https://d3js.org/d3-transition/ v3.0.2 Copyright 2010-2026 Mike Bostock

var emptyOn = dispatch("start", "end", "cancel", "interrupt");
var emptyTween = [];

var CREATED = 0;
var SCHEDULED = 1;
var STARTING = 2;
var STARTED = 3;
var RUNNING = 4;
var ENDING = 5;
var ENDED = 6;

function schedule(node, name, id, index, group, timing) {
  var schedules = node.__transition;
  if (!schedules) node.__transition = {};
  else if (id in schedules) return;
  create(node, id, {
    name: name,
    index: index, // For context during callback.
    group: group, // For context during callback.
    on: emptyOn,
    tween: emptyTween,
    time: timing.time,
    delay: timing.delay,
    duration: timing.duration,
    ease: timing.ease,
    timer: null,
    state: CREATED
  });
}

function init(node, id) {
  var schedule = get(node, id);
  if (schedule.state > CREATED) throw new Error("too late; already scheduled");
  return schedule;
}

function set(node, id) {
  var schedule = get(node, id);
  if (schedule.state > STARTED) throw new Error("too late; already running");
  return schedule;
}

function get(node, id) {
  var schedule = node.__transition;
  if (!schedule || !(schedule = schedule[id])) throw new Error("transition not found");
  return schedule;
}

function create(node, id, self) {
  var schedules = node.__transition,
      tween;

  // Initialize the self timer when the transition is created.
  // Note the actual delay is not known until the first callback!
  schedules[id] = self;
  self.timer = timer(schedule, 0, self.time);

  function schedule(elapsed) {
    self.state = SCHEDULED;
    self.timer.restart(start, self.delay, self.time);

    // If the elapsed delay is less than our first sleep, start immediately.
    if (self.delay <= elapsed) start(elapsed - self.delay);
  }

  function start(elapsed) {
    var i, j, n, o;

    // If the state is not SCHEDULED, then we previously errored on start.
    if (self.state !== SCHEDULED) return stop();

    for (i in schedules) {
      o = schedules[i];
      if (o.name !== self.name) continue;

      // While this element already has a starting transition during this frame,
      // defer starting an interrupting transition until that transition has a
      // chance to tick (and possibly end); see d3/d3-transition#54!
      if (o.state === STARTED) return timeout(start);

      // Interrupt the active transition, if any.
      if (o.state === RUNNING) {
        o.state = ENDED;
        o.timer.stop();
        o.on.call("interrupt", node, node.__data__, o.index, o.group);
        delete schedules[i];
      }

      // Cancel any pre-empted transitions.
      else if (+i < id) {
        o.state = ENDED;
        o.timer.stop();
        o.on.call("cancel", node, node.__data__, o.index, o.group);
        delete schedules[i];
      }
    }

    // Defer the first tick to end of the current frame; see d3/d3#1576.
    // Note the transition may be canceled after start and before the first tick!
    // Note this must be scheduled before the start event; see d3/d3-transition#16!
    // Assuming this is successful, subsequent callbacks go straight to tick.
    timeout(function() {
      if (self.state === STARTED) {
        self.state = RUNNING;
        self.timer.restart(tick, self.delay, self.time);
        tick(elapsed);
      }
    });

    // Dispatch the start event.
    // Note this must be done before the tween are initialized.
    self.state = STARTING;
    self.on.call("start", node, node.__data__, self.index, self.group);
    if (self.state !== STARTING) return; // interrupted
    self.state = STARTED;

    // Initialize the tween, deleting null tween.
    tween = new Array(n = self.tween.length);
    for (i = 0, j = -1; i < n; ++i) {
      if (o = self.tween[i].value.call(node, node.__data__, self.index, self.group)) {
        tween[++j] = o;
      }
    }
    tween.length = j + 1;
  }

  function tick(elapsed) {
    var t = elapsed < self.duration ? self.ease.call(null, elapsed / self.duration) : (self.timer.restart(stop), self.state = ENDING, 1),
        i = -1,
        n = tween.length;

    while (++i < n) {
      tween[i].call(node, t);
    }

    // Dispatch the end event.
    if (self.state === ENDING) {
      self.on.call("end", node, node.__data__, self.index, self.group);
      stop();
    }
  }

  function stop() {
    self.state = ENDED;
    self.timer.stop();
    delete schedules[id];
    for (var i in schedules) return;
    delete node.__transition;
  }
}

function interrupt(node, name) {
  var schedules = node.__transition,
      schedule,
      active,
      empty = true,
      i;

  if (!schedules) return;

  name = name == null ? null : name + "";

  for (i in schedules) {
    if ((schedule = schedules[i]).name !== name) { empty = false; continue; }
    active = schedule.state > STARTING && schedule.state < ENDING;
    schedule.state = ENDED;
    schedule.timer.stop();
    schedule.on.call(active ? "interrupt" : "cancel", node, node.__data__, schedule.index, schedule.group);
    delete schedules[i];
  }

  if (empty) delete node.__transition;
}

function selection_interrupt(name) {
  return this.each(function() {
    interrupt(this, name);
  });
}

function tweenRemove(id, name) {
  var tween0, tween1;
  return function() {
    var schedule = set(this, id),
        tween = schedule.tween;

    // If this node shared tween with the previous node,
    // just assign the updated shared tween and we’re done!
    // Otherwise, copy-on-write.
    if (tween !== tween0) {
      tween1 = tween0 = tween;
      for (var i = 0, n = tween1.length; i < n; ++i) {
        if (tween1[i].name === name) {
          tween1 = tween1.slice();
          tween1.splice(i, 1);
          break;
        }
      }
    }

    schedule.tween = tween1;
  };
}

function tweenFunction(id, name, value) {
  var tween0, tween1;
  if (typeof value !== "function") throw new Error;
  return function() {
    var schedule = set(this, id),
        tween = schedule.tween;

    // If this node shared tween with the previous node,
    // just assign the updated shared tween and we’re done!
    // Otherwise, copy-on-write.
    if (tween !== tween0) {
      tween1 = (tween0 = tween).slice();
      for (var t = {name: name, value: value}, i = 0, n = tween1.length; i < n; ++i) {
        if (tween1[i].name === name) {
          tween1[i] = t;
          break;
        }
      }
      if (i === n) tween1.push(t);
    }

    schedule.tween = tween1;
  };
}

function transition_tween(name, value) {
  var id = this._id;

  name += "";

  if (arguments.length < 2) {
    var tween = get(this.node(), id).tween;
    for (var i = 0, n = tween.length, t; i < n; ++i) {
      if ((t = tween[i]).name === name) {
        return t.value;
      }
    }
    return null;
  }

  return this.each((value == null ? tweenRemove : tweenFunction)(id, name, value));
}

function tweenValue(transition, name, value) {
  var id = transition._id;

  transition.each(function() {
    var schedule = set(this, id);
    (schedule.value || (schedule.value = {}))[name] = value.apply(this, arguments);
  });

  return function(node) {
    return get(node, id).value[name];
  };
}

function interpolate(a, b) {
  var c;
  return (typeof b === "number" ? number
      : b instanceof color ? rgb
      : (c = color(b)) ? (b = c, rgb)
      : string)(a, b);
}

function attrRemove(name) {
  return function() {
    this.removeAttribute(name);
  };
}

function attrRemoveNS(fullname) {
  return function() {
    this.removeAttributeNS(fullname.space, fullname.local);
  };
}

function attrConstant(name, interpolate, value1) {
  var string00,
      string1 = value1 + "",
      interpolate0;
  return function() {
    var string0 = this.getAttribute(name);
    return string0 === string1 ? null
        : string0 === string00 ? interpolate0
        : interpolate0 = interpolate(string00 = string0, value1);
  };
}

function attrConstantNS(fullname, interpolate, value1) {
  var string00,
      string1 = value1 + "",
      interpolate0;
  return function() {
    var string0 = this.getAttributeNS(fullname.space, fullname.local);
    return string0 === string1 ? null
        : string0 === string00 ? interpolate0
        : interpolate0 = interpolate(string00 = string0, value1);
  };
}

function attrFunction(name, interpolate, value) {
  var string00,
      string10,
      interpolate0;
  return function() {
    var string0, value1 = value(this), string1;
    if (value1 == null) return void this.removeAttribute(name);
    string0 = this.getAttribute(name);
    string1 = value1 + "";
    return string0 === string1 ? null
        : string0 === string00 && string1 === string10 ? interpolate0
        : (string10 = string1, interpolate0 = interpolate(string00 = string0, value1));
  };
}

function attrFunctionNS(fullname, interpolate, value) {
  var string00,
      string10,
      interpolate0;
  return function() {
    var string0, value1 = value(this), string1;
    if (value1 == null) return void this.removeAttributeNS(fullname.space, fullname.local);
    string0 = this.getAttributeNS(fullname.space, fullname.local);
    string1 = value1 + "";
    return string0 === string1 ? null
        : string0 === string00 && string1 === string10 ? interpolate0
        : (string10 = string1, interpolate0 = interpolate(string00 = string0, value1));
  };
}

function transition_attr(name, value) {
  var fullname = namespace(name), i = fullname === "transform" ? interpolateTransformSvg : interpolate;
  return this.attrTween(name, typeof value === "function"
      ? (fullname.local ? attrFunctionNS : attrFunction)(fullname, i, tweenValue(this, "attr." + name, value))
      : value == null ? (fullname.local ? attrRemoveNS : attrRemove)(fullname)
      : (fullname.local ? attrConstantNS : attrConstant)(fullname, i, value));
}

function attrInterpolate(name, i) {
  return function(t) {
    this.setAttribute(name, i.call(this, t));
  };
}

function attrInterpolateNS(fullname, i) {
  return function(t) {
    this.setAttributeNS(fullname.space, fullname.local, i.call(this, t));
  };
}

function attrTweenNS(fullname, value) {
  var t0, i0;
  function tween() {
    var i = value.apply(this, arguments);
    if (i !== i0) t0 = (i0 = i) && attrInterpolateNS(fullname, i);
    return t0;
  }
  tween._value = value;
  return tween;
}

function attrTween(name, value) {
  var t0, i0;
  function tween() {
    var i = value.apply(this, arguments);
    if (i !== i0) t0 = (i0 = i) && attrInterpolate(name, i);
    return t0;
  }
  tween._value = value;
  return tween;
}

function transition_attrTween(name, value) {
  var key = "attr." + name;
  if (arguments.length < 2) return (key = this.tween(key)) && key._value;
  if (value == null) return this.tween(key, null);
  if (typeof value !== "function") throw new Error;
  var fullname = namespace(name);
  return this.tween(key, (fullname.local ? attrTweenNS : attrTween)(fullname, value));
}

function delayFunction(id, value) {
  return function() {
    init(this, id).delay = +value.apply(this, arguments);
  };
}

function delayConstant(id, value) {
  return value = +value, function() {
    init(this, id).delay = value;
  };
}

function transition_delay(value) {
  var id = this._id;

  return arguments.length
      ? this.each((typeof value === "function"
          ? delayFunction
          : delayConstant)(id, value))
      : get(this.node(), id).delay;
}

function durationFunction(id, value) {
  return function() {
    set(this, id).duration = +value.apply(this, arguments);
  };
}

function durationConstant(id, value) {
  return value = +value, function() {
    set(this, id).duration = value;
  };
}

function transition_duration(value) {
  var id = this._id;

  return arguments.length
      ? this.each((typeof value === "function"
          ? durationFunction
          : durationConstant)(id, value))
      : get(this.node(), id).duration;
}

function easeConstant(id, value) {
  if (typeof value !== "function") throw new Error;
  return function() {
    set(this, id).ease = value;
  };
}

function transition_ease(value) {
  var id = this._id;

  return arguments.length
      ? this.each(easeConstant(id, value))
      : get(this.node(), id).ease;
}

function easeVarying(id, value) {
  return function() {
    var v = value.apply(this, arguments);
    if (typeof v !== "function") throw new Error;
    set(this, id).ease = v;
  };
}

function transition_easeVarying(value) {
  if (typeof value !== "function") throw new Error;
  return this.each(easeVarying(this._id, value));
}

function transition_filter(match) {
  if (typeof match !== "function") match = matcher(match);

  for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, subgroup = subgroups[j] = [], node, i = 0; i < n; ++i) {
      if ((node = group[i]) && match.call(node, node.__data__, i, group)) {
        subgroup.push(node);
      }
    }
  }

  return new Transition(subgroups, this._parents, this._name, this._id);
}

function transition_merge(transition) {
  if (transition._id !== this._id) throw new Error;

  for (var groups0 = this._groups, groups1 = transition._groups, m0 = groups0.length, m1 = groups1.length, m = Math.min(m0, m1), merges = new Array(m0), j = 0; j < m; ++j) {
    for (var group0 = groups0[j], group1 = groups1[j], n = group0.length, merge = merges[j] = new Array(n), node, i = 0; i < n; ++i) {
      if (node = group0[i] || group1[i]) {
        merge[i] = node;
      }
    }
  }

  for (; j < m0; ++j) {
    merges[j] = groups0[j];
  }

  return new Transition(merges, this._parents, this._name, this._id);
}

function start(name) {
  return (name + "").trim().split(/^|\s+/).every(function(t) {
    var i = t.indexOf(".");
    if (i >= 0) t = t.slice(0, i);
    return !t || t === "start";
  });
}

function onFunction(id, name, listener) {
  var on0, on1, sit = start(name) ? init : set;
  return function() {
    var schedule = sit(this, id),
        on = schedule.on;

    // If this node shared a dispatch with the previous node,
    // just assign the updated shared dispatch and we’re done!
    // Otherwise, copy-on-write.
    if (on !== on0) (on1 = (on0 = on).copy()).on(name, listener);

    schedule.on = on1;
  };
}

function transition_on(name, listener) {
  var id = this._id;

  return arguments.length < 2
      ? get(this.node(), id).on.on(name)
      : this.each(onFunction(id, name, listener));
}

function removeFunction(id) {
  return function() {
    var parent = this.parentNode;
    for (var i in this.__transition) if (+i !== id) return;
    if (parent) parent.removeChild(this);
  };
}

function transition_remove() {
  return this.on("end.remove", removeFunction(this._id));
}

function transition_select(select) {
  var name = this._name,
      id = this._id;

  if (typeof select !== "function") select = selector(select);

  for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, subgroup = subgroups[j] = new Array(n), node, subnode, i = 0; i < n; ++i) {
      if ((node = group[i]) && (subnode = select.call(node, node.__data__, i, group))) {
        if ("__data__" in node) subnode.__data__ = node.__data__;
        subgroup[i] = subnode;
        schedule(subgroup[i], name, id, i, subgroup, get(node, id));
      }
    }
  }

  return new Transition(subgroups, this._parents, name, id);
}

function transition_selectAll(select) {
  var name = this._name,
      id = this._id;

  if (typeof select !== "function") select = selectorAll(select);

  for (var groups = this._groups, m = groups.length, subgroups = [], parents = [], j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) {
      if (node = group[i]) {
        for (var children = select.call(node, node.__data__, i, group), child, inherit = get(node, id), k = 0, l = children.length; k < l; ++k) {
          if (child = children[k]) {
            schedule(child, name, id, k, children, inherit);
          }
        }
        subgroups.push(children);
        parents.push(node);
      }
    }
  }

  return new Transition(subgroups, parents, name, id);
}

var Selection = selection.prototype.constructor;

function transition_selection() {
  return new Selection(this._groups, this._parents);
}

function styleNull(name, interpolate) {
  var string00,
      string10,
      interpolate0;
  return function() {
    var string0 = styleValue(this, name),
        string1 = (this.style.removeProperty(name), styleValue(this, name));
    return string0 === string1 ? null
        : string0 === string00 && string1 === string10 ? interpolate0
        : interpolate0 = interpolate(string00 = string0, string10 = string1);
  };
}

function styleRemove(name) {
  return function() {
    this.style.removeProperty(name);
  };
}

function styleConstant(name, interpolate, value1) {
  var string00,
      string1 = value1 + "",
      interpolate0;
  return function() {
    var string0 = styleValue(this, name);
    return string0 === string1 ? null
        : string0 === string00 ? interpolate0
        : interpolate0 = interpolate(string00 = string0, value1);
  };
}

function styleFunction(name, interpolate, value) {
  var string00,
      string10,
      interpolate0;
  return function() {
    var string0 = styleValue(this, name),
        value1 = value(this),
        string1 = value1 + "";
    if (value1 == null) string1 = value1 = (this.style.removeProperty(name), styleValue(this, name));
    return string0 === string1 ? null
        : string0 === string00 && string1 === string10 ? interpolate0
        : (string10 = string1, interpolate0 = interpolate(string00 = string0, value1));
  };
}

function styleMaybeRemove(id, name) {
  var on0, on1, listener0, key = "style." + name, event = "end." + key, remove;
  return function() {
    var schedule = set(this, id),
        on = schedule.on,
        listener = schedule.value[key] == null ? remove || (remove = styleRemove(name)) : undefined;

    // If this node shared a dispatch with the previous node,
    // just assign the updated shared dispatch and we’re done!
    // Otherwise, copy-on-write.
    if (on !== on0 || listener0 !== listener) (on1 = (on0 = on).copy()).on(event, listener0 = listener);

    schedule.on = on1;
  };
}

function transition_style(name, value, priority) {
  var i = (name += "") === "transform" ? interpolateTransformCss : interpolate;
  return value == null ? this
      .styleTween(name, styleNull(name, i))
      .on("end.style." + name, styleRemove(name))
    : typeof value === "function" ? this
      .styleTween(name, styleFunction(name, i, tweenValue(this, "style." + name, value)))
      .each(styleMaybeRemove(this._id, name))
    : this
      .styleTween(name, styleConstant(name, i, value), priority)
      .on("end.style." + name, null);
}

function styleInterpolate(name, i, priority) {
  return function(t) {
    this.style.setProperty(name, i.call(this, t), priority);
  };
}

function styleTween(name, value, priority) {
  var t, i0;
  function tween() {
    var i = value.apply(this, arguments);
    if (i !== i0) t = (i0 = i) && styleInterpolate(name, i, priority);
    return t;
  }
  tween._value = value;
  return tween;
}

function transition_styleTween(name, value, priority) {
  var key = "style." + (name += "");
  if (arguments.length < 2) return (key = this.tween(key)) && key._value;
  if (value == null) return this.tween(key, null);
  if (typeof value !== "function") throw new Error;
  return this.tween(key, styleTween(name, value, priority == null ? "" : priority));
}

function textConstant(value) {
  return function() {
    this.textContent = value;
  };
}

function textFunction(value) {
  return function() {
    var value1 = value(this);
    this.textContent = value1 == null ? "" : value1;
  };
}

function transition_text(value) {
  return this.tween("text", typeof value === "function"
      ? textFunction(tweenValue(this, "text", value))
      : textConstant(value == null ? "" : value + ""));
}

function textInterpolate(i) {
  return function(t) {
    this.textContent = i.call(this, t);
  };
}

function textTween(value) {
  var t0, i0;
  function tween() {
    var i = value.apply(this, arguments);
    if (i !== i0) t0 = (i0 = i) && textInterpolate(i);
    return t0;
  }
  tween._value = value;
  return tween;
}

function transition_textTween(value) {
  var key = "text";
  if (arguments.length < 1) return (key = this.tween(key)) && key._value;
  if (value == null) return this.tween(key, null);
  if (typeof value !== "function") throw new Error;
  return this.tween(key, textTween(value));
}

function transition_transition() {
  var name = this._name,
      id0 = this._id,
      id1 = newId();

  for (var groups = this._groups, m = groups.length, j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) {
      if (node = group[i]) {
        var inherit = get(node, id0);
        schedule(node, name, id1, i, group, {
          time: inherit.time + inherit.delay + inherit.duration,
          delay: 0,
          duration: inherit.duration,
          ease: inherit.ease
        });
      }
    }
  }

  return new Transition(groups, this._parents, name, id1);
}

function transition_end() {
  var on0, on1, that = this, id = that._id, size = that.size();
  return new Promise(function(resolve, reject) {
    var cancel = {value: reject},
        end = {value: function() { if (--size === 0) resolve(); }};

    that.each(function() {
      var schedule = set(this, id),
          on = schedule.on;

      // If this node shared a dispatch with the previous node,
      // just assign the updated shared dispatch and we’re done!
      // Otherwise, copy-on-write.
      if (on !== on0) {
        on1 = (on0 = on).copy();
        on1._.cancel.push(cancel);
        on1._.interrupt.push(cancel);
        on1._.end.push(end);
      }

      schedule.on = on1;
    });

    // The selection was empty, resolve end immediately
    if (size === 0) resolve();
  });
}

var id = 0;

function Transition(groups, parents, name, id) {
  this._groups = groups;
  this._parents = parents;
  this._name = name;
  this._id = id;
}

function newId() {
  return ++id;
}

var selection_prototype = selection.prototype;

Transition.prototype = {
  constructor: Transition,
  select: transition_select,
  selectAll: transition_selectAll,
  selectChild: selection_prototype.selectChild,
  selectChildren: selection_prototype.selectChildren,
  filter: transition_filter,
  merge: transition_merge,
  selection: transition_selection,
  transition: transition_transition,
  call: selection_prototype.call,
  nodes: selection_prototype.nodes,
  node: selection_prototype.node,
  size: selection_prototype.size,
  empty: selection_prototype.empty,
  each: selection_prototype.each,
  on: transition_on,
  attr: transition_attr,
  attrTween: transition_attrTween,
  style: transition_style,
  styleTween: transition_styleTween,
  text: transition_text,
  textTween: transition_textTween,
  remove: transition_remove,
  tween: transition_tween,
  delay: transition_delay,
  duration: transition_duration,
  ease: transition_ease,
  easeVarying: transition_easeVarying,
  end: transition_end,
  [Symbol.iterator]: selection_prototype[Symbol.iterator]
};

var defaultTiming = {
  time: null, // Set on use.
  delay: 0,
  duration: 250,
  ease: cubicInOut
};

function inherit(node, id) {
  var timing;
  while (!(timing = node.__transition) || !(timing = timing[id])) {
    if (!(node = node.parentNode)) {
      throw new Error(`transition ${id} not found`);
    }
  }
  return timing;
}

function selection_transition(name) {
  var id,
      timing;

  if (name instanceof Transition) {
    id = name._id, name = name._name;
  } else {
    id = newId(), (timing = defaultTiming).time = now(), name = name == null ? null : name + "";
  }

  for (var groups = this._groups, m = groups.length, j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) {
      if (node = group[i]) {
        schedule(node, name, id, i, group, timing || inherit(node, id));
      }
    }
  }

  return new Transition(groups, this._parents, name, id);
}

selection.prototype.interrupt = selection_interrupt;
selection.prototype.transition = selection_transition;

// https://d3js.org/d3-zoom/ v3.0.1 Copyright 2010-2026 Mike Bostock

var constant = x => () => x;

function ZoomEvent(type, {
  sourceEvent,
  target,
  transform,
  dispatch
}) {
  Object.defineProperties(this, {
    type: {value: type, enumerable: true, configurable: true},
    sourceEvent: {value: sourceEvent, enumerable: true, configurable: true},
    target: {value: target, enumerable: true, configurable: true},
    transform: {value: transform, enumerable: true, configurable: true},
    _: {value: dispatch}
  });
}

function Transform(k, x, y) {
  this.k = k;
  this.x = x;
  this.y = y;
}

Transform.prototype = {
  constructor: Transform,
  scale: function(k) {
    return k === 1 ? this : new Transform(this.k * k, this.x, this.y);
  },
  translate: function(x, y) {
    return x === 0 & y === 0 ? this : new Transform(this.k, this.x + this.k * x, this.y + this.k * y);
  },
  apply: function(point) {
    return [point[0] * this.k + this.x, point[1] * this.k + this.y];
  },
  applyX: function(x) {
    return x * this.k + this.x;
  },
  applyY: function(y) {
    return y * this.k + this.y;
  },
  invert: function(location) {
    return [(location[0] - this.x) / this.k, (location[1] - this.y) / this.k];
  },
  invertX: function(x) {
    return (x - this.x) / this.k;
  },
  invertY: function(y) {
    return (y - this.y) / this.k;
  },
  rescaleX: function(x) {
    return x.copy().domain(x.range().map(this.invertX, this).map(x.invert, x));
  },
  rescaleY: function(y) {
    return y.copy().domain(y.range().map(this.invertY, this).map(y.invert, y));
  },
  toString: function() {
    return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
  }
};

var identity = new Transform(1, 0, 0);

Transform.prototype;

function nopropagation(event) {
  event.stopImmediatePropagation();
}

function noevent(event) {
  event.preventDefault();
  event.stopImmediatePropagation();
}

// Ignore right-click, since that should open the context menu.
// except for pinch-to-zoom, which is sent as a wheel+ctrlKey event
function defaultFilter(event) {
  return (!event.ctrlKey || event.type === 'wheel') && !event.button;
}

function defaultExtent() {
  var e = this;
  if (e instanceof SVGElement) {
    e = e.ownerSVGElement || e;
    if (e.hasAttribute("viewBox")) {
      e = e.viewBox.baseVal;
      return [[e.x, e.y], [e.x + e.width, e.y + e.height]];
    }
    return [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]];
  }
  return [[0, 0], [e.clientWidth, e.clientHeight]];
}

function defaultTransform() {
  return this.__zoom || identity;
}

function defaultWheelDelta(event) {
  return -event.deltaY * (event.deltaMode === 1 ? 0.05 : event.deltaMode ? 1 : 0.002) * (event.ctrlKey ? 10 : 1);
}

function defaultTouchable() {
  return navigator.maxTouchPoints || ("ontouchstart" in this);
}

function defaultConstrain(transform, extent, translateExtent) {
  var dx0 = transform.invertX(extent[0][0]) - translateExtent[0][0],
      dx1 = transform.invertX(extent[1][0]) - translateExtent[1][0],
      dy0 = transform.invertY(extent[0][1]) - translateExtent[0][1],
      dy1 = transform.invertY(extent[1][1]) - translateExtent[1][1];
  return transform.translate(
    dx1 > dx0 ? (dx0 + dx1) / 2 : Math.min(0, dx0) || Math.max(0, dx1),
    dy1 > dy0 ? (dy0 + dy1) / 2 : Math.min(0, dy0) || Math.max(0, dy1)
  );
}

function zoom() {
  var filter = defaultFilter,
      extent = defaultExtent,
      constrain = defaultConstrain,
      wheelDelta = defaultWheelDelta,
      touchable = defaultTouchable,
      scaleExtent = [0, Infinity],
      translateExtent = [[-Infinity, -Infinity], [Infinity, Infinity]],
      duration = 250,
      interpolate = zoom$1,
      listeners = dispatch("start", "zoom", "end"),
      touchstarting,
      touchfirst,
      touchending,
      touchDelay = 500,
      wheelDelay = 150,
      clickDistance2 = 0,
      tapDistance = 10;

  function zoom(selection) {
    selection
        .property("__zoom", defaultTransform)
        .on("wheel.zoom", wheeled, {passive: false})
        .on("mousedown.zoom", mousedowned)
        .on("dblclick.zoom", dblclicked)
      .filter(touchable)
        .on("touchstart.zoom", touchstarted)
        .on("touchmove.zoom", touchmoved)
        .on("touchend.zoom touchcancel.zoom", touchended)
        .style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }

  zoom.transform = function(collection, transform, point, event) {
    var selection = collection.selection ? collection.selection() : collection;
    selection.property("__zoom", defaultTransform);
    if (collection !== selection) {
      schedule(collection, transform, point, event);
    } else {
      selection.interrupt().each(function() {
        gesture(this, arguments)
          .event(event)
          .start()
          .zoom(null, typeof transform === "function" ? transform.apply(this, arguments) : transform)
          .end();
      });
    }
  };

  zoom.scaleBy = function(selection, k, p, event) {
    zoom.scaleTo(selection, function() {
      var k0 = this.__zoom.k,
          k1 = typeof k === "function" ? k.apply(this, arguments) : k;
      return k0 * k1;
    }, p, event);
  };

  zoom.scaleTo = function(selection, k, p, event) {
    zoom.transform(selection, function() {
      var e = extent.apply(this, arguments),
          t0 = this.__zoom,
          p0 = p == null ? centroid(e) : typeof p === "function" ? p.apply(this, arguments) : p,
          p1 = t0.invert(p0),
          k1 = typeof k === "function" ? k.apply(this, arguments) : k;
      return constrain(translate(scale(t0, k1), p0, p1), e, translateExtent);
    }, p, event);
  };

  zoom.translateBy = function(selection, x, y, event) {
    zoom.transform(selection, function() {
      return constrain(this.__zoom.translate(
        typeof x === "function" ? x.apply(this, arguments) : x,
        typeof y === "function" ? y.apply(this, arguments) : y
      ), extent.apply(this, arguments), translateExtent);
    }, null, event);
  };

  zoom.translateTo = function(selection, x, y, p, event) {
    zoom.transform(selection, function() {
      var e = extent.apply(this, arguments),
          t = this.__zoom,
          p0 = p == null ? centroid(e) : typeof p === "function" ? p.apply(this, arguments) : p;
      return constrain(identity.translate(p0[0], p0[1]).scale(t.k).translate(
        typeof x === "function" ? -x.apply(this, arguments) : -x,
        typeof y === "function" ? -y.apply(this, arguments) : -y
      ), e, translateExtent);
    }, p, event);
  };

  function scale(transform, k) {
    k = Math.max(scaleExtent[0], Math.min(scaleExtent[1], k));
    return k === transform.k ? transform : new Transform(k, transform.x, transform.y);
  }

  function translate(transform, p0, p1) {
    var x = p0[0] - p1[0] * transform.k, y = p0[1] - p1[1] * transform.k;
    return x === transform.x && y === transform.y ? transform : new Transform(transform.k, x, y);
  }

  function centroid(extent) {
    return [(+extent[0][0] + +extent[1][0]) / 2, (+extent[0][1] + +extent[1][1]) / 2];
  }

  function schedule(transition, transform, point, event) {
    transition
        .on("start.zoom", function() { gesture(this, arguments).event(event).start(); })
        .on("interrupt.zoom end.zoom", function() { gesture(this, arguments).event(event).end(); })
        .tween("zoom", function() {
          var that = this,
              args = arguments,
              g = gesture(that, args).event(event),
              e = extent.apply(that, args),
              p = point == null ? centroid(e) : typeof point === "function" ? point.apply(that, args) : point,
              w = Math.max(e[1][0] - e[0][0], e[1][1] - e[0][1]),
              a = that.__zoom,
              b = typeof transform === "function" ? transform.apply(that, args) : transform,
              i = interpolate(a.invert(p).concat(w / a.k), b.invert(p).concat(w / b.k));
          return function(t) {
            if (t === 1) t = b; // Avoid rounding error on end.
            else { var l = i(t), k = w / l[2]; t = new Transform(k, p[0] - l[0] * k, p[1] - l[1] * k); }
            g.zoom(null, t);
          };
        });
  }

  function gesture(that, args, clean) {
    return (!clean && that.__zooming) || new Gesture(that, args);
  }

  function Gesture(that, args) {
    this.that = that;
    this.args = args;
    this.active = 0;
    this.sourceEvent = null;
    this.extent = extent.apply(that, args);
    this.taps = 0;
  }

  Gesture.prototype = {
    event: function(event) {
      if (event) this.sourceEvent = event;
      return this;
    },
    start: function() {
      if (++this.active === 1) {
        this.that.__zooming = this;
        this.emit("start");
      }
      return this;
    },
    zoom: function(key, transform) {
      if (this.mouse && key !== "mouse") this.mouse[1] = transform.invert(this.mouse[0]);
      if (this.touch0 && key !== "touch") this.touch0[1] = transform.invert(this.touch0[0]);
      if (this.touch1 && key !== "touch") this.touch1[1] = transform.invert(this.touch1[0]);
      this.that.__zoom = transform;
      this.emit("zoom");
      return this;
    },
    end: function() {
      if (--this.active === 0) {
        delete this.that.__zooming;
        this.emit("end");
      }
      return this;
    },
    emit: function(type) {
      var d = select(this.that).datum();
      listeners.call(
        type,
        this.that,
        new ZoomEvent(type, {
          sourceEvent: this.sourceEvent,
          target: zoom,
          transform: this.that.__zoom,
          dispatch: listeners
        }),
        d
      );
    }
  };

  function wheeled(event, ...args) {
    if (!filter.apply(this, arguments)) return;
    var g = gesture(this, args).event(event),
        t = this.__zoom,
        k = Math.max(scaleExtent[0], Math.min(scaleExtent[1], t.k * Math.pow(2, wheelDelta.apply(this, arguments)))),
        p = pointer(event);

    // If the mouse is in the same location as before, reuse it.
    // If there were recent wheel events, reset the wheel idle timeout.
    if (g.wheel) {
      if (g.mouse[0][0] !== p[0] || g.mouse[0][1] !== p[1]) {
        g.mouse[1] = t.invert(g.mouse[0] = p);
      }
      clearTimeout(g.wheel);
    }

    // If this wheel event won’t trigger a transform change, ignore it.
    else if (t.k === k) return;

    // Otherwise, capture the mouse point and location at the start.
    else {
      g.mouse = [p, t.invert(p)];
      interrupt(this);
      g.start();
    }

    noevent(event);
    g.wheel = setTimeout(wheelidled, wheelDelay);
    g.zoom("mouse", constrain(translate(scale(t, k), g.mouse[0], g.mouse[1]), g.extent, translateExtent));

    function wheelidled() {
      g.wheel = null;
      g.end();
    }
  }

  function mousedowned(event, ...args) {
    if (touchending || !filter.apply(this, arguments)) return;
    var currentTarget = event.currentTarget,
        g = gesture(this, args, true).event(event),
        v = select(event.view).on("mousemove.zoom", mousemoved, true).on("mouseup.zoom", mouseupped, true),
        p = pointer(event, currentTarget),
        x0 = event.clientX,
        y0 = event.clientY;

    nodrag(event.view);
    nopropagation(event);
    g.mouse = [p, this.__zoom.invert(p)];
    interrupt(this);
    g.start();

    function mousemoved(event) {
      noevent(event);
      if (!g.moved) {
        var dx = event.clientX - x0, dy = event.clientY - y0;
        g.moved = dx * dx + dy * dy > clickDistance2;
      }
      g.event(event)
       .zoom("mouse", constrain(translate(g.that.__zoom, g.mouse[0] = pointer(event, currentTarget), g.mouse[1]), g.extent, translateExtent));
    }

    function mouseupped(event) {
      v.on("mousemove.zoom mouseup.zoom", null);
      yesdrag(event.view, g.moved);
      noevent(event);
      g.event(event).end();
    }
  }

  function dblclicked(event, ...args) {
    if (!filter.apply(this, arguments)) return;
    var t0 = this.__zoom,
        p0 = pointer(event.changedTouches ? event.changedTouches[0] : event, this),
        p1 = t0.invert(p0),
        k1 = t0.k * (event.shiftKey ? 0.5 : 2),
        t1 = constrain(translate(scale(t0, k1), p0, p1), extent.apply(this, args), translateExtent);

    noevent(event);
    if (duration > 0) select(this).transition().duration(duration).call(schedule, t1, p0, event);
    else select(this).call(zoom.transform, t1, p0, event);
  }

  function touchstarted(event, ...args) {
    if (!filter.apply(this, arguments)) return;
    var touches = event.touches,
        n = touches.length,
        g = gesture(this, args, event.changedTouches.length === n).event(event),
        started, i, t, p;

    nopropagation(event);
    for (i = 0; i < n; ++i) {
      t = touches[i], p = pointer(t, this);
      p = [p, this.__zoom.invert(p), t.identifier];
      if (!g.touch0) g.touch0 = p, started = true, g.taps = 1 + !!touchstarting;
      else if (!g.touch1 && g.touch0[2] !== p[2]) g.touch1 = p, g.taps = 0;
    }

    if (touchstarting) touchstarting = clearTimeout(touchstarting);

    if (started) {
      if (g.taps < 2) touchfirst = p[0], touchstarting = setTimeout(function() { touchstarting = null; }, touchDelay);
      interrupt(this);
      g.start();
    }
  }

  function touchmoved(event, ...args) {
    if (!this.__zooming) return;
    var g = gesture(this, args).event(event),
        touches = event.changedTouches,
        n = touches.length, i, t, p, l;

    noevent(event);
    for (i = 0; i < n; ++i) {
      t = touches[i], p = pointer(t, this);
      if (g.touch0 && g.touch0[2] === t.identifier) g.touch0[0] = p;
      else if (g.touch1 && g.touch1[2] === t.identifier) g.touch1[0] = p;
    }
    t = g.that.__zoom;
    if (g.touch1) {
      var p0 = g.touch0[0], l0 = g.touch0[1],
          p1 = g.touch1[0], l1 = g.touch1[1],
          dp = (dp = p1[0] - p0[0]) * dp + (dp = p1[1] - p0[1]) * dp,
          dl = (dl = l1[0] - l0[0]) * dl + (dl = l1[1] - l0[1]) * dl;
      t = scale(t, Math.sqrt(dp / dl));
      p = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2];
      l = [(l0[0] + l1[0]) / 2, (l0[1] + l1[1]) / 2];
    }
    else if (g.touch0) p = g.touch0[0], l = g.touch0[1];
    else return;

    g.zoom("touch", constrain(translate(t, p, l), g.extent, translateExtent));
  }

  function touchended(event, ...args) {
    if (!this.__zooming) return;
    var g = gesture(this, args).event(event),
        touches = event.changedTouches,
        n = touches.length, i, t;

    nopropagation(event);
    if (touchending) clearTimeout(touchending);
    touchending = setTimeout(function() { touchending = null; }, touchDelay);
    for (i = 0; i < n; ++i) {
      t = touches[i];
      if (g.touch0 && g.touch0[2] === t.identifier) delete g.touch0;
      else if (g.touch1 && g.touch1[2] === t.identifier) delete g.touch1;
    }
    if (g.touch1 && !g.touch0) g.touch0 = g.touch1, delete g.touch1;
    if (g.touch0) g.touch0[1] = this.__zoom.invert(g.touch0[0]);
    else {
      g.end();
      // If this was a dbltap, reroute to the (optional) dblclick.zoom handler.
      if (g.taps === 2) {
        t = pointer(t, this);
        if (Math.hypot(touchfirst[0] - t[0], touchfirst[1] - t[1]) < tapDistance) {
          var p = select(this).on("dblclick.zoom");
          if (p) p.apply(this, arguments);
        }
      }
    }
  }

  zoom.wheelDelta = function(_) {
    return arguments.length ? (wheelDelta = typeof _ === "function" ? _ : constant(+_), zoom) : wheelDelta;
  };

  zoom.filter = function(_) {
    return arguments.length ? (filter = typeof _ === "function" ? _ : constant(!!_), zoom) : filter;
  };

  zoom.touchable = function(_) {
    return arguments.length ? (touchable = typeof _ === "function" ? _ : constant(!!_), zoom) : touchable;
  };

  zoom.extent = function(_) {
    return arguments.length ? (extent = typeof _ === "function" ? _ : constant([[+_[0][0], +_[0][1]], [+_[1][0], +_[1][1]]]), zoom) : extent;
  };

  zoom.scaleExtent = function(_) {
    return arguments.length ? (scaleExtent[0] = +_[0], scaleExtent[1] = +_[1], zoom) : [scaleExtent[0], scaleExtent[1]];
  };

  zoom.translateExtent = function(_) {
    return arguments.length ? (translateExtent[0][0] = +_[0][0], translateExtent[1][0] = +_[1][0], translateExtent[0][1] = +_[0][1], translateExtent[1][1] = +_[1][1], zoom) : [[translateExtent[0][0], translateExtent[0][1]], [translateExtent[1][0], translateExtent[1][1]]];
  };

  zoom.constrain = function(_) {
    return arguments.length ? (constrain = _, zoom) : constrain;
  };

  zoom.duration = function(_) {
    return arguments.length ? (duration = +_, zoom) : duration;
  };

  zoom.interpolate = function(_) {
    return arguments.length ? (interpolate = _, zoom) : interpolate;
  };

  zoom.on = function() {
    var value = listeners.on.apply(listeners, arguments);
    return value === listeners ? zoom : value;
  };

  zoom.clickDistance = function(_) {
    return arguments.length ? (clickDistance2 = (_ = +_) * _, zoom) : Math.sqrt(clickDistance2);
  };

  zoom.tapDistance = function(_) {
    return arguments.length ? (tapDistance = +_, zoom) : tapDistance;
  };

  return zoom;
}

const LAYOUT_STORAGE_KEY = "entity_graph_layouts";
const DEFAULT_KIND_FILTERS = {
    floor: true,
    area: true,
    entity: true,
    automation: true,
};
let cachedLayoutStore = null;
let saveLayoutTimer = null;
function normalizeFloorFilters(floorFilters) {
    if (!Array.isArray(floorFilters)) {
        if (typeof floorFilters === "string" && floorFilters && floorFilters !== "All") {
            return [floorFilters];
        }
        return [];
    }
    return [
        ...new Set(floorFilters.filter((f) => typeof f === "string" && f.length > 0 && f !== "All")),
    ].sort();
}
function getFloorLayoutKey(floorFilters) {
    const norm = normalizeFloorFilters(floorFilters);
    return norm.length ? norm.join("+") : "All";
}
function formatFloorLabel(floorFilters) {
    const norm = normalizeFloorFilters(floorFilters);
    if (norm.length === 0)
        return "All Floors";
    if (norm.length <= 2)
        return norm.join(", ");
    return `${norm.length} floors`;
}
function getPersistedFilters(layoutStore, defaults = {}) {
    const junkDefault = defaults.junkFilterDefault ?? true;
    return {
        junkFilter: typeof layoutStore?.junkFilter === "boolean" ? layoutStore.junkFilter : junkDefault,
        floorFilters: normalizeFloorFilters(layoutStore?.floorFilters),
        kindFilters: {
            ...DEFAULT_KIND_FILTERS,
            ...(layoutStore?.kindFilters ?? {}),
        },
    };
}
function normalizeStoreShape(raw) {
    const obj = raw && typeof raw === "object" ? raw : {};
    const store = {
        kindFilters: {
            ...DEFAULT_KIND_FILTERS,
            ...(obj.kindFilters && typeof obj.kindFilters === "object" ? obj.kindFilters : {}),
        },
        floors: obj.floors && typeof obj.floors === "object" ? obj.floors : {},
    };
    if (typeof obj.junkFilter === "boolean")
        store.junkFilter = obj.junkFilter;
    if (Array.isArray(obj.floorFilters))
        store.floorFilters = normalizeFloorFilters(obj.floorFilters);
    return store;
}
async function loadLayoutStore(hass, force = false) {
    if (!force && cachedLayoutStore) {
        return cachedLayoutStore;
    }
    let rawStore = null;
    if (hass?.callWS) {
        try {
            const res = await hass.callWS({
                type: "frontend/get_user_data",
                key: LAYOUT_STORAGE_KEY,
            });
            if (res?.value && typeof res.value === "object") {
                rawStore = res.value;
            }
        }
        catch (e) {
            console.warn("frontend/get_user_data failed:", e);
        }
    }
    if (!rawStore && typeof localStorage !== "undefined") {
        try {
            const raw = localStorage.getItem(LAYOUT_STORAGE_KEY);
            if (raw)
                rawStore = JSON.parse(raw);
        }
        catch {
            // Ignore storage errors (private browsing / quota / parse error)
        }
    }
    const store = normalizeStoreShape(rawStore);
    cachedLayoutStore = store;
    return store;
}
function scheduleSaveLayoutStore(hass, store, immediate = false) {
    cachedLayoutStore = store;
    if (typeof localStorage !== "undefined") {
        try {
            localStorage.setItem(LAYOUT_STORAGE_KEY, JSON.stringify(store));
        }
        catch {
            // Ignore storage errors
        }
    }
    const doSave = async () => {
        if (!hass?.callWS)
            return;
        try {
            await hass.callWS({
                type: "frontend/set_user_data",
                key: LAYOUT_STORAGE_KEY,
                value: store,
            });
        }
        catch (e) {
            console.warn("frontend/set_user_data failed:", e);
        }
    };
    if (saveLayoutTimer) {
        clearTimeout(saveLayoutTimer);
        saveLayoutTimer = null;
    }
    if (immediate) {
        void doSave();
    }
    else {
        saveLayoutTimer = setTimeout(() => {
            saveLayoutTimer = null;
            void doSave();
        }, 350);
    }
}
function getFloorPositions(store, floorKey) {
    return store?.floors?.[floorKey]?.positions || null;
}
function setFloorPositions(hass, store, floorKey, positions, immediate = false) {
    if (!store.floors)
        store.floors = {};
    if (positions) {
        store.floors[floorKey] = { positions };
    }
    else {
        delete store.floors[floorKey];
    }
    scheduleSaveLayoutStore(hass, store, immediate);
}
function setPersistedJunkFilter(hass, store, enabled) {
    store.junkFilter = Boolean(enabled);
    scheduleSaveLayoutStore(hass, store, true);
}
function setPersistedFloorFilters(hass, store, floorFilters) {
    store.floorFilters = normalizeFloorFilters(floorFilters);
    scheduleSaveLayoutStore(hass, store, true);
}
function setPersistedKindFilters(hass, store, kindFilters) {
    store.kindFilters = { ...kindFilters };
    scheduleSaveLayoutStore(hass, store, true);
}

const KIND_ORDER = {
    floor: 0,
    area: 1,
    automation: 2,
    entity: 3,
};
function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36);
}
function buildFilteredGraph(baseData, { junkFilter = true, floorFilters = [], floorFilter = "All", } = {}) {
    const { nodesMap, edges, floors } = baseData;
    const hasNonAreaRel = new Set();
    for (const e of edges) {
        if (e.rel !== "area_member" && e.rel !== "floor_area") {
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
    const activeFloors = normalizeFloorFilters(Array.isArray(floorFilters) && floorFilters.length ? floorFilters : floorFilter);
    if (activeFloors.length > 0) {
        const activeFloorSet = new Set(activeFloors);
        const floorAreaIds = new Set();
        const floorKeep = new Set();
        for (const id of kept) {
            const n = nodesMap.get(id);
            if (n && n.kind === "floor" && ((n.floor && activeFloorSet.has(n.floor)) || activeFloorSet.has(n.name))) {
                floorKeep.add(id);
            }
            if (n && n.kind === "area" && n.floor && activeFloorSet.has(n.floor)) {
                floorAreaIds.add(n.rawId);
                floorKeep.add(id);
            }
        }
        for (const id of kept) {
            const n = nodesMap.get(id);
            if (n && n.kind === "entity" && n.areaId && floorAreaIds.has(n.areaId)) {
                floorKeep.add(id);
            }
        }
        for (const e of edges) {
            if (!kept.has(e.source) || !kept.has(e.target))
                continue;
            const ns = nodesMap.get(e.source);
            const nt = nodesMap.get(e.target);
            if (ns?.kind === "automation" && floorKeep.has(e.target))
                floorKeep.add(e.source);
            if (nt?.kind === "automation" && floorKeep.has(e.source))
                floorKeep.add(e.target);
        }
        for (const id of kept) {
            const n = nodesMap.get(id);
            if (n && n.kind === "automation" && n.areaId && floorAreaIds.has(n.areaId)) {
                floorKeep.add(id);
            }
        }
        for (const e of edges) {
            if (!kept.has(e.source) || !kept.has(e.target))
                continue;
            const ns = nodesMap.get(e.source);
            const nt = nodesMap.get(e.target);
            if (floorKeep.has(e.source) && nt?.kind === "entity" && !nt.areaId)
                floorKeep.add(e.target);
            if (floorKeep.has(e.target) && ns?.kind === "entity" && !ns.areaId)
                floorKeep.add(e.source);
        }
        kept = floorKeep;
    }
    const keptEdges = [];
    const adj = new Map();
    for (const e of edges) {
        if (kept.has(e.source) && kept.has(e.target)) {
            keptEdges.push({ source: e.source, target: e.target, rel: e.rel });
            if (!adj.has(e.source))
                adj.set(e.source, []);
            if (!adj.has(e.target))
                adj.set(e.target, []);
            adj.get(e.source).push({ id: e.target, rel: e.rel });
            adj.get(e.target).push({ id: e.source, rel: e.rel });
        }
    }
    // Always bundle entities that share the exact same (target, rel) signature
    const workingNodesMap = new Map();
    const sigGroups = new Map();
    for (const id of kept) {
        const conns = adj.get(id);
        if (!conns || conns.length === 0)
            continue;
        const base = nodesMap.get(id);
        if (!base || base.kind !== "entity")
            continue;
        const sig = conns
            .map((c) => `${c.id}|${c.rel}`)
            .sort()
            .join(";");
        const group = sigGroups.get(sig);
        if (group) {
            group.push(id);
        }
        else {
            sigGroups.set(sig, [id]);
        }
    }
    const bundledIds = new Set();
    const idRemap = new Map();
    for (const [sig, memberIds] of sigGroups.entries()) {
        if (memberIds.length < 2)
            continue;
        const members = memberIds
            .map((mid) => nodesMap.get(mid))
            .sort((a, b) => a.name.localeCompare(b.name));
        const bundleId = `bundle:${hashString(sig)}`;
        for (const mid of memberIds) {
            bundledIds.add(mid);
            idRemap.set(mid, bundleId);
        }
        const domains = [
            ...new Set(members.map((m) => m.domain).filter((d) => Boolean(d))),
        ];
        const areaNames = [
            ...new Set(members.map((m) => m.areaName).filter((a) => Boolean(a))),
        ];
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
            const node = nodesMap.get(id);
            if (node)
                workingNodesMap.set(id, node);
        }
    }
    const dedupEdges = new Map();
    for (const e of keptEdges) {
        const s = idRemap.get(e.source) || e.source;
        const t = idRemap.get(e.target) || e.target;
        if (s === t)
            continue;
        const key = s < t ? `${s}|${t}|${e.rel}` : `${t}|${s}|${e.rel}`;
        if (!dedupEdges.has(key)) {
            dedupEdges.set(key, { source: s, target: t, rel: e.rel });
        }
    }
    const workingEdges = [...dedupEdges.values()];
    const workingAdj = new Map();
    for (const e of workingEdges) {
        if (!workingAdj.has(e.source))
            workingAdj.set(e.source, []);
        if (!workingAdj.has(e.target))
            workingAdj.set(e.target, []);
        workingAdj.get(e.source).push({ id: e.target, rel: e.rel });
        workingAdj.get(e.target).push({ id: e.source, rel: e.rel });
    }
    const finalNodes = [];
    const finalIds = new Set();
    for (const [id, base] of workingNodesMap.entries()) {
        const conns = workingAdj.get(id);
        if (!conns || conns.length === 0)
            continue;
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
                .sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind] || a.name.localeCompare(b.name)),
        };
        finalNodes.push(node);
        finalIds.add(id);
    }
    const finalEdges = workingEdges.filter((e) => finalIds.has(e.source) && finalIds.has(e.target));
    const finalNodeById = new Map(finalNodes.map((n) => [n.id, n]));
    const finalNeighborMap = buildNeighborMap(finalNodes, finalEdges);
    for (const node of finalNodes) {
        node.viaAutomationConnections = computeViaAutomationConnections(node.id, finalNodeById, finalNeighborMap);
    }
    const counts = {
        floor: finalNodes.filter((n) => n.kind === "floor").length,
        area: finalNodes.filter((n) => n.kind === "area").length,
        entity: finalNodes.filter((n) => n.kind === "entity").length,
        automation: finalNodes.filter((n) => n.kind === "automation").length,
        edges: finalEdges.length,
    };
    return { nodes: finalNodes, edges: finalEdges, counts, floors };
}
function buildNeighborMap(nodes, edges) {
    const neighborMap = new Map();
    for (const n of nodes) {
        neighborMap.set(n.id, new Set([n.id]));
    }
    for (const e of edges) {
        const sid = typeof e.source === "object" ? e.source.id : e.source;
        const tid = typeof e.target === "object" ? e.target.id : e.target;
        neighborMap.get(sid)?.add(tid);
        neighborMap.get(tid)?.add(sid);
    }
    return neighborMap;
}
function computeHighlightSets(centerId, nodeById, neighborMap) {
    if (!centerId)
        return { hovNodes: null, hovAutos: null };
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
function computeViaAutomationConnections(centerId, nodeById, neighborMap) {
    const direct = neighborMap.get(centerId);
    if (!direct)
        return [];
    const adjacentAutos = [];
    for (const nid of direct) {
        if (nid === centerId)
            continue;
        const nb = nodeById.get(nid);
        if (nb && nb.kind === "automation") {
            adjacentAutos.push(nid);
        }
    }
    if (adjacentAutos.length === 0)
        return [];
    const viaMap = new Map();
    for (const autoId of adjacentAutos) {
        const autoName = nodeById.get(autoId)?.name || autoId;
        const autoNeighbors = neighborMap.get(autoId);
        if (!autoNeighbors)
            continue;
        for (const nid of autoNeighbors) {
            if (nid === centerId || direct.has(nid))
                continue;
            let viaSet = viaMap.get(nid);
            if (!viaSet) {
                viaSet = new Set();
                viaMap.set(nid, viaSet);
            }
            viaSet.add(autoName);
        }
    }
    const result = [];
    for (const [id, viaSet] of viaMap.entries()) {
        const other = nodeById.get(id);
        result.push({
            id,
            name: other?.name || id,
            kind: other?.kind || "entity",
            viaAutomations: [...viaSet].sort((a, b) => a.localeCompare(b)),
        });
    }
    result.sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind] || a.name.localeCompare(b.name));
    return result;
}
function isHighlightedEdge(hoveredId, sid, tid, hovAutos) {
    if (!hoveredId)
        return false;
    if (sid === hoveredId || tid === hoveredId)
        return true;
    return Boolean(hovAutos && (hovAutos.has(sid) || hovAutos.has(tid)));
}
function matchesNodeSearch(node, query) {
    const q = query.trim().toLowerCase();
    if (!q)
        return true;
    if (node.name.toLowerCase().includes(q))
        return true;
    if (node.rawId.toLowerCase().includes(q))
        return true;
    if (node.domain && node.domain.toLowerCase().includes(q))
        return true;
    if (node.isBundle &&
        node.bundleMembers?.some((m) => m.name.toLowerCase().includes(q) || m.rawId.toLowerCase().includes(q))) {
        return true;
    }
    return false;
}
function snapshotPositions(nodes) {
    const out = {};
    for (const n of nodes) {
        if (typeof n.x === "number" && Number.isFinite(n.x) && typeof n.y === "number" && Number.isFinite(n.y)) {
            out[n.id] = [Math.round(n.x * 10) / 10, Math.round(n.y * 10) / 10];
        }
    }
    return out;
}

function buildTooltipHtml(node, maxConns = 12, interactive = false) {
    const c = COLORS[node.kind] || COLORS.entity;
    const kindLabel = node.isBundle
        ? `${node.bundleCount}x Bundle`
        : node.kind.charAt(0).toUpperCase() + node.kind.slice(1);
    const props = [];
    if (node.isBundle) {
        props.push(["Entities", node.bundleCount ?? 0]);
        props.push(["Status", node.state ?? ""]);
        if (node.areaName)
            props.push(["Area", node.areaName]);
        if (node.bundleDomains?.length)
            props.push(["Domains", node.bundleDomains.join(", ")]);
    }
    else if (node.kind === "entity") {
        const stateVal = node.unit ? `${node.state ?? ""} ${node.unit}` : (node.state ?? "");
        props.push(["State", stateVal]);
        if (node.domain)
            props.push(["Domain", node.domain]);
        if (node.deviceClass)
            props.push(["Class", node.deviceClass]);
        if (node.areaName)
            props.push(["Area", node.areaName]);
        if (node.brightness)
            props.push(["Brightness", node.brightness]);
        if (node.temperature != null)
            props.push(["Temp", `${node.temperature}°`]);
        if (node.deviceName)
            props.push(["Device", node.deviceName]);
    }
    else if (node.kind === "floor") {
        const areaCount = node.connections.filter((x) => x.kind === "area").length;
        props.push(["Areas", areaCount]);
        props.push(["Total Links", node.degree]);
    }
    else if (node.kind === "area") {
        if (node.floor)
            props.push(["Floor", node.floor]);
        const entCount = node.connections.filter((x) => x.kind === "entity").length;
        const autoCount = node.connections.filter((x) => x.kind === "automation").length;
        props.push(["Entities", entCount]);
        props.push(["Automations", autoCount]);
        props.push(["Total Links", node.degree]);
    }
    else if (node.kind === "automation") {
        props.push(["State", node.state ?? ""]);
        props.push(["Triggered", relativeTime(node.lastTriggered)]);
        props.push(["Mode", node.mode ?? "single"]);
        if (node.areaName)
            props.push(["Area", node.areaName]);
    }
    const propsHtml = props
        .map(([k, v]) => `<div class="tt-prop"><span class="tt-k">${escapeHtml(k)}</span><span class="tt-v">${escapeHtml(v)}</span></div>`)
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
            const stText = m.unit ? `${m.state ?? ""} ${m.unit}` : (m.state ?? "");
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
    let viaAutoHtml = "";
    const viaConns = node.viaAutomationConnections || [];
    if (viaConns.length > 0) {
        const shownVia = viaConns.slice(0, maxConns);
        const extraVia = viaConns.length - shownVia.length;
        const viaRows = shownVia
            .map((conn) => {
            const cc = COLORS[conn.kind] || COLORS.entity;
            const cls = interactive ? "tt-conn tt-conn-btn" : "tt-conn";
            const dataAttr = interactive ? ` data-node-id="${escapeHtml(conn.id)}"` : "";
            const viaText = conn.viaAutomations.length ? `via ${conn.viaAutomations.join(", ")}` : "";
            return `<div class="${cls}"${dataAttr}>
          <span class="tt-dot" style="background:${cc.fill}"></span>
          <span class="tt-cname">${escapeHtml(conn.name)}</span>
          ${viaText ? `<span class="tt-crel tt-crel-via" title="${escapeHtml(viaText)}">${escapeHtml(viaText)}</span>` : ""}
        </div>`;
        })
            .join("");
        viaAutoHtml = `
      <div class="tt-sec-title" style="margin-top:8px">Connections via Automation (${viaConns.length})</div>
      <div class="tt-conns">${viaRows}${extraVia > 0 ? `<div class="tt-more">+${extraVia} more</div>` : ""}</div>
    `;
    }
    const iconData = getNodeIconData(node);
    const iconSvgHtml = `<svg viewBox="${escapeHtml(iconData.viewBox)}"><path d="${escapeHtml(iconData.path)}" fill="#fff"/>${iconData.secondaryPath
        ? `<path d="${escapeHtml(iconData.secondaryPath)}" fill="#fff" fill-opacity="0.5"/>`
        : ""}</svg>`;
    return `
    <div class="tt-head">
      <div class="tt-icon" style="background:${c.fill}">
        ${node.isBundle
        ? `<span style="color:#fff;font-weight:700;font-size:11px">${node.bundleCount}x</span>`
        : iconSvgHtml}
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
    ${viaAutoHtml}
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
  .tt-crel-via { max-width: 120px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #fbbf24; opacity: 0.85; }
  .tt-more { font-size: 11px; color: #94a3b8; padding: 2px 4px; font-style: italic; }
`;

function getEndpointId(endpoint) {
    return typeof endpoint === "object" ? endpoint.id : endpoint;
}
// Shared D3 force-graph renderer in canonical (0, 0)-centered coordinates so
// full-screen layouts map 1-to-1 onto the collapsed square card.
function mountForceGraph({ svgEl, tooltipEl, rawData, isFullscreen, savedPositions, initialKindFilters, onNodeClick, onPositionsSaved, }) {
    const nodes = rawData.nodes.map((n) => ({ ...n }));
    const edges = rawData.edges.map((e) => ({ ...e }));
    // Compute circle-packed child coordinates for bundled entity nodes before simulation & fitToView
    for (const n of nodes) {
        if (n.isBundle && Array.isArray(n.bundleMembers) && n.bundleMembers.length >= 2) {
            const count = n.bundleMembers.length;
            const miniR = count <= 4 ? 7.5 : count <= 9 ? 6.5 : count <= 16 ? 5.5 : 4.5;
            const padR = miniR + 1.1;
            const packed = siblings(n.bundleMembers.map((m) => ({
                member: m,
                cr: miniR,
                r: padR,
            })));
            const enc = enclose(packed);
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
            }
            else {
                newCount++;
            }
        }
        // Place brand-new nodes near the centroid of their already-positioned neighbors
        if (savedCount > 0 && newCount > 0) {
            const nodeById = new Map(nodes.map((n) => [n.id, n]));
            for (const n of nodes) {
                if (savedSet.has(n.id))
                    continue;
                let sx = 0;
                let sy = 0;
                let cnt = 0;
                for (const c of n.connections || []) {
                    const nb = nodeById.get(c.id);
                    if (nb && savedSet.has(nb.id) && nb.x != null && nb.y != null) {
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
    }
    else {
        newCount = nodes.length;
    }
    const svg = select(svgEl);
    svg.selectAll("*").remove();
    svg.attr("viewBox", `0 0 ${width} ${height}`);
    const g = svg.append("g").attr("class", "graph-root");
    const linkLayer = g.append("g").attr("class", "links");
    const nodeLayer = g.append("g").attr("class", "nodes");
    const linkSel = linkLayer
        .selectAll("line")
        .data(edges)
        .join("line")
        .attr("stroke", (d) => EDGE_COLORS[d.rel] || "rgba(148,163,184,0.22)")
        .attr("stroke-width", (d) => d.rel === "floor_area" ? (isFullscreen ? 2.0 : 1.5) : isFullscreen ? 1.15 : 0.9)
        .attr("stroke-dasharray", (d) => d.rel === "automation_area" || d.rel === "group_member" ? "3,3" : null);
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
        .attr("stroke-width", (d) => d.kind === "floor" ? 2.4 : d.kind === "area" ? 1.8 : d.active ? 1.4 : 0.9)
        .attr("stroke-opacity", (d) => (d.active ? 0.9 : 0.45));
    // Icon-only node circles (or circle-packed member circles for bundled entity nodes)
    const nonBundleNodes = nodeSel.filter((d) => !d.isBundle);
    const nodeIconPaths = nonBundleNodes
        .append("path")
        .attr("class", "node-icon-path")
        .attr("d", (d) => getNodeIconData(d).path)
        .attr("fill", "#ffffff")
        .attr("fill-opacity", (d) => (d.active ? 0.98 : 0.78))
        .attr("pointer-events", "none")
        .attr("transform", (d) => {
        const r = d.radius * scaleFactor;
        return buildIconTransform(r * 1.18, getNodeIconData(d).viewBox);
    });
    nonBundleNodes
        .filter((d) => Boolean(getNodeIconData(d).secondaryPath))
        .append("path")
        .attr("class", "node-icon-secondary")
        .attr("d", (d) => getNodeIconData(d).secondaryPath || "")
        .attr("fill", "#ffffff")
        .attr("fill-opacity", (d) => (d.active ? 0.49 : 0.39))
        .attr("pointer-events", "none")
        .attr("transform", (d) => {
        const r = d.radius * scaleFactor;
        return buildIconTransform(r * 1.18, getNodeIconData(d).viewBox);
    });
    const bundleGroups = nodeSel.filter((d) => Boolean(d.isBundle && Array.isArray(d._packedChildren)));
    const childSel = bundleGroups
        .selectAll("g.bundle-child")
        .data((d) => (d._packedChildren || []).map((c) => ({ ...c, parentBundle: d })))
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
    const neighborMap = buildNeighborMap(nodes, edges);
    let activeFilters = {
        floor: true,
        area: true,
        entity: true,
        automation: true,
        ...(initialKindFilters || {}),
    };
    let searchQuery = "";
    let hoveredId = null;
    let disposed = false;
    // Asynchronously resolve selected Home Assistant icons (e.g. floor & area icons)
    // via HA's <ha-icon> element and update the rendered SVG <path> in place.
    const iconsToResolve = new Set();
    for (const n of nodes) {
        if (!n.isBundle && n.icon && getCachedHaIcon(n.icon) === undefined) {
            iconsToResolve.add(n.icon);
        }
    }
    for (const iconName of iconsToResolve) {
        void resolveHaIcon(iconName).then((resolved) => {
            if (disposed || !resolved)
                return;
            nodeIconPaths
                .filter((d) => d.icon === iconName)
                .attr("d", resolved.path)
                .attr("transform", (d) => {
                const r = d.radius * scaleFactor;
                return buildIconTransform(r * 1.18, resolved.viewBox);
            });
            if (resolved.secondaryPath) {
                const secondaryPath = resolved.secondaryPath;
                nonBundleNodes
                    .filter((d) => d.icon === iconName)
                    .each(function (d) {
                    const gNode = select(this);
                    if (!gNode.select("path.node-icon-secondary").empty())
                        return;
                    const r = d.radius * scaleFactor;
                    gNode
                        .append("path")
                        .attr("class", "node-icon-secondary")
                        .attr("d", secondaryPath)
                        .attr("fill", "#ffffff")
                        .attr("fill-opacity", d.active ? 0.49 : 0.39)
                        .attr("pointer-events", "none")
                        .attr("transform", buildIconTransform(r * 1.18, resolved.viewBox));
                });
            }
            if (hoveredId && tooltipEl && tooltipEl.classList.contains("visible")) {
                const hoveredNode = nodeById.get(hoveredId);
                if (hoveredNode && hoveredNode.icon === iconName) {
                    tooltipEl.innerHTML = buildTooltipHtml(hoveredNode, isFullscreen ? 14 : 8, false);
                }
            }
        });
    }
    function applyVisibility() {
        const q = searchQuery.trim().toLowerCase();
        const visibleIds = new Set();
        for (const n of nodes) {
            if (!activeFilters[n.kind])
                continue;
            visibleIds.add(n.id);
        }
        const { hovNodes, hovAutos } = computeHighlightSets(hoveredId, nodeById, neighborMap);
        nodeSel
            .style("display", (d) => (visibleIds.has(d.id) ? null : "none"))
            .style("opacity", (d) => {
            if (hovNodes)
                return hovNodes.has(d.id) ? 1 : 0.12;
            if (q)
                return matchesNodeSearch(d, q) ? 1 : 0.12;
            return 1;
        });
        linkSel
            .style("display", (d) => {
            const sid = getEndpointId(d.source);
            const tid = getEndpointId(d.target);
            return visibleIds.has(sid) && visibleIds.has(tid) ? null : "none";
        })
            .style("stroke-opacity", (d) => {
            const sid = getEndpointId(d.source);
            const tid = getEndpointId(d.target);
            if (hoveredId) {
                return isHighlightedEdge(hoveredId, sid, tid, hovAutos) ? 0.95 : 0.04;
            }
            if (q)
                return 0.1;
            return 1;
        })
            .attr("stroke-width", (d) => {
            const sid = getEndpointId(d.source);
            const tid = getEndpointId(d.target);
            if (hoveredId && isHighlightedEdge(hoveredId, sid, tid, hovAutos)) {
                return d.rel === "floor_area"
                    ? isFullscreen
                        ? 2.8
                        : 2.0
                    : isFullscreen
                        ? 2.2
                        : 1.6;
            }
            return d.rel === "floor_area" ? (isFullscreen ? 2.0 : 1.5) : isFullscreen ? 1.15 : 0.9;
        });
    }
    function positionTooltip(evt) {
        if (!tooltipEl || isFullscreen)
            return;
        const pad = 14;
        const tw = tooltipEl.offsetWidth || 290;
        const th = tooltipEl.offsetHeight || 260;
        let x = evt.clientX + pad;
        let y = evt.clientY + pad;
        if (x + tw > window.innerWidth - 10)
            x = evt.clientX - tw - pad;
        if (y + th > window.innerHeight - 10)
            y = window.innerHeight - th - 10;
        if (x < 10)
            x = 10;
        if (y < 10)
            y = 10;
        tooltipEl.style.left = `${x}px`;
        tooltipEl.style.top = `${y}px`;
    }
    function showNodeTooltip(evt, targetNode) {
        if (!tooltipEl)
            return;
        tooltipEl.innerHTML = buildTooltipHtml(targetNode, isFullscreen ? 14 : 8, false);
        tooltipEl.classList.add("visible");
        positionTooltip(evt);
    }
    function makeChildViewNode(c) {
        return {
            ...c.member,
            connections: c.parentBundle.connections,
            viaAutomationConnections: c.parentBundle.viaAutomationConnections,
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
        if (tooltipEl)
            tooltipEl.classList.remove("visible");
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
    // Canonical (0, 0)-centered force simulation with strong floor gravitational anchors
    const sim = simulation(nodes)
        .force("link", link(edges)
        .id((d) => d.id)
        .distance((d) => (d.rel === "floor_area" ? 72 : d.rel === "area_member" ? 54 : 95))
        .strength((d) => (d.rel === "floor_area" ? 0.92 : d.rel === "area_member" ? 0.55 : 0.18)))
        .force("charge", manyBody()
        .strength((d) => (d.kind === "floor" ? -520 : d.kind === "area" ? -220 : -75))
        .distanceMax(600))
        .force("x", x(0).strength((d) => d.kind === "floor" ? 0.22 : d.kind === "area" ? 0.06 : 0.04))
        .force("y", y(0).strength((d) => d.kind === "floor" ? 0.22 : d.kind === "area" ? 0.06 : 0.04))
        .force("collide", collide()
        .radius((d) => d.radius + (d.kind === "floor" ? 10 : 5))
        .iterations(2));
    sim.stop();
    if (savedCount === 0) {
        for (let i = 0; i < 120; i++)
            sim.tick();
    }
    else if (newCount > 0) {
        sim.alpha(0.32);
        for (let i = 0; i < 45; i++)
            sim.tick();
        if (onPositionsSaved)
            onPositionsSaved(snapshotPositions(nodes), false);
    }
    function renderPositions() {
        linkSel
            .attr("x1", (d) => (typeof d.source === "object" ? d.source.x ?? 0 : 0))
            .attr("y1", (d) => (typeof d.source === "object" ? d.source.y ?? 0 : 0))
            .attr("x2", (d) => (typeof d.target === "object" ? d.target.x ?? 0 : 0))
            .attr("y2", (d) => (typeof d.target === "object" ? d.target.y ?? 0 : 0));
        nodeSel.attr("transform", (d) => `translate(${d.x ?? 0},${d.y ?? 0})`);
    }
    renderPositions();
    applyVisibility();
    sim.on("tick", renderPositions);
    const zoomBehavior = zoom()
        .scaleExtent([0.12, 6])
        .on("zoom", (evt) => g.attr("transform", evt.transform.toString()));
    let saveAfterDragTimer = null;
    if (isFullscreen) {
        svg.call(zoomBehavior);
        const dragBehavior = drag()
            .on("start", (evt, d) => {
            if (!evt.active)
                sim.alphaTarget(0.22).restart();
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
            if (!evt.active)
                sim.alphaTarget(0);
            if (saveAfterDragTimer)
                clearTimeout(saveAfterDragTimer);
            saveAfterDragTimer = setTimeout(() => {
                saveAfterDragTimer = null;
                sim.stop();
                if (onPositionsSaved)
                    onPositionsSaved(snapshotPositions(nodes), false);
            }, 450);
        });
        nodeSel.call(dragBehavior);
    }
    function fitToView(animate = false) {
        if (!nodes.length)
            return;
        let minX = Infinity;
        let maxX = -Infinity;
        let minY = Infinity;
        let maxY = -Infinity;
        for (const n of nodes) {
            if (!activeFilters[n.kind])
                continue;
            if (n.x == null || n.y == null)
                continue;
            const r = n.radius || 12;
            if (n.x - r < minX)
                minX = n.x - r;
            if (n.x + r > maxX)
                maxX = n.x + r;
            if (n.y - r < minY)
                minY = n.y - r;
            if (n.y + r > maxY)
                maxY = n.y + r;
        }
        if (!Number.isFinite(minX))
            return;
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
        const t = identity.translate(tx, ty).scale(scale);
        if (isFullscreen) {
            if (animate)
                svg.transition().duration(420).call(zoomBehavior.transform, t);
            else
                svg.call(zoomBehavior.transform, t);
        }
        else {
            g.attr("transform", t.toString());
        }
    }
    fitToView(false);
    // Keep viewBox & framing synced with actual rendered container size
    let resizeObs = null;
    if (typeof ResizeObserver !== "undefined") {
        resizeObs = new ResizeObserver((entries) => {
            const cr = entries[0]?.contentRect;
            if (!cr || cr.width < 50 || cr.height < 50)
                return;
            const nw = Math.round(cr.width);
            const nh = Math.round(cr.height);
            if (Math.abs(nw - width) > 2 || Math.abs(nh - height) > 2) {
                width = nw;
                height = nh;
                svg.attr("viewBox", `0 0 ${width} ${height}`);
                fitToView(false);
            }
        });
        resizeObs.observe(svgEl);
    }
    function focusNode(nodeId) {
        const target = nodes.find((n) => n.id === nodeId);
        if (!target || !isFullscreen || target.x == null || target.y == null)
            return;
        const scale = 2.0;
        const tx = width / 2 - target.x * scale;
        const ty = height / 2 - target.y * scale;
        svg
            .transition()
            .duration(450)
            .call(zoomBehavior.transform, identity.translate(tx, ty).scale(scale));
        hoveredId = target.id;
        applyVisibility();
    }
    return {
        stop: () => {
            disposed = true;
            if (saveAfterDragTimer) {
                clearTimeout(saveAfterDragTimer);
                saveAfterDragTimer = null;
            }
            sim.stop();
            if (resizeObs)
                resizeObs.disconnect();
        },
        fit: () => fitToView(true),
        getPositions: () => snapshotPositions(nodes),
        setFilters: (f) => {
            activeFilters = { ...activeFilters, ...f };
            applyVisibility();
            if (!isFullscreen)
                fitToView(false);
        },
        setSearch: (q) => {
            searchQuery = q;
            applyVisibility();
        },
        focusNode,
        findFirstMatch: (q) => {
            const s = q.trim();
            if (!s)
                return null;
            return nodes.find((n) => activeFilters[n.kind] && matchesNodeSearch(n, s)) || null;
        },
    };
}

// Mirrors Helpmeeters/area-card classification for primary vs secondary device entities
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
const SECONDARY_TELEMETRY_CLASSES = new Set([
    "power",
    "energy",
    "voltage",
    "current",
    "power_factor",
    "frequency",
    "timestamp",
    "duration",
    "data_rate",
    "data_size",
    "signal_strength",
    "distance",
]);
function isKioskSatelliteDevice(dev) {
    return /kiosk[\s_-]*satellite/i.test(dev?.manufacturer || "");
}
function isPrimaryDeviceEntity(eid, domain, deviceClass, reg, _dev, satelliteDevices) {
    if (reg?.entity_category === "diagnostic" || reg?.entity_category === "config")
        return false;
    if (reg?.platform === "bermuda")
        return false;
    if (eid.includes("led_control") || /^switch\..*_led$/.test(eid))
        return false;
    if (reg?.device_id && satelliteDevices.has(reg.device_id)) {
        return domain === "assist_satellite";
    }
    if (PRIMARY_DEVICE_DOMAINS.has(domain))
        return true;
    if (domain === "binary_sensor") {
        if (deviceClass && (OCCUPANCY_CLASSES.has(deviceClass) || OPENING_CLASSES.has(deviceClass))) {
            return true;
        }
        return false;
    }
    if (domain === "sensor") {
        if (deviceClass && DIRECT_CLIMATE_CLASSES.has(deviceClass) && !TROUBLE_RE.test(eid)) {
            return true;
        }
        return false;
    }
    return false;
}
function isSecondaryJunkEntity(eid, domain, deviceClass, reg, dev, satelliteDevices, devicesWithPrimary) {
    if (reg?.entity_category === "diagnostic" || reg?.entity_category === "config")
        return true;
    if (reg?.platform === "bermuda")
        return true;
    if (eid.includes("led_control") || /^switch\..*_led$/.test(eid))
        return true;
    if (TROUBLE_RE.test(eid))
        return true;
    if (reg?.device_id && satelliteDevices.has(reg.device_id) && domain !== "assist_satellite") {
        return true;
    }
    if (JUNK_AUX_DOMAINS.has(domain))
        return true;
    if (domain === "sensor" || domain === "binary_sensor") {
        if (deviceClass === "battery")
            return true;
        if (isPrimaryDeviceEntity(eid, domain, deviceClass, reg, dev, satelliteDevices))
            return false;
        if (reg?.device_id && devicesWithPrimary.has(reg.device_id))
            return true;
        if (reg?.device_id && SECONDARY_TELEMETRY_CLASSES.has(deviceClass || "")) {
            return true;
        }
        if (reg?.device_id)
            return true;
    }
    return false;
}

const CACHE_TTL_MS = 60_000;
const ACTIVE_STATES = new Set([
    "on",
    "playing",
    "open",
    "home",
    "active",
    "unlocked",
    "heat",
    "cool",
]);
let cachedBaseGraph = null;
async function fetchBaseGraphData(hass, forceRefresh = false) {
    if (!forceRefresh && cachedBaseGraph && Date.now() - cachedBaseGraph.ts < CACHE_TTL_MS) {
        return cachedBaseGraph.data;
    }
    if (!hass.callWS) {
        throw new Error("Home Assistant WebSocket connection unavailable");
    }
    const [areas, devices, entities, floors] = await Promise.all([
        hass.callWS({ type: "config/area_registry/list" }),
        hass.callWS({ type: "config/device_registry/list" }),
        hass.callWS({ type: "config/entity_registry/list" }),
        hass
            .callWS({ type: "config/floor_registry/list" })
            .catch(() => []),
    ]);
    const floorMap = new Map();
    const floorNames = [];
    for (const f of floors || []) {
        if (f.name) {
            floorMap.set(f.floor_id, f.name);
            floorNames.push(f.name);
        }
    }
    const areaMap = new Map((areas || []).map((a) => [a.area_id, a]));
    const deviceMap = new Map((devices || []).map((d) => [d.id, d]));
    const entRegMap = new Map((entities || []).map((e) => [e.entity_id, e]));
    const states = hass.states || {};
    const satelliteDevices = new Set();
    for (const e of entities || []) {
        if (!e.device_id)
            continue;
        const dom = e.entity_id.split(".")[0];
        if (dom === "assist_satellite" || isKioskSatelliteDevice(deviceMap.get(e.device_id))) {
            satelliteDevices.add(e.device_id);
        }
    }
    const devicesWithPrimary = new Set();
    for (const [eid, st] of Object.entries(states)) {
        if (eid.startsWith("automation."))
            continue;
        const reg = entRegMap.get(eid);
        if (!reg?.device_id || reg.disabled_by || reg.hidden_by)
            continue;
        const dom = eid.split(".")[0];
        const dc = (typeof st.attributes?.device_class === "string" ? st.attributes.device_class : null) ||
            reg.original_device_class ||
            null;
        if (isPrimaryDeviceEntity(eid, dom, dc, reg, deviceMap.get(reg.device_id), satelliteDevices)) {
            devicesWithPrimary.add(reg.device_id);
        }
    }
    const autoIds = Object.keys(states).filter((eid) => eid.startsWith("automation."));
    const autoRelated = new Map();
    const BATCH = 25;
    for (let i = 0; i < autoIds.length; i += BATCH) {
        const chunk = autoIds.slice(i, i + BATCH);
        const results = await Promise.all(chunk.map((eid) => hass
            .callWS({
            type: "search/related",
            item_type: "automation",
            item_id: eid,
        })
            .catch(() => ({}))));
        chunk.forEach((eid, idx) => autoRelated.set(eid, results[idx] || {}));
    }
    const autoReferencedEntities = new Set();
    for (const rel of autoRelated.values()) {
        for (const eid of rel.entity || [])
            autoReferencedEntities.add(eid);
    }
    const nodesMap = new Map();
    const edgeMap = new Map();
    function addEdge(source, target, rel) {
        if (!source || !target || source === target)
            return;
        if (!nodesMap.has(source) || !nodesMap.has(target))
            return;
        const key = source < target ? `${source}|${target}|${rel}` : `${target}|${source}|${rel}`;
        if (!edgeMap.has(key)) {
            edgeMap.set(key, { source, target, rel });
        }
    }
    for (const f of floors || []) {
        const id = `floor:${f.floor_id}`;
        const name = f.name || f.floor_id;
        const icon = normalizeHaIcon(f.icon);
        nodesMap.set(id, {
            id,
            rawId: f.floor_id,
            kind: "floor",
            name,
            icon,
            iconPath: ICONS.floor,
            mdiIcon: icon || "mdi:layers",
            floorId: f.floor_id,
            floor: name,
            radius: 22,
            active: true,
            isSecondaryJunk: false,
        });
    }
    for (const a of areas || []) {
        const id = `area:${a.area_id}`;
        const icon = normalizeHaIcon(a.icon);
        nodesMap.set(id, {
            id,
            rawId: a.area_id,
            kind: "area",
            name: a.name || a.area_id,
            icon,
            iconPath: pickAreaIcon(icon),
            mdiIcon: icon || "mdi:home-outline",
            floorId: a.floor_id || null,
            floor: a.floor_id ? floorMap.get(a.floor_id) || a.floor_id : null,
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
        const friendlyName = typeof attrs.friendly_name === "string" ? attrs.friendly_name : null;
        const mode = typeof attrs.mode === "string" ? attrs.mode : "single";
        const lastTriggered = typeof attrs.last_triggered === "string" ? attrs.last_triggered : null;
        nodesMap.set(eid, {
            id: eid,
            rawId: eid,
            kind: "automation",
            domain: "automation",
            name: friendlyName || reg?.name || eid,
            iconPath: ICONS.automation,
            state: st.state,
            mode,
            lastTriggered,
            areaId,
            areaName: areaObj?.name || null,
            floor: areaObj?.floor_id ? floorMap.get(areaObj.floor_id) || areaObj.floor_id : null,
            radius: 13,
            active: st.state === "on",
            isSecondaryJunk: false,
        });
    }
    for (const [eid, st] of Object.entries(states)) {
        if (eid.startsWith("automation."))
            continue;
        const reg = entRegMap.get(eid);
        const isReferencedByAuto = autoReferencedEntities.has(eid);
        if (!isReferencedByAuto) {
            if (reg?.disabled_by || reg?.hidden_by)
                continue;
            if (reg?.entity_category === "config" || reg?.entity_category === "diagnostic")
                continue;
        }
        const domain = eid.split(".")[0];
        const attrs = st.attributes || {};
        const deviceClass = (typeof attrs.device_class === "string" ? attrs.device_class : null) ||
            reg?.original_device_class ||
            null;
        const dev = reg?.device_id ? deviceMap.get(reg.device_id) : null;
        const areaId = reg?.area_id || dev?.area_id || null;
        const areaObj = areaId ? areaMap.get(areaId) : null;
        const isActive = ACTIVE_STATES.has(String(st.state).toLowerCase());
        const junk = isSecondaryJunkEntity(eid, domain, deviceClass, reg, dev, satelliteDevices, devicesWithPrimary);
        const friendlyName = typeof attrs.friendly_name === "string" ? attrs.friendly_name : null;
        const unit = typeof attrs.unit_of_measurement === "string" ? attrs.unit_of_measurement : null;
        const brightness = typeof attrs.brightness === "number" ? `${Math.round((attrs.brightness / 255) * 100)}%` : null;
        const temperature = typeof attrs.current_temperature === "number" || typeof attrs.current_temperature === "string"
            ? attrs.current_temperature
            : null;
        nodesMap.set(eid, {
            id: eid,
            rawId: eid,
            kind: "entity",
            domain,
            deviceClass,
            name: friendlyName || reg?.name || reg?.original_name || eid,
            iconPath: pickEntityIcon(domain, deviceClass),
            state: st.state,
            unit,
            areaId,
            areaName: areaObj?.name || null,
            floor: areaObj?.floor_id ? floorMap.get(areaObj.floor_id) || areaObj.floor_id : null,
            deviceId: reg?.device_id || null,
            deviceName: dev?.name_by_user || dev?.name || null,
            brightness,
            temperature,
            radius: 10.5,
            active: isActive,
            isSecondaryJunk: junk,
        });
    }
    for (const node of nodesMap.values()) {
        if (node.kind === "area" && node.floorId && nodesMap.has(`floor:${node.floorId}`)) {
            addEdge(node.id, `floor:${node.floorId}`, "floor_area");
        }
        if (node.kind === "entity" && node.areaId && areaMap.has(node.areaId)) {
            addEdge(node.id, `area:${node.areaId}`, "area_member");
        }
        if (node.kind === "automation" && node.areaId && areaMap.has(node.areaId)) {
            addEdge(node.id, `area:${node.areaId}`, "automation_area");
        }
    }
    for (const [aid, rel] of autoRelated.entries()) {
        for (const targetEid of rel.entity || []) {
            if (targetEid === aid)
                continue;
            if (targetEid.startsWith("automation.")) {
                addEdge(aid, targetEid, "automation_automation");
            }
            else {
                addEdge(aid, targetEid, "automation_entity");
            }
        }
        for (const targetAuto of rel.automation || []) {
            if (targetAuto !== aid)
                addEdge(aid, targetAuto, "automation_automation");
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
    cachedBaseGraph = { ts: Date.now(), data: baseData };
    return baseData;
}

const MODAL_TAG = "entity-graph-fullscreen";
class EntityGraphFullscreen extends HTMLElement {
    constructor() {
        super();
        this._controller = null;
        this._hass = null;
        this._baseData = null;
        this._layoutStore = null;
        this._data = null;
        this._title = "Entity Graph";
        this._onSyncCollapsed = null;
        this._kindFilters = { floor: true, area: true, entity: true, automation: true };
        this._junkFilter = true;
        this._floorFilters = [];
        this._floorOptions = [];
        this._floorMenuOpen = false;
        this._pinnedNodeId = null;
        this.attachShadow({ mode: "open" });
        this._onKeyDown = (e) => {
            if (e.key === "Escape") {
                if (this._floorMenuOpen) {
                    this._setFloorMenuOpen(false);
                }
                else {
                    this.close();
                }
            }
        };
    }
    open(hass, baseData, layoutStore, { title, filterDefaults, onSyncCollapsed } = {}) {
        this._hass = hass;
        this._baseData = baseData;
        this._layoutStore = layoutStore;
        this._title = title || "Entity Graph";
        this._onSyncCollapsed = onSyncCollapsed || null;
        const persisted = getPersistedFilters(layoutStore, filterDefaults);
        this._kindFilters = { ...persisted.kindFilters };
        this._junkFilter = persisted.junkFilter;
        this._floorFilters = persisted.floorFilters;
        this._floorOptions = (baseData.floors || []).filter((o) => o && o !== "All");
        this._floorMenuOpen = false;
        this._data = buildFilteredGraph(baseData, {
            junkFilter: this._junkFilter,
            floorFilters: this._floorFilters,
        });
        this._render();
        document.addEventListener("keydown", this._onKeyDown);
        document.body.style.overflow = "hidden";
        this._mountGraph(this._data);
    }
    close() {
        document.removeEventListener("keydown", this._onKeyDown);
        document.body.style.overflow = "";
        if (this._controller) {
            const pos = this._controller.getPositions();
            if (pos && Object.keys(pos).length > 0 && this._layoutStore) {
                setFloorPositions(this._hass, this._layoutStore, getFloorLayoutKey(this._floorFilters), pos, true);
            }
            this._controller.stop();
            this._controller = null;
        }
        if (this._onSyncCollapsed) {
            this._onSyncCollapsed(this._currentFilters());
        }
        if (this.parentNode)
            this.parentNode.removeChild(this);
    }
    _currentFilters() {
        return {
            junkFilter: this._junkFilter,
            floorFilters: this._floorFilters,
            kindFilters: { ...this._kindFilters },
        };
    }
    _updateStats() {
        const c = this._data?.counts || { floor: 0, area: 0, entity: 0, automation: 0, edges: 0 };
        const el = this.shadowRoot?.getElementById("stats");
        if (el) {
            el.textContent = `${c.floor} floors · ${c.area} areas · ${c.entity} entities · ${c.automation} automations · ${c.edges} links`;
        }
    }
    _setFloorMenuOpen(open) {
        this._floorMenuOpen = open;
        const menu = this.shadowRoot?.getElementById("floor-menu");
        const btn = this.shadowRoot?.getElementById("floor-btn");
        if (menu)
            menu.classList.toggle("open", open);
        if (btn)
            btn.setAttribute("aria-expanded", open ? "true" : "false");
    }
    _renderFloorMenuItems() {
        const menu = this.shadowRoot?.getElementById("floor-menu");
        if (!menu)
            return;
        const selectedSet = new Set(normalizeFloorFilters(this._floorFilters));
        const allChecked = selectedSet.size === 0 ? " checked" : "";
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
        menu.innerHTML = `
      <button type="button" class="floor-opt${allChecked}" data-floor="__ALL__">
        <span class="chk">✓</span>
        <span class="opt-label">All Floors</span>
      </button>
      <div class="floor-divider"></div>
      ${floorItemsHtml}
    `;
    }
    _updateFloorDropdownUI() {
        const btn = this.shadowRoot?.getElementById("floor-btn");
        const labelEl = this.shadowRoot?.getElementById("floor-btn-label");
        const menu = this.shadowRoot?.getElementById("floor-menu");
        const norm = normalizeFloorFilters(this._floorFilters);
        const selectedSet = new Set(norm);
        if (labelEl)
            labelEl.textContent = formatFloorLabel(norm);
        if (btn) {
            btn.classList.toggle("active-filter", norm.length > 0);
            btn.title = norm.length ? `Floors: ${norm.join(", ")}` : "Filter by floor";
        }
        if (menu) {
            menu.querySelectorAll(".floor-opt").forEach((el) => {
                const val = el.getAttribute("data-floor") || "";
                const isChecked = val === "__ALL__" ? norm.length === 0 : selectedSet.has(val);
                el.classList.toggle("checked", isChecked);
            });
        }
    }
    _applyFiltersAndRemount() {
        if (!this._baseData)
            return;
        this._hidePinned();
        this._data = buildFilteredGraph(this._baseData, {
            junkFilter: this._junkFilter,
            floorFilters: this._floorFilters,
        });
        this._updateStats();
        this._mountGraph(this._data);
        if (this._onSyncCollapsed) {
            const sync = this._onSyncCollapsed;
            const snapshot = this._currentFilters();
            setTimeout(() => sync(snapshot), 60);
        }
    }
    _render() {
        if (!this.shadowRoot)
            return;
        const c = this._data?.counts || { floor: 0, area: 0, entity: 0, automation: 0, edges: 0 };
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
            <span class="title">${escapeHtml(this._title)}</span>
            <span class="stats" id="stats">${c.floor} floors · ${c.area} areas · ${c.entity} entities · ${c.automation} automations · ${c.edges} links</span>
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
          </div>
          <div class="bar-group">
            <input class="search" id="search" type="text" placeholder="Search…" />
          </div>
          <div class="bar-group">
            <button class="pill ${this._kindFilters.floor ? "" : "off"}" data-kind="floor"><span class="dot" style="background:${COLORS.floor.fill}"></span>Floors</button>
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
          <span class="leg-item"><span class="dot" style="background:${COLORS.floor.fill}"></span>Floor</span>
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
        root.getElementById("btn-close")?.addEventListener("click", () => this.close());
        root.getElementById("btn-fit")?.addEventListener("click", () => this._controller?.fit());
        root.getElementById("btn-reset")?.addEventListener("click", () => {
            if (!this._layoutStore || !this._data)
                return;
            const floorKey = getFloorLayoutKey(this._floorFilters);
            setFloorPositions(this._hass, this._layoutStore, floorKey, null, true);
            this._mountGraph(this._data);
            const freshPos = this._controller?.getPositions();
            if (freshPos)
                setFloorPositions(this._hass, this._layoutStore, floorKey, freshPos, true);
            if (this._onSyncCollapsed) {
                this._onSyncCollapsed(this._currentFilters());
            }
        });
        const floorDropdown = root.getElementById("floor-dropdown");
        const floorBtn = root.getElementById("floor-btn");
        const floorMenu = root.getElementById("floor-menu");
        floorBtn?.addEventListener("click", (e) => {
            e.stopPropagation();
            this._setFloorMenuOpen(!this._floorMenuOpen);
        });
        floorMenu?.addEventListener("click", (e) => {
            const target = e.target;
            const optBtn = target?.closest(".floor-opt");
            if (!optBtn)
                return;
            e.stopPropagation();
            const val = optBtn.getAttribute("data-floor") || "";
            if (this._controller && this._layoutStore) {
                const prevPos = this._controller.getPositions();
                if (prevPos && Object.keys(prevPos).length) {
                    setFloorPositions(this._hass, this._layoutStore, getFloorLayoutKey(this._floorFilters), prevPos, false);
                }
            }
            if (val === "__ALL__") {
                this._floorFilters = [];
            }
            else {
                const set = new Set(normalizeFloorFilters(this._floorFilters));
                if (set.has(val)) {
                    set.delete(val);
                }
                else {
                    set.add(val);
                }
                this._floorFilters = normalizeFloorFilters([...set]);
            }
            this._updateFloorDropdownUI();
            if (this._layoutStore) {
                setPersistedFloorFilters(this._hass, this._layoutStore, this._floorFilters);
            }
            this._applyFiltersAndRemount();
        });
        root.querySelector(".overlay")?.addEventListener("click", (e) => {
            const target = e.target;
            if (this._floorMenuOpen && floorDropdown && target && !floorDropdown.contains(target)) {
                this._setFloorMenuOpen(false);
            }
        });
        const junkBtn = root.getElementById("btn-junk");
        junkBtn?.addEventListener("click", () => {
            this._junkFilter = !this._junkFilter;
            junkBtn.classList.toggle("active-filter", this._junkFilter);
            junkBtn.classList.toggle("off", !this._junkFilter);
            if (this._layoutStore) {
                setPersistedJunkFilter(this._hass, this._layoutStore, this._junkFilter);
            }
            this._applyFiltersAndRemount();
        });
        root.getElementById("btn-refresh")?.addEventListener("click", async () => {
            if (!this._hass)
                return;
            const statsEl = root.getElementById("stats");
            if (statsEl)
                statsEl.textContent = "Refreshing…";
            this._baseData = await fetchBaseGraphData(this._hass, true);
            this._floorOptions = (this._baseData.floors || []).filter((o) => o && o !== "All");
            this._renderFloorMenuItems();
            this._updateFloorDropdownUI();
            this._applyFiltersAndRemount();
        });
        const searchEl = root.getElementById("search");
        searchEl?.addEventListener("input", () => {
            this._controller?.setSearch(searchEl.value);
        });
        searchEl?.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                const hit = this._controller?.findFirstMatch(searchEl.value);
                if (hit) {
                    this._controller?.focusNode(hit.id);
                    this._showPinned(hit);
                }
            }
        });
        root.querySelectorAll(".pill[data-kind]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const k = btn.getAttribute("data-kind");
                if (!k)
                    return;
                this._kindFilters[k] = !this._kindFilters[k];
                btn.classList.toggle("off", !this._kindFilters[k]);
                if (this._layoutStore) {
                    setPersistedKindFilters(this._hass, this._layoutStore, this._kindFilters);
                }
                this._controller?.setFilters(this._kindFilters);
                if (this._onSyncCollapsed) {
                    this._onSyncCollapsed(this._currentFilters());
                }
            });
        });
        root.getElementById("svg")?.addEventListener("click", () => this._hidePinned());
    }
    _showPinned(node) {
        const el = this.shadowRoot?.getElementById("pinned");
        if (!el)
            return;
        this._pinnedNodeId = node.id;
        el.innerHTML = `
      <div class="pinned-bar"><span>Selected Node</span><button class="pinned-close" id="p-close">✕</button></div>
      ${buildTooltipHtml(node, 100, true)}
    `;
        el.classList.add("open");
        el.querySelector("#p-close")?.addEventListener("click", () => this._hidePinned());
        el.querySelectorAll(".tt-conn-btn").forEach((item) => {
            item.addEventListener("click", () => {
                const targetId = item.getAttribute("data-node-id");
                if (!targetId)
                    return;
                const targetNode = this._data?.nodes.find((n) => n.id === targetId);
                if (targetNode) {
                    this._controller?.focusNode(targetId);
                    this._showPinned(targetNode);
                }
            });
        });
        if (node.icon && getCachedHaIcon(node.icon) === undefined) {
            void resolveHaIcon(node.icon).then((resolved) => {
                if (resolved && this._pinnedNodeId === node.id) {
                    this._showPinned(node);
                }
            });
        }
    }
    _hidePinned() {
        this._pinnedNodeId = null;
        const el = this.shadowRoot?.getElementById("pinned");
        if (el)
            el.classList.remove("open");
    }
    _mountGraph(data) {
        if (this._controller) {
            this._controller.stop();
            this._controller = null;
        }
        const svgEl = this.shadowRoot?.getElementById("svg");
        if (!svgEl)
            return;
        const tooltipEl = this.shadowRoot?.getElementById("tooltip") ?? null;
        const floorKey = getFloorLayoutKey(this._floorFilters);
        const savedPositions = getFloorPositions(this._layoutStore, floorKey);
        this._controller = mountForceGraph({
            svgEl,
            tooltipEl,
            rawData: data,
            isFullscreen: true,
            savedPositions,
            initialKindFilters: this._kindFilters,
            onNodeClick: (node) => this._showPinned(node),
            onPositionsSaved: (positions, immediate) => {
                if (this._layoutStore) {
                    setFloorPositions(this._hass, this._layoutStore, floorKey, positions, immediate);
                }
                if (this._onSyncCollapsed) {
                    this._onSyncCollapsed(this._currentFilters());
                }
            },
        });
        const searchEl = this.shadowRoot?.getElementById("search");
        if (searchEl?.value)
            this._controller.setSearch(searchEl.value);
    }
}
function registerEntityGraphModal() {
    if (!customElements.get(MODAL_TAG)) {
        customElements.define(MODAL_TAG, EntityGraphFullscreen);
    }
}

const CARD_TAG = "entity-graph-card";
class EntityGraphCard extends HTMLElement {
    constructor() {
        super();
        this._config = {};
        this._hass = null;
        this._initialized = false;
        this._loading = false;
        this._baseData = null;
        this._layoutStore = null;
        this._data = null;
        this._controller = null;
        this._lastFilterKey = null;
        this.attachShadow({ mode: "open" });
    }
    static getStubConfig() {
        return { title: "Entity Graph" };
    }
    static getConfigElement() {
        registerEntityGraphEditor();
        return document.createElement(EDITOR_TAG);
    }
    setConfig(config) {
        this._config = { ...(config || {}) };
        this._renderShell();
        if (this._initialized && this._baseData) {
            const filters = getPersistedFilters(this._layoutStore, this._filterDefaults());
            this._renderFilteredMini(filters);
        }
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
        if (!hass)
            return;
        if (!this._initialized && !this._loading) {
            void this._loadAndRender();
            return;
        }
        if (this._initialized && this._baseData) {
            const f = getPersistedFilters(this._layoutStore, this._filterDefaults());
            const key = `${f.junkFilter}|${getFloorLayoutKey(f.floorFilters)}|${f.kindFilters.floor},${f.kindFilters.area},${f.kindFilters.entity},${f.kindFilters.automation}`;
            if (key !== this._lastFilterKey) {
                this._renderFilteredMini(f);
            }
        }
    }
    get hass() {
        return this._hass;
    }
    disconnectedCallback() {
        if (this._controller) {
            this._controller.stop();
            this._controller = null;
        }
    }
    _filterDefaults() {
        return {
            junkFilterDefault: typeof this._config.junk_filter_default === "boolean"
                ? this._config.junk_filter_default
                : true,
        };
    }
    _renderShell() {
        if (!this.shadowRoot)
            return;
        const title = this._config.title || "Entity Graph";
        if (this._controller) {
            this._controller.stop();
            this._controller = null;
        }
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
          <div class="loading" id="loading" style="${this._initialized ? "display:none" : ""}">Building graph…</div>
          <div class="footer">
            <span class="counts" id="counts">Loading…</span>
            <span style="display:inline-flex;align-items:center;gap:6px">
              <span class="filter-tag" id="junk-tag">Clean</span>
            </span>
          </div>
        </div>
        <div class="tooltip" id="tooltip"></div>
      </ha-card>
    `;
        this.shadowRoot.getElementById("card")?.addEventListener("click", () => {
            if (this._baseData && this._hass)
                this._openFullscreen();
        });
    }
    _renderFilteredMini(filters) {
        if (!this._baseData || !this.shadowRoot)
            return;
        const floorFilters = normalizeFloorFilters(filters.floorFilters);
        const floorKey = getFloorLayoutKey(floorFilters);
        const kindFilters = filters.kindFilters;
        this._lastFilterKey = `${filters.junkFilter}|${floorKey}|${kindFilters.floor},${kindFilters.area},${kindFilters.entity},${kindFilters.automation}`;
        this._data = buildFilteredGraph(this._baseData, {
            junkFilter: filters.junkFilter,
            floorFilters,
        });
        const floorTag = this.shadowRoot.getElementById("floor-tag");
        if (floorTag) {
            if (floorFilters.length > 0) {
                floorTag.textContent = formatFloorLabel(floorFilters);
                floorTag.title = floorFilters.join(", ");
                floorTag.classList.add("show");
            }
            else {
                floorTag.classList.remove("show");
            }
        }
        const junkTag = this.shadowRoot.getElementById("junk-tag");
        if (junkTag) {
            junkTag.classList.toggle("show", Boolean(filters.junkFilter));
        }
        const countsEl = this.shadowRoot.getElementById("counts");
        if (countsEl) {
            countsEl.innerHTML = `
        <span class="c-item"><span class="dot" style="background:${COLORS.floor.fill}"></span>${this._data.counts.floor}</span>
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
        if (!svgEl)
            return;
        const tooltipEl = this.shadowRoot.getElementById("tooltip") ?? null;
        const savedPositions = getFloorPositions(this._layoutStore, floorKey);
        this._controller = mountForceGraph({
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
        if (!this._hass)
            return;
        this._loading = true;
        try {
            const [baseData, layoutStore] = await Promise.all([
                fetchBaseGraphData(this._hass, false),
                loadLayoutStore(this._hass, false),
            ]);
            this._baseData = baseData;
            this._layoutStore = layoutStore;
            this._initialized = true;
            const loadingEl = this.shadowRoot?.getElementById("loading");
            if (loadingEl)
                loadingEl.style.display = "none";
            const filters = getPersistedFilters(layoutStore, this._filterDefaults());
            this._renderFilteredMini(filters);
        }
        catch (err) {
            const loadingEl = this.shadowRoot?.getElementById("loading");
            if (loadingEl) {
                const msg = err instanceof Error ? err.message : String(err);
                loadingEl.textContent = `Graph error: ${msg}`;
            }
        }
        finally {
            this._loading = false;
        }
    }
    _openFullscreen() {
        if (!this._hass || !this._baseData || !this._layoutStore)
            return;
        const tooltipEl = this.shadowRoot?.getElementById("tooltip");
        if (tooltipEl)
            tooltipEl.classList.remove("visible");
        const existing = document.querySelector(MODAL_TAG);
        if (existing)
            existing.remove();
        registerEntityGraphModal();
        const modal = document.createElement(MODAL_TAG);
        document.body.appendChild(modal);
        modal.open(this._hass, this._baseData, this._layoutStore, {
            title: this._config.title || "Entity Graph",
            filterDefaults: this._filterDefaults(),
            onSyncCollapsed: (filters) => {
                this._renderFilteredMini(filters);
            },
        });
    }
}
registerEntityGraphModal();
registerEntityGraphEditor();
if (!customElements.get(CARD_TAG)) {
    customElements.define(CARD_TAG, EntityGraphCard);
}
window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === CARD_TAG)) {
    window.customCards.push({
        type: CARD_TAG,
        name: "Helpmeet: Entity Graph",
        description: "Interactive force-directed graph of Home Assistant areas, entities, and automations.",
        preview: true,
        documentationURL: "https://github.com/Helpmeeters/entity-graph",
    });
}

export { CARD_TAG, EntityGraphCard };

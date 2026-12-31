export type ProductCategory =
  | "RC Cars"
  | "Sensors"
  | "Starter Kits"
  | "Boards"
  | "Modules"
  | "Motors & Robotics"
  | "Power"
  | "Components"
  | "Tools";

export type Tone = "blue" | "green" | "purple" | "orange" | "amber" | "pink" | "teal" | "indigo";

/** One thing in the box. `image` is optional; items without one show as a text box. */
export interface ProductItem {
  name: string;
  image?: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  category: ProductCategory;
  description: string;
  image: string;
  /** Extra photos for the slider, shown after `image`. */
  gallery?: string[];
  /** Short highlights shown as small boxes on the shop card and detail page. */
  specs?: { label: string; value: string }[];
  detailSections?: { title: string; tone: Tone; items: ProductItem[] }[];
}

export const categories = [
  "All",
  "RC Cars",
  "Sensors",
  "Starter Kits",
  "Boards",
  "Modules",
  "Motors & Robotics",
  "Power",
  "Components",
  "Tools",
] as const;

const SHOP_PRODUCTS = "/images/Makeistan_shop/products";
const KIT_PARTS = "/images/Makeistan_shop/arduino-starter-kit-parts";

export const products: Product[] = [
  {
    id: 2,
    name: "Makeistan 37 Sensor Kit",
    price: 3000,
    category: "Sensors",
    description: "A complete 37-piece sensor kit for learning electronics, robotics, and Arduino projects.",
    image: "/images/Makeistan_shop/pro-4Xj9CpTb.jpeg",
    specs: [
      { label: "Modules", value: "37 pieces" },
      { label: "Categories", value: "7 types" },
      { label: "Works with", value: "Arduino projects" },
      { label: "Storage", value: "Carry case" },
    ],
    detailSections: [
      {
        title: "Switches & Buttons",
        tone: "blue",
        items: [
          { name: "KY-004 Button" },
          { name: "KY-021 Mini Switch" },
          { name: "KY-025 Reed Switch" },
          { name: "KY-020 Ball Switch" },
          { name: "KY-017 Tilt Switch" },
          { name: "KY-002 Shock Sensor" },
          { name: "KY-031 Tap Sensor" },
          { name: "KY-036 Touch Sensor" },
          { name: "KY-010 Light Blocking Module" },
        ],
      },
      {
        title: "Sound Modules",
        tone: "purple",
        items: [
          { name: "KY-037 Big Sound Sensor" },
          { name: "KY-038 Small Sound Sensor" },
          { name: "KY-006 Passive Buzzer" },
          { name: "KY-012 Active Buzzer" },
        ],
      },
      {
        title: "Light & Color",
        tone: "amber",
        items: [
          { name: "KY-018 Photoresistor" },
          { name: "KY-027 Magic Light Cup ×2" },
          { name: "KY-009 SMD RGB LED" },
          { name: "KY-016 RGB LED" },
          { name: "KY-011 Two-Color LED" },
          { name: "KY-029 Mini Two-Color LED" },
          { name: "KY-034 7-Color Flash LED" },
          { name: "KY-008 Laser Emitter" },
        ],
      },
      {
        title: "Temperature & Environment",
        tone: "green",
        items: [
          { name: "KY-028 Digital Temperature Sensor" },
          { name: "KY-013 Analog Temperature Sensor" },
          { name: "KY-001 DS18B20 Temperature Sensor" },
          { name: "KY-015 Temperature & Humidity Sensor (DHT11)" },
        ],
      },
      {
        title: "Magnetic & Motion",
        tone: "teal",
        items: [
          { name: "KY-003 Hall Magnetic Sensor" },
          { name: "KY-024 Linear Hall Sensor" },
          { name: "KY-035 Analog Hall Sensor" },
          { name: "KY-040 Rotary Encoder" },
        ],
      },
      {
        title: "Infrared & Detection",
        tone: "orange",
        items: [
          { name: "KY-005 IR Emission Sensor" },
          { name: "KY-022 IR Receiver" },
          { name: "KY-032 Obstacle Avoidance Sensor" },
          { name: "KY-033 Line Tracking Sensor" },
          { name: "KY-026 Flame Sensor" },
          { name: "KY-039 Heartbeat Sensor" },
        ],
      },
      {
        title: "Control & Interface",
        tone: "indigo",
        items: [
          { name: "KY-019 5V Relay Module" },
          { name: "KY-023 Joystick Module (PS2-style)" },
        ],
      },
    ],
  },
  {
    id: 3,
    name: "Arduino Starter Kit",
    price: 7999,
    category: "Starter Kits",
    description:
      "Open the box. Build something brilliant. From your first blinking LED to spinning motors, live sensor readings, and remote-controlled gadgets, this kit packs an UNO R3-compatible board and 40+ types of components into one organized case.",
    image: "/images/Makeistan_shop/arduino-starter-kit-1.jpeg",
    gallery: ["/images/Makeistan_shop/arduino-starter-kit-2.jpeg"],
    specs: [
      { label: "Controller", value: "UNO R3-compatible" },
      { label: "Components", value: "40+ types" },
      { label: "Display", value: "LCD1602" },
      { label: "Breadboard", value: "830 tie-points" },
      { label: "Motors", value: "Servo, stepper & DC" },
      { label: "Jumper wires", value: "65 + F-M Dupont" },
      { label: "Wireless", value: "IR remote & receiver" },
      { label: "Storage", value: "Compartment case" },
    ],
    detailSections: [
      {
        title: "Board & Prototyping",
        tone: "blue",
        items: [
          { name: "UNO R3-compatible Board", image: `${KIT_PARTS}/uno-board.webp` },
          { name: "Prototype Expansion Board", image: `${KIT_PARTS}/prototype-expansion.webp` },
          { name: "830 Tie-Points Breadboard", image: `${KIT_PARTS}/breadboard.webp` },
          { name: "65 Jumper Wires", image: `${KIT_PARTS}/jumper-wires.webp` },
          { name: "F-M Dupont Wires", image: `${KIT_PARTS}/dupont-wires.webp` },
          { name: "USB Cable", image: `${KIT_PARTS}/usb-cable.webp` },
        ],
      },
      {
        title: "Sensors",
        tone: "green",
        items: [
          { name: "Ultrasonic Sensor", image: `${KIT_PARTS}/ultrasonic-sensor.webp` },
          { name: "DHT11 Temperature & Humidity", image: `${KIT_PARTS}/dht11.webp` },
          { name: "Water Level Sensor", image: `${KIT_PARTS}/water-level-sensor.webp` },
          { name: "Sound Sensor Module", image: `${KIT_PARTS}/sound-sensor.webp` },
          { name: "Thermistor", image: `${KIT_PARTS}/thermistor.webp` },
          { name: "Photoresistor", image: `${KIT_PARTS}/photoresistor.webp` },
        ],
      },
      {
        title: "Displays & Lights",
        tone: "purple",
        items: [
          { name: "LCD1602 Module", image: `${KIT_PARTS}/lcd1602.webp` },
          { name: "4-Digit 7-Segment Display", image: `${KIT_PARTS}/4-digit-display.webp` },
          { name: "1-Digit 7-Segment Display", image: `${KIT_PARTS}/1-digit-display.webp` },
          { name: "RGB LED", image: `${KIT_PARTS}/rgb-led.webp` },
          { name: "Red LEDs", image: `${KIT_PARTS}/red-led.webp` },
          { name: "Yellow LEDs", image: `${KIT_PARTS}/yellow-led.webp` },
          { name: "Blue LEDs", image: `${KIT_PARTS}/blue-led.webp` },
          { name: "Green LEDs", image: `${KIT_PARTS}/green-led.webp` },
          { name: "White LEDs", image: `${KIT_PARTS}/white-led.webp` },
        ],
      },
      {
        title: "Motors & Drivers",
        tone: "orange",
        items: [
          { name: "Servo Motor (SG90)", image: `${KIT_PARTS}/servo-motor.webp` },
          { name: "Stepper Motor", image: `${KIT_PARTS}/stepper-motor.webp` },
          { name: "ULN2003 Stepper Driver Board", image: `${KIT_PARTS}/uln2003-driver.webp` },
          { name: "3V DC Motor & Fan Blade", image: `${KIT_PARTS}/fan-motor.webp` },
          { name: "L293D Motor Driver IC", image: `${KIT_PARTS}/l293d.webp` },
          { name: "5V Relay", image: `${KIT_PARTS}/relay.webp` },
        ],
      },
      {
        title: "Controls & Input",
        tone: "teal",
        items: [
          { name: "Remote", image: `${KIT_PARTS}/remote.webp` },
          { name: "IR Receiver Module", image: `${KIT_PARTS}/ir-receiver.webp` },
          { name: "Joystick Module", image: `${KIT_PARTS}/joystick.webp` },
          { name: "Membrane Switch Module", image: `${KIT_PARTS}/membrane-switch.webp` },
          { name: "Potentiometer (10K)", image: `${KIT_PARTS}/potentiometer.webp` },
          { name: "Small Buttons", image: `${KIT_PARTS}/small-button.webp` },
        ],
      },
      {
        title: "Power, Sound & Parts",
        tone: "indigo",
        items: [
          { name: "Power Supply Module", image: `${KIT_PARTS}/power-supply.webp` },
          { name: "9V Battery Connector with DC", image: `${KIT_PARTS}/9v-connector.webp` },
          { name: "Active & Passive Buzzers", image: `${KIT_PARTS}/buzzers.webp` },
          { name: "74HC595 IC", image: `${KIT_PARTS}/74hc595.webp` },
          { name: "PN2222 Transistors", image: `${KIT_PARTS}/pn2222.webp` },
          { name: "Diode Rectifiers (1N4007)", image: `${KIT_PARTS}/diode.webp` },
          { name: "Capacitors (100µF 50V)", image: `${KIT_PARTS}/capacitor.webp` },
          { name: "Resistors", image: `${KIT_PARTS}/resistors.webp` },
        ],
      },
    ],
  },
  {
    id: 4,
    name: "ESP 32 Development board",
    price: 1380,
    category: "Boards",
    description: "Development board with built-in Wi-Fi and Bluetooth for IoT and robotics projects.",
    image: `${SHOP_PRODUCTS}/esp32-1.webp`,
    gallery: [`${SHOP_PRODUCTS}/esp32-2.webp`],
  },
  {
    id: 5,
    name: "Arduino Uno R3 : ATmega328P development board with USB cable",
    price: 1440,
    category: "Boards",
    description: "The classic board for learning Arduino, based on the ATmega328P. Comes with a USB cable.",
    image: `${SHOP_PRODUCTS}/arduino-uno.webp`,
  },
  {
    id: 6,
    name: "Arduino Nano Compatible Board",
    price: 792,
    category: "Boards",
    description: "A compact, breadboard-friendly board with pin headers for small Arduino projects.",
    image: `${SHOP_PRODUCTS}/arduino-nano.webp`,
  },
  {
    id: 7,
    name: "400-Point Solderless Breadboard",
    price: 215,
    category: "Components",
    description: "Half-size breadboard for building and testing circuits without soldering.",
    image: `${SHOP_PRODUCTS}/breadboard-400.webp`,
  },
  {
    id: 8,
    name: "HC-SR04 Ultrasonic Distance Sensor",
    price: 300,
    category: "Sensors",
    description: "Measures distance with ultrasonic sound. Great for obstacle-avoiding robots.",
    image: `${SHOP_PRODUCTS}/hc-sr04.webp`,
  },
  {
    id: 9,
    name: "Dual-Axis XY Joystick Module",
    price: 200,
    category: "Modules",
    description: "Two-axis thumb joystick for controlling robots, games, and motors.",
    image: `${SHOP_PRODUCTS}/joystick.webp`,
  },
  {
    id: 10,
    name: "L298N Dual H-Bridge Motor Driver",
    price: 200,
    category: "Motors & Robotics",
    description: "Controls the speed and direction of two DC motors.",
    image: `${SHOP_PRODUCTS}/l298n.webp`,
  },
  {
    id: 11,
    name: "1-Channel 5V Relay Module",
    price: 198,
    category: "Modules",
    description: "Lets a microcontroller switch a separate, higher-power circuit on and off.",
    image: `${SHOP_PRODUCTS}/relay-1.webp`,
    gallery: [`${SHOP_PRODUCTS}/relay-2.webp`],
  },
  {
    id: 12,
    name: "YL-38 Soil Moisture Sensor",
    price: 240,
    category: "Sensors",
    description: "Soil moisture probe with sensor board for smart irrigation and plant-care projects.",
    image: `${SHOP_PRODUCTS}/soil-1.webp`,
    gallery: [`${SHOP_PRODUCTS}/soil-2.webp`],
  },
  {
    id: 13,
    name: "FC-37 Rain Sensor plate",
    price: 240,
    category: "Sensors",
    description: "Detects raindrops on its surface. Ideal for weather and automation projects.",
    image: `${SHOP_PRODUCTS}/rain-sensor.webp`,
  },
  {
    id: 14,
    name: "Male-to-Male Jumper Wires",
    price: 204,
    category: "Components",
    description: "Colour-coded jumper wires for quick breadboard connections.",
    image: `${SHOP_PRODUCTS}/jumper-mm.webp`,
  },
  {
    id: 15,
    name: "MAX7219 8x8 LED Dot Matrix Display",
    price: 516,
    category: "Modules",
    description: "8x8 LED matrix with a MAX7219 driver for scrolling text, icons, and animations.",
    image: `${SHOP_PRODUCTS}/max7219.webp`,
  },
  {
    id: 16,
    name: "Piezo Buzzer(5V)",
    price: 60,
    category: "Components",
    description: "Small 5V buzzer for alarms, beeps, and simple sound feedback.",
    image: `${SHOP_PRODUCTS}/piezo-buzzer.webp`,
  },
  {
    id: 17,
    name: "MH-FMD Buzzer",
    price: 120,
    category: "Modules",
    description: "Buzzer on a ready-to-use board with a 3-pin header.",
    image: `${SHOP_PRODUCTS}/mh-fmd-buzzer.webp`,
  },
  {
    id: 18,
    name: "Robot Car wheel",
    price: 36,
    category: "Motors & Robotics",
    description: "Rubber-tyred wheel for robot cars. Pairs with TT gear motors.",
    image: `${SHOP_PRODUCTS}/car-wheel.webp`,
  },
  {
    id: 19,
    name: "TT Gear Motor",
    price: 240,
    category: "Motors & Robotics",
    description: "Geared DC motor for driving small robot cars.",
    image: `${SHOP_PRODUCTS}/tt-motor.webp`,
  },
  {
    id: 20,
    name: "Mini DC motor",
    price: 120,
    category: "Motors & Robotics",
    description: "Small DC motor for fans, toys, and simple mechanical projects.",
    image: `${SHOP_PRODUCTS}/mini-dc-motor.webp`,
  },
  {
    id: 21,
    name: "2-Slot Battery Holder",
    price: 84,
    category: "Power",
    description: "Holds two batteries, with leads ready to connect to your circuit.",
    image: `${SHOP_PRODUCTS}/battery-holder-2.webp`,
  },
  {
    id: 22,
    name: "3-Slot Battery Holder",
    price: 144,
    category: "Power",
    description: "Holds three batteries, with leads ready to connect to your circuit.",
    image: `${SHOP_PRODUCTS}/battery-holder-3.webp`,
  },
  {
    id: 23,
    name: "18650 Lithium-Ion Battery (3.7V,Rechargeable)",
    price: 312,
    category: "Power",
    description: "Rechargeable 3.7V lithium-ion cell for robots and portable projects.",
    image: `${SHOP_PRODUCTS}/battery-18650.webp`,
  },
  {
    id: 24,
    name: "Kami 4-Slot Battery Charger",
    price: 840,
    category: "Power",
    description: "Charger with four slots for rechargeable batteries.",
    image: `${SHOP_PRODUCTS}/kami-charger.webp`,
  },
  {
    id: 25,
    name: "Digital Multimeter",
    price: 900,
    category: "Tools",
    description: "Handheld digital multimeter with test leads for measuring and troubleshooting circuits.",
    image: `${SHOP_PRODUCTS}/multimeter.webp`,
  },
  {
    id: 26,
    name: "MQ Series Gas Sensor",
    price: 270,
    category: "Sensors",
    description: "Gas sensor module for air-quality and gas-detection projects.",
    image: `${SHOP_PRODUCTS}/mq-gas.webp`,
  },
  {
    id: 27,
    name: "Pulse Sensor",
    price: 456,
    category: "Sensors",
    description: "Heartbeat sensor with connecting wires for health and wearable projects.",
    image: `${SHOP_PRODUCTS}/pulse-sensor.webp`,
  },
  {
    id: 28,
    name: "DHT11 Temperature and Humidity Sensor",
    price: 312,
    category: "Sensors",
    description: "Measures temperature and humidity. A good first sensor for weather stations.",
    image: `${SHOP_PRODUCTS}/dht11-1.webp`,
    gallery: [`${SHOP_PRODUCTS}/dht11-2.webp`],
  },
  {
    id: 29,
    name: "HW-201 IR Obstacle Avoidance Sensor",
    price: 144,
    category: "Sensors",
    description: "Infrared sensor that detects nearby obstacles, with adjustable sensitivity.",
    image: `${SHOP_PRODUCTS}/hw-201.webp`,
  },
  {
    id: 30,
    name: "HW-072 LDR Light Sensor",
    price: 120,
    category: "Sensors",
    description: "Detects light levels, with adjustable sensitivity. Good for automatic lighting projects.",
    image: `${SHOP_PRODUCTS}/hw-072.webp`,
  },
  {
    id: 31,
    name: "Flame sensor module",
    price: 144,
    category: "Sensors",
    description: "Infrared sensor that detects flames, for fire-alarm projects.",
    image: `${SHOP_PRODUCTS}/flame-sensor.webp`,
  },
  {
    id: 32,
    name: "3D Printing Pen with LCD Display",
    price: 4200,
    category: "Tools",
    description: "Draw in three dimensions. Handheld 3D pen with a built-in LCD display.",
    image: `${SHOP_PRODUCTS}/3d-pen-1.webp`,
    gallery: [`${SHOP_PRODUCTS}/3d-pen-2.webp`],
  },
  {
    id: 33,
    name: "Electrolytic capacitors",
    price: 360,
    category: "Components",
    description: "Electrolytic capacitors for filtering and energy storage in circuits.",
    image: `${SHOP_PRODUCTS}/capacitors.webp`,
  },
  {
    id: 34,
    name: "Resistors",
    price: 276,
    category: "Components",
    description: "Resistors for limiting current and dividing voltage in circuits.",
    image: `${SHOP_PRODUCTS}/resistors.webp`,
  },
  {
    id: 35,
    name: "5mm LED set (Red,Yellow,Green)",
    price: 11,
    category: "Components",
    description: "5mm LEDs for indicators and first electronics projects.",
    image: `${SHOP_PRODUCTS}/led-set.webp`,
  },
  {
    id: 36,
    name: "Mini DC Diaphragm pump with JST connector",
    price: 540,
    category: "Motors & Robotics",
    description: "Small DC diaphragm pump with a JST connector for compact pumping projects.",
    image: `${SHOP_PRODUCTS}/diaphragm-pump.webp`,
  },
  {
    id: 37,
    name: "1602 LCD Display Module",
    price: 480,
    category: "Modules",
    description: "16x2 character LCD for showing text and sensor readings.",
    image: `${SHOP_PRODUCTS}/lcd1602-1.webp`,
    gallery: [`${SHOP_PRODUCTS}/lcd1602-2.webp`],
  },
  {
    id: 38,
    name: "NEO-6M GPS Module with Antenna",
    price: 1860,
    category: "Modules",
    description: "GPS receiver with antenna for location tracking and navigation projects.",
    image: `${SHOP_PRODUCTS}/neo-6m.webp`,
  },
  {
    id: 39,
    name: "HC-05 Bluetooth Module",
    price: 1128,
    category: "Modules",
    description: "Adds Bluetooth serial communication, so you can control projects from a phone.",
    image: `${SHOP_PRODUCTS}/hc-05.webp`,
  },
  {
    id: 40,
    name: "TP4056 type-C charger Module",
    price: 60,
    category: "Power",
    description: "USB Type-C charging board for single-cell 3.7V lithium batteries.",
    image: `${SHOP_PRODUCTS}/tp4056.webp`,
  },
  {
    id: 41,
    name: "Round Rocker Switch",
    price: 600,
    category: "Components",
    description: "Round on/off rocker switch for powering projects and robot cars.",
    image: `${SHOP_PRODUCTS}/rocker-switch.webp`,
  },
  {
    id: 42,
    name: "Servo Driver Expansion Board with PS2 port",
    price: 180,
    category: "Motors & Robotics",
    description: "Expansion board for connecting servos, with a port for a PS2 controller receiver.",
    image: `${SHOP_PRODUCTS}/servo-driver-board.webp`,
  },
  {
    id: 43,
    name: "NRF24L01 Socket Adapter Board(YL-105)",
    price: 780,
    category: "Modules",
    description: "Socket adapter that makes it easy to connect an NRF24L01 wireless module.",
    image: `${SHOP_PRODUCTS}/nrf24l01-adapter.webp`,
  },
  {
    id: 44,
    name: "Metal Vernier Caliper",
    price: 8400,
    category: "Tools",
    description: "Metal vernier caliper for precise measurements, with inch and cm scales.",
    image: `${SHOP_PRODUCTS}/vernier-caliper.webp`,
  },
];

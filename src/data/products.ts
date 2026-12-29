export type ProductCategory = "RC Cars" | "Sensors" | "Starter Kits";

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

export const categories = ["All", "RC Cars", "Sensors", "Starter Kits"] as const;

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
];

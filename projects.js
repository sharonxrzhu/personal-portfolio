const previews = {
  "images/AgXRP.png": "images/preview/AgXRP.jpg",
  "images/AgXRP.MOV": "images/preview/AgXRP.mp4",
  "images/MAE3783_robot.png": "images/preview/MAE3783_robot.jpg",
  "images/babyyoda.png": "images/preview/babyyoda.jpg",
  "images/deployer.MOV": "images/preview/deployer.mp4",
  "images/ece2300.MOV": "images/preview/ece2300.mp4",
  "images/gastly.MOV": "images/preview/gastly.mp4",
  "images/gastly0.png": "images/preview/gastly0.jpg",
  "images/gastly1.png": "images/preview/gastly1.jpg",
  "images/headshot2.png": "images/preview/headshot2.jpg",
  "images/pokeball.MOV": "images/preview/pokeball.mp4",
  "images/pokeball0.png": "images/preview/pokeball0.jpg",
  "images/pokeball1.png": "images/preview/pokeball1.jpg"
};

const projects = [
  {
    "id": "edna",
    "tab": "eDNA",
    "tabLabel": "eDNA Sampler",
    "section": 0,
    "title": "Autonomous eDNA Sampling System",
    "image": "images/edna-usv.png",
    "alt": "Autonomous eDNA sampler deployed on an unmanned surface vehicle",
    "summary": "Designed a modular robotic system that collects, filters, dries, and preserves aquatic eDNA samples, with automated depth control and wireless integration.",
    "tags": [
      "Mechatronics",
      "ESP32",
      "Sensors",
      "Fusion 360"
    ],
    "media": [
      "images/edna-usv.png",
      "images/edna-overview.png",
      "images/edna-electronics.png",
      "images/edna-poster.png"
    ],
    "description": "At Cornell's Collective Embodied Intelligence Lab, I have taken ownership of the mechanical and electrical development of a low-cost, modular environmental DNA (eDNA) sampling system for aquatic environments. I designed and prototyped a motorized spool and Hall-effect depth-tracking mechanism, as well as fluid-handling hardware integrating pumps, flow and turbidity sensors, servo-actuated pinch valves, and a linear actuator. The automated workflow collects water, filters the sample, air-dries the filter, and injects preservation solution. I developed the embedded control system using Arduino prototypes and later worked on ESP32 Bluetooth Low Energy communication for integration with an unmanned surface vehicle. The project was featured at NERC 2026 and received support through Cornell's Dean Archer Undergraduate Research Program.",
    "institution": "Cornell · Collective Embodied Intelligence Lab"
  },
  {
    "id": "fluorometer",
    "tab": "Fluorometer",
    "section": 0,
    "title": "Custom Chlorophyll Fluorometer"
  },
  {
    "id": "detector",
    "tab": "Detector",
    "tabLabel": "ChipSat Detector",
    "section": 0,
    "title": "Handheld ChipSat Detector",
    "image": "images/chipsat-detector-photo.jpg",
    "alt": "Handheld ChipSat detector with antenna and OLED display",
    "summary": "Designed a handheld ChipSat ground detector PCB integrating a microcontroller, 915 MHz LoRa radio, GPS, magnetometer, and OLED display.",
    "tags": [
      "PCB Design",
      "Altium",
      "LoRa",
      "Embedded C"
    ],
    "media": [
      "images/chipsat-detector-photo.jpg",
      "images/chipsat-detector-pcb.jpg"
    ],
    "description": "As an undergraduate researcher in Cornell's Space Systems Design Studio, I designed a compact handheld detector for receiving and displaying telemetry from ChipSat spacecraft. I developed a custom PCB in Altium Designer integrating an ATmega328P microcontroller, an RFM95W 915 MHz LoRa transceiver, a MAX-M10S GPS receiver, a magnetometer, and an OLED display. I also developed and tested the LoRa ground receiver using the RadioHead library, including reception and display of packet data and radio-signal metrics such as RSSI and SNR. I designed a 3D-printed enclosure to package the electronics into a portable system.",
    "institution": "Cornell · Space Systems Design Studio"
  },
  {
    "id": "deployer",
    "tab": "Deployer",
    "tabLabel": "ChipSat Deployer",
    "section": 0,
    "title": "Chip Sat Deployer",
    "image": "images/deployer.png",
    "alt": "Chip Sat Deployer",
    "summary": "Co-designed and built a 3D-printed deployer for a chip satellite, tested by mounting to an RC aircraft. Uses a servo motor and rubber band release mechanism.",
    "tags": [
      "3D printing",
      "Fusion 360"
    ],
    "media": [
      "images/deployer.MOV",
      "images/deployer.png"
    ],
    "description": "Co-designed and built a 3D-printed deployer mechanism for a chip satellite with a master student researcher, tested by mounting to an RC aircraft. The deployer uses a servo motor to release the satellite with the force of a rubber band. The housing was designed in Fusion 360 with tight tolerances for a secure hold during flight, and a timed release mechanism ensures a clean deployment trajectory. Multiple iterations were printed and tested on the ground before the final RC aircraft flight test."
  },
  {
    "id": "gastly",
    "tab": "Gastly",
    "tabLabel": "Gastly Humidifier",
    "section": 1,
    "title": "Gastly Humidifier",
    "image": "images/gastly1.png",
    "alt": "Gastly Humidifier",
    "summary": "A 3D-printed Gastly humidifier with independent button controls for lighting and mist, on a custom sculpted stand made in Blender.",
    "tags": [
      "Blender",
      "3D Printing"
    ],
    "media": [
      "images/gastly.MOV",
      "images/gastly0.png"
    ],
    "description": "A 3D-printed Gastly humidifier with independent button controls for lighting and mist, mounted on a custom gas-like stand made with Blender. The Gastly body was sculpted in Blender to capture the ghost's wispy shape, then exported and printed in translucent filament for a glowing effect. An ultrasonic mist module sits inside the base, and two separate push buttons allow independent control of the RGB LED eyes and the mist output."
  },
  {
    "id": "pokeball",
    "tab": "Pokéball",
    "tabLabel": "Pokéball Lamp",
    "section": 1,
    "title": "Pokeball Lamp",
    "image": "images/pokeball0.png",
    "alt": "Pokeball Lamp",
    "summary": "A Poké Ball lamp with a machined aluminum stand (lathe & mill) and a custom 3D-printed shade that toggles on/off via the Poké Ball button.",
    "tags": [
      "Machining",
      "Fusion 360",
      "3D Printing"
    ],
    "media": [
      "images/pokeball.MOV",
      "images/pokeball0.png",
      "images/pokeball1.png",
      "images/pokeball2.JPG"
    ],
    "description": "A Poké Ball lamp with a machined aluminum stand using a lathe and mill, and a custom 3D-printed lampshade that turns light on and off via the Poké Ball button. The aluminum base was turned on a lathe to a smooth cylinder, then faced and drilled on the mill to accept the lamp hardware. The Poké Ball shell was modeled in Fusion 360 to closely match the proportions of the original, printed in two halves with a hidden push-button switch wired through the stand to toggle the LED."
  },
  {
    "id": "wall-e",
    "tab": "WALL-E",
    "tabLabel": "Interactive WALL-E",
    "section": 1,
    "title": "WALL-E – AI-Powered Interactive Robot",
    "institution": "Cornell ECE 5725 · Ithaca, NY",
    "date": "Fall 2026",
    "image": "images/wall-e.jpg",
    "alt": "WALL-E on treads with raised arms, a camera in its head and a smiling display",
    "summary": "Our Raspberry Pi 4 robot tracks faces with its camera and answers spoken questions offline. Both speech recognition and large language model (LLM) inference run on the Pi. A Bluetooth controller lets you take over the treads, head, and arms.",
    "tags": [
      "Raspberry Pi 4",
      "Python",
      "Bluetooth",
      "3D printing"
    ],
    "description": "I led mechanical design and fabrication. I adapted the CAD models, 3D-printed the custom parts, and painted them to give WALL-E a worn finish. The head pans and tilts so the camera moves with it.\nI wired and assembled the electronics and wrote the first Bluetooth control program in Python using Pygame. I tested joystick mappings, dead zones, and servo movement on the assembled robot.\nOur team integrated those controls into the final software so voice and controller modes share the same motors and emergency stop.",
    "media": [
      "images/wall-e-front.png",
      "images/wall-e-back.png"
    ],
    "links": {
      "Project report": "https://sharonxrzhu.github.io/wall-e/",
      "Watch demo": "https://www.youtube.com/watch?v=1BHQFkR23zU",
      "GitHub": "https://github.com/Jyrheeee/wall_e"
    }
  },
  {
    "id": "pat-pat",
    "tab": "Pat Pat",
    "tabLabel": "Pat Pat Satellite",
    "section": 1,
    "title": "Pat Pat Satellite – Interactive CubeSat Robot",
    "institution": "Cornell ECE 4760 · Ithaca, NY",
    "date": "Fall 2026",
    "image": "images/pat-pat.jpg",
    "alt": "Pat Pat Satellite on its stand with an OLED face and two solar panel wings",
    "summary": "Our desktop CubeSat robot uses a reaction wheel to turn toward a light source and tilts its solar panels to track the light. A pat on its head changes the expression on its OLED face.",
    "tags": [
      "RP2350",
      "Embedded C",
      "Capacitive touch",
      "OLED"
    ],
    "description": "I designed and assembled the protoboard, wired the satellite, and tested each component as I connected it. I also adjusted the CAD models to fit the flywheel screws and mount a capacitive touch sensor behind the plastic faceplate.\nI wrote the embedded C firmware for touch sensing and drew the expressions on the OLED. The firmware filters brief changes in the sensor signal so a single pat registers once.\nEach pat triggers a random expression. Pat the robot too many times and it gets angry.",
    "media": [
      "images/pat-pat-faces.png",
      "images/pat-pat-wiring.png"
    ],
    "links": {
      "Report & simulator": "https://ashee-b-bansaal.github.io/pat-pat-satellite-report/",
      "GitHub": "https://github.com/sharonxrzhu/pat_pat_satellite"
    }
  },
  {
    "id": "airxrp",
    "tab": "AirXRP",
    "tabLabel": "AirXRP Drone",
    "section": 1,
    "title": "AirXRP Educational Drone",
    "image": "images/airxrp-drone.jpg",
    "alt": "AirXRP quadrotor drone outdoors",
    "summary": "Built an educational quadrotor platform at DEKA, including a custom interface PCB, MicroPython navigation APIs, and PID flight-control debugging.",
    "tags": [
      "PCB Design",
      "MicroPython",
      "PID Control",
      "Drones"
    ],
    "media": [
      "images/airxrp-drone.jpg",
      "images/airxrp-pcb.jpg",
      "images/airxrp-box.jpg",
      "images/airxrp-code.jpg"
    ],
    "description": "During my electrical engineering internship at DEKA Research & Development, I contributed to the AirXRP educational quadrotor platform. I designed a custom PCB shield connecting the XRP controller to a camera, GPS receiver, and flight controller using interfaces such as UART, SPI, and GPIO. I also implemented MicroPython libraries and navigation APIs to simplify student development. When flight tests exposed motor overheating, I traced the issue to excessive derivative gain and vibration in the PID controller, retuned the controller, and improved hardware integration. The platform achieved approximately ten minutes of flight with a two-pound payload, and 35 kits were ordered for use as an educational starter platform.",
    "institution": "DEKA Research & Development"
  },
  {
    "id": "baby-yoda",
    "tab": "Baby Yoda",
    "section": 1,
    "title": "Baby Yoda Electrical System",
    "image": "images/babyyoda.png",
    "alt": "Baby Yoda Electrical System",
    "summary": "Enhanced Baby Yoda robot electrical system with ESP32, Arduino, and Dynamixel actuators with a custom perfboard and regulated power system.",
    "tags": [
      "Power",
      "Perfboard",
      "Esp32",
      "Arduino"
    ],
    "media": [
      "images/babyyoda.png"
    ],
    "description": "Enhanced Baby Yoda robot electrical system with esp32, arduino, and Dynamixel actuators with a custom perfboard and regulated power system. Designed and soldered a custom perfboard to consolidate wiring, integrated a regulated 5V/12V power distribution system, and programmed the ESP32 to coordinate servo control with the Arduino for synchronized head and ear movements."
  },
  {
    "id": "agxrp",
    "tab": "AgXRP",
    "tabLabel": "AgXRP Clip",
    "section": 1,
    "title": "AgXRP z-section connection",
    "image": "images/AgXRP.png",
    "alt": "AgXRP z-section connection",
    "summary": "Designed and 3D-printed a custom connection clip for the AgXRP robot with proper compliance and tolerance for ease of printing and assembly.",
    "tags": [
      "3D printing",
      "Fusion 360"
    ],
    "media": [
      "images/AgXRP.MOV",
      "images/AgXRP.png"
    ],
    "description": "Designed and 3D-printed a custom connection clip for the AgXRP robot with proper compliance and tolerance for ease of printing and assembly. Iterated through multiple Fusion 360 designs to achieve the correct snap-fit tolerance, accounting for FDM print shrinkage. The final clip provides reliable Z-section alignment while remaining easy to assemble and disassemble without tools."
  },
  {
    "id": "cube",
    "tab": "Cube Robot",
    "section": 1,
    "title": "Cube Collecting Robot",
    "image": "images/MAE3783_robot.png",
    "alt": "Autonomous cube collecting robot",
    "summary": "Designed and built a fully autonomous robot for a head-to-head competition where the goal was to collect more cubes than an opposing robot within 60 seconds.",
    "tags": [
      "Embedded Systems",
      "C",
      "Circuit Design"
    ],
    "media": [
      "images/MAE3783_robot.png"
    ],
    "description": "I worked on a team a three to design and build a fully autonomous robot for a head-to-head competition where the goal was to collect more cubes than an opposing robot within 60 seconds. The robot operated entirely independently using an Arduino Uno, with no human control after the match began. \n              \n              In my group, I wrote the software and plan out basic circuitry of the sensors for integration within the full robot system. \n              \n              On the mechanical side, we designed arms that gathers cubes within the robot that deploys at the start by driving the robot back and forth. \n              \n              On the electrical side, the robot used H-bridges to drive the servos of the drivetrain, sensors (including color and QTI sensors) to navigate the arena, avoid leaving the field. \n\n              On the software side, I programmed the robot in low-level C using direct register manipulation rather than standard Arduino libraries. Our software drives the robot forward and backward to deploy the arms, then uses sensor feedback to loop in a circle on the field, collect as many cubes as possible, while avoiding leaving the arena. \n\n              The final system successfully integrated mechanical design, electronics, and embedded programming into a reliable autonomous robot. \n\n              This project strengthened my skills in embedded systems, hardware-software integration, and designing under real-world constraints such as limited power, budget, and time."
  },
  {
    "id": "fpga",
    "tab": "FPGA",
    "tabLabel": "FPGA Monitor",
    "section": 1,
    "title": "FPGA Door Monitor",
    "image": "images/ece2300.jpg",
    "alt": "FPGA Door Monitor",
    "summary": "Verilog FPGA system with 50+ hardware modules interfacing a LiDAR sensor to detect motion, drive a buzzer, and count detections. Built for ECE2300 at Cornell.",
    "tags": [
      "FPGA",
      "Verilog"
    ],
    "media": [
      "images/ece2300.MOV",
      "images/ece2300.jpg"
    ],
    "description": "Developed a Verilog FPGA embedded system with 50+ hardware modules that interfaces with a LiDAR distance sensor to detect motion, drive a buzzer, and maintain a counter of detections for ECE2300 (Digital Logic and Computer Systems) at Cornell University.",
    "institution": "Cornell · ECE 2300"
  },
  {
    "id": "crafts",
    "tab": "Crochet",
    "tabLabel": "Crocheted Crafts",
    "title": "Crocheted Crafts",
    "section": 1
  },
  {
    "id": "creations",
    "tab": "More builds",
    "title": "Other Personal Creations",
    "section": 1
  }
];

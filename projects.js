const previews = {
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
    "institution": "Cornell · Collective Embodied Intelligence Lab",
    "goal": "Develop a low-cost, autonomous environmental DNA sampling system for aquatic biodiversity monitoring that can be integrated into an unmanned surface vehicle.",
    "contributions": [
      "Designed a motorized water collection mechanism with Hall-effect depth tracking.",
      "Developed mechanical assemblies and integrated pumps, sensors, servo-actuated pinch valves, and a linear actuator.",
      "Designed the power and control circuitry and developed Arduino and ESP32 firmware."
    ],
    "results": "Developed a working prototype capable of automating water collection, filtration, air drying, and sample preservation. The project was featured at NERC 2026, and I received $1,800 in research funding through Cornell’s Dean Archer Undergraduate Research Program."
  },
  {
    "id": "fluorometer",
    "tab": "Fluorometer",
    "section": 0,
    "title": "Wireless Water Quality Monitor & Chlorophyll Fluorometer",
    "image": "images/water-quality-image.png",
    "alt": "Water quality system diagram, labeled fluorometer prototype and initial photodiode amplifier circuit",
    "tags": [
      "Optical sensing",
      "Analog circuits",
      "ESP32"
    ],
    "media": [
      "images/wireless-water-quality.svg"
    ],
    "goal": "Develop a low-cost wireless sensing system for monitoring water quality and chlorophyll concentration in aquatic environments.",
    "contributions": [
      "Designed a custom chlorophyll fluorometer using a blue excitation LED, optical filter, photodiode, and transimpedance amplifier.",
      "Researched amplifier circuit design, including gain, bandwidth, and stability.",
      "Developed ESP32-based firmware for sensor data acquisition and wireless communication."
    ],
    "results": "Developed a prototype fluorometer and conducted preliminary electrical and optical testing. Calibration against research-grade instrumentation is in progress in collaboration with ecology researchers at Cornell."
  },
  {
    "id": "detector",
    "tab": "Detector",
    "tabLabel": "ChipSat Detector",
    "section": 0,
    "title": "Handheld ChipSat Detector",
    "image": "images/chipsat-detector-photo.jpg",
    "alt": "Handheld ChipSat detector with antenna and OLED display",
    "tags": [
      "PCB Design",
      "Altium",
      "LoRa",
      "Embedded C"
    ],
    "media": [
      "images/chipsat-detector-photo.jpg",
      "images/chipsat-detector-pcb.jpg",
      "images/chipsat-detector-schematic.png"
    ],
    "institution": "Cornell · Space Systems Design Studio",
    "goal": "Develop a portable device capable of receiving wireless telemetry from miniature satellites and assisting with their localization and recovery after deployment.",
    "contributions": [
      "Designed a custom PCB in Altium Designer integrating a microcontroller, LoRa transceiver, GPS receiver, magnetometer, and OLED display.",
      "Performed PCB assembly, board bring-up, and antenna impedance tuning using a vector network analyzer.",
      "Developed and tested LoRa receiver firmware and designed a 3D-printed enclosure.",
      "Developed a revised PCB incorporating the Wio-E5 wireless module and an improved power regulation system."
    ],
    "results": "Successfully established LoRa communication with ChipSats and verified telemetry reception. Developed a second hardware revision to address component obsolescence and improve power management."
  },
  {
    "id": "deployer",
    "tab": "Deployer",
    "tabLabel": "ChipSat Deployer",
    "section": 0,
    "title": "ChipSat Deployment Mechanism",
    "image": "images/deployer.png",
    "alt": "Chip Sat Deployer",
    "tags": [
      "3D printing",
      "Fusion 360"
    ],
    "media": [
      "images/deployer.MOV",
      "images/deployer.png"
    ],
    "goal": "Develop a lightweight mechanism capable of securely carrying and releasing ChipSats from an RC aircraft for deployment testing.",
    "contributions": [
      "Co-designed a servo-actuated release mechanism using Fusion 360 and 3D printing.",
      "Integrated a spring-loaded door and rubber-band ejection mechanism.",
      "Iterated the mechanical design to improve release reliability and prevent the satellite from becoming jammed."
    ],
    "results": "Produced a functional deployment mechanism through iterative prototyping and ground testing, and integrated it onto an RC aircraft for flight testing."
  },
  {
    "id": "airxrp",
    "tab": "AirXRP",
    "tabLabel": "AirXRP Drone",
    "section": 0,
    "title": "AirXRP Educational Drone",
    "image": "images/airxrp-drone.jpg",
    "alt": "AirXRP quadrotor drone outdoors",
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
    "institution": "DEKA Research & Development",
    "goal": "Develop an accessible, programmable quadrotor platform that introduces students to autonomous flight, robotics, and embedded programming through an educational aerospace competition.",
    "contributions": [
      "Designed a custom PCB shield interfacing the XRP controller with a flight controller, camera, and GPS receiver.",
      "Developed MicroPython libraries and APIs for drone control, autonomous navigation, and sensor integration.",
      "Diagnosed recurring motor overheating and optimized PID gains and flight-control parameters.",
      "Conducted hardware integration and flight testing."
    ],
    "results": "Achieved approximately 10 minutes of reliable flight while carrying a two-pound payload. AirXRP was selected as the official starter platform for the STEM-ED Aerospace Robotics Competition, with 35 kits ordered for student use."
  },
  {
    "id": "pat-pat",
    "tab": "Pat Pat",
    "tabLabel": "Pat Pat Satellite",
    "section": 1,
    "title": "Pat Pat Satellite",
    "institution": "Cornell ECE 4760 · Ithaca, NY",
    "date": "Fall 2026",
    "image": "images/pat-pat-gif.gif",
    "still": "images/pat-pat.jpg",
    "alt": "Pat Pat Satellite on its stand with an OLED face and two solar panel wings",
    "tags": [
      "RP2350",
      "Embedded C",
      "Capacitive touch",
      "OLED"
    ],
    "media": [
      "images/pat-pat.jpg",
      "images/pat-pat-faces.png",
      "images/pat-pat-wiring.png"
    ],
    "links": {
      "Report & simulator": "https://ashee-b-bansaal.github.io/pat-pat-satellite-report/",
      "GitHub": "https://github.com/sharonxrzhu/pat_pat_satellite"
    },
    "goal": "Combine the functionality of a CubeSat with the personality of a robotic pet, creating an interactive desktop robot that demonstrates satellite attitude control and responds expressively to human interaction.",
    "contributions": [
      "Designed and assembled a soldered protoboard integrating power regulation, sensors, motor drivers, and actuators.",
      "Developed embedded C firmware for capacitive touch detection, animated OLED facial expressions, and emotion-based behaviors.",
      "Refined CAD models to improve component mounting, mechanical tolerances, and assembly.",
      "Performed electrical integration and individual component testing."
    ],
    "results": "Created a functional desktop satellite robot featuring reaction-wheel attitude control, light-tracking solar panels, wireless monitoring and control, and touch-responsive facial expressions."
  },
  {
    "id": "wall-e",
    "tab": "WALL-E",
    "tabLabel": "Interactive WALL-E",
    "section": 1,
    "title": "WALL-E – AI-Powered Interactive Robot",
    "institution": "Cornell ECE 5725 · Ithaca, NY",
    "date": "Fall 2026",
    "image": "images/wall-e-gif.gif",
    "still": "images/wall-e.jpg",
    "alt": "WALL-E on treads with raised arms, a camera in its head and a smiling display",
    "tags": [
      "Raspberry Pi 4",
      "Python",
      "Bluetooth",
      "3D printing"
    ],
    "media": [
      "images/wall-e.jpg",
      "images/wall-e-front.png"
    ],
    "links": {
      "Project report": "https://sharonxrzhu.github.io/wall-e/",
      "Watch demo": "https://www.youtube.com/watch?v=1BHQFkR23zU",
      "GitHub": "https://github.com/Jyrheeee/wall_e"
    },
    "goal": "Bring WALL-E to life as a miniature interactive robot capable of understanding speech, responding through expressive movements, and engaging naturally with people.",
    "contributions": [
      "Modified the mechanical design in Fusion 360 and fabricated the robot through 3D printing and painting.",
      "Designed and assembled the electrical system integrating a Raspberry Pi 4, DC motors, four servos, a camera, and a PiTFT display.",
      "Developed Python-based Bluetooth controller software for locomotion, head movements, arm movements, and gestures.",
      "Conducted hardware testing and actuator calibration."
    ],
    "results": "Created a functional interactive robot featuring fully offline speech recognition, on-device LLM inference, real-time face tracking, animated facial expressions, voice-controlled movements, and Bluetooth gamepad control."
  },
  {
    "id": "fpga",
    "tab": "FPGA",
    "tabLabel": "FPGA Monitor",
    "section": 1,
    "title": "FPGA Door-Monitoring System",
    "image": "images/ece2300.jpg",
    "alt": "FPGA Door Monitor",
    "tags": [
      "FPGA",
      "Verilog"
    ],
    "media": [
      "images/ece2300.MOV",
      "images/ece2300.jpg"
    ],
    "institution": "Cornell · ECE 2300",
    "goal": "Develop a digital hardware system capable of detecting movement near a doorway and recording detection events.",
    "contributions": [
      "Developed a Verilog-based FPGA system integrating over 50 hardware modules.",
      "Interfaced a LiDAR distance sensor with digital processing and control logic.",
      "Implemented detection counting and audible feedback."
    ],
    "results": "Created a functional FPGA-based monitoring system capable of detecting movement, activating a buzzer, and maintaining a count of detection events."
  },
  {
    "id": "pokeball",
    "tab": "Poké Ball",
    "tabLabel": "Poké Ball Lamp",
    "section": 2,
    "title": "Poké Ball Lamp",
    "image": "images/pokeball0.png",
    "alt": "Poké Ball Lamp",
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
    "goal": "Combine my love for Pokémon with mechanical design and fabrication by creating a functional Poké Ball-inspired desk lamp.",
    "contributions": [
      "Designed a custom Poké Ball lampshade using Fusion 360 and 3D printing.",
      "Fabricated an aluminum stand using a lathe and milling machine.",
      "Integrated LED lighting and a hidden push-button switch into the mechanical assembly."
    ],
    "results": "Created a functional decorative lamp that can be turned on and off by pressing the Poké Ball’s center button."
  },
  {
    "id": "gastly",
    "tab": "Gastly",
    "tabLabel": "Gastly Humidifier",
    "section": 2,
    "title": "Gastly Humidifier",
    "image": "images/gastly1.png",
    "alt": "Gastly Humidifier",
    "tags": [
      "Blender",
      "3D Printing"
    ],
    "media": [
      "images/gastly.MOV",
      "images/gastly0.png"
    ],
    "goal": "Bring one of my favorite Pokémon to life by creating a humidifier that recreates Gastly’s ghost-like appearance using illuminated mist.",
    "contributions": [
      "Taught myself Blender to model organic shapes that would have been difficult to create using conventional parametric CAD.",
      "Designed and 3D-printed the housing and custom sculpted stand.",
      "Integrated an ultrasonic mist module, LED lighting, and independent button controls."
    ],
    "results": "Created a functional Pokémon-themed humidifier with independently controllable lighting and mist generation, combining digital sculpting, fabrication, and electronics."
  }
];

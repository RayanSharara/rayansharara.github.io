const projects = [
  {
    "slug": "safety-gate",
    "title": "Smart Child Safety Gate",
    "images": [
      {
        "src": "project-images-safety-gate-01_Prototype_3D.png",
        "caption": "3D prototype reconstruction"
      },
      {
        "src": "project-images-safety-gate-02_Residential_Concept.png",
        "caption": "Residential concept visualization"
      }
    ],
    "intro": "Conventional stair safety gates rely heavily on manual operation and constant parental attention. But what if a gate could determine whether an approaching individual is a child or an adult? This project explores an intelligent alternative through ultrasonic height detection, electronic locking, and embedded control, creating a prototype for automated stairway access management.",
    "does": [
      "Detects an approach at the stair entrance.",
      "Uses the sensor readings to determine the gate’s access state.",
      "Communicates the lock status with lights and sound."
    ],
    "steps": [
      "An ultrasonic sensor monitors the approach zone near the stairs.",
      "The Arduino reads the distance and determines the access state.",
      "When access should be restricted, the electronic lock engages to keep the gate closed.",
      "The LEDs and buzzer show the current status.",
      "The physical model demonstrates the lock and feedback sequence."
    ],
    "features": [
      "Physical prototype with embedded control logic",
      "Ultrasonic approach sensing",
      "Electronically controlled lock",
      "LED and buzzer indicators"
    ],
    "tools": [
      "Arduino",
      "Embedded C/C++",
      "Ultrasonic Sensor",
      "Electronic Locking",
      "Circuit Design",
      "Prototyping"
    ]
  },
  {
    "slug": "battleship",
    "title": "Battleships vs. AI",
    "images": [
      {
        "src": "project-images-battleship-01_Lobby.png",
        "caption": "Original game lobby"
      },
      {
        "src": "project-images-battleship-02_Game_Started.png",
        "caption": "Game started · Reconstructed gameplay"
      },
      {
        "src": "project-images-battleship-03_Combat.png",
        "caption": "Combat · Reconstructed gameplay with added explosion effect"
      }
    ],
    "intro": "The classic Battleship game is a contest of prediction, strategy, and uncertainty. Introducing a computer-controlled opponent creates a new challenge: designing an algorithm capable of making tactical decisions without knowing the player's ship locations. This project transforms the traditional board game into an interactive digital experience featuring two AI difficulty levels, strategic targeting, and real-time combat feedback.",
    "does": [
      "Pits the player against a computer-controlled opponent.",
      "Connects the lobby, settings, setup, and combat screens.",
      "Varies the opponent’s targeting behavior by difficulty."
    ],
    "steps": [
      "Enter the lobby and select a difficulty.",
      "Place and rotate your ships before combat begins.",
      "Take turns firing while the game records hits, misses, and ship status.",
      "The AI chooses its next target using the selected difficulty logic.",
      "The last side with ships still afloat wins."
    ],
    "features": [
      "Turn-based naval combat",
      "Two AI difficulty levels",
      "Multi-screen flow from lobby to combat",
      "Ship placement, collision checks, and hit tracking"
    ],
    "tools": [
      "Python",
      "Pygame",
      "PyQt5",
      "OOP",
      "AI Logic",
      "Game State Management"
    ]
  },
  {
    "slug": "bank-queue",
    "title": "Bank Queue Management Simulation",
    "images": [
      {
        "src": "project-images-bank-queue-01_Simulation_Running.png",
        "caption": "Simulation running"
      },
      {
        "src": "project-images-bank-queue-02_FCFS_Results.png",
        "caption": "First-Come, First-Served results"
      }
    ],
    "intro": "When dozens of customers require different banking services, how should available tellers decide who gets served next? Prioritizing certain transactions may benefit some customers while increasing waiting times for others. This simulation explores three scheduling strategies through a controlled banking environment, comparing their impact on waiting times, computational efficiency, and overall service performance.",
    "does": [
      "Simulates customer arrivals and teller service.",
      "Compares FCFS, loan-priority scheduling, and recursive LJF.",
      "Shows queue activity, teller assignments, and performance results."
    ],
    "steps": [
      "Customers arrive with different service needs.",
      "Available tellers pick customers according to the selected scheduling rule.",
      "The interface updates queue and teller states as the simulation runs.",
      "Event logs and KPIs record what happened and how long customers waited.",
      "Compare the results across algorithms. FCFS produced the lowest average wait in the tested scenario."
    ],
    "features": [
      "Animated PyQt5 interface",
      "Three scheduling strategies",
      "Live queue and teller activity",
      "Event logs and KPI comparisons"
    ],
    "tools": [
      "Python",
      "PyQt5",
      "Data Structures",
      "Scheduling Algorithms",
      "Recursion",
      "Simulation Design"
    ]
  },
  {
    "slug": "humanoid",
    "title": "InMoov Humanoid Robot",
    "locked": "Case study in progress"
  },
  {
    "slug": "workshop",
    "title": "Java Workshop Simulation",
    "locked": "Project page coming soon"
  }
];

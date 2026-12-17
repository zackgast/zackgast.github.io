const projects = {
  "restaurant-module": {
    title: "Wireless Restaurant Communication Module",
    category: "WIRELESS · PRODUCT DESIGN",
    goal: "Address a workflow bottleneck where the kitchen and host stand could not communicate quickly and effectively. We designed a wireless transmitter-and-receiver pair: a kitchen control unit and a host-stand unit with switches, indicator lights, and a display for status and timing information.",
    role: "I collaborated with a coworker, completing all 3D modeling for the enclosures and contributing to the wiring, circuitry, and code.",
    tools: "3D CAD, 3D printing, soldering, electronics and circuit assembly, and coding.",
    results: "The wireless system improved operational efficiency by helping the kitchen and host stand communicate more quickly and effectively.",
    images: [
      {
        src: "Images/Mookies%20Project%20CAD.jpg",
        alt: "CAD model of the wireless restaurant communication module enclosure",
        label: "Mookies Project CAD"
      },
      {
        src: "Images/Mookies%20Project%201.jpg",
        alt: "Wireless restaurant communication module project photo 1",
        label: "Mookies Project 1"
      },
      {
        src: "Images/Mookies%20Project%202.jpg",
        alt: "Wireless restaurant communication module project photo 2",
        label: "Mookies Project 2"
      },
      {
        src: "Images/Mookies%20Project%203.jpg",
        alt: "Wireless restaurant communication module project photo 3",
        label: "Mookies Project 3"
      }
    ]
  },
  "ambient-audio": {
    title: "Micro-Electro-Mechanical Systems Adaptive Ambient Audio Device",
    category: "MEMS · AMBIENT AUDIO",
    goal: "Create a laptop audio device inspired by a phone's auto-brightness: lower playback volume as a room gets quieter and raise it as ambient noise increases.",
    role: "At the Engineering Summer Academy at Penn (ESAP), I led the business work: market analysis, prospective customer research, competitor research, and pricing. I also contributed to circuitry and coding.",
    tools: "ESP32 microcontroller, circuitry, coding, and a 3D-printed enclosure.",
    results: "Project performance and final outcome details can be added as they become available.",
    images: [
      {
        src: "Images/ESAP%20Project%203.jpg",
        alt: "Presentation photo from the adaptive ambient audio device project",
        label: "ESAP Project 3"
      },
      {
        src: "Images/ESAP%20Project%201.jpg",
        alt: "Adaptive ambient audio device project photo 1",
        label: "ESAP Project 1"
      },
      {
        src: "Images/ESAP%20Project%202.jpg",
        alt: "Adaptive ambient audio device project photo 2",
        label: "ESAP Project 2"
      },
      {
        src: "Images/ESAP%20Presentation.jpg",
        alt: "Adaptive ambient audio device presentation",
        label: "ESAP Presentation"
      }
    ]
  },
  rocket: {
    title: "Optimizing the Mass and Altitude of a 3-D Printed Model Rocket",
    category: "MASS · ALTITUDE · PROTOTYPING",
    goal: "Evaluate the viability of an entirely 3D-printed model rocket, with a focus on its mass and potential altitude.",
    role: "I completed the project end to end: design, CAD, 3D printing, and assembly.",
    tools: "Fusion 360, 3D printing, and prototype assembly.",
    results: "An all-printed rocket proved viable, but the design was too heavy. A more practical approach would combine lightweight materials such as cardboard with stronger 3D-printed components.",
    images: [
      {
        src: "Images/Rocket%20V3%20Exploded.jpg",
        alt: "Exploded technical drawing of a 3D-printed model rocket",
        label: "Rocket V3 Exploded"
      },
      {
        src: "Images/Rocket%20v3%20printed.jpg",
        alt: "Printed Rocket V3 prototype",
        label: "Rocket V3 Printed"
      },
      {
        src: "Images/Rocket%20V2.jpg",
        alt: "Rocket V2 prototype",
        label: "Rocket V2"
      },
      {
        src: "Images/Rocket%20V1%20vs%20comercially%20avalible.jpg",
        alt: "Rocket V1 compared with a commercially available model",
        label: "Rocket V1 Comparison"
      }
    ]
  },
  glider: {
    title: "Balsa Wood Glider: Aerodynamic Design & Flight Testing",
    category: "AERODYNAMICS · FLIGHT TESTING",
    goal: "Design, build, and flight-test a hand-launched glider to fly at least 20 feet. The team selected a NACA 4412 cambered airfoil.",
    role: "I designed most of the parts, created the NACA 4412 airfoil in CAD, 3D-printed components, and assembled the glider.",
    tools: "CAD, laser-cutting software and fabrication, 3D-printed spacers, paper and tape covering, and basic assembly.",
    results: "The glider flew 63 feet in the first competition round—more than three times the 20-foot target. Moving the center of gravity forward produced a stable test flight; taped wings improved durability. A future version could add dihedral to reduce right roll.",
    images: [
      {
        src: "Images/Glider.png",
        alt: "Balsa wood glider project",
        label: "Glider"
      },
      {
        src: "Images/Glider%20CAD.png",
        alt: "CAD study of glider wing profiles",
        label: "Glider CAD"
      },
      {
        src: "Images/Glider%20Diagram.jpg",
        alt: "Glider design diagram",
        label: "Glider Diagram"
      },
      {
        src: "Images/Glider%20Broken.jpg",
        alt: "Glider prototype after a test",
        label: "Glider Prototype"
      }
    ]
  }
};

const dialog = document.querySelector(".project-dialog");
const closeButton = document.querySelector(".dialog-close");
const dialogImage = document.querySelector(".dialog-image");
const imageCaption = document.querySelector(".dialog-image-caption");
const imageCount = document.querySelector(".dialog-image-count");
const thumbnails = document.querySelector(".gallery-thumbnails");
const previousButton = document.querySelector(".gallery-previous");
const nextButton = document.querySelector(".gallery-next");
const currentYear = document.querySelector("#current-year");
let activeProject;
let activeImageIndex = 0;

function showProjectImage(index) {
  activeImageIndex = (index + activeProject.images.length) % activeProject.images.length;
  const image = activeProject.images[activeImageIndex];

  dialogImage.src = image.src;
  dialogImage.alt = image.alt;
  imageCaption.textContent = image.label;
  imageCount.textContent = `${activeImageIndex + 1} / ${activeProject.images.length}`;

  thumbnails.querySelectorAll(".gallery-thumbnail").forEach((thumbnail, thumbnailIndex) => {
    const isActive = thumbnailIndex === activeImageIndex;
    thumbnail.setAttribute("aria-pressed", String(isActive));

    if (isActive) {
      thumbnail.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  });
}

function openProject(project) {
  activeProject = project;
  activeImageIndex = 0;
  dialog.querySelector("#dialog-title").textContent = project.title;
  dialog.querySelector(".dialog-category").textContent = project.category;
  dialog.querySelector(".dialog-goal").textContent = project.goal;
  dialog.querySelector(".dialog-role").textContent = project.role;
  dialog.querySelector(".dialog-tools").textContent = project.tools;
  dialog.querySelector(".dialog-results").textContent = project.results;

  thumbnails.replaceChildren();
  project.images.forEach((image, index) => {
    const thumbnail = document.createElement("button");
    const preview = document.createElement("img");
    const label = document.createElement("span");

    thumbnail.className = "gallery-thumbnail";
    thumbnail.type = "button";
    thumbnail.setAttribute("aria-label", `Show photo ${index + 1}: ${image.label}`);
    thumbnail.setAttribute("aria-pressed", "false");
    preview.src = image.src;
    preview.alt = "";
    preview.loading = "lazy";
    label.textContent = image.label;
    thumbnail.append(preview, label);
    thumbnail.addEventListener("click", () => showProjectImage(index));
    thumbnails.append(thumbnail);
  });

  showProjectImage(0);
  previousButton.disabled = project.images.length < 2;
  nextButton.disabled = project.images.length < 2;
  dialog.showModal();
}

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("click", () => {
    const project = projects[card.dataset.project];

    if (project) {
      openProject(project);
    }
  });
});

previousButton.addEventListener("click", () => showProjectImage(activeImageIndex - 1));
nextButton.addEventListener("click", () => showProjectImage(activeImageIndex + 1));
closeButton.addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});

currentYear.textContent = new Date().getFullYear();

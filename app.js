// State
let state = {
  timeMode: "25-5",
  isWork: true,
  timeLeft: 25 * 60,
  isRunning: false,
  sessions: 0,
  tasks: [],
  currentMusic: null,
  backgroundImage: "./assets/backgrounds/EuropeCorner.jpg",
  showMenus: {
    music: false,
    background: false,
    clock: false,
    task: false,
  },
};

// Music options
const musicOptions = [
  { id: 1, name: "Lofi Beats" },
  { id: 2, name: "Nature Sounds" },
  { id: 3, name: "Piano Music" },
  { id: 4, name: "Rain Sounds" },
  { id: 5, name: "Focus Music" },
];

// Background options
const backgrounds = [
  {
    id: "bg1",
    name: "Default",
    image: "./assets/backgrounds/EuropeCorner.jpg",
  },
  {
    id: "bg2",
    name: "Bright City",
    image: "./assets/backgrounds/BrightCity.jpg",
  },
  {
    id: "bg3",
    name: "Europe Corner",
    image: "./assets/backgrounds/EuropeCorner.jpg",
  },
  {
    id: "bg4",
    name: "Japanese Village",
    image: "./assets/backgrounds/JapaneseVillage.jpg",
  },
  {
    id: "bg5",
    name: "Megapolis Rain",
    image: "./assets/backgrounds/MegapolisRain.gif",
  },
  {
    id: "bg6",
    name: "Mountain View",
    image: "./assets/backgrounds/MountainView.gif",
  },
  { id: "bg7", name: "Nature", image: "./assets/backgrounds/Nature.jpg" },
  {
    id: "bg8",
    name: "Night Room",
    image: "./assets/backgrounds/NightRoom.jpg",
  },
];

// Timer interval
let timerInterval = null;

// Format time
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

// Timer functions
function startTimer() {
  if (state.isRunning) return;
  state.isRunning = true;
  timerInterval = setInterval(() => {
    if (state.timeLeft > 0) {
      state.timeLeft--;
      render();
    } else {
      handleTimerComplete();
    }
  }, 1000);
  render();
}

function pauseTimer() {
  state.isRunning = false;
  clearInterval(timerInterval);
  render();
}

function stopTimer() {
  state.isRunning = false;
  clearInterval(timerInterval);
  const workTime = state.timeMode === "25-5" ? 25 : 50;
  state.timeLeft = workTime * 60;
  state.isWork = true;
  render();
}

function handleTimerComplete() {
  if (state.isWork) {
    state.sessions++;
    const breakTime = state.timeMode === "25-5" ? 5 : 10;
    state.timeLeft = breakTime * 60;
    state.isWork = false;
  } else {
    const workTime = state.timeMode === "25-5" ? 25 : 50;
    state.timeLeft = workTime * 60;
    state.isWork = true;
  }
  state.isRunning = false;
  clearInterval(timerInterval);
  render();
}

// Task functions
function addTask(text) {
  if (text.trim()) {
    state.tasks.push({
      id: Date.now(),
      text: text,
      completed: false,
    });
    render();
  }
}

function toggleTask(id) {
  const task = state.tasks.find((t) => t.id === id);
  if (task) {
    task.completed = !task.completed;
    render();
  }
}

function deleteTask(id) {
  state.tasks = state.tasks.filter((t) => t.id !== id);
  render();
}

// Menu functions
function toggleMenu(menuName) {
  Object.keys(state.showMenus).forEach((key) => {
    if (key === menuName) {
      state.showMenus[key] = !state.showMenus[key];
    } else {
      state.showMenus[key] = false;
    }
  });
  render();
}

function changeTimeMode(mode) {
  state.timeMode = mode;
  const workTime = mode === "25-5" ? 25 : 50;
  state.timeLeft = workTime * 60;
  state.isWork = true;
  state.isRunning = false;
  clearInterval(timerInterval);
  state.showMenus.clock = false;
  render();
}

function changeBackground(bg) {
  if (bg.image) {
    state.backgroundImage = bg.image;
  } else if (bg.gradient) {
    state.backgroundImage = bg.gradient;
  }
  state.showMenus.background = false;
  render();
}

function selectMusic(music) {
  state.currentMusic = music;
  state.showMenus.music = false;
  render();
}

// SVG Icons
const icons = {
  play: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`,
  pause: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>`,
  stop: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect></svg>`,
  music: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>`,
  clock: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
  plus: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`,
  x: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,
};

// Render function
function render() {
  const app = document.getElementById("app");

  // Apply background
  const isImage =
    state.backgroundImage.includes("/") || state.backgroundImage.includes(".");
  if (isImage) {
    document.body.style.backgroundImage = `url(${state.backgroundImage})`;
    document.body.style.background = "";
    document.body.classList.add("background-image");
  } else {
    document.body.style.background = state.backgroundImage;
    document.body.style.backgroundImage = "";
    document.body.classList.remove("background-image");
  }

  app.innerHTML = `
        <div class="min-h-screen flex items-center justify-center p-4" style="transition: all 0.5s;">
            <div class="w-full max-w-4xl">
                <!-- Timer Display at Top Left -->
                <div class="mb-8">
                    <div class="text-white/90 text-xl font-light">
                        ${formatTime(state.timeLeft)}
                    </div>
                </div>

                <!-- Main Content -->
                <div class="bg-white/10 backdrop-blur-lg rounded-3xl p-12 shadow-2xl">
                    <!-- Large Timer Display -->
                    <div class="text-center mb-12">
                        <div class="text-white/60 text-2xl mb-4 font-light">
                            ${state.isWork ? "Focus Time" : "Break Time"}
                        </div>
                        <div class="text-white text-9xl font-bold tracking-wider mb-8">
                            ${formatTime(state.timeLeft)}
                        </div>
                        <div class="text-white/70 text-xl">
                            Session ${state.sessions + 1} • ${
    state.timeMode === "25-5" ? "25/5 Mode" : "50/10 Mode"
  }
                        </div>
                    </div>

                    <!-- Control Buttons -->
                    <div class="flex justify-center gap-6 mb-12">
                        <button onclick="state.isRunning ? pauseTimer() : startTimer()" 
                                class="bg-white/20 hover:bg-white/30 text-white rounded-full p-6 transition-all transform hover:scale-110">
                            ${state.isRunning ? icons.pause : icons.play}
                        </button>
                        <button onclick="stopTimer()" 
                                class="bg-white/20 hover:bg-white/30 text-white rounded-full p-6 transition-all transform hover:scale-110">
                            ${icons.stop}
                        </button>
                    </div>

                    <!-- Feature Icons -->
                    <div class="flex justify-center gap-8 mb-8">
                        <!-- Music Menu -->
                        <div class="relative">
                            <button onclick="toggleMenu('music')" 
                                    class="bg-white/20 hover:bg-white/30 text-white rounded-full p-4 transition-all">
                                ${icons.music}
                            </button>
                            <div class="menu ${
                              state.showMenus.music ? "show" : ""
                            }">
                                ${musicOptions
                                  .map(
                                    (music) => `
                                    <button onclick="selectMusic(${JSON.stringify(
                                      music
                                    ).replace(/"/g, "&quot;")})" 
                                            class="menu-item">
                                        ${music.name} ${
                                      state.currentMusic?.id === music.id
                                        ? "✓"
                                        : ""
                                    }
                                    </button>
                                `
                                  )
                                  .join("")}
                            </div>
                        </div>

                        <!-- Background Menu with Camera Icon -->
                        <div class="relative">
                            <button onclick="toggleMenu('background')" 
                                    class="bg-white/20 hover:bg-white/30 rounded-full p-4 transition-all">
                                <img src="./assets/icons/bgChange.png" alt="Background" class="w-6 h-6">
                            </button>
                            <div class="menu ${
                              state.showMenus.background ? "show" : ""
                            }">
                                ${backgrounds
                                  .map(
                                    (bg) => `
                                    <button onclick='changeBackground(${JSON.stringify(
                                      bg
                                    )})' 
                                            class="menu-item">
                                        ${bg.name}
                                    </button>
                                `
                                  )
                                  .join("")}
                            </div>
                        </div>

                        <!-- Clock Menu -->
                        <div class="relative">
                            <button onclick="toggleMenu('clock')" 
                                    class="bg-white/20 hover:bg-white/30 text-white rounded-full p-4 transition-all">
                                ${icons.clock}
                            </button>
                            <div class="menu ${
                              state.showMenus.clock ? "show" : ""
                            }">
                                <button onclick="changeTimeMode('25-5')" class="menu-item">
                                    25-5 Pomodoro ${
                                      state.timeMode === "25-5" ? "✓" : ""
                                    }
                                </button>
                                <button onclick="changeTimeMode('50-10')" class="menu-item">
                                    50-10 Pomodoro ${
                                      state.timeMode === "50-10" ? "✓" : ""
                                    }
                                </button>
                            </div>
                        </div>

                        <!-- Task Menu -->
                        <div class="relative">
                            <button onclick="toggleMenu('task')" 
                                    class="bg-white/20 hover:bg-white/30 text-white rounded-full p-4 transition-all">
                                ${icons.plus}
                            </button>
                            <div class="menu ${
                              state.showMenus.task ? "show" : ""
                            }" style="width: 320px; right: 0;">
                                <h3 class="text-gray-800 font-semibold mb-4 text-lg">Tasks</h3>
                                <div class="flex gap-2 mb-4">
                                    <input type="text" id="taskInput" placeholder="Add a task..." 
                                           class="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500">
                                    <button onclick="addTask(document.getElementById('taskInput').value); document.getElementById('taskInput').value = '';" 
                                            class="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors">
                                        ${icons.plus}
                                    </button>
                                </div>
                                <div style="max-height: 256px; overflow-y: auto;">
                                    ${state.tasks
                                      .map(
                                        (task) => `
                                        <div class="task-item">
                                            <input type="checkbox" ${
                                              task.completed ? "checked" : ""
                                            } 
                                                   onchange="toggleTask(${
                                                     task.id
                                                   })" 
                                                   class="w-5 h-5 rounded">
                                            <span class="flex-1 text-gray-800 ${
                                              task.completed
                                                ? "task-completed"
                                                : ""
                                            }">
                                                ${task.text}
                                            </span>
                                            <button onclick="deleteTask(${
                                              task.id
                                            })" 
                                                    class="text-red-500 hover:text-red-700">
                                                ${icons.x}
                                            </button>
                                        </div>
                                    `
                                      )
                                      .join("")}
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Sessions Counter -->
                    <div class="text-center text-white/80 text-lg">
                        <div class="inline-block bg-white/10 rounded-full px-6 py-3">
                            Sessions Completed: <span class="font-bold">${
                              state.sessions
                            }</span>
                        </div>
                    </div>

                    ${
                      state.currentMusic
                        ? `
                        <div class="mt-6 text-center text-white/70">
                            Now Playing: ${state.currentMusic.name}
                        </div>
                    `
                        : ""
                    }
                </div>
            </div>
        </div>
    `;

  // Add Enter key listener for task input
  const taskInput = document.getElementById("taskInput");
  if (taskInput) {
    taskInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        addTask(taskInput.value);
        taskInput.value = "";
      }
    });
  }
}

// Initialize
render();

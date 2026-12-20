//so we make projects and each project have task in them.
//each project should have  title, desc, dueDate, priority, notes, checklist
//make sure to seperate all the tasks in different modules
// u/i should have view all projects, view each projects sub task edit and view them, delete a todo
//save the projects in localStorage

const STORAGE_KEY = "projects";

function saveProjects() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

function loadProjects() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : null;
}

class Project {
  constructor(title, desc, dueDate, tasks = [], id) {
    this.title = title;
    this.desc = desc;
    this.dueDate = dueDate;
    this.tasks = tasks;
    this.id = id;
  }
  setTask(value) {
    this.tasks.push(value);
  }
}
const proj1 = new Project("myproj", "smtg smtg");
const defaultProjects = [
  {
    title: "Emergency Situation Alert System",
    desc: "Iot project which focuses on making a product that can alert the user before hand in case of emergency",
    dueDate: "2027-02-23",
    tasks: [
      { name: "decide on proj architecture", priority: 10 },
      { name: "make diagram to layout the plan", priority: 10 },
      { name: "get all the hardware", priority: 10 },
      { name: "integrate machine with software", priority: 10 },
    ],
    id: 0,
  },
  {
    title: "Personal Finance Tracker",
    desc: "A web application that helps users track their income, expenses, savings, and monthly budgets.",
    dueDate: "2027-01-25",
    tasks: [
      { name: "Design the application UI", priority: 8 },
      { name: "Create expense and income forms", priority: 9 },
      { name: "Implement expense categorization", priority: 8 },
      { name: "Add monthly budget tracking", priority: 7 },
      { name: "Create charts for spending analysis", priority: 6 },
      { name: "Implement local storage", priority: 9 },
      { name: "Test all application features", priority: 7 },
    ],
    id: 1,
  },
  {
    title: "E-Commerce Website",
    desc: "An online shopping platform where users can browse products, add items to their cart, and place orders.",
    dueDate: "2027-03-15",
    tasks: [
      { name: "Plan website structure and layout", priority: 9 },
      { name: "Design homepage and product listings", priority: 8 },
      { name: "Create product detail pages", priority: 8 },
      { name: "Implement shopping cart functionality", priority: 10 },
      { name: "Add product search and filtering", priority: 7 },
      { name: "Implement user authentication", priority: 9 },
      { name: "Connect backend APIs", priority: 10 },
      { name: "Test checkout and ordering flow", priority: 9 },
    ],
    id: 2,
  },
  {
    title: "Smart Home Automation System",
    desc: "An IoT-based system that allows users to remotely monitor and control home appliances using a web or mobile application.",
    dueDate: "2027-04-10",
    tasks: [
      { name: "Research IoT technologies and components", priority: 9 },
      { name: "Select microcontroller and sensors", priority: 8 },
      { name: "Design circuit and system architecture", priority: 10 },
      { name: "Set up microcontroller programming", priority: 9 },
      { name: "Integrate sensors and appliances", priority: 10 },
      { name: "Develop web-based control dashboard", priority: 8 },
      { name: "Implement remote device control", priority: 9 },
      { name: "Test system connectivity and reliability", priority: 8 },
    ],
    id: 3,
  },
];

let projects = loadProjects() || defaultProjects;

const addProjBtn = document.querySelector("#addProjBtn");
addProjBtn.addEventListener("submit", addNewProj);

function addNewProj(event) {
  event.preventDefault();
  const title = document.querySelector("#title").value;
  const dueDate = document.querySelector("#dueDate").value;
  const desc = document.querySelector("#desc").value;
  const proj = new Project(title, desc, dueDate, [], crypto.randomUUID());
  projects.push(proj);
  saveProjects();
  showProjForm(); //hide the new proj form
  showProj();
}

function showProj() {
  addProjBtn.hidden = true;
  const projContainer = document.querySelector("#projContainer");
  projContainer.innerHTML = "";

  projects.forEach((value) => {
    const title = document.createElement("div");
    title.classList.add("project-card");
    title.innerHTML = `<span class="project-title">${value.title}</span>
  <button class="removeBtn" aria-label="Delete project">×</button>`;

    const removeBtn = title.querySelector(".removeBtn");
    // removeBtn.textContent = "X";
    removeBtn.addEventListener("click", function (event) {
      console.log(value.id);
      const getId = projects.findIndex((p) => p.id === value.id);
      if (getId !== -1) {
        projects.splice(getId, 1);
        saveProjects();
        showProj();
      }
    });

    const desc = document.createElement("p");
    desc.textContent = value.desc;

    const dateDisplay = document.createElement("input");
    dateDisplay.type = "date";
    dateDisplay.value = value.dueDate;

    const taskHeading = document.createElement("div");
    taskHeading.textContent = "click to add tasks...";

    const displayTasks = document.createElement("div");
    displayTasks.textContent = "show tasks...";

    const tasks = document.createElement("ul");

    displayTasks.addEventListener("click", () => {
      value.showTasks = !value.showTasks;
      showProj();
    });

    if (value.tasks.length !== 0 && value.showTasks) {
      value.tasks.forEach((e) => {
        let task = document.createElement("li");
        task.innerHTML = `<span>${e.name}</span>   <span style="color:blue">${e.priority}</span>`;
        tasks.appendChild(task);

        let toggleInput = document.createElement("input");
        toggleInput.type = "checkbox";
        toggleInput.addEventListener("change", function () {
          if (this.checked) {
            task.className = "Done";
          } else {
            task.className = "";
          }
        });
        tasks.appendChild(toggleInput);
      });
    }
    let taskForm = null;
    function addTaskForm() {
      const form = document.createElement("form");
      form.innerHTML = `
      <input type="text" id="taskInput" required placeholder="write here.." autofocus/>
      <label for="taskPriority">priority:</label>
      <input type="number" id="taskPriority" max="10" min="1" value="10" />
      <input type="checkbox" name="" id="isTaskDone" />
      <button type="submit">Add Task</button>
    `;
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const text = form.querySelector("#taskInput").value;
        const taskPriority = form.querySelector("#taskPriority").value;

        if (form.querySelector("#taskInput").value !== "") {
          value.tasks.push({
            name: text,
            priority: taskPriority,
          });
          const ul = document.createElement("ul");
          const li = document.createElement("li");
          li.innerHTML = `<span>${text}</span>   <span style="color:blue">${taskPriority}</span>`;
          ul.appendChild(li);

          form.innerHTML = "";
          form.appendChild(ul);
          addTaskForm();
        } else {
          form.innerHTML = "";
          return;
        }
        console.log("After log and add");
      });
      taskForm = form;
      tasks.appendChild(form);
    }
    //on clicking on add tasks give input:-
    taskHeading.addEventListener("click", function () {
      if (taskForm) {
        taskForm.remove();
        taskForm = null;
      } else {
        addTaskForm();
      }
    });

    const innerCont = document.createElement("div");

    innerCont.className = "proj-cards";
    innerCont.appendChild(title);
    innerCont.appendChild(removeBtn);
    innerCont.appendChild(desc);
    innerCont.appendChild(dateDisplay);
    innerCont.appendChild(taskHeading);
    innerCont.appendChild(tasks);
    innerCont.appendChild(displayTasks);
    projContainer.appendChild(innerCont);
  });
}

function showProjForm() {
  addProjBtn.hidden = !addProjBtn.hidden;
  const projContainer = document.querySelector("#projContainer");
  projContainer.innerHTML = "";
}

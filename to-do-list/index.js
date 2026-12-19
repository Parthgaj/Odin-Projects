//so we make projects and each project have task in them.
//each project should have  title, desc, dueDate, priority, notes, checklist
//make sure to seperate all the tasks in different modules
// u/i should have view all projects, view each projects sub task edit and view them, delete a todo
//save the projects in localStorage

class Project {
  constructor(title, desc, dueDate, tasks = []) {
    this.title = title;
    this.desc = desc;
    this.dueDate = dueDate;
    this.tasks = tasks;
  }
  setTask(value) {
    this.tasks.push(value);
  }
}
const proj1 = new Project("myproj", "smtg smtg");

const projects = [
  {
    title: "proj1",
    desc: "smtg smtg",
    dueDate: "2026-12-23",
    tasks: ["task1234", "task44"],
  },
];

const addProjBtn = document.querySelector("#addProjBtn");
addProjBtn.addEventListener("submit", addNewProj);

function addNewProj(event) {
  event.preventDefault();
  const title = document.querySelector("#title").value;
  const dueDate = document.querySelector("#dueDate").value;
  const desc = document.querySelector("#desc").value;
  const proj = new Project(title, desc, dueDate, []);
  projects.push(proj);
  showProjForm(); //hide the new proj form
  showProj();
}

function showProj() {
  addProjBtn.hidden = true;
  const projContainer = document.querySelector("#projContainer");
  projContainer.innerHTML = "";

  projects.forEach((value) => {
    const title = document.createElement("h3");
    title.textContent = value.title;
    const desc = document.createElement("p");
    desc.textContent = value.desc;

    const dateDisplay = document.createElement("input");
    dateDisplay.type = "date";
    dateDisplay.value = value.dueDate;

    const taskHeading = document.createElement("div");
    taskHeading.textContent = "add tasks...";

    const tasks = document.createElement("ul");
    if (value.tasks.length !== 0) {
      console.log(value.tasks.length);
      value.tasks.forEach((e) => {
        let task = document.createElement("li");

        let toggleInput = document.createElement("input");
        toggleInput.type = "checkbox";
        toggleInput.addEventListener("change", function () {
          if (this.checked) {
            task.className = "Done";
          } else {
            task.className = "";
          }
        });
        task.textContent = e;
        tasks.appendChild(task);
        tasks.appendChild(toggleInput);
      });
    }

    function addTaskForm() {
      const form = document.createElement("form");
      form.innerHTML = `
      <input type="text" id="taskInput" placeholder="write here.." autofocus/>
      <input type="checkbox" name="" id="isTaskDone" />
    `;
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const text = form.querySelector("#taskInput").value;

        if (text.trim() === "") {
          form.innerHTML = "";
          return;
        }

        value.tasks.push(text);
        if (text == "") return;

        const ul = document.createElement("ul");
        const li = document.createElement("li");
        li.textContent = text;
        ul.appendChild(li);

        form.innerHTML = "";
        form.appendChild(ul);
        addTaskForm();
      });

      tasks.appendChild(form);
      console.log("inside at end oftask form");
    }
    //on clicking on add tasks give input:-
    taskHeading.addEventListener("click", addTaskForm);

    const innerCont = document.createElement("div");

    innerCont.className = "proj-cards";
    innerCont.appendChild(title);
    innerCont.appendChild(desc);
    innerCont.appendChild(dateDisplay);
    innerCont.appendChild(taskHeading);
    innerCont.appendChild(tasks);

    projContainer.appendChild(innerCont);
  });
}

function showProjForm() {
  addProjBtn.hidden = !addProjBtn.hidden;
}

// class Tasks {
//   constructor(title, desc, dueDate, prority, isDone, id) {
//     this.title = title;
//     this.desc = desc;
//     this.dueDate = dueDate;
//     this.prority = prority;
//     this.isDone = isDone;
//     this.id = id;
//   }
//   changeDone() {
//     this.isDone = !this.isDone;
//   }
//   changePriority(value) {
//     this.prority = value;
//   }
// }

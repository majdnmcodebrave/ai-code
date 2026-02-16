 /* ===== NAV ===== */
    function showSection(id) {
      document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
      document.getElementById(id).classList.add("active");

      document.querySelectorAll(".nav-links button").forEach(b => b.classList.remove("active"));
      event.target.classList.add("active");
    }

    /* ===== PLANNER STATE ===== */
    let date = new Date();
    let selected = null;
    let tasks = JSON.parse(localStorage.getItem("tasks")) || {};

    const calendar = document.getElementById("calendar");
    const monthYear = document.getElementById("monthYear");
    const taskList = document.getElementById("taskList");

    function renderCalendar() {
      calendar.innerHTML = "";
      const y = date.getFullYear();
      const m = date.getMonth();
      monthYear.textContent = date.toLocaleString("en", { month: "long", year: "numeric" });

      ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].forEach(d => {
        let e = document.createElement("div");
        e.className = "day-name";
        e.textContent = d;
        calendar.appendChild(e);
      });

      let first = new Date(y, m, 1).getDay();
      let days = new Date(y, m + 1, 0).getDate();

      for (let i = 0; i < first; i++) calendar.appendChild(document.createElement("div"));

      for (let d = 1; d <= days; d++) {
        let el = document.createElement("div");
        el.className = "day";
        el.textContent = d;
        el.onclick = () => selectDate(y, m, d);
        if (selected && selected.day === d && selected.month === m) el.classList.add("active");
        calendar.appendChild(el);
      }
    }

    function selectDate(y,m,d) {
      selected = { year:y, month:m, day:d };
      document.getElementById("selectedDate").textContent = new Date(y,m,d).toDateString();
      renderCalendar();
      renderTasks();
    }

    function changeMonth(v) {
      date.setMonth(date.getMonth() + v);
      renderCalendar();
    }

    function renderTasks() {
      taskList.innerHTML = "";
      if (!selected) return;
      let key = `${selected.year}-${selected.month}-${selected.day}`;
      (tasks[key] || []).forEach((t,i) => {
        let el = document.createElement("div");
        el.className = "task";
        el.innerHTML = `<span>${t}</span><button onclick="deleteTask(${i})">✕</button>`;
        taskList.appendChild(el);
      });
    }

    function addTask() {
      if (!selected) return;
      let input = taskInput.value.trim();
      if (!input) return;
      let key = `${selected.year}-${selected.month}-${selected.day}`;
      tasks[key] = tasks[key] || [];
      tasks[key].push(input);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      taskInput.value = "";
      renderTasks();
    }

    function deleteTask(i) {
      let key = `${selected.year}-${selected.month}-${selected.day}`;
      tasks[key].splice(i,1);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      renderTasks();
    }

    /* ===== NOTES ===== */
    const notesArea = document.getElementById("notesArea");
    notesArea.value = localStorage.getItem("notes") || "";
    notesArea.oninput = () => localStorage.setItem("notes", notesArea.value);

    /* ===== GOALS ===== */
    let goals = JSON.parse(localStorage.getItem("goals")) || [];
    const goalList = document.getElementById("goalList");

    function renderGoals() {
      goalList.innerHTML = "";
      goals.forEach((g,i) => {
        let el = document.createElement("div");
        el.className = "goal" + (g.done ? " done" : "");
        el.innerHTML = `
          <span onclick="toggleGoal(${i})">${g.text}</span>
          <button onclick="removeGoal(${i})">✕</button>
        `;
        goalList.appendChild(el);
      });
    }

    function addGoal() {
      let input = goalInput.value.trim();
      if (!input) return;
      goals.push({ text: input, done:false });
      localStorage.setItem("goals", JSON.stringify(goals));
      goalInput.value = "";
      renderGoals();
    }

    function toggleGoal(i) {
      goals[i].done = !goals[i].done;
      localStorage.setItem("goals", JSON.stringify(goals));
      renderGoals();
    }

    function removeGoal(i) {
      goals.splice(i,1);
      localStorage.setItem("goals", JSON.stringify(goals));
      renderGoals();
    }

    renderCalendar();
    renderGoals();

    
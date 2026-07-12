const register = document.querySelector("#register");
const login = document.querySelector("#login");
const beforeLogin = document.querySelector(".beforeLogin")
const afterLogin = document.querySelector(".afterLogin");

const register_btn = document.getElementById("register_btn")
const login_btn = document.getElementById("login_btn")
const show_username = document.querySelector(".show_username")

const user = JSON.parse(localStorage.getItem("userdata"));


// functions for manage login register and dashboard

function showLogin() {
    beforeLogin.style.display = "flex";
    login.style.display = "block"
    register.style.display = "none"
    afterLogin.style.display = "none"
}
function showRegister() {
    beforeLogin.style.display = "flex";
    register.style.display = "block"
    login.style.display = "none"
    afterLogin.style.display = "none"
}
function showDashboard() {
    afterLogin.style.display = "grid"
    beforeLogin.style.display = "none"

}
const loggedIn = localStorage.getItem("loggedInuser");

if (loggedIn === "true") {
    showDashboard();
    show_username.innerHTML = user.username;
} else {
    showLogin();
}

login_btn.addEventListener("click", showLogin);

register_btn.addEventListener("click", showRegister)
dashboard.addEventListener("click", showDashboard)

const registerform = document.querySelector("#registerform");
const loginform = document.querySelector("#loginform");


// login and register form handle

registerform.addEventListener("submit", (e) => {
    e.preventDefault();

    username = registerform.username.value;
    password = registerform.password.value;

    if (username !== "" || password !== "") {
        let user = {
            username,
            password,
            firstName: "",
            lastName: "",
            email: "",
            mobile: "",
            dob: "",
            about: ""
        }
        localStorage.setItem("userdata", JSON.stringify(user));

    }
    showLogin();

})


loginform.addEventListener("submit", (e) => {
    e.preventDefault()
    username = loginform.username.value;
    password = loginform.password.value;

    const user = JSON.parse(localStorage.getItem("userdata"));

    if (!user) {
        alert("please Register Yourself First😊");
    }

    if (username === user.username && password === user.password) {
        localStorage.setItem("loggedInuser", "true");
        showDashboard();
        console.log(user)
        show_username.innerHTML = user.username;
    } else {
        alert("Invalid Username or Password");
    }
})

// logout events
const logoutBtns = document.querySelectorAll(".out");
logoutBtns.forEach((btn) => {

    btn.addEventListener("click", () => {
        localStorage.removeItem("loggedInuser");
        showLogin();

    });

});
// weather and time functions

const API_KEY = "901e8216578a6fd6612f083381295d44";
const city = document.querySelector(".city");
const time = document.querySelector(".time");
const temp = document.querySelector(".temp");
const weather_type = document.querySelector(".weather_type");
const humidity = document.querySelector(".humidity");
const showtime = document.querySelector(".showtime");

navigator.geolocation.getCurrentPosition((position) => {

    let lat = position.coords.latitude;
    let lon = position.coords.longitude;

    console.log(`latitude is ${lat} and longitude is ${lon}`)

    getweather(lat, lon)
},

    (error) => {
        console.log(error)
        alert("please allow location")
    }
)

async function getweather(lat, lon) {
    let api = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

    let response = await fetch(api);
    let data = await response.json();

    let timezone = data.timezone;
    startclock(timezone)


    console.log(data)



    city.innerHTML = data.name;

    temp.innerHTML = Math.round(data.main.temp);


    weather_type.innerHTML =
        data.weather[0].description;


    humidity.innerHTML =
        data.main.humidity;

}
let curruntHour;
// for  time and date 
function startclock(timezone) {
    setInterval(() => {
        let localtime = new Date(Date.now() + timezone * 1000)
        time.innerHTML = localtime.toUTCString();
        showtime.innerHTML = localtime.toUTCString();
        curruntHour = localtime.getUTCHours();
    }, 1000);
}

// theme manage 

const themediv = document.querySelectorAll("#themediv")

function chaneTheme() {

    themediv.forEach((themebtn) => {

        themebtn.addEventListener("change", (e) => {

            if (e.target.id === "theme") {
                let selectedtheme = e.target.value;

                document.body.classList.remove("dark", "warm", "light")

                if (selectedtheme === "dark") {
                    document.body.classList.add("dark")
                }
                else if (selectedtheme === "warm") {
                    document.body.classList.add("warm")

                }
                else if (selectedtheme === "light") {
                    document.body.classList.add("light")
                }
                else {
                    autotheme()
                }
            }
        });
    })
}
chaneTheme();


function autotheme() {

    if (curruntHour >= 6 && curruntHour < 12) {
        document.body.classList.add("light")

    }

    else if (curruntHour >= 12 && curruntHour < 18) {
        document.body.classList.add("warm")

    }
    else {
        document.body.classList.add("dark")

    }
}

// section manage 

const sections = document.querySelectorAll(".home section");
const options = document.querySelector(".options")

const pages = {
    dashboard: "dashboard",
    daily_planer: "dailyplanersection",
    todos: "todosection",
    pomodoro_timer: "pomodorosection",
    daily_goal: "dailygoalsection",
    setting: "settingsection"
}

function showSection(page) {

    page = pages[page] ? pages[page] : page;

    sections.forEach((section) => {
        section.classList.remove("show-flex",
            "show-block",
            "show-grid")
    })

    const activeSection = document.getElementById(page);

    if (!activeSection) {
        console.error("Section not found :", page);
        return;
    }

    activeSection.classList.add(
        `show-${activeSection.dataset.display}`
    );

}

showSection("dashboard")

options.addEventListener("click", (e) => {

    let clicked = e.target.className;
    let page = pages[clicked]
    if (!clicked) {
        return
    }
    showSection(page);

})
// pomodoro

const pomodoroBtn = document.querySelector(".pomodoro_btn");
const pomodoroPopup = document.querySelector(".pomodoro_form");
const closeBtn = document.querySelector(".closeBtn");
const pomodoroForm = document.getElementById("pomodoroform")
const pomodoro_timer = document.querySelectorAll("#pomodoro_timer h1 span");
const totalsession = document.querySelector(".totalsession");
const minuteShow = pomodoro_timer[0]
const secondShow = pomodoro_timer[1]
const microsecShow = pomodoro_timer[2]



let pomodoroData = JSON.parse(localStorage.getItem("pomodoroTime")) || [];

let timer;
let totalsecond = 25 * 60;


function openPopup() {
    pomodoroPopup.style.display = "flex"
}
function closePopup() {
    pomodoroPopup.style.display = "none"
}

closeBtn.addEventListener("click", closePopup);


pomodoroBtn.addEventListener("click", () => {

    if (pomodoroBtn.innerHTML == "Start") {
        pomodoroForm.reset();
        let currentSubject = "";
        openPopup()
    }
    else {
        clearInterval(timer)
        savepomodoro("stoped")
        pomodoroBtn.innerHTML = "Start"
    }
});

// form submit event 
pomodoroForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let subject = pomodoroForm.subject.value;

    if (subject.trim() == "") {
        alert("please Enter Your Subject")
        return
    }
    closePopup()
    currentSubject = subject;
    startpomodoro()

});

// for condown start
let totalmilisec;
let totalspend = 0;

function startpomodoro() {

    clearInterval(timer)

    totalmilisec = 25 * 60 * 1000;
    totalsecond = 0
    pomodoroBtn.innerHTML = "Stop";

    timer = setInterval(() => {
        totalmilisec -= 10;
        totalspend += 10;

        let minit = Math.floor(totalmilisec / (60 * 1000));
        let second = Math.floor((totalmilisec % (60 * 1000)) / 1000);
        let milisecond = Math.floor((totalmilisec % 1000) / 10);

        minuteShow.innerHTML = minit < 10 ? "0" + minit : minit;
        secondShow.innerHTML = second < 10 ? "0" + second : second;
        microsecShow.innerHTML = milisecond < 10 ? "0" + milisecond : milisecond;

        if (totalmilisec <= 0) {
            clearInterval(timer);
            savepomodoro("completed");
            pomodoroBtn.innerHTML = "Start";
            alert("pomodoro complete");
        }

    }, 10);
}

// stop pomodoro and save tro localstorage

function savepomodoro(status) {
    let spendsecond = Math.floor(totalspend / 1000);
    let obj = {
        subject: currentSubject,
        focustime: 25,
        spendtime: spendsecond,
        status: status,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString()
    }
    pomodoroData.push(obj);
    localStorage.setItem("pomodoroTime", JSON.stringify(pomodoroData))
    console.log(pomodoroData)
    showPomodoro();
};


// showing pomodoro history in section

const pomodoro_histry = document.querySelector(".pomodoro_histry");

pomodoro_histry.addEventListener("click", () => {
    showSection("pomodorosection")
});

const pomodoro_history_box = document.querySelector(".pomodoro_history_box");

totalsession.innerHTML = `Total Session ${pomodoroData.length}`;
function showPomodoro() {

    pomodoro_history_box.innerHTML = "";

    pomodoroData.forEach((pomodoro, index) => {

        pomodoro_history_box.innerHTML += `
 <div class="history_cards">

                        <div class="history_card completed">

                            <div class="history_info">
                                <h3>${pomodoro.subject}</h3>
                                <p>Target Time:- ${pomodoro.focustime}</p>
                                <p>Time Spend:-  ${pomodoro.spendtime}</p>
                                <p>Status:-  ${pomodoro.status}</p>
                                <span>Date:-  ${pomodoro.date}</span>
                                <span>Time:-  ${pomodoro.time}</span>
                            </div>

                            <div class="history_badge success">
                                ✓
                            </div>
                        </div>

                    </div>`
    })
}
showPomodoro();


// ==============================
// Daily Goal
// ==============================

const goal_popup = document.querySelector(".goal_popup");
const goalForm = document.getElementById("goalForm");
const goal_closeBtn = document.querySelector(".goal_closeBtn");
const setGoalBtn = document.querySelectorAll(".setGoalBtn");
const dashboardGoalTitle = document.getElementById("dashboardGoalTitle");
const dashboardGoalDescription = document.getElementById("goalDescription");
const goalCompletedTodo = document.getElementById("goalCompletedTodo");
const goalTotalTodo = document.getElementById("goalTotalTodo");
const goalCompletedPlanner = document.getElementById("goalCompletedPlanner");
const goalTotalPlanner = document.getElementById("goalTotalPlanner");
const goalPercent = document.getElementById("goalPercent");
const goalProgressBar = document.getElementById("goalProgressBar");
const goalStatus = document.querySelector(".goal_status");

// Goal Section
const goalTitle = document.getElementById("goalTitle");
const goalDescription = document.getElementById("goalDescription");
const goalSectionBar = document.getElementById("goalSectionBar");
const goalSectionPercent = document.getElementById("goalSectionPercent");
const goalCompletedCount = document.getElementById("goalCompletedCount");
const goalPendingCount = document.getElementById("goalPendingCount");
const goalTotalCount = document.getElementById("goalTotalCount");
const todoProgress = document.getElementById("todoProgress");
const plannerProgress = document.getElementById("plannerProgress");


let dailyGoal = JSON.parse(localStorage.getItem("dailyGoal")) || null;




function openGoalPopup() {

    goal_popup.style.display = "flex";

}




function closeGoalPopup() {

    goal_popup.style.display = "none";

    goalForm.reset();

}
function setgoalbtn() {

    setGoalBtn.forEach((goalBtn)=>{

       goalBtn.addEventListener("click", openGoalPopup);
    })
}
setgoalbtn();
goal_closeBtn.addEventListener("click", closeGoalPopup);




goalForm.addEventListener("submit", (e) => {

    e.preventDefault();

    let title = goalForm.goalTitle.value.trim();
    let description = goalForm.goalDescription.value.trim();

    if (title == "") {

        alert("Please Enter Goal Title");
        return;

    }

    dailyGoal = {

        title,
        description,
        status: "In Progress",
        completedTodo: 0,
        totalTodo: 0,
        completedPlanner: 0,
        totalPlanner: 0,
        date: new Date().toISOString().split("T")[0]

    }

    localStorage.setItem("dailyGoal", JSON.stringify(dailyGoal));

    showGoal();

    closeGoalPopup();

})




function showGoal() {

    if (!dailyGoal) {

        // Dashboard
        dashboardGoalTitle.textContent = "No Goal Set";
        dashboardGoalDescription.textContent =
            "Start by setting today's main objective.";

        goalCompletedTodo.textContent = 0;
        goalTotalTodo.textContent = 0;

        goalCompletedPlanner.textContent = 0;
        goalTotalPlanner.textContent = 0;

        goalPercent.textContent = "0%";
        goalProgressBar.style.width = "0%";

        goalStatus.textContent = "Not Started";

        // Goal Section

        goalTitle.textContent = "No Goal Set";
        goalDescription.textContent =
            "Set today's main objective.";

        goalSectionPercent.textContent = "0%";
        goalSectionBar.style.width = "0%";

        goalCompletedCount.textContent = 0;
        goalPendingCount.textContent = 0;
        goalTotalCount.textContent = 0;

        todoProgress.textContent = "0 / 0";
        plannerProgress.textContent = "0 / 0";

        return;
    }

    // --------------------------
    // Goal Information
    // --------------------------

    dashboardGoalTitle.textContent = dailyGoal.title;
    dashboardGoalDescription.textContent = dailyGoal.description;

    goalTitle.textContent = dailyGoal.title;
    goalDescription.textContent = dailyGoal.description;

    const today = dailyGoal.date;

    // --------------------------
    // Todo
    // --------------------------

    const todos =
        JSON.parse(localStorage.getItem("todos")) || [];

    const todayTodos =
        todos.filter(todo => todo.goalDate === today);

    const totalTodo = todayTodos.length;

    const completedTodo =
        todayTodos.filter(todo => todo.completed).length;

    // --------------------------
    // Planner
    // --------------------------

    const planners =
        JSON.parse(localStorage.getItem("dailyplannerData")) || [];

    const todayPlanners =
        planners.filter(plan => plan.goalDate === today);

    const totalPlanner = todayPlanners.length;

    const completedPlanner =
        todayPlanners.filter(plan => plan.completed).length;

    // --------------------------
    // Calculation
    // --------------------------

    const total = totalTodo + totalPlanner;

    const completed =
        completedTodo + completedPlanner;

    const pending = total - completed;

    const percent =
        total === 0
            ? 0
            : Math.round((completed / total) * 100);

    // --------------------------
    // Dashboard Update
    // --------------------------

    goalCompletedTodo.textContent = completedTodo;
    goalTotalTodo.textContent = totalTodo;

    goalCompletedPlanner.textContent = completedPlanner;
    goalTotalPlanner.textContent = totalPlanner;

    goalPercent.textContent = percent + "%";
    goalProgressBar.style.width = percent + "%";

    // --------------------------
    // Goal Section Update
    // --------------------------

    goalSectionPercent.textContent = percent + "%";
    goalSectionBar.style.width = percent + "%";

    goalCompletedCount.textContent = completed;
    goalPendingCount.textContent = pending;
    goalTotalCount.textContent = total;

    todoProgress.textContent =
        `${completedTodo} / ${totalTodo}`;

    plannerProgress.textContent =
        `${completedPlanner} / ${totalPlanner}`;

    // --------------------------
    // Status
    // --------------------------

    if (percent === 0) {

        goalStatus.textContent = "Not Started";

    } else if (percent === 100) {

        goalStatus.textContent = "Completed ✅";

    } else {

        goalStatus.textContent = "In Progress";

    }

}



showGoal();

// daily planer 
const addPlannerBtn = document.querySelectorAll(".add_planner_btn");
const planner_popup = document.querySelector(".planner_popup");
const planer_closeBtn = document.querySelector(".planer_closeBtn");
const plannerForm = document.querySelector("#plannerForm")


function dailyplanerPopup() {
    planner_popup.style.display = "flex"
}
function dailyplanerPopupclose() {
    planner_popup.style.display = "none"
}
document.addEventListener("click", (e) => {

    if (e.target.classList.contains("add_planner_btn")) {

        dailyplanerPopup();

    }

});


planer_closeBtn.addEventListener("click", dailyplanerPopupclose)

let dailyPlanerData = JSON.parse(localStorage.getItem("dailyplannerData")) || [];
let editIndex = null;


plannerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let planerTitle = plannerForm.title.value;
    let description = plannerForm.description.value;
    let date = plannerForm.date.value;
    let startTime = plannerForm.startTime.value;
    let endTime = plannerForm.endTime.value;
    let priority = plannerForm.priority.value;

    let obj = {
        planerTitle,
        description,
        date: date,
        startTime,
        endTime, priority,
        goalDate: date

    }

    if (editIndex === null) {

        dailyPlanerData.push(obj);
    } else {
        dailyPlanerData[editIndex] = obj;
        editIndex = null;
    }

    localStorage.setItem("dailyplannerData", JSON.stringify(dailyPlanerData));
    console.log(dailyPlanerData)
    showDashboardPlanner();
    showPlanner();

    plannerForm.reset();
    dailyplanerPopupclose();
    showGoal();
})


// show daily planer 

const planner_cards = document.querySelector(".planner_cards");


console.log("dailyPlanerData", dailyPlanerData)


function showPlanner() {


    planner_cards.innerHTML = ""
    dailyPlanerData.forEach((dailyplanner, index) => {
        console.log(dailyplanner)
        planner_cards.innerHTML += `

        <div class="planner_card">

            <div class="planner_top">

                <h2>${dailyplanner.planerTitle}</h2>

                <span class="priority ${dailyplanner.priority}">
                    ${dailyplanner.priority}
                </span>

            </div>


            <p class="planner_desc">
                ${dailyplanner.description}
            </p>


            <div class="planner_time">

                <span>
                    📅 ${dailyplanner.date}
                </span>

                <span>
                    ⏰ ${dailyplanner.startTime}
                     -
                    ${dailyplanner.endTime}
                </span>

            </div>


            <div class="planner_action">

                

                <div>

                    <button class="edit_btn" data-index=${index}>
                        Edit
                    </button>

                    <button data-index="${index}"
class="delete_btn">Delete</button>

                </div>

            </div>

        </div>

        `;
    })
    editPlanner();
    deleteplanner();
    showGoal();
}
const daily_planer = document.querySelector("#daily_planer");


function deleteplanner() {
    const delete_btn = document.querySelectorAll(".delete_btn");

    console.log("delete buton")
    delete_btn.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            let index = e.target.dataset.index;
            dailyPlanerData.splice(index, 1);
            localStorage.setItem("dailyplannerData", JSON.stringify(dailyPlanerData));
            showPlanner();
            showDashboardPlanner();


        });
    });
}


function showDashboardPlanner() {
    daily_planer.innerHTML = "";

    let today = new Date();

    let todayDate = today.toISOString().split("T")[0];

    let curruntTime = today.toTimeString().slice(0, 5);
    let todayplanner = dailyPlanerData.filter((planner) => {

        return planner.date === todayDate &&
            planner.startTime <= curruntTime &&
            planner.endTime >= curruntTime;
    });

    if (todayplanner.length === 0) {
        daily_planer.innerHTML = `
             <h2>📅 Daily Planner</h2>

                    <div class="planner_empty">

                        <h3>No Planner For Today</h3>

                        <p>
                            You don't have any planner for today.
                        </p>

                        <button class="add_planner_btn">
                            + Add Planner
                        </button>

                    </div>`;
        return

    };
    let planner = todayplanner[0];

    let realIndex = dailyPlanerData.indexOf(planner);

    daily_planer.innerHTML = `

        <h2>📅 Daily Planner</h2>

        <div class="planner_card">

            <h2> Today Goal:- ${planner.planerTitle}</h2>

            <p> Description${planner.description}</p>


            <p>
           Start Time:- ⏰ ${planner.startTime} <br> End Time:- ⏰ ${planner.endTime}
            </p>


            <p>
            Priority : ${planner.priority}
            </p>


            <div class="planner_action">
                            
                            <div>
                                <button class="edit_btn">Edit</button>
                                <button data-index="${realIndex}"
class="delete_btn">Delete</button>
                            </div>
                        </div>

        </div>

    `;
    editPlanner();
    deleteplanner();
    showGoal();
}

showDashboardPlanner();
showPlanner()
showGoal();

setInterval(() => {
    showDashboardPlanner();
    showGoal();
}, 60000);




function editPlanner() {
    const edit_btn = document.querySelectorAll(".edit_btn");
    edit_btn.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            editIndex = e.target.dataset.index;
            let planner = dailyPlanerData[editIndex]
            plannerForm.title.value = planner.planerTitle;
            plannerForm.description.value = planner.description;
            plannerForm.date.value = planner.date;
            plannerForm.startTime.value = planner.startTime;
            plannerForm.endTime.value = planner.endTime;
            plannerForm.priority.value = planner.priority;

            dailyplanerPopup();
        })
    })

}
// todo functions

const todo_closeBtn = document.querySelector(".todo_closeBtn");
const todo_popup = document.querySelector(".todo_popup");

const addtodo_popup = document.querySelector(".addtodo_popup");

function addtodoPopup() {
    todo_popup.style.display = "flex";
}
function closetodoPopup() {
    todo_popup.style.display = "none";
}
addtodo_popup.addEventListener("click", addtodoPopup);
todo_closeBtn.addEventListener("click", closetodoPopup);

const todoForm = document.querySelector("#todoForm");
// const todoContainer = document.querySelector("#todos");

function getCurrentTodo() {

    const today = new Date().toISOString().split("T")[0];

    const now = new Date();

    const currentMinutes =
        now.getHours() * 60 + now.getMinutes();

    const todos = JSON.parse(localStorage.getItem("todos")) || [];

    const runningTodo = todos.find(todo => {

        if (todo.completed) return false;

        if (todo.date !== today) return false;

        const [sh, sm] = todo.startTime.split(":").map(Number);
        const [eh, em] = todo.endTime.split(":").map(Number);

        const start = sh * 60 + sm;
        const end = eh * 60 + em;

        return currentMinutes >= start &&
            currentMinutes <= end;

    });

    return runningTodo;

}
const tododashboard = document.querySelector("#todos");

function renderDashboardTodo() {

    const todo = getCurrentTodo();

    if (!todo) {

        tododashboard.innerHTML = `

            <h2>📝 Todo List</h2>

            <div class="todoEmpty">

                <h3>No Running Task</h3>

                <p>
                    You don't have any task right now.
                </p>

                <button class="addtodo_popup">
                    + Add Todo
                </button>

            </div>

        `;

        document
            .querySelector(".addtodo_popup")
            .addEventListener("click", addtodoPopup);

        return;
    }

    tododashboard.innerHTML = `

        <h2>📝 Current Task</h2>

        <div class="todoCard">

            <div>

                <h3> Task:- ${todo.title}</h3>

                <p>Details:- ${todo.description}</p>

                <small>
                   Start Time 📅 ${todo.date}
                </small>

                <br>

                <small>
                    End Time⏰ ${todo.startTime} - ${todo.endTime}
                </small>

            </div>

            <span class="priority ${todo.priority.toLowerCase()}">
              Priority:-  ${todo.priority}
            </span>

        </div>

    `;

}

const todoList = document.querySelector("#todoList");

function renderTodoSection() {

    const todos =
        JSON.parse(localStorage.getItem("todos")) || [];

    if (!todos.length) {

        todoList.innerHTML = "<h3>No Todo Found.</h3>";

        return;
    }

    let html = "";

    todos.forEach(todo => {

        html += `

        <div class="todoCard">

            <div>

                <h3> Todo Title :- ${todo.title}</h3>

                <p> Details:- ${todo.description}</p>

                <small>
                 Date:-   📅 ${todo.date}
                </small>

                <br>

                <small>
                   Start Time:-  ⏰ ${todo.startTime} - ${todo.endTime}
                </small>

                <br>

                <small>
               End Time:-     📂 ${todo.category}
                </small>

            </div>

            <div>

                <span class="priority ${todo.priority.toLowerCase()}">
                 Priopity:-   ${todo.priority}
                </span>

            </div>

        </div>

        `;

    });

    todoList.innerHTML = html;

}

let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Form Submit
todoForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const todo = {
        id: Date.now(),

        title: document.querySelector("#todoTitle").value,
        description: document.querySelector("#todoDescription").value,

        date: document.querySelector("#todoDate").value,

        priority: document.querySelector("#priority").value,

        startTime: document.querySelector("#startTime").value,

        endTime: document.querySelector("#endTime").value,

        category: document.querySelector("#category").value,

        completed: false,
        goalDate: document.querySelector("#todoDate").value

    };

    todos.push(todo);

    localStorage.setItem("todos", JSON.stringify(todos));

    todoForm.reset();

    closetodoPopup();

    renderDashboardTodo();

    renderTodoSection();
    showGoal();
});
renderDashboardTodo();

renderTodoSection();
showGoal();

// motivation (in this section we use try catch for battter error heandling )
const quoteText = document.querySelector("#quoteText");

const quoteAuthor = document.querySelector("#quoteAuthor");

async function getMotivation() {

    try {

        const today = new Date().toDateString();

        const savedDate = localStorage.getItem("quoteDate");

        const savedQuote =
            JSON.parse(localStorage.getItem("dailyQuote"));

        if (savedDate === today && savedQuote) {

            quoteText.textContent = savedQuote.quote;

            quoteAuthor.textContent = "- " + savedQuote.author;

            return;

        }

        const response = await fetch(
            "https://dummyjson.com/quotes/random"
        );

        const data = await response.json();

        quoteText.textContent = data.quote;

        quoteAuthor.textContent = "- " + data.author;

        localStorage.setItem(
            "quoteDate",
            today
        );

        localStorage.setItem(
            "dailyQuote",
            JSON.stringify(data)
        );

    }

    catch (error) {

        quoteText.textContent =
            "Stay positive. Keep learning. Keep growing.";

        quoteAuthor.textContent = "- Productive Hub";

        console.log(error);

    }

}

getMotivation();

// setting
const gotoSettingBtn = document.querySelector(".gotoSettingBtn");
const settingForm = document.querySelector("#settingForm");
const setting_container = document.querySelector(".setting_container");

console.log(setting_container);
gotoSettingBtn.addEventListener("click", () => {
    console.log("Button Clicked");

    showSection("setting")


    setting_container.innerHTML = `
        <form id="settingForm">

            <h2>👤 Profile Information</h2>

            <div class="setting_grid">

                <div class="setting_input">
                    <label>First Name</label>
                    <input type="text" name="firstName">
                </div>

                <div class="setting_input">
                    <label>Last Name</label>
                    <input type="text" name="lastName">
                </div>

                <div class="setting_input">
                    <label>Username</label>
                    <input type="text" name="username">
                </div>

                <div class="setting_input">
                    <label>Email</label>
                    <input type="email" name="email">
                </div>

                <div class="setting_input">
                    <label>Mobile</label>
                    <input type="tel" name="mobile">
                </div>

                <div class="setting_input">
                    <label>Date of Birth</label>
                    <input type="date" name="dob">
                </div>

            </div>

            <div class="setting_input">
                <label>About</label>
                <textarea name="about"></textarea>
            </div>

            <button class="saveSettingBtn">
                💾 Save Changes
            </button>

        </form>
    `;
    console.log("drsvgdsv")
    initSettingForm();


})
function initSettingForm() {

    const settingForm =
        document.getElementById("settingForm");

    let user =
        JSON.parse(localStorage.getItem("userdata")) || {};

    // Load Data

    settingForm.firstName.value =
        user.firstName || "";

    settingForm.lastName.value =
        user.lastName || "";

    settingForm.username.value =
        user.username || "";

    settingForm.email.value =
        user.email || "";

    settingForm.mobile.value =
        user.mobile || "";

    settingForm.dob.value =
        user.dob || "";

    settingForm.about.value =
        user.about || "";

    // Save

    settingForm.addEventListener("submit", (e) => {

        e.preventDefault();

        user.firstName =
            settingForm.firstName.value;

        user.lastName =
            settingForm.lastName.value;

        user.username =
            settingForm.username.value;

        user.email =
            settingForm.email.value;

        user.mobile =
            settingForm.mobile.value;

        user.dob =
            settingForm.dob.value;

        user.about =
            settingForm.about.value;

        localStorage.setItem(
            "userdata",
            JSON.stringify(user)
        );

        show_username.textContent =
            user.username;

        alert("Profile Updated Successfully");

    });

}
const logo= document.querySelector(".logo h2");
logo.addEventListener("click",()=>{
    showSection("dashboard");
});

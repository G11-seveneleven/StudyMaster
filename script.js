/* =====================================
   ログイン処理
===================================== */
function initializeLogin() {
    const loginForm = document.getElementById("loginForm");
    if (!loginForm) return;

    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        if (email === "") {
            alert("メールアドレスを入力してください");
            return;
        }

        if (password === "") {
            alert("パスワードを入力してください");
            return;
        }

        /* ダミー認証 */
        const correctEmail = "2024cs001@studymaster.jp";
        const correctPassword = "password";

        if (email === correctEmail && password === correctPassword) {
            alert("ログイン成功");
            window.location.href = "dashboard.html";
        } else {
            alert("メールアドレスまたはパスワードが違います");
        }
    });
}

/* =====================================
   共通処理
===================================== */
function getTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getRemainingText(deadline) {
    const diff = new Date(deadline) - new Date();

    if (diff <= 0) {
        return "期限切れ";
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (days > 0) return `残り${days}日`;
    if (hours > 0) return `残り${hours}時間`;
    return `残り${minutes}分`;
}

function formatDeadline(deadline) {
    return new Date(deadline).toLocaleString("ja-JP", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
    });
}

/* =====================================
   ダッシュボード
===================================== */
function renderDashboard() {
    const urgentGrid = document.getElementById("urgentGrid");
    const upcomingGrid = document.getElementById("upcomingGrid");
    const count = document.getElementById("weeklyTaskCount");
    const progressBar = document.getElementById("taskProgressBar");

    if (!urgentGrid || !upcomingGrid || !count) return;

    const tasks = getTasks().sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

    count.innerHTML = `${tasks.length}<span>件</span>`;

    if (progressBar) {
        progressBar.style.width = `${Math.min(tasks.length * 12.5, 100)}%`;
    }

    urgentGrid.innerHTML = "";
    upcomingGrid.innerHTML = "";

    if (tasks.length === 0) {
        urgentGrid.innerHTML = `<div class="empty-state">緊急の課題はありません</div>`;
        upcomingGrid.innerHTML = `<div class="empty-state">今後の予定はありません</div>`;
        return;
    }

    tasks.forEach((task) => {
        const diffDays = (new Date(task.deadline) - new Date()) / (1000 * 60 * 60 * 24);

        if (diffDays <= 2) {
            urgentGrid.innerHTML += `
                <div class="task-card urgent">
                    <span class="badge">緊急</span>
                    <h3>${task.taskName}</h3>
                    <p>${task.subject}</p>
                    <div class="task-footer">
                        <span>${formatDeadline(task.deadline)}</span>
                        <strong>${getRemainingText(task.deadline)}</strong>
                    </div>
                </div>
            `;
        } else {
            upcomingGrid.innerHTML += `
                <div class="schedule-card">
                    <h3>${task.taskName}</h3>
                    <p>${task.subject}</p>
                    <div class="schedule-footer">
                        <span>${new Date(task.deadline).toLocaleDateString("ja-JP")}</span>
                        <span class="remain">${getRemainingText(task.deadline)}</span>
                    </div>
                </div>
            `;
        }
    });

    if (urgentGrid.innerHTML.trim() === "") {
        urgentGrid.innerHTML = `<div class="empty-state">緊急の課題はありません</div>`;
    }

    if (upcomingGrid.innerHTML.trim() === "") {
        upcomingGrid.innerHTML = `<div class="empty-state">今後の予定はありません</div>`;
    }
}

/* =====================================
   課題一覧
===================================== */
function loadTaskList() {
    const container = document.getElementById("taskListContainer");
    if (!container) return;

    const tasks = getTasks().sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
    container.innerHTML = "";

    if (tasks.length === 0) {
        container.innerHTML = `<div class="empty-state">登録されている課題はありません</div>`;
        return;
    }

    tasks.forEach((task) => {
        container.innerHTML += `
            <div class="task-card">
                <div class="task-left">
                    <h3>${task.taskName}</h3>
                    <p>${task.subject}</p>
                </div>

                <div class="task-right">
                    <div>${formatDeadline(task.deadline)}</div>
                    <strong>${getRemainingText(task.deadline)}</strong>
                    <button class="btn-complete-task" onclick="completeTask(${task.id})">
                        完了
                    </button>
                </div>
            </div>
        `;
    });
}

function completeTask(taskId) {
    const result = confirm("この課題を完了にしますか？");
    if (!result) return;

    const updatedTasks = getTasks().filter((task) => task.id !== taskId);
    saveTasks(updatedTasks);

    loadTaskList();
    renderDashboard();
}

/* =====================================
   初期化
===================================== */
document.addEventListener("DOMContentLoaded", () => {
    initializeLogin();
    renderDashboard();
    loadTaskList();

    setInterval(() => {
        renderDashboard();
        loadTaskList();
    }, 60000);
});

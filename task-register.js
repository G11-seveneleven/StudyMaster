document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("taskForm");

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();

            const taskName = document.getElementById("taskName").value.trim();
            const subject = document.getElementById("subject").value.trim();
            const deadline = document.getElementById("deadline").value;

            if (taskName === "" || subject === "" || deadline === "") {
                alert("すべての項目を入力してください。");
                return;
            }

            const taskData = {
                id: Date.now(),
                taskName,
                subject,
                deadline,
                createdAt: new Date().toISOString()
            };

            const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
            tasks.push(taskData);
            localStorage.setItem("tasks", JSON.stringify(tasks));

            const content = `課題名: ${taskName}\n科目名: ${subject}\n締切日時: ${deadline}`;
            const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
            const link = document.createElement("a");

            link.href = URL.createObjectURL(blob);
            link.download = `${taskName}.txt`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(link.href);

            sessionStorage.setItem("taskName", taskName);
            sessionStorage.setItem("subject", subject);
            sessionStorage.setItem("deadline", deadline);

            window.location.href = "task-complete.html";
        });
    }

    const taskTitle = document.getElementById("taskTitle");

    if (taskTitle) {
        taskTitle.textContent = "課題名 : " + (sessionStorage.getItem("taskName") || "");
        document.getElementById("subjectName").textContent = "科目 : " + (sessionStorage.getItem("subject") || "");
        document.getElementById("deadlineInfo").textContent = "締切 : " + (sessionStorage.getItem("deadline") || "");
    }
});

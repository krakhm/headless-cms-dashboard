// load all three sections from one file
async function loadDashboard() {
    const projects = document.getElementById("projects");
    const orders = document.getElementById("orders");
    const stats = document.getElementById("stats");

    try {
        const response = await fetch("dashboard.json");

        if (!response.ok) {
            throw new Error("Dashboard request failed: " + response.status);
        }

        const data = await response.json();

        // projects table
        data.projects.forEach(function(project) {
            projects.insertAdjacentHTML("beforeend", `
                <tr>
                    <td><i class="${project.icon}"></i> ${project.name}</td>
                    <td><i class="bi bi-people-fill"></i> ${project.members}</td>
                    <td>${project.budget}</td>
                    <td>
                        <span class="completion">${project.completion}%</span>
                        <progress class="progress" value="${project.completion}" max="100" aria-label="${project.name} completion"></progress>
                    </td>
                </tr>
            `);
        });

        // orders timeline
        data.orders.forEach(function(order) {
            orders.insertAdjacentHTML("beforeend", `
                <div class="order">
                    <i class="${order.icon}"></i>
                    <div>
                        <strong>${order.title}</strong>
                        <small>${order.date}</small>
                    </div>
                </div>
            `);
        });

        // active user statistics
        data.stats.forEach(function(stat) {
            stats.insertAdjacentHTML("beforeend", `
                <div class="col-6 col-xl-3">
                    <small class="muted">
                        <i class="${stat.icon}"></i> ${stat.label}
                    </small>
                    <h6 class="mt-2">${stat.value}</h6>
                    <progress class="progress" value="${stat.progress}" max="100" aria-label="${stat.label} progress"></progress>
                </div>
            `);
        });
    } catch (error) {
        console.error(error);
        stats.textContent = "Dashboard data could not load. Please refresh the page.";
    }
}

loadDashboard();

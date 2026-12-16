
// sales overview chart
const salesChart = document.getElementById("salesChart");
const ctx = salesChart.getContext("2d");

// gradient colours for the graph
const tealGradient = ctx.createLinearGradient(0, 0, 0, 300);
tealGradient.addColorStop(0, "rgba(79, 209, 197, 0.6)");
tealGradient.addColorStop(1, "rgba(79, 209, 197, 0.02)");

const greyGradient = ctx.createLinearGradient(0, 0, 0, 300);
greyGradient.addColorStop(0, "rgba(45, 55, 72, 0.35)");
greyGradient.addColorStop(1, "rgba(45, 55, 72, 0.02)");

new Chart(salesChart, {
    type: "line",
    data: {
        labels: [
            "Jan", "Feb", "Mar", "Apr", "May", "Jun",
            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
        ],
        datasets: [
            {
                label: "Sales",
                data: [180, 220, 210, 350, 360, 470, 380, 300, 360, 220, 400, 430],
                borderColor: "#4fd1c5",
                backgroundColor: tealGradient,
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointRadius: 0
            },
            {
                label: "Previous sales",
                data: [500, 180, 180, 270, 220, 210, 250, 220, 120, 130, 170, 130],
                borderColor: "#2d3748",
                backgroundColor: greyGradient,
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointRadius: 0
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            y: {
                min: 0,
                max: 500,
                ticks: {
                    stepSize: 100,
                    color: "#a0aec0"
                },
                grid: {
                    color: "#e2e8f0"
                },
                border: {
                    display: false
                }
            },
            x: {
                ticks: {
                    color: "#a0aec0"
                },
                grid: {
                    display: false
                },
                border: {
                    display: false
                }
            }
        }
    }
});

// active users bar chart
const usersChart = document.getElementById("usersChart");

new Chart(usersChart, {
    type: "bar",
    data: {
        labels: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
        datasets: [
            {
                label: "Active users",
                data: [330, 240, 120, 300, 520, 430, 490, 300, 170],
                backgroundColor: "#ffffff",
                borderRadius: 5,
                borderSkipped: false,
                barThickness: 7
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            y: {
                min: 0,
                max: 600,
                ticks: {
                    stepSize: 100,
                    color: "#ffffff"
                },
                grid: {
                    display: false
                },
                border: {
                    display: false
                }
            },
            x: {
                display: false
            }
        }
    }
});

// demo sign in form
const signInForm = document.getElementById("signInForm");

signInForm.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("This is a demo sign in form.");

    const modal = bootstrap.Modal.getInstance(
        document.getElementById("signInModal")
    );

    modal.hide();
    signInForm.reset();
});

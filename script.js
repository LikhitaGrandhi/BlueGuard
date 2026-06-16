let reports = JSON.parse(localStorage.getItem("reports")) || [];

displayReports();

function addReport() {

    const waterBody = document.getElementById("waterBody").value.trim();
    const location = document.getElementById("location").value.trim();
    const severity = document.getElementById("severity").value;
    const description = document.getElementById("description").value.trim();

    if (
        waterBody === "" ||
        location === "" ||
        description === ""
    ) {
        alert("Please fill all fields!");
        return;
    }

    const report = {
        waterBody,
        location,
        severity,
        description,
        date: new Date().toLocaleDateString()
    };

    reports.push(report);

    localStorage.setItem(
        "reports",
        JSON.stringify(reports)
    );

    document.getElementById("waterBody").value = "";
    document.getElementById("location").value = "";
    document.getElementById("description").value = "";

    displayReports();
}

function displayReports() {

    const reportsDiv = document.getElementById("reports");

    const searchText = document
        .getElementById("search")
        .value
        .toLowerCase();

    reportsDiv.innerHTML = "";

    const filteredReports = reports.filter(report =>
        report.waterBody.toLowerCase().includes(searchText) ||
        report.location.toLowerCase().includes(searchText) ||
        report.severity.toLowerCase().includes(searchText)
    );

    document.getElementById("total").innerText =
        reports.length;

    document.getElementById("highCount").innerText =
        reports.filter(r => r.severity === "High").length;

    document.getElementById("mediumCount").innerText =
        reports.filter(r => r.severity === "Medium").length;

    document.getElementById("lowCount").innerText =
        reports.filter(r => r.severity === "Low").length;

    if (filteredReports.length === 0) {
        reportsDiv.innerHTML =
            "<h3>No reports found.</h3>";
        return;
    }

    filteredReports.forEach((report, index) => {

        let severityClass = "";

        if (report.severity === "High") {
            severityClass = "high";
        } else if (report.severity === "Medium") {
            severityClass = "medium";
        } else {
            severityClass = "low";
        }

        reportsDiv.innerHTML += `
            <div class="card ${severityClass}">
                
                <h3>${report.waterBody}</h3>

                <p><strong>📍 Location:</strong> ${report.location}</p>

                <p><strong>⚠ Severity:</strong> ${report.severity}</p>

                <p><strong>📝 Description:</strong> ${report.description}</p>

                <p><strong>📅 Reported On:</strong> ${report.date}</p>

                <button
                    class="delete-btn"
                    onclick="deleteReport(${index})">
                    Delete Report
                </button>

            </div>
        `;
    });
}

function deleteReport(index) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this report?"
    );

    if (!confirmDelete) {
        return;
    }

    reports.splice(index, 1);

    localStorage.setItem(
        "reports",
        JSON.stringify(reports)
    );

    displayReports();
}
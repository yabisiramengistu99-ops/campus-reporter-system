window.onload = function () {

  let reports = JSON.parse(localStorage.getItem("reports")) || [];

  for (let i = 0; i < reports.length; i++) {
    displayReport(reports[i], i);
  }
};


// REPORT CREATION
function reportProblem() {

  let title = document.getElementById("title").value;
  let description = document.getElementById("description").value;
  let imageInput = document.getElementById("image");

  if (title === "" || description === "") {
    alert("Please fill title and description");
    return;
  }

  let reader = new FileReader();

  reader.onload = function (e) {

    let imageData = "";

    if (imageInput.files && imageInput.files[0]) {
      imageData = e.target.result;
    }

    let reports = JSON.parse(localStorage.getItem("reports")) || [];

    let report = {
      title: title,
      description: description,
      image: imageData,
      status: "PENDING"
    };

    reports.push(report);

    localStorage.setItem("reports", JSON.stringify(reports));

    renderAllReports();
  };

  if (imageInput.files && imageInput.files[0]) {
    reader.readAsDataURL(imageInput.files[0]);
  } else {

    let reports = JSON.parse(localStorage.getItem("reports")) || [];

    let report = {
      title: title,
      description: description,
      image: "",
      status: "PENDING"
    };

    reports.push(report);

    localStorage.setItem("reports", JSON.stringify(reports));

    renderAllReports();
  }

  document.getElementById("title").value = "";
  document.getElementById("description").value = "";
  document.getElementById("image").value = "";
}


// DISPLAY ONE REPORT
function displayReport(report, index) {

  let card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <h3>${report.title}</h3>
    <p>${report.description}</p>

    <p><b>Status:</b> ${report.status}</p>

    <select onchange="updateStatus(${index}, this.value)">
      <option ${report.status === "PENDING" ? "selected" : ""}>PENDING</option>
      <option ${report.status === "IN PROGRESS" ? "selected" : ""}>IN PROGRESS</option>
      <option ${report.status === "RESOLVED" ? "selected" : ""}>RESOLVED</option>
    </select>

    <button onclick="deleteReport(${index})" style="margin-top:10px; background:red;">
      Delete
    </button>

    ${report.image ? `<img src="${report.image}">` : ""}
  `;

  document.getElementById("list").appendChild(card);
}


// RELOAD ALL REPORTS
function renderAllReports() {

  document.getElementById("list").innerHTML = "";

  let reports = JSON.parse(localStorage.getItem("reports")) || [];

  for (let i = 0; i < reports.length; i++) {
    displayReport(reports[i], i);
  }
}


// DELETE REPORT
function deleteReport(index) {

  let reports = JSON.parse(localStorage.getItem("reports")) || [];

  reports.splice(index, 1);

  localStorage.setItem("reports", JSON.stringify(reports));

  renderAllReports();
}


// UPDATE STATUS
function updateStatus(index, newStatus) {

  let reports = JSON.parse(localStorage.getItem("reports")) || [];

  reports[index].status = newStatus;

  localStorage.setItem("reports", JSON.stringify(reports));

  renderAllReports();
}
function filterReports(type) {

  let reports = JSON.parse(localStorage.getItem("reports")) || [];

  document.getElementById("list").innerHTML = "";

  for (let i = 0; i < reports.length; i++) {

    if (type === "ALL" || reports[i].status === type) {
      displayReport(reports[i], i);
    }
  }
}
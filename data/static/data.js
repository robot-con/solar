let today = new Date()
let ist = today.toISOString().split('T')[0];
let calendar = document.getElementById("date");
calendar.value = ist;
let page_date = ist;

let voltageChart, currentChart, powerChart;

function drawGraphs(data) {

    const labels = data.map(item => item.time);
    const voltage = data.map(item => item.voltage);
    const current = data.map(item => item.current);
    const power = data.map(item => item.power);

    // Destroy old charts (important for refresh)
    if (voltageChart) voltageChart.destroy();
    if (currentChart) currentChart.destroy();
    if (powerChart) powerChart.destroy();

    voltageChart = new Chart(document.getElementById("voltageChart"), {
        type: "line",
        data: {
            labels: labels,
            datasets: [{
                label: "Voltage (V)",
                data: voltage,
                borderWidth: 2
            }]
        }
    });

    currentChart = new Chart(document.getElementById("currentChart"), {
        type: "line",
        data: {
            labels: labels,
            datasets: [{
                label: "Current (A)",
                data: current,
                borderWidth: 2
            }]
        }
    });

    powerChart = new Chart(document.getElementById("powerChart"), {
        type: "line",
        data: {
            labels: labels,
            datasets: [{
                label: "Power (W)",
                data: power,
                borderWidth: 2
            }]
        }
    });
}


function but_click() {
    let date = document.getElementById("date").value;
    let tab = document.querySelector(".table-section tbody");
    console.log(date);
    page_date = date;
    const url = "/api/data/";
    fetch(url,{method:"POST",headers:{"Content-Type": "application/json"},body: JSON.stringify({date: date})})
    .then(res => res.json())
    .then(data =>{
        tab.innerHTML = "";
        data.forEach(item => {
        const row = `
          <tr>
            <td>${item.date}</td>
            <td>${item.time}</td>
            <td>${item.voltage}</td>
            <td>${item.current}</td>
            <td>${item.power}</td>
          </tr>
        `;
        tab.innerHTML += row;
        });
        drawGraphs(data);
    })
    .catch(err => {
      console.error("Error:", err);
    });

}

setInterval(function () {
    let date = document.getElementById("date").value;
    if (page_date == ist)
    {
    let tab = document.querySelector(".table-section tbody");
    console.log(date);
    const url = "/api/data/";
    fetch(url,{method:"POST",headers:{"Content-Type": "application/json"},body: JSON.stringify({date: page_date})})
    .then(res => res.json())
    .then(data =>{
        tab.innerHTML = "";
        data.forEach(item => {
        const row = `
          <tr>
            <td>${item.date}</td>
            <td>${item.time}</td>
            <td>${item.voltage}</td>
            <td>${item.current}</td>
            <td>${item.power}</td>
          </tr>
        `;
        tab.innerHTML += row;
        });
        drawGraphs(data);
    })
    .catch(err => {
      console.error("Error:", err);
    });

    }
  }, 3000);

window.onload = function() {
    let date = document.getElementById("date").value;
    let tab = document.querySelector(".table-section tbody");
    console.log(date);
    page_date = date;
    const url = "/api/data/";
    fetch(url,{method:"POST",headers:{"Content-Type": "application/json"},body: JSON.stringify({date: date})})
    .then(res => res.json())
    .then(data =>{
        tab.innerHTML = "";
        data.forEach(item => {
        const row = `
          <tr>
            <td>${item.date}</td>
            <td>${item.time}</td>
            <td>${item.voltage}</td>
            <td>${item.current}</td>
            <td>${item.power}</td>
          </tr>
        `;
        tab.innerHTML += row;
        });
        drawGraphs(data);
    })
    .catch(err => {
      console.error("Error:", err);
    });
};

async function download_excel() {
    const response = await fetch("/api/export/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": "{{ csrf_token }}"
        },
        body: JSON.stringify({ date: page_date })
    });

    const result = await response.json();
    const data = result.data;

    createExcel(data);
}
async function download_pdf() {
    const response = await fetch("/api/export/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": "{{ csrf_token }}"
        },
        body: JSON.stringify({ date: page_date })
    });

    const result = await response.json();
    const data = result.data;

    createPDF(data);
}
function createExcel(data) {
    const sheetData = [
        ["Date", "Time", "Voltage", "Current", "Power"]
    ];

    data.forEach(row => {
        sheetData.push([
            row.date,
            row.time,
            row.voltage,
            row.current,
            row.power
        ]);
    });

    const ws = XLSX.utils.aoa_to_sheet(sheetData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Solar Data");

    XLSX.writeFile(wb, "solar_data.xlsx");
}

function createPDF(data) {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF();

    pdf.text("Solar Data Report", 10, 10);

    let y = 20;
    pdf.text(
            `      date              time     voltage(V)    current(A)     power(P)`,
            10,
            y
        );
        y+=8;
    data.forEach(row => {
        pdf.text(
            `${row.date}       ${row.time}           ${row.voltage}                 ${row.current}               ${row.power}`,
            10,
            y
        );
        y += 8;
    });

    pdf.save("solar_data.pdf");
}

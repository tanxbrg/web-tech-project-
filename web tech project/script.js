// Simple JavaScript: 4 Interactive Features, DOM Manipulation, Form Validation & XML

// 1. Hygiene Checklist Counter (DOM Manipulation)
function countHygiene() {
  var checks = document.querySelectorAll(".hyg-check");
  var total = 0;
  for (var i = 0; i < checks.length; i++) {
    if (checks[i].checked) total++;
  }
  document.getElementById("hygResult").textContent = "Completed " + total + " of " + checks.length + " habits.";
}

// 2. Danger Zone Temperature Checker (Conditionals + DOM)
function checkTemp() {
  var c = Number(document.getElementById("tempSlider").value);
  document.getElementById("tempLabel").textContent = c + "°C";
  var box = document.getElementById("tempResult");

  if (c <= 4) {
    box.className = "result";
    box.textContent = "SAFE COLD STORAGE (4°C or below): Slows bacteria growth.";
  } else if (c <= 60) {
    box.className = "result bad";
    box.textContent = "DANGER ZONE (5°C to 60°C): Bacteria multiply fast!";
  } else {
    box.className = "result";
    box.textContent = "SAFE HOT / COOKING: Kills harmful microbes.";
  }
}

// 3. Food Safety Quiz Grader (Loops + Events)
function gradeQuiz(event) {
  event.preventDefault();
  var answers = ["20", "5-60", "bottom", "74"];
  var score = 0;

  for (var i = 1; i <= 4; i++) {
    var picked = document.querySelector('input[name="q' + i + '"]:checked');
    if (picked && picked.value === answers[i - 1]) score++;
  }

  var res = document.getElementById("quizResult");
  res.className = score >= 3 ? "result" : "result bad";
  res.textContent = "Your Score: " + score + " / 4 (" + Math.round((score / 4) * 100) + "%)";
}

// 4. Hazard Report Form Validation
function validateReport(event) {
  event.preventDefault();
  var name = document.getElementById("rName").value.trim();
  var email = document.getElementById("rEmail").value.trim();
  var desc = document.getElementById("rDesc").value.trim();
  var ok = true;

  document.getElementById("errName").textContent = name.length < 3 ? "Enter at least 3 characters." : "";
  document.getElementById("errEmail").textContent = (email.indexOf("@") === -1 || email.indexOf(".") === -1) ? "Enter a valid email." : "";
  document.getElementById("errDesc").textContent = desc.length < 10 ? "Enter at least 10 characters." : "";

  if (name.length < 3 || email.indexOf("@") === -1 || email.indexOf(".") === -1 || desc.length < 10) {
    ok = false;
  }

  var out = document.getElementById("reportResult");
  out.className = ok ? "result" : "result bad";
  out.textContent = ok ? "Report Submitted! Thank you, " + name + "." : "Please fix the errors above.";
}

// Load Well-Formed XML Data into Cards on Contamination Page
function loadXMLCards() {
  var xmlText = '<foodSafety><hazard type="Biological"><name>Salmonella</name><prevention>Cook poultry to 74°C</prevention></hazard><hazard type="Biological"><name>E. coli</name><prevention>Cook beef to 71°C &amp; wash greens</prevention></hazard><hazard type="Chemical"><name>Cleaner Residue</name><prevention>Store chemicals away from food</prevention></hazard><hazard type="Physical"><name>Broken Glass</name><prevention>Discard chipped glassware</prevention></hazard></foodSafety>';
  var doc = new DOMParser().parseFromString(xmlText, "application/xml");
  var items = doc.getElementsByTagName("hazard");
  var html = "";
  for (var i = 0; i < items.length; i++) {
    html += "<div class='card'><strong>" + items[i].getElementsByTagName("name")[0].textContent + " (" + items[i].getAttribute("type") + ")</strong><p>" + items[i].getElementsByTagName("prevention")[0].textContent + "</p></div>";
  }
  document.getElementById("xmlCards").innerHTML = html;
}

window.onload = function () {
  if (document.getElementById("tempSlider")) checkTemp();
  if (document.getElementById("xmlCards")) loadXMLCards();
};

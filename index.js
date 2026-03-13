let username = document.getElementById("username").value;
let questionNum = document.getElementById("questionNum").value;
let physics = document.getElementById("phy").checked;
let biology = document.getElementById("bio").checked;
let chemistry = document.getElementById("chem").checked;
let compsci = document.getElementById("compSci").checked;
function getData() {
  localStorage.clear();
  localStorage.setItem("username", username);
  localStorage.setItem("questionNum", questionNum);
  localStorage.setItem("phy", physics);
  localStorage.setItem("bio", biology);
  localStorage.setItem("chem", chemistry);
  localStorage.setItem("compSci", compsci);
}

function checkOptions() {
  if (physics || biology || chemistry || compsci) {
    console.log("sometihng has been sewlected");
  } else {
    alert("please select a subject");
  }
}

let submitBtn = document.getElementById("submit");

submitBtn.addEventListener("click", checkOptions);

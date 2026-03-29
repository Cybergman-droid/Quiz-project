let User = {
  username: "",
  questionNum: 0,
  biology: false,
  chemistry: false,
  physics: false,
  compsci: false,
  score: 0,
};
function getData(user) {
  localStorage.clear();
  localStorage.setItem("username", user.username);
  localStorage.setItem("questionNum", user.questionNum);
  localStorage.setItem("phy", user.physics);
  localStorage.setItem("bio", user.biology);
  localStorage.setItem("chem", user.chemistry);
  localStorage.setItem("compSci", user.compsci);
}

function checkOptions(user) {
  user.username = document.getElementById("username").value;
  user.questionNum = document.getElementById("questionNum").value;
  user.physics = document.getElementById("phy").checked;
  user.biology = document.getElementById("bio").checked;
  user.chemistry = document.getElementById("chem").checked;
  user.compsci = document.getElementById("compSci").checked;
  console.log(user.biology);
  if (user.physics || user.biology || user.chemistry || user.compsci) {
    console.log("sometihng has been sewlected");
    return { true: true, user: user };
  }
  return false;
}

let submitBtn = document.getElementById("submit");

submitBtn.addEventListener("click", (event) => {
  event.preventDefault();
  let result = checkOptions(User);
  console.log(result.true);
  if (!result.true) {
    alert("please select a subject");
    return;
  }
  console.log("go to next page");
  getData(result.user);
  window.location.href = "/game_page/quiz.html";
});

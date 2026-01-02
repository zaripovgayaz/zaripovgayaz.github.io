var myImage = document.querySelector("img");

myImage.onclick = function () {
  var mySrc = myImage.getAttribute("src");
  if (mySrc === "images/1.jpg") {
    myImage.setAttribute("src", "images/1(1).jpg");
  } else {
    myImage.setAttribute("src", "images/1.jpg");
  }
};

// При первом входе пользователя просят указать своё имя
// Имя пользователя отражается в заголовке
// Имя пользователя хранится в браузере
// Имя пользователя можно поменять при нажатии на кнопку

var myButton = document.querySelector("button");
var myHeading = document.querySelector("h1");

function setUserName() {
  var myName = prompt("Пожалуйста, введите ваше имя");
  localStorage.setItem("name", myName);
  myHeading.textContent = "Швейцарский стиль в веб-дизайне, " + myName;
}

if (!localStorage.getItem("name")) {
  setUserName();
} else {
  var storedName = localStorage.getItem("name");
  myHeading.textContent = "Швейцарский стиль в веб-дизайне, " + storedName;
}

myButton.onclick = function () {
  setUserName();
};

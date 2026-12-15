// menu and hamburger button
var menu = document.getElementById('milan');
var button = document.getElementById('menu-button');

// click button to show or hide the menu
button.onclick = function () {
  menu.classList.toggle('open');
};

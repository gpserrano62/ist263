document.querySelectorAll('.dropbtn').forEach(function (button) {
  button.addEventListener('click', function () {
    button.parentElement.classList.toggle('open');
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const btn = document.querySelector(".btn");

  btn.addEventListener("click", function (e) {
    e.preventDefault(); // يمنع تحديث الصفحة إذا كان زر داخل form

    const userName = document.querySelector(".userName").value;
    const password = document.querySelector(".password").value;

    if (userName && password) {
      console.log("Username:", userName);
      console.log("Password:", password);
    } else {
      console.log("You didn't put anything");
    }
  });
});

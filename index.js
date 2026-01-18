    let icon = document.querySelector(".icon");
    let navLinks = document.querySelector(".nav-links");

    icon.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });





       const topBtn = document.getElementById("topBtn");

    // scroll hone par button dikhana / chupana
    window.onscroll = function () {
      if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        topBtn.style.display = "block";
      } else {
        topBtn.style.display = "none";
      }
    };

    // button click hone par top pe le jana
    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    
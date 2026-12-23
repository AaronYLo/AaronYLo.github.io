
// Prevent unfinished placeholder links from navigating.

document.querySelectorAll("[data-placeholder]").forEach(link => {

  link.addEventListener("click", function (event) {

    event.preventDefault();

    console.log("This link has not been added yet.");

  });

});

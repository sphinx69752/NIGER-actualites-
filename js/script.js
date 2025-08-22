document.addEventListener("DOMContentLoaded", function() {
    const searchIcon = document.querySelector(".search-icon");
    const searchBar = document.querySelector(".search-bar");

    if (searchIcon && searchBar) {
        searchIcon.addEventListener("click", function() {
            searchBar.classList.toggle("active");
            if (searchBar.classList.contains("active")) {
                searchBar.querySelector("input").focus();
            }
        });
    }
});



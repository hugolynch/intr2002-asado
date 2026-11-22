// Page to load by default
loadPage("pages/recipes.html");

function loadPage(url) {
  $("#content").load(url, function () {
    if (url === "pages/recipes.html") {
      recipesTable();
    }
  });
}

// Handle navigation
$(document).on("click", " a", nav);

function nav(event) {
  event.preventDefault();
  $(this).attr("aria-current", "page");
  $(this).closest("li").siblings().find("a").removeAttr("aria-current");
  loadPage($(this).attr("href"));
}

// Load recipes table
function recipesTable() {
  new DataTable("#recipes", {
    ajax: {
      url: "data.json",
      dataSrc: "",
    },
    columns: [
      { data: "Title" },
      { data: "Author" },
      { data: "Tags" },
      { data: "Yield" },
      { data: "Total Time" },
      { data: "Rating" },
    ],
  });
}
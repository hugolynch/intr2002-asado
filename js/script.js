// Page to load by default
loadPage("pages/dashboard.html");

function loadPage(url) {
  $("#content").load(url, function () {
    if (url === "pages/recipes.html") {
      recipesTable();
    }
    $("#back").toggleClass("hidden", url !== "pages/flour-tortillas.html");

    $("#content").parent()[0].scrollTop = 0;
  });
}

// Handle navigation
$(document).on("click", " a", nav);

function nav(event) {
  const href = $(this).attr("href") || "";

  // In-page anchors (e.g. #method) are not treated as page loads
  if (href.startsWith("#")) {
    event.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  event.preventDefault();
  $(this).attr("aria-current", "page");
  $(this).closest("li").siblings().find("a").removeAttr("aria-current");
  loadPage(href);
}

// Load recipes table
function recipesTable() {
  new DataTable("#recipes", {
    pageLength: 25,
    ajax: {
      url: "data.json",
      dataSrc: "",
    },
    columns: [
      {
        data: "Title",
        render: function (data, type, row) {
          if (type !== "display") return data;
          if (!row.Page) return data;
          return `<a href="pages/${row.Page}.html">${data}</a>`;
        },
      },
      { data: "Author" },
      {
        data: "Tags",
        render: function (data, type) {
          if (type !== "display") return data;

          return String(data)
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean)
            .map((tag) => `<span class="pill">${tag}</span>`)
            .join(" ");
        },
      },
      { data: "Yield" },
      { data: "Total Time" },
      { data: "Rating", className: "dt-left" },
    ],
  });
}
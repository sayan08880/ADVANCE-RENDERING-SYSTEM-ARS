
/* ---------- ARS COUNTRY SEARCH ENGINE ---------- */

const searchInput = document.getElementById("countrySearch");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");

const resultCount = document.getElementById("resultCount");
const searchStatus = document.getElementById("searchStatus");
const noResult = document.getElementById("noResult");

const tableRows = document.querySelectorAll(
  ".table-container tbody tr"
);

function searchCountry() {

  const query = searchInput.value.trim().toLowerCase();

  let count = 0;

  tableRows.forEach(row => {

    const country = row.cells[1].textContent.toLowerCase();
    const capital = row.cells[2].textContent.toLowerCase();

    const matched =
      country.includes(query) ||
      capital.includes(query);

    row.style.display = matched ? "" : "none";

    if (matched) {
      count++;
    }

  });

  resultCount.textContent = count;

  noResult.classList.toggle("show", count === 0);

  if (query === "") {
    searchStatus.textContent = "Showing all countries";
  } else {
    searchStatus.textContent = "Search results for: " + searchInput.value;
  }

}

// Search button
searchBtn.addEventListener("click", searchCountry);

// Live search
searchInput.addEventListener("input", searchCountry);

// Enter key
searchInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    searchCountry();
  }
});

// Clear search
clearBtn.addEventListener("click", () => {

  searchInput.value = "";

  searchCountry();

  searchInput.focus();

});

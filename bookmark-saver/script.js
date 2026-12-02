// DOM elements
const bookmarkNameInput = document.getElementById("bookmark-name");
const bookmarkUrlInput = document.getElementById("bookmark-url");
const addBookmarkBtn = document.getElementById("add-bookmark");
const bookmarkList = document.getElementById("bookmark-list");

// Load bookmarks on page load
document.addEventListener("DOMContentLoaded", loadBookmarks);

// Add bookmark button
addBookmarkBtn.addEventListener("click", function () {
    const name = bookmarkNameInput.value.trim();
    const url = bookmarkUrlInput.value.trim();

    if (!name || !url) {
        alert("Please enter both name and URL");
        return;
    }

    if (!url.startsWith("http://") && !url.startsWith("https://")) {
        alert("Please enter a valid URL starting with http or https");
        return;
    }

    addBookmark(name, url);
    saveBookmark(name, url);

    // Reset inputs
    bookmarkNameInput.value = "";
    bookmarkUrlInput.value = "";
});

// Add bookmark to UI
function addBookmark(name, url) {
    const li = document.createElement("li");

    const link = document.createElement("a");
    link.href = url;
    link.textContent = name;
    link.target = "_blank";

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", function () {
        bookmarkList.removeChild(li);
        removeBookmarkFromStorage(name, url);
    });

    li.appendChild(link);
    li.appendChild(removeBtn);
    bookmarkList.appendChild(li);
}

// Get bookmarks from localStorage
function getBookmarksFromStorage() {
    const bookmarks = localStorage.getItem("bookmarks");
    if (bookmarks) {
        return JSON.parse(bookmarks);
    }
    return [];
}

// Save bookmark to localStorage
function saveBookmark(name, url) {
    const bookmarks = getBookmarksFromStorage();
    bookmarks.push({ name, url });
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
}

// Load bookmarks from localStorage to UI
function loadBookmarks() {
    const bookmarks = getBookmarksFromStorage();
    bookmarks.forEach(function (bookmark) {
        addBookmark(bookmark.name, bookmark.url);
    });
}

// Remove bookmark from localStorage
function removeBookmarkFromStorage(name, url) {
    const bookmarks = getBookmarksFromStorage();
    const newBookmarks = bookmarks.filter(function (bookmark) {
        return bookmark.name !== name || bookmark.url !== url;
    });
    localStorage.setItem("bookmarks", JSON.stringify(newBookmarks));
}   

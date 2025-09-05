
   const addBookmarkBtn = document.getElementById("add-bookmark");
    const bookmarkList = document.getElementById("bookmark-list");
    const bookmarkNameInput = document.getElementById("bookmark-name");
    const bookmarkUrlInput = document.getElementById("bookmark-url");

    document.addEventListener("DOMContentLoaded", loadBookmarks);

    // Helper: Show modal
    function showConfirm(message, callback) {
      const modal = document.getElementById("confirmModal");
      const msg = document.getElementById("confirmMessage");
      const yesBtn = document.getElementById("confirmYes");
      const noBtn = document.getElementById("confirmNo");

      msg.textContent = message;
      modal.classList.remove("hidden");

      // Remove old listeners by cloning buttons
      yesBtn.replaceWith(yesBtn.cloneNode(true));
      noBtn.replaceWith(noBtn.cloneNode(true));

      const newYes = document.getElementById("confirmYes");
      const newNo = document.getElementById("confirmNo");

      newYes.addEventListener("click", () => {
        modal.classList.add("hidden");
        callback(true);
      });

      newNo.addEventListener("click", () => {
        modal.classList.add("hidden");
        callback(false);
      });
    }

    // Add bookmark button logic
    addBookmarkBtn.addEventListener("click", function () {
      const name = bookmarkNameInput.value.trim();
      const url = bookmarkUrlInput.value.trim();

      if (!name || !url) {
        alert("Please enter both name and URL.");
        return;
      } else {
        if (!url.startsWith("http://") && !url.startsWith("https://")) {
          alert("Please enter a valid URL starting with http:// or https://");
          return;
        }

        // Ask with modal before adding
        showConfirm(`Are you sure you want to add bookmark "${name}"?`, (confirmed) => {
          if (!confirmed) return;

          addBookmark(name, url);
          saveBookmark(name, url);
          bookmarkNameInput.value = "";
          bookmarkUrlInput.value = "";
        });
      }
    });

    function addBookmark(name, url) {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.href = url;
      link.textContent = name;
      link.target = "_blank";

      const removeButton = document.createElement("button");
      removeButton.textContent = "Remove";

      removeButton.addEventListener("click", function () {
        // Ask with modal before removing
        showConfirm(`Are you sure you want to remove "${name}"?`, (confirmed) => {
          if (!confirmed) return;

          bookmarkList.removeChild(li);
          removeBookmarkFromStorage(name, url);
        });
      });

      li.appendChild(link);
      li.appendChild(removeButton);
      bookmarkList.appendChild(li);
    }

    function getBookmarksFromStorage() {
      const bookmarks = localStorage.getItem("bookmarks");
      return bookmarks ? JSON.parse(bookmarks) : [];
    }

    function saveBookmark(name, url) {
      const bookmarks = getBookmarksFromStorage();
      bookmarks.push({ name, url });
      localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
    }

    function loadBookmarks() {
      const bookmarks = getBookmarksFromStorage();
      bookmarks.forEach((bookmark) => addBookmark(bookmark.name, bookmark.url));
    }
    

    function removeBookmarkFromStorage(name, url) {
      let bookmarks = getBookmarksFromStorage();
      bookmarks = bookmarks.filter(
        (bookmark) => bookmark.name !== name || bookmark.url !== url
      );
      localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
    }
/* =========================================================
   MIDAD LIBRARY — SCRIPT
   Book data (with real cover images), search/filter, mobile
   menu, modal, smooth scroll, form validation
   ========================================================= */
 
(function () {
  "use strict";
 
  /* ---------------------------------------------------
     1. BOOK DATA — real titles, real ISBNs.
     Covers are fetched from the Open Library Covers API,
     which serves real book-cover artwork for free.
     --------------------------------------------------- */
  function coverUrl(isbn, size) {
    return `https://covers.openlibrary.org/b/isbn/${isbn}-${size || "L"}.jpg`;
  }
 
  const books = [
    { id: 1, isbn: "9780451524935", title: "1984", author: "George Orwell", category: "Fiction", year: 1949, pages: 328,
      description: "The classic dystopian novel of surveillance, propaganda, and the fight to keep a private mind in a public age." },
    { id: 2, isbn: "9780062315007", title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", year: 1988, pages: 208,
      description: "A shepherd boy's journey across the desert in search of treasure — and the truth about his own destiny." },
    { id: 3, isbn: "9780451526342", title: "Animal Farm", author: "George Orwell", category: "Fiction", year: 1945, pages: 122,
      description: "A short, sharp fable about a farmyard revolution that curdles into the very tyranny it replaced." },
 
    { id: 4, isbn: "9780553380163", title: "A Brief History of Time", author: "Stephen Hawking", category: "Science", year: 1988, pages: 256,
      description: "A landmark, accessible tour of cosmology — from the Big Bang to black holes — for readers with no physics background." },
    { id: 5, isbn: "9780767908184", title: "A Short History of Nearly Everything", author: "Bill Bryson", category: "Science", year: 2003, pages: 544,
      description: "A wide-angle, funny, and humane survey of what science currently knows — and cheerfully admits it doesn't." },
    { id: 6, isbn: "9780198788607", title: "The Selfish Gene", author: "Richard Dawkins", category: "Science", year: 1976, pages: 360,
      description: "The influential book that reframed evolution from the gene's point of view, changing how biologists talk about life." },
 
    { id: 7, isbn: "9780132350884", title: "Clean Code", author: "Robert C. Martin", category: "Technology", year: 2008, pages: 464,
      description: "A practical field guide to writing software that other developers — including future you — can actually maintain." },
    { id: 8, isbn: "9780135957059", title: "The Pragmatic Programmer", author: "David Thomas & Andrew Hunt", category: "Technology", year: 1999, pages: 352,
      description: "Timeless, practical advice for becoming a better programmer, from testing habits to career craftsmanship." },
    { id: 9, isbn: "9780735619678", title: "Code Complete", author: "Steve McConnell", category: "Technology", year: 2004, pages: 960,
      description: "A comprehensive handbook of software construction best practices, still assigned in computer science courses today." },
 
    { id: 10, isbn: "9780062316097", title: "Sapiens", author: "Yuval Noah Harari", category: "History", year: 2011, pages: 464,
      description: "A sweeping account of how Homo sapiens came to dominate the planet — from cognitive revolution to empire." },
    { id: 11, isbn: "9780393317558", title: "Guns, Germs, and Steel", author: "Jared Diamond", category: "History", year: 1997, pages: 480,
      description: "A Pulitzer-winning explanation for why history's fortunes favoured some civilisations over others." },
    { id: 12, isbn: "9781101912379", title: "The Silk Roads", author: "Peter Frankopan", category: "History", year: 2015, pages: 636,
      description: "A retelling of world history centred on the trade routes that connected East and West for two thousand years." },
 
    { id: 13, isbn: "9780735211292", title: "Atomic Habits", author: "James Clear", category: "Self Development", year: 2018, pages: 320,
      description: "A practical framework for building small habits that compound into remarkable long-term change." },
    { id: 14, isbn: "9780807014295", title: "Man's Search for Meaning", author: "Viktor E. Frankl", category: "Self Development", year: 1946, pages: 200,
      description: "A psychiatrist's account of survival in Nazi concentration camps, and the case that meaning outlasts suffering." },
    { id: 15, isbn: "9781455586691", title: "Deep Work", author: "Cal Newport", category: "Self Development", year: 2016, pages: 304,
      description: "A case for focused, distraction-free work as a rare and valuable skill in an increasingly noisy world." },
 
    { id: 16, isbn: "9780141439518", title: "Pride and Prejudice", author: "Jane Austen", category: "Literature", year: 1813, pages: 432,
      description: "A sharp, funny, and enduring novel of manners, marriage, and the slow work of changing your own mind." },
    { id: 17, isbn: "9780061120084", title: "To Kill a Mockingbird", author: "Harper Lee", category: "Literature", year: 1960, pages: 336,
      description: "A child's-eye view of racial injustice in the American South, and a quiet argument for moral courage." },
    { id: 18, isbn: "9780060883287", title: "One Hundred Years of Solitude", author: "Gabriel García Márquez", category: "Literature", year: 1967, pages: 417,
      description: "The Buendía family's magical, tragic, hundred-year story — the novel that defined magical realism." }
  ];
 
  /* ---------------------------------------------------
     2. STATE
     --------------------------------------------------- */
  let activeCategory = null;
  let searchTerm = "";
 
  /* ---------------------------------------------------
     3. DOM REFERENCES
     --------------------------------------------------- */
  const bookGrid = document.getElementById("bookGrid");
  const noResults = document.getElementById("noResults");
  const resultCount = document.getElementById("resultCount");
  const searchInput = document.getElementById("bookSearch");
  const clearSearchBtn = document.getElementById("clearSearch");
  const categoryGrid = document.getElementById("categoryGrid");
  const resetCategoryBtn = document.getElementById("resetCategory");
 
  /* ---------------------------------------------------
     4. RENDER BOOKS
     --------------------------------------------------- */
  function renderBooks() {
    const term = searchTerm.trim().toLowerCase();
 
    const filtered = books.filter((book) => {
      const matchesTerm =
        term === "" ||
        book.title.toLowerCase().includes(term) ||
        book.author.toLowerCase().includes(term);
      const matchesCategory = !activeCategory || book.category === activeCategory;
      return matchesTerm && matchesCategory;
    });
 
    bookGrid.innerHTML = "";
 
    if (filtered.length === 0) {
      noResults.hidden = false;
      bookGrid.hidden = true;
    } else {
      noResults.hidden = true;
      bookGrid.hidden = false;
      filtered.forEach((book) => bookGrid.appendChild(buildBookCard(book)));
    }
 
    if (term || activeCategory) {
      resultCount.textContent = `${filtered.length} book${filtered.length === 1 ? "" : "s"} found${
        activeCategory ? ` in “${activeCategory}”` : ""
      }${term ? ` matching “${searchInput.value}”` : ""}.`;
    } else {
      resultCount.textContent = "";
    }
 
    updateCategoryCounts();
  }
 
  function buildBookCard(book) {
    const card = document.createElement("article");
    card.className = "book-card";
 
    const cover = document.createElement("div");
    cover.className = "book-cover";
    cover.innerHTML = `
      <img src="${coverUrl(book.isbn, "M")}" alt="Cover of ${escapeHTML(book.title)}" loading="lazy">
      <span class="book-cover-fallback">${escapeHTML(book.title)}</span>
    `;
    const img = cover.querySelector("img");
    img.addEventListener("error", () => cover.classList.add("img-failed"));
 
    const body = document.createElement("div");
    body.className = "book-body";
    body.innerHTML = `
      <span class="book-category">${escapeHTML(book.category)}</span>
      <h3 class="book-title">${escapeHTML(book.title)}</h3>
      <p class="book-author">by ${escapeHTML(book.author)}</p>
      <p class="book-desc">${escapeHTML(book.description)}</p>
      <button class="btn btn-ghost btn-small book-details-btn" data-id="${book.id}">View Details</button>
    `;
 
    card.appendChild(cover);
    card.appendChild(body);
    return card;
  }
 
  function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }
 
  /* ---------------------------------------------------
     5. CATEGORY COUNTS + ACTIVE STATE
     --------------------------------------------------- */
  function updateCategoryCounts() {
    const cards = categoryGrid.querySelectorAll(".category-card");
    cards.forEach((card) => {
      const cat = card.dataset.category;
      const count = books.filter((b) => b.category === cat).length;
      card.querySelector(".category-count").textContent = `${count} title${count === 1 ? "" : "s"}`;
      card.classList.toggle("active", activeCategory === cat);
      card.setAttribute("aria-pressed", activeCategory === cat ? "true" : "false");
    });
    resetCategoryBtn.hidden = !activeCategory;
  }
 
  /* ---------------------------------------------------
     6. EVENT: SEARCH
     --------------------------------------------------- */
  searchInput.addEventListener("input", (e) => {
    searchTerm = e.target.value;
    clearSearchBtn.hidden = searchTerm.length === 0;
    renderBooks();
  });
 
  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchTerm = "";
    clearSearchBtn.hidden = true;
    searchInput.focus();
    renderBooks();
  });
 
  /* ---------------------------------------------------
     7. EVENT: CATEGORY FILTER
     --------------------------------------------------- */
  categoryGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".category-card");
    if (!card) return;
    const cat = card.dataset.category;
    activeCategory = activeCategory === cat ? null : cat;
    renderBooks();
    document.getElementById("books").scrollIntoView({ behavior: "smooth", block: "start" });
  });
 
  resetCategoryBtn.addEventListener("click", () => {
    activeCategory = null;
    renderBooks();
  });
 
  /* ---------------------------------------------------
     8. VIEW DETAILS MODAL
     --------------------------------------------------- */
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalClose = document.getElementById("modalClose");
  const modalCoverWrap = document.querySelector(".modal-cover");
  const modalCoverImg = document.getElementById("modalCoverImg");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalAuthor = document.getElementById("modalAuthor");
  const modalDesc = document.getElementById("modalDesc");
  const modalYear = document.getElementById("modalYear");
  const modalPages = document.getElementById("modalPages");
  const modalReserve = document.getElementById("modalReserve");
  let lastFocusedEl = null;
 
  bookGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".book-details-btn");
    if (!btn) return;
    const book = books.find((b) => b.id === Number(btn.dataset.id));
    if (!book) return;
    openModal(book, btn);
  });
 
  function openModal(book, triggerEl) {
    lastFocusedEl = triggerEl;
    modalCoverImg.src = coverUrl(book.isbn, "L");
    modalCoverImg.alt = `Cover of ${book.title}`;
    modalCoverWrap.style.display = "";
    modalCoverImg.onerror = () => { modalCoverWrap.style.display = "none"; };
 
    modalCategory.textContent = book.category;
    modalTitle.textContent = book.title;
    modalAuthor.textContent = `by ${book.author}`;
    modalDesc.textContent = book.description;
    modalYear.textContent = `Published ${book.year}`;
    modalPages.textContent = `${book.pages} pages`;
 
    modalReserve.disabled = false;
    modalReserve.textContent = "Reserve This Copy";
    modalReserve.onclick = () => {
      modalReserve.textContent = "✓ Reserved — check your email";
      modalReserve.disabled = true;
    };
 
    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }
 
  function closeModal() {
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl) lastFocusedEl.focus();
  }
 
  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalBackdrop.hidden) closeModal();
  });
 
  /* ---------------------------------------------------
     9. MOBILE MENU
     --------------------------------------------------- */
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
 
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });
 
  document.querySelectorAll(".mobile-link, .mobile-cta").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open menu");
    });
  });
 
  /* ---------------------------------------------------
     10. ACTIVE NAV LINK ON SCROLL + SMOOTH SCROLL
     --------------------------------------------------- */
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = ["home", "books", "categories", "about", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
 
  function setActiveLink() {
    let currentId = sections[0].id;
    const scrollPos = window.scrollY + 140;
    sections.forEach((section) => {
      if (section.offsetTop <= scrollPos) currentId = section.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  }
 
  window.addEventListener("scroll", setActiveLink, { passive: true });
  setActiveLink();
 
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href").slice(1);
      const target = document.getElementById(targetId);
      if (!target) return;
      e.preventDefault();
      const navHeight = document.getElementById("navbar").offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight + 1;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });
 
  /* ---------------------------------------------------
     11. CONTACT FORM VALIDATION
     --------------------------------------------------- */
  const contactForm = document.getElementById("contactForm");
  const nameField = document.getElementById("name");
  const emailField = document.getElementById("email");
  const messageField = document.getElementById("message");
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const formSuccess = document.getElementById("formSuccess");
 
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 
  function setFieldError(field, errorEl, message) {
    field.closest(".form-field").classList.toggle("invalid", Boolean(message));
    errorEl.textContent = message || "";
  }
 
  function validateForm() {
    let valid = true;
 
    if (nameField.value.trim().length < 2) {
      setFieldError(nameField, nameError, "Please enter your full name.");
      valid = false;
    } else {
      setFieldError(nameField, nameError, "");
    }
 
    if (!emailPattern.test(emailField.value.trim())) {
      setFieldError(emailField, emailError, "Please enter a valid email address.");
      valid = false;
    } else {
      setFieldError(emailField, emailError, "");
    }
 
    if (messageField.value.trim().length < 10) {
      setFieldError(messageField, messageError, "Message should be at least 10 characters.");
      valid = false;
    } else {
      setFieldError(messageField, messageError, "");
    }
 
    return valid;
  }
 
  [nameField, emailField, messageField].forEach((field) => {
    field.addEventListener("blur", validateForm);
    field.addEventListener("input", () => {
      if (field.closest(".form-field").classList.contains("invalid")) validateForm();
    });
  });
 
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formSuccess.hidden = true;
 
    if (!validateForm()) {
      const firstInvalid = contactForm.querySelector(".form-field.invalid input, .form-field.invalid textarea");
      if (firstInvalid) firstInvalid.focus();
      return;
    }
 
    formSuccess.hidden = false;
    contactForm.reset();
  });
 
  /* ---------------------------------------------------
     12. INIT
     --------------------------------------------------- */
  document.getElementById("year").textContent = new Date().getFullYear();
  renderBooks();
})();
 
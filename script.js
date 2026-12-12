/* North Star Bakery Interactive Features, Validation, and Storage */

var bakeryProducts = [
    {
        id: "country-sourdough",
        name: "Country Sourdough Boule",
        category: "breads",
        price: "$8.50",
        description: "Tangy, slow-fermented white and whole wheat loaf."
    },
    {
        id: "seeded-multigrain",
        name: "Seeded Multigrain Loaf",
        category: "breads",
        price: "$9.00",
        description: "Packed with sunflower, flax, and toasted sesame seeds."
    },
    {
        id: "rosemary-focaccia",
        name: "Rosemary Sea Salt Focaccia",
        category: "breads",
        price: "$6.50",
        description: "Olive oil flatbread topped with fresh garden rosemary."
    },
    {
        id: "butter-croissant",
        name: "All-Butter Croissant",
        category: "pastries",
        price: "$4.25",
        description: "Flaky laminated pastry baked golden each morning."
    },
    {
        id: "cinnamon-bun",
        name: "Brown Sugar Cinnamon Bun",
        category: "pastries",
        price: "$4.75",
        description: "Soft brioche roll finished with vanilla glaze."
    },
    {
        id: "chocolate-cookie",
        name: "Bakery Chocolate Chunk Cookie",
        category: "pastries",
        price: "$3.50",
        description: "Crisp golden edges with a soft, chewy center."
    },
    {
        id: "vanilla-cake",
        name: "Classic Vanilla Bean Layer Cake",
        category: "cakes",
        price: "$38.00 to $55.00",
        description: "Three-tier sponge cake with whipped buttercream."
    },
    {
        id: "chocolate-fudge-cake",
        name: "Dark Chocolate Fudge Cake",
        category: "cakes",
        price: "$40.00 to $60.00",
        description: "Rich cocoa layer cake topped with smooth ganache."
    },
    {
        id: "honey-almond-cake",
        name: "Honey Almond Tea Cake",
        category: "cakes",
        price: "$28.00",
        description: "Single-layer loaf cake ideal for brunch gatherings."
    }
];

var validationMessages = {
    nameEmpty: "Please enter your full name.",
    nameShort: "Please enter at least 2 characters for your name.",
    emailEmpty: "Please enter your email address.",
    emailInvalid: "Please enter a valid email address such as name@example.com.",
    dateEmpty: "Please choose a preferred pickup date.",
    datePast: "Pickup date cannot be in the past. Please pick today or a later date.",
    requestEmpty: "Please select a request type.",
    detailsEmpty: "Please enter your item details or question.",
    detailsShort: "Please write at least 5 characters so we know what you need."
};

var savedItems = [];
var currentCategory = "all";

function loadSavedState() {
    var storedFavorites = localStorage.getItem("northStarFavorites");
    if (storedFavorites) {
        try {
            var parsed = JSON.parse(storedFavorites);
            if (Array.isArray(parsed)) {
                savedItems = parsed;
            }
        } catch (err) {
            savedItems = [];
        }
    }

    var storedCategory = localStorage.getItem("northStarCategory");
    if (storedCategory) {
        currentCategory = storedCategory;
    }
}

function saveFavoritesToStorage() {
    localStorage.setItem("northStarFavorites", JSON.stringify(savedItems));
}

function isItemSaved(itemId) {
    for (var i = 0; i < savedItems.length; i++) {
        if (savedItems[i].id === itemId) {
            return true;
        }
    }
    return false;
}

function saveFavoriteItem(itemId) {
    if (isItemSaved(itemId)) {
        return;
    }
    for (var i = 0; i < bakeryProducts.length; i++) {
        if (bakeryProducts[i].id === itemId) {
            savedItems.push({
                id: bakeryProducts[i].id,
                name: bakeryProducts[i].name,
                price: bakeryProducts[i].price
            });
            break;
        }
    }
    saveFavoritesToStorage();
    renderProducts(currentCategory);
    renderSavedItems();
}

function removeFavoriteItem(itemId) {
    var updated = [];
    for (var i = 0; i < savedItems.length; i++) {
        if (savedItems[i].id !== itemId) {
            updated.push(savedItems[i]);
        }
    }
    savedItems = updated;
    saveFavoritesToStorage();
    renderProducts(currentCategory);
    renderSavedItems();
}

function clearSavedItems() {
    savedItems = [];
    saveFavoritesToStorage();
    renderProducts(currentCategory);
    renderSavedItems();
}

function updateFilterButtons(activeCategory) {
    var buttons = document.querySelectorAll(".filter-btn");
    for (var i = 0; i < buttons.length; i++) {
        var btnCategory = buttons[i].getAttribute("data-category");
        if (btnCategory === activeCategory) {
            buttons[i].classList.add("active-filter");
            buttons[i].setAttribute("aria-pressed", "true");
        } else {
            buttons[i].classList.remove("active-filter");
            buttons[i].setAttribute("aria-pressed", "false");
        }
    }
}

function renderProducts(category) {
    var container = document.getElementById("interactive-products");
    var statusText = document.getElementById("filter-status");
    if (!container) {
        return;
    }

    container.innerHTML = "";
    var visibleCount = 0;

    for (var i = 0; i < bakeryProducts.length; i++) {
        var item = bakeryProducts[i];
        if (category !== "all" && item.category !== category) {
            continue;
        }

        visibleCount += 1;
        var card = document.createElement("article");
        card.className = "interactive-card";

        var title = document.createElement("h3");
        title.textContent = item.name;

        var meta = document.createElement("p");
        meta.className = "item-meta";
        meta.textContent = item.category.charAt(0).toUpperCase() + item.category.slice(1) + " - " + item.price;

        var desc = document.createElement("p");
        desc.textContent = item.description;

        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "save-btn";

        if (isItemSaved(item.id)) {
            btn.textContent = "Remove from Pre-Order List";
            btn.classList.add("saved-active");
            btn.setAttribute("data-item-id", item.id);
            btn.addEventListener("click", function () {
                removeFavoriteItem(this.getAttribute("data-item-id"));
            });
        } else {
            btn.textContent = "Save to Pre-Order List";
            btn.setAttribute("data-item-id", item.id);
            btn.addEventListener("click", function () {
                saveFavoriteItem(this.getAttribute("data-item-id"));
            });
        }

        card.appendChild(title);
        card.appendChild(meta);
        card.appendChild(desc);
        card.appendChild(btn);
        container.appendChild(card);
    }

    if (statusText) {
        var label = category === "all" ? "all categories" : category;
        statusText.textContent = "Showing " + visibleCount + " items in " + label + ".";
    }
    updateFilterButtons(category);
}

function filterByCategory(category) {
    currentCategory = category;
    localStorage.setItem("northStarCategory", category);
    renderProducts(category);
}

function renderSavedItems() {
    var listEl = document.getElementById("saved-list");
    var countEl = document.getElementById("saved-count");
    var emptyEl = document.getElementById("saved-empty");
    if (!listEl || !countEl) {
        return;
    }

    listEl.innerHTML = "";
    countEl.textContent = String(savedItems.length);

    if (savedItems.length === 0) {
        if (emptyEl) {
            emptyEl.style.display = "block";
        }
        return;
    }

    if (emptyEl) {
        emptyEl.style.display = "none";
    }

    for (var i = 0; i < savedItems.length; i++) {
        var li = document.createElement("li");
        li.className = "saved-list-item";

        var labelSpan = document.createElement("span");
        labelSpan.textContent = savedItems[i].name + " (" + savedItems[i].price + ")";

        var removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "remove-btn";
        removeBtn.textContent = "Remove";
        removeBtn.setAttribute("data-item-id", savedItems[i].id);
        removeBtn.addEventListener("click", function () {
            removeFavoriteItem(this.getAttribute("data-item-id"));
        });

        li.appendChild(labelSpan);
        li.appendChild(removeBtn);
        listEl.appendChild(li);
    }
}

function initProductsPage() {
    var container = document.getElementById("interactive-products");
    if (!container) {
        return;
    }

    var filterButtons = document.querySelectorAll(".filter-btn");
    for (var i = 0; i < filterButtons.length; i++) {
        filterButtons[i].addEventListener("click", function () {
            filterByCategory(this.getAttribute("data-category"));
        });
    }

    var clearBtn = document.getElementById("clear-saved-btn");
    if (clearBtn) {
        clearBtn.addEventListener("click", clearSavedItems);
    }

    renderProducts(currentCategory);
    renderSavedItems();
}

function showFieldError(fieldId, message) {
    var field = document.getElementById(fieldId);
    var errorEl = document.getElementById("error-" + fieldId);
    if (field) {
        field.classList.add("input-error");
        field.setAttribute("aria-invalid", "true");
    }
    if (errorEl) {
        errorEl.textContent = message;
    }
}

function clearFieldError(fieldId) {
    var field = document.getElementById(fieldId);
    var errorEl = document.getElementById("error-" + fieldId);
    if (field) {
        field.classList.remove("input-error");
        field.removeAttribute("aria-invalid");
    }
    if (errorEl) {
        errorEl.textContent = "";
    }
}

function prefillOrderForm() {
    var detailsField = document.getElementById("item-details");
    var requestField = document.getElementById("request-type");
    var nameField = document.getElementById("customer-name");
    var emailField = document.getElementById("customer-email");
    var noticeEl = document.getElementById("prefill-notice");

    if (savedItems.length > 0 && detailsField && detailsField.value.trim() === "") {
        var names = [];
        for (var i = 0; i < savedItems.length; i++) {
            names.push(savedItems[i].name);
        }
        detailsField.value = "Pre-order items: " + names.join(", ");
        if (requestField && requestField.value === "") {
            requestField.value = "pre-order";
        }
        if (noticeEl) {
            noticeEl.textContent = "Loaded " + savedItems.length + " saved item(s) from your Pre-Order List.";
            noticeEl.style.display = "block";
        }
    }

    var storedCustomer = localStorage.getItem("northStarCustomer");
    if (storedCustomer) {
        try {
            var customer = JSON.parse(storedCustomer);
            if (nameField && nameField.value.trim() === "" && customer.name) {
                nameField.value = customer.name;
            }
            if (emailField && emailField.value.trim() === "" && customer.email) {
                emailField.value = customer.email;
            }
        } catch (err) {
            // Ignore malformed stored customer data
        }
    }
}

function getTodayIsoDate() {
    var now = new Date();
    var year = now.getFullYear();
    var month = String(now.getMonth() + 1);
    var day = String(now.getDate());
    if (month.length < 2) {
        month = "0" + month;
    }
    if (day.length < 2) {
        day = "0" + day;
    }
    return year + "-" + month + "-" + day;
}

function validateContactForm(event) {
    event.preventDefault();

    var nameField = document.getElementById("customer-name");
    var emailField = document.getElementById("customer-email");
    var dateField = document.getElementById("pickup-date");
    var requestField = document.getElementById("request-type");
    var detailsField = document.getElementById("item-details");
    var feedbackEl = document.getElementById("form-feedback");

    var fieldIds = ["customer-name", "customer-email", "pickup-date", "request-type", "item-details"];
    for (var i = 0; i < fieldIds.length; i++) {
        clearFieldError(fieldIds[i]);
    }
    if (feedbackEl) {
        feedbackEl.textContent = "";
        feedbackEl.className = "form-feedback";
    }

    var isValid = true;
    var nameVal = nameField.value.trim();
    var emailVal = emailField.value.trim();
    var dateVal = dateField.value.trim();
    var requestVal = requestField.value.trim();
    var detailsVal = detailsField.value.trim();

    if (nameVal === "") {
        showFieldError("customer-name", validationMessages.nameEmpty);
        isValid = false;
    } else if (nameVal.length < 2) {
        showFieldError("customer-name", validationMessages.nameShort);
        isValid = false;
    }

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailVal === "") {
        showFieldError("customer-email", validationMessages.emailEmpty);
        isValid = false;
    } else if (!emailPattern.test(emailVal)) {
        showFieldError("customer-email", validationMessages.emailInvalid);
        isValid = false;
    }

    if (dateVal === "") {
        showFieldError("pickup-date", validationMessages.dateEmpty);
        isValid = false;
    } else if (dateVal < getTodayIsoDate()) {
        showFieldError("pickup-date", validationMessages.datePast);
        isValid = false;
    }

    if (requestVal === "") {
        showFieldError("request-type", validationMessages.requestEmpty);
        isValid = false;
    }

    if (detailsVal === "") {
        showFieldError("item-details", validationMessages.detailsEmpty);
        isValid = false;
    } else if (detailsVal.length < 5) {
        showFieldError("item-details", validationMessages.detailsShort);
        isValid = false;
    }

    if (!isValid) {
        if (feedbackEl) {
            feedbackEl.textContent = "Please fix the highlighted fields before sending your request.";
            feedbackEl.classList.add("feedback-error");
        }
        return;
    }

    localStorage.setItem("northStarCustomer", JSON.stringify({
        name: nameVal,
        email: emailVal
    }));

    if (feedbackEl) {
        feedbackEl.textContent = "Thank you, " + nameVal + ". Your North Star Bakery request for " + dateVal + " has been recorded and your name and email were saved for next time.";
        feedbackEl.classList.add("feedback-success");
    }
}

function initContactPage() {
    var form = document.getElementById("preorder-form");
    if (!form) {
        return;
    }

    form.noValidate = true;
    prefillOrderForm();
    form.addEventListener("submit", validateContactForm);
}

document.addEventListener("DOMContentLoaded", function () {
    loadSavedState();
    initProductsPage();
    initContactPage();
});

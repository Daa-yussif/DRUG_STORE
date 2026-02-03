/* ===============================
   GLOBAL DOM REFERENCES
=============================== */
const sidebar = document.querySelector(".sidebar");
const menuBtn = document.querySelector(".menu-toggle");
const overlay = document.querySelector(".overlay");
const navLinks = document.querySelectorAll(".sidebar a");

/* ===============================
   SIDEBAR + OVERLAY CONTROL
=============================== */
if (menuBtn && sidebar && overlay) {
  menuBtn.addEventListener("click", () => {
    sidebar.classList.add("open");
    overlay.classList.add("active");
  });

  overlay.addEventListener("click", closeSidebar);

  navLinks.forEach((link) => {
    link.addEventListener("click", closeSidebar);
  });
}

function closeSidebar() {
  if (sidebar && overlay) {
    sidebar.classList.remove("open");
    overlay.classList.remove("active");
  }
}

/* ===============================
   ACTIVE NAV LINK
=============================== */
if (navLinks.length > 0) {
  const currentPage = window.location.pathname.split("/").pop();

  navLinks.forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });
}

/* ===============================
   DASHBOARD DYNAMIC DATA (MOCK)
   (Replace with PHP later)
=============================== */
const dashboardData = {
  totalDrugs: 120,
  totalCustomers: 85,
  totalSuppliers: 12,
  todaySales: 230,
};

const statsSection = document.querySelector(".stats");

if (statsSection) {
  statsSection.innerHTML = `
    <div class="stat-card">
      <h4>Total Drugs</h4>
      <p>${dashboardData.totalDrugs}</p>
      <span>Available medicines</span>
    </div>

    <div class="stat-card">
      <h4>Total Customers</h4>
      <p>${dashboardData.totalCustomers}</p>
      <span>Registered customers</span>
    </div>

    <div class="stat-card">
      <h4>Total Suppliers</h4>
      <p>${dashboardData.totalSuppliers}</p>
      <span>Active suppliers</span>
    </div>

    <div class="stat-card highlight">
      <h4>Today's Sales</h4>
      <p>₵${dashboardData.todaySales}</p>
      <span>Revenue</span>
    </div>
  `;
}

/* ===============================
   FORM VALIDATION (UX)
=============================== */
const forms = document.querySelectorAll("form");

forms.forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const inputs = form.querySelectorAll("input, select");
    let valid = true;

    inputs.forEach((input) => {
      if (input.hasAttribute("required") && !input.value.trim()) {
        input.style.borderColor = "#dc2626";
        valid = false;
      } else {
        input.style.borderColor = "#d1d5db";
      }
    });

    if (valid) {
      // Check if this is the login form
      if (
        form.closest(".auth-container") ||
        form.querySelector('input[type="password"]')
      ) {
        // This will be handled by the login flow below
        return;
      }
      alert("Form submitted successfully!");
      form.reset();
    }
  });
});

/* ===============================
   LOGIN FLOW - FIXED VERSION
=============================== */
function handleLoginForm() {
  // Try different selectors to find the login form
  const loginFormSelectors = [
    ".auth-container form",
    ".auth-body form",
    ".auth-card form",
    'form[action*="login"]',
    "body.auth-body form",
  ];

  let loginForm = null;

  for (const selector of loginFormSelectors) {
    loginForm = document.querySelector(selector);
    if (loginForm) break;
  }

  if (loginForm) {
    console.log("Login form found, attaching handler...");

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const usernameInput =
        loginForm.querySelector('input[type="text"]') ||
        loginForm.querySelector('input[name="username"]') ||
        loginForm.querySelector('input[placeholder*="username" i]') ||
        loginForm.querySelector('input[placeholder*="Username" i]');

      const passwordInput =
        loginForm.querySelector('input[type="password"]') ||
        loginForm.querySelector('input[name="password"]') ||
        loginForm.querySelector('input[placeholder*="password" i]') ||
        loginForm.querySelector('input[placeholder*="Password" i]');

      if (!usernameInput || !passwordInput) {
        console.error("Username or password input not found");
        alert("Login form configuration error. Please contact administrator.");
        return;
      }

      const username = usernameInput.value.trim();
      const password = passwordInput.value.trim();

      console.log("Login attempt:", { username, password });

      // Simple validation - you can change these credentials
      if (username === "admin" && password === "admin123") {
        console.log("Login successful, redirecting to dashboard...");
        // Show success message
        alert("Login successful! Redirecting to dashboard...");
        // Redirect to dashboard
        window.location.href = "dashboard.html";
      } else {
        console.log("Login failed - incorrect credentials");
        alert(
          "Invalid username or password. Please try again.\n\nHint: Use username: admin, password: admin123"
        );

        // Add shake animation for wrong credentials
        loginForm.style.animation = "shake 0.5s ease-in-out";
        setTimeout(() => {
          loginForm.style.animation = "";
        }, 500);
      }
    });

    // Also add a direct event listener to the login button
    const loginButton = loginForm.querySelector('button[type="submit"]');
    if (loginButton) {
      loginButton.addEventListener("click", (e) => {
        if (loginForm.reportValidity) {
          loginForm.reportValidity();
        }
      });
    }
  } else {
    console.log("No login form found on this page");
  }
}

/* ===============================
   SHAKE ANIMATION FOR LOGIN FORM
=============================== */
const style = document.createElement("style");
style.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
    20%, 40%, 60%, 80% { transform: translateX(5px); }
  }
`;
document.head.appendChild(style);

/* ===============================
   INITIALIZE WHEN DOM IS LOADED
=============================== */
document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM loaded, initializing...");
  handleLoginForm();
});

/* ===============================
   FALLBACK INITIALIZATION
=============================== */
// Also run on window load as backup
window.addEventListener("load", () => {
  console.log("Window loaded, checking for login form...");
  handleLoginForm();
});

/* ===============================
   SIMPLE FORM VALIDATION FOR ALL FORMS
=============================== */
document.addEventListener("input", (e) => {
  if (e.target.tagName === "INPUT" && e.target.hasAttribute("required")) {
    if (e.target.value.trim() === "") {
      e.target.style.borderColor = "#dc2626";
    } else {
      e.target.style.borderColor = "#d1d5db";
    }
  }
});
const salesform = document.getElementById("salesForm");

salesform.addEventListener("click", function() {
    // Select the element containing the customer count
    const customerDisplay = document.querySelector('.increaseCustomer');
    
    // Get the current text, convert it to an integer
    let currentCount = parseInt(customerDisplay.innerText);
    
    // Add 1 to the count
    let newCount = currentCount + 1;
    
    // Update the dashboard display with the new number
    customerDisplay.innerText = newCount;
    
    // Optional: Log to console for debugging
    console.log("Customer count updated to: " + newCount);
});
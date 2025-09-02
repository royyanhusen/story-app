// Import our custom CSS
import "../sass/main.scss";
// import "bootstrap-icons/font/bootstrap-icons.css"; // CSS murni

// Import components
import "./components/index.js";

// Import javascript file as needed
import Dashboard from "./pages/dashboard";
import Add from "./pages/transactions/add";
import Edit from "./pages/transactions/edit";
import Profile from "./pages/transactions/profile";

// import * as bootstrap from "bootstrap";

const routes = {
  "/": Dashboard,
  "/transactions/add.html": Add,
  "/transactions/edit.html": Edit,
  "/transactions/profile.html": Profile,
};

const detectRoute = () => routes[window.location.pathname];

const initPages = () => {
  const header = document.querySelector("header-app");
  const main = document.querySelector("main");
  const footer = document.querySelector("footer-app");

  if (header && main && footer) {
    main.style.minHeight = `calc(100vh - ${
      header.clientHeight + footer.clientHeight
    }px)`;
  }
};

window.addEventListener("DOMContentLoaded", async () => {
  initPages();

  const route = detectRoute();
  route.init();
});

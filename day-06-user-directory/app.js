const API_URL = "https://jsonplaceholder.typicode.com/users";

//DOM Elements
const userList = document.querySelector("#userList");
const statusMessage = document.querySelector("#statusMessage");
const retryBtn = document.querySelector("#retryBtn");

//Fetch users from API

async function fetchUsers() {
  try {
    //Show loading state
    statusMessage.textContent = "Loading Users...";
    statusMessage.className = "";
    retryBtn.hidden = true;

    // Clear previous results
    userList.replaceChildren();

    // Send API request
    const response = await fetch(API_URL);

    // Check HTTP response
    if (!response.ok) {
      throw new Error(`HTTP Error : ${response.status}`);
    }

    // Convert response into JavaScript data
    const users = await response.json();

    // Validate API response
    if (!Array.isArray(users)) {
      throw new Error(`Invalid API Response`);
    }
    // Display users
    renderUsers(users);

    // Show success message
    statusMessage.textContent = `Successfully loaded ${users.length} users`;
    statusMessage.className = "success";
  } catch {
    // Handle errors
    console.error("Fetch Error:", error);

    statusMessage.textContent = error.message || "Unable to load users";
    statusMessage.className = "error";
    retryBtn.hidden = false;
  }
}

// Render user cards
function renderUsers(users) {
  const fragment = document.createDocumentFragment();
  users.forEach((user) => {
    const card = document.createElement("div");
    card.className = "user-card";

    const name = document.createElement("h3");
    name.textContent = user.name;

    const email = document.createElement("p");
    email.textContent = `Email: ${user.email}`;

    const company = document.createElement("p");
    company.textContent = `Company: ${user.company?.name ?? "Not available"}`;

    const city = document.createElement("p");
    city.textContent = `City: ${user.address?.city ?? "Not available"}`;

    card.append(name, email, company, city);

    fragment.appendChild(card);
  });
  userList.appendChild(fragment);
}
// Retry API request
retryBtn.addEventListener("click", fetchUsers);

// Initial API request
fetchUsers();

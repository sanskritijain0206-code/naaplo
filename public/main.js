// Asks our server if it is running, and shows the answer on the page.
const statusText = document.querySelector("#server-status");

async function checkServer() {
  try {
    const response = await fetch("/health");
    if (!response.ok) throw new Error(`Status ${response.status}`);
    statusText.textContent = "Server is running.";
  } catch {
    statusText.textContent = "Server is not answering. Please try again.";
  }
}

checkServer();

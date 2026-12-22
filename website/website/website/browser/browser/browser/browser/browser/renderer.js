const address = document.getElementById("address");
const status = document.getElementById("status");

function navigate() {
  let value = address.value.trim();

  if (!value) return;

  if (!value.includes(".") && !value.includes("localhost")) {
    value = "https://www.google.com/search?q=" + encodeURIComponent(value);
  } else if (!/^https?:\/\//i.test(value)) {
    value = "https://" + value;
  }

  status.textContent = "Opening " + value;
  window.location.href = value;
}

document.getElementById("go").addEventListener("click", navigate);

address.addEventListener("keydown", event => {
  if (event.key === "Enter") navigate();
});

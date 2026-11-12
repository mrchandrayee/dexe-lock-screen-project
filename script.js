const clock = document.getElementById("clock");
const date = document.getElementById("date");
const toast = document.getElementById("toast");

function updateClock() {
  const now = new Date();
  clock.textContent = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit", hour12: false });
  date.textContent = now.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" });
}
updateClock();
setInterval(updateClock, 1000);

function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => toast.classList.remove("show"), 1700);
}

document.getElementById("flashlight").addEventListener("click", (event) => {
  event.currentTarget.classList.toggle("active");
  const on = event.currentTarget.classList.contains("active");
  notify(on ? "Flashlight preview: ON" : "Flashlight preview: OFF");
});
document.getElementById("camera").addEventListener("click", () => notify("Camera shortcut preview"));
document.getElementById("battery-value").textContent = "25%";

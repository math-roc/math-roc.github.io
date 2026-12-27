// Each link still leads to the paper when JavaScript is disabled.
document.querySelectorAll(".paper-abstract-toggle").forEach((link) => {
  const panel = document.getElementById(link.getAttribute("aria-controls"));
  if (!panel) return;

  link.setAttribute("role", "button");

  function toggle(event) {
    event.preventDefault();
    panel.hidden = !panel.hidden;
    link.setAttribute("aria-expanded", String(!panel.hidden));
  }

  link.addEventListener("click", toggle);
  link.addEventListener("keydown", (event) => {
    if (event.key === " ") toggle(event);
  });
});

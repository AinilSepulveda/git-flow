async function loadPartial(id, file) {
  const res = await fetch(file);
  document.getElementById(id).innerHTML = await res.text();
}

loadPartial("navbar", "/assets/component/navbar.html");
loadPartial("footer", "/assets/component/footer.html");
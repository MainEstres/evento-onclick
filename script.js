document.querySelectorAll(".btn-like").forEach((btn) => {
  btn.addEventListener("click", () => {
    const parts = btn.textContent.split(" ");
    console.log(parts);
    let count = parseInt(parts[0]) || 0;
    count++;
    btn.textContent = `${count} Me gusta`;
   
    const card  = btn.closest(".card")
    const title = card.querySelector("h2").textContent
    console.log(title)

    alert(`Te gusto el ${title}`)
  });
});



let btnAdd = document.querySelector(".btn-add");
btnAdd.addEventListener("click", () => {
  btnAdd.style.display = "none";
});

let btnLogin = document.querySelector(".btn-login");
btnLogin.addEventListener("click", ()=>{
    btnLogin.textContent = "Cerrar Sesión"
})
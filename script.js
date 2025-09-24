const email = document.getElementById("email");
const text = document.getElementById("text");
const textarea = document.getElementById("textarea");
const form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // cegah reload

  console.log("Nama:", text.value);
  console.log("Email:", email.value);
  console.log("Pesan:", textarea.value);

  alert("Sudah dikirim!");

  // reset input setelah submit
  text.value = "";
  email.value = "";
  textarea.value = "";
});

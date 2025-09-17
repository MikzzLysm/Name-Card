// Data yang mau dimasukin ke QR (contoh link profil user)
const profileLink = "https://mycard.com/johndoe";

// Generate QR
const qrcode = new QRCode(document.getElementById("qrcode"), {
  text: profileLink,
  width: 120,
  height: 120,
  colorDark : "#000000",
  colorLight : "#ffffff",
  correctLevel : QRCode.CorrectLevel.H
});

// === Eurotechnik Scan - universal camera QR ===

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("pornesteCamera");
  const rezultat = document.getElementById("rezultat");
  let html5QrCode = null;

  async function startCamera() {
    try {
      // Verificăm suportul camerei
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        rezultat.innerHTML = "❌ Camera nu este suportată de acest dispozitiv.";
        return;
      }

      // Cerem acces la cameră
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      const tracks = stream.getTracks();
      tracks.forEach(track => track.stop()); // Închidem streamul inițial, doar testăm permisiunea

      // Dacă a mers, pornim Html5Qrcode
      if (html5QrCode) {
        await html5QrCode.stop().catch(() => {});
      }

      html5QrCode = new Html5Qrcode("camera");

      await html5QrCode.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 250, height: 250 } },
        decodedText => {
          rezultat.innerHTML = "✅ Cod scanat: <b>" + decodedText + "</b>";
          html5QrCode.stop();
        },
        error => { /* ignorăm erorile minore de citire */ }
      );

      rezultat.innerHTML = "📷 Camera este activă. Scanează un cod QR.";

    } catch (err) {
      // Dacă permisiunea e blocată sau browserul refuză
      console.error("Eroare cameră:", err);
      rezultat.innerHTML = `
        ⚠️ Camera este blocată.<br>
        Pe Android: mergi la setările browserului → Permite Camera.<br>
        Pe iPhone: mergi în Setări > Safari > Permisiuni > Activează Camera.`;
    }
  }

  btn?.addEventListener("click", startCamera);
});
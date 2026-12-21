// Misma interfaz "q6" que usa la pantalla de pedido en la PC, para la web del teléfono.
// Las jugadas y el número de Emilse quedan solo en este teléfono (localStorage).
window.q6 = {
  movil: true,
  estado: async () => {
    let busquedas = null, telEmilse = "";
    try {
      busquedas = JSON.parse(localStorage.getItem("q6jugadas") || "null");
      telEmilse = localStorage.getItem("q6telEmilse") || "";
    } catch (_) {}
    if (!busquedas) {
      const r = await fetch("data/jugadas.json", { cache: "no-store" });
      if (!r.ok) throw new Error("Error " + r.status);
      busquedas = await r.json();
    }
    return { busquedas, telEmilse };
  },
  guardarTel: async tel => { localStorage.setItem("q6telEmilse", tel); return true; },
  copiarTexto: async t => { await navigator.clipboard.writeText(t); return true; },
  whatsapp: async (tel, texto) => {
    const url = "https://wa.me/" + tel + "?text=" + encodeURIComponent(texto);
    if (!window.open(url, "_blank")) location.href = url;
    return true;
  }
};

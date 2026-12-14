(() => {
  const C = window.CONFIG;
  const $ = (id) => document.getElementById(id);

  // ---------- Textos de la asociación ----------
  const a = C.asociacion;
  document.title = a.nombre;
  $("nombre-asociacion").textContent = a.nombre;
  $("lema").textContent = a.lema;
  $("fundacion").textContent = a.fundacion;
  $("de-que-trata").innerHTML = a.deQueTrata;
  $("por-que").innerHTML = a.porQue;
  $("objetivos").innerHTML = a.objetivos;

  // ---------- Checks «¿De qué la conoces?» ----------
  const cont = $("opciones-conoces");
  C.opcionesConoces.forEach((op, i) => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.name = "conoces";
    input.value = op;
    input.id = "op-" + i;
    label.htmlFor = input.id;
    label.append(input, document.createTextNode(op));
    cont.appendChild(label);
  });

  // ---------- Contador de caracteres ----------
  $("motivo").addEventListener("input", (e) => {
    $("chars").textContent = e.target.value.length;
  });

  // ---------- Contador animado ----------
  let totalActual = 0;
  function animarContador(hasta) {
    const desde = totalActual;
    totalActual = hasta;
    const dur = 900;
    const t0 = performance.now();
    function paso(t) {
      const p = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      $("contador").textContent = Math.round(desde + (hasta - desde) * e);
      if (p < 1) requestAnimationFrame(paso);
    }
    requestAnimationFrame(paso);
  }

  // ---------- Muro ----------
  function formatearFecha(iso) {
    try {
      return new Date(iso).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" });
    } catch { return ""; }
  }

  function crearItem(f, nuevo = false) {
    const li = document.createElement("li");
    if (nuevo) li.className = "nuevo";
    const n = document.createElement("span");
    n.className = "n";
    n.textContent = f.nombre;          // textContent = a prueba de inyección de HTML
    const fe = document.createElement("span");
    fe.className = "f";
    fe.textContent = formatearFecha(f.fecha);
    li.append(n, fe);
    if (f.motivo) {
      const m = document.createElement("p");
      m.className = "m";
      m.textContent = "«" + f.motivo + "»";
      li.appendChild(m);
    }
    return li;
  }

  function pintarMuro(firmas) {
    const muro = $("muro");
    muro.innerHTML = "";
    if (!firmas.length) {
      muro.innerHTML = '<li class="vacio">Aún no hay víctimas. Sé la primera.</li>';
      return;
    }
    firmas.forEach((f) => muro.appendChild(crearItem(f)));
  }

  // ---------- Supabase (API REST directa, sin librerías) ----------
  const API = C.SUPABASE_URL.replace(/\/$/, "") + "/rest/v1/firmas";
  const HEADERS = { apikey: C.SUPABASE_KEY };

  async function cargarFirmas() {
    try {
      const r = await fetch(API + "?select=nombre,motivo,created_at&order=created_at.desc", {
        headers: { ...HEADERS, Prefer: "count=exact" },
      });
      if (!r.ok) throw new Error();
      const filas = await r.json();
      // Content-Range: "0-24/25" → el total va tras la barra
      const rango = r.headers.get("Content-Range") || "";
      const total = parseInt(rango.split("/")[1], 10);
      animarContador(Number.isFinite(total) ? total : filas.length);
      pintarMuro(filas.map((f) => ({ nombre: f.nombre, motivo: f.motivo, fecha: f.created_at })));
    } catch {
      $("contador").textContent = "?";
      $("muro").innerHTML = '<li class="vacio">No se han podido cargar las firmas ahora mismo.</li>';
    }
  }

  // ---------- Formulario ----------
  function yaFirmado() {
    try { return localStorage.getItem("avn-firmado") === "1"; } catch { return false; }
  }
  function marcarFirmado() {
    try { localStorage.setItem("avn-firmado", "1"); } catch {}
  }

  const msg = $("mensaje");
  function mostrar(texto, tipo) {
    msg.textContent = texto;
    msg.className = "mensaje " + tipo;
  }

  if (yaFirmado()) mostrar("Ya firmaste desde este dispositivo. ¡Gracias, víctima!", "ok");

  $("form-firma").addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = $("nombre").value.trim();
    const conoces = [...document.querySelectorAll('input[name="conoces"]:checked')].map((i) => i.value);
    const motivo = $("motivo").value.trim();
    const web = $("web").value;

    if (nombre.length < 2) return mostrar("Pon tu nombre (mínimo 2 letras).", "error");
    if (!conoces.length) return mostrar("Marca al menos una opción de «¿De qué la conoces?».", "error");
    if (yaFirmado() && !confirm("Ya firmaste desde este dispositivo. ¿Firmar otra vez (por otra persona)?")) return;

    const btn = $("btn-enviar");
    btn.disabled = true;
    btn.textContent = "Firmando…";
    mostrar("", "");

    try {
      if (web) throw new Error("No se ha podido firmar."); // trampa anti-bots

      const r = await fetch(API, {
        method: "POST",
        headers: { ...HEADERS, "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify({
          nombre: nombre.slice(0, 60),
          conoces,
          motivo: motivo ? motivo.slice(0, 500) : null,
        }),
      });
      if (!r.ok) throw new Error("No se ha podido firmar. Inténtalo otra vez.");

      marcarFirmado();
      mostrar("¡Firmado! Bienvenida/o a la asociación 🫡", "ok");
      e.target.reset();
      $("chars").textContent = "0";

      // Actualizamos al momento sin esperar a recargar
      const muro = $("muro");
      const vacio = muro.querySelector(".vacio");
      if (vacio) vacio.remove();
      muro.prepend(crearItem({ nombre, motivo, fecha: new Date().toISOString() }, true));
      animarContador(totalActual + 1);
    } catch (err) {
      mostrar(err.message || "No se ha podido firmar. Inténtalo otra vez.", "error");
    } finally {
      btn.disabled = false;
      btn.textContent = "Firmar";
    }
  });

  cargarFirmas();
})();

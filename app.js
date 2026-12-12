// VoiceForge — live voice effects + voice room (WebRTC via PeerJS).
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const presets = window.VOICEFORGE_PRESETS || [];
  const categories = ["Todas", "Favoritas", ...(window.VOICEFORGE_CATEGORIES || [])];
  let activeCategory = "Todas";
  let favorites = new Set(JSON.parse(localStorage.getItem("vf-favorites") || "[]"));
  let current = { pitch: 0, echo: 0, dist: 0, bright: 8000, chorus: 0, reverb: 0 };

  // ---------- Audio chain ----------
  let mic = null, nodes = null, processedDest = null, meterTimer = null;

  async function startMic() {
    await Tone.start();
    mic = new Tone.UserMedia();
    await mic.open();

    const pitchShift = new Tone.PitchShift({ pitch: current.pitch, windowSize: 0.08 });
    const chorus = new Tone.Chorus(2.5, 3.5, 0).start();
    const dist = new Tone.Distortion(0);
    const filter = new Tone.Filter(current.bright, "lowpass");
    const delay = new Tone.FeedbackDelay("8n", 0);
    const reverb = new Tone.Reverb({ decay: 2.8, wet: 0 });
    await reverb.ready;
    const gain = new Tone.Gain(0.9);
    const analyser = new Tone.Analyser("fft", 64);

    mic.chain(pitchShift, chorus, dist, filter, delay, reverb, gain, analyser);
    if ($("monitor").checked) gain.toDestination();
    processedDest = Tone.context.createMediaStreamDestination();
    gain.connect(processedDest);

    nodes = { pitchShift, chorus, dist, filter, delay, reverb, gain, analyser };
    applyParams();

    meterTimer = setInterval(() => {
      const values = analyser.getValue();
      const peak = Math.max(...values);
      const pct = Math.max(0, Math.min(100, (peak + 90) * 1.6));
      $("meter-fill").style.width = pct + "%";
    }, 90);

    $("mic-btn").textContent = "🛑 Desativar microfone";
    $("rec-btn").disabled = false;
  }

  function stopMic() {
    clearInterval(meterTimer);
    if (mic) mic.close();
    if (nodes) Object.values(nodes).forEach((n) => { try { n.dispose(); } catch (e) {} });
    mic = null; nodes = null; processedDest = null;
    $("meter-fill").style.width = "0%";
    $("mic-btn").textContent = "🎤 Ativar microfone";
    $("rec-btn").disabled = true;
  }

  function applyParams() {
    $("pitch").value = current.pitch;
    $("echo").value = current.echo;
    $("dist").value = current.dist;
    $("bright").value = current.bright;
    $("pitch-val").textContent = current.pitch;
    $("echo-val").textContent = Number(current.echo).toFixed(2);
    $("dist-val").textContent = Number(current.dist).toFixed(2);
    $("bright-val").textContent = current.bright;
    if (!nodes) return;
    nodes.pitchShift.pitch = current.pitch;
    nodes.delay.feedback.value = current.echo;
    nodes.delay.wet.value = current.echo > 0 ? 0.35 : 0;
    nodes.dist.distortion = current.dist;
    nodes.dist.wet.value = current.dist > 0 ? 0.7 : 0;
    nodes.filter.frequency.value = current.bright;
    nodes.chorus.depth = current.chorus || 0;
    nodes.chorus.wet.value = current.chorus ? 0.6 : 0;
    nodes.reverb.wet.value = current.reverb || 0;
  }

  $("mic-btn").addEventListener("click", async () => {
    try {
      if (mic) stopMic(); else await startMic();
    } catch (e) {
      alert("Não consegui acessar o microfone. Verifique a permissão do navegador.");
    }
  });

  $("monitor").addEventListener("change", (e) => {
    if (!nodes) return;
    if (e.target.checked) nodes.gain.toDestination();
    else nodes.gain.disconnect(Tone.Destination);
  });

  for (const id of ["pitch", "echo", "dist", "bright"]) {
    $(id).addEventListener("input", (e) => {
      current[id] = Number(e.target.value);
      applyParams();
    });
  }

  // ---------- Recording ----------
  let recorder = null, chunks = [];
  $("rec-btn").addEventListener("click", () => {
    if (!processedDest) return;
    if (recorder && recorder.state === "recording") {
      recorder.stop();
      $("rec-btn").textContent = "⏺ Gravar";
      return;
    }
    chunks = [];
    recorder = new MediaRecorder(processedDest.stream);
    recorder.ondataavailable = (e) => chunks.push(e.data);
    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
      const url = URL.createObjectURL(blob);
      $("rec-area").innerHTML =
        '<audio controls src="' + url + '"></audio> ' +
        '<a class="small-btn" download="voiceforge.webm" href="' + url + '">⬇ Baixar áudio</a>';
    };
    recorder.start();
    $("rec-btn").textContent = "⏹ Parar";
  });

  // ---------- Presets UI ----------
  function saveFavorites() {
    localStorage.setItem("vf-favorites", JSON.stringify([...favorites]));
  }

  function renderCategories() {
    $("categories").innerHTML = categories.map((c) =>
      '<button class="chip' + (c === activeCategory ? " active" : "") + '" data-cat="' + c + '">' + c + "</button>"
    ).join("");
    document.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => { activeCategory = chip.dataset.cat; renderCategories(); renderPresets(); });
    });
  }

  function renderPresets() {
    const q = $("search").value.trim().toLowerCase();
    const list = presets.filter((p) => {
      if (activeCategory === "Favoritas" && !favorites.has(p.id)) return false;
      if (activeCategory !== "Todas" && activeCategory !== "Favoritas" && p.category !== activeCategory) return false;
      if (q && !(p.name + " " + p.category).toLowerCase().includes(q)) return false;
      return true;
    });
    $("preset-count").textContent = "(" + presets.length + " vozes)";
    $("presets").innerHTML = list.map((p) =>
      '<div class="preset-card">' +
        '<button class="preset" data-id="' + p.id + '"><strong>' + p.name + "</strong><span>" + p.category + "</span></button>" +
        '<button class="fav" data-fav="' + p.id + '" title="Favoritar">' + (favorites.has(p.id) ? "★" : "☆") + "</button>" +
      "</div>"
    ).join("") || '<p class="hint">Nenhuma voz encontrada.</p>';

    document.querySelectorAll(".preset[data-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = presets.find((x) => x.id === btn.dataset.id);
        if (p) { current = { ...p }; applyParams(); markActive(btn); }
      });
    });
    document.querySelectorAll("[data-fav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.fav;
        if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
        saveFavorites(); renderPresets();
      });
    });
  }

  function markActive(btn) {
    document.querySelectorAll(".preset.active").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  }

  $("search").addEventListener("input", renderPresets);
  document.querySelector("[data-featured]").addEventListener("click", (e) => {
    const p = presets.find((x) => x.name === "Narrador Sombrio");
    if (p) { current = { ...p }; applyParams(); markActive(e.currentTarget); }
  });

  renderCategories();
  renderPresets();
  applyParams();

  // ---------- Voice room (PeerJS) ----------
  let peer = null;
  const PREFIX = "voiceforge-room-";

  function roomStatus(msg) { $("room-status").textContent = msg; }

  function playRemote(stream, label) {
    const audio = document.createElement("audio");
    audio.autoplay = true;
    audio.srcObject = stream;
    audio.title = label || "Amigo";
    $("remote-audios").appendChild(audio);
  }

  async function ensureMic() {
    if (!mic) await startMic();
    return processedDest.stream;
  }

  $("create-room").addEventListener("click", async () => {
    try {
      const stream = await ensureMic();
      const code = Math.random().toString(36).slice(2, 8).toUpperCase();
      peer = new Peer(PREFIX + code);
      peer.on("open", () => roomStatus("Sala criada! Código: " + code + " — passe para seus amigos."));
      peer.on("call", (call) => {
        call.answer(stream);
        call.on("stream", (remote) => { playRemote(remote); roomStatus("Um amigo entrou na sala 🎮"); });
      });
      peer.on("error", (e) => roomStatus("Erro na sala: " + e.type));
    } catch (e) { roomStatus("Ative o microfone primeiro."); }
  });

  $("join-room").addEventListener("click", async () => {
    const code = $("room-code").value.trim().toUpperCase();
    if (!code) { roomStatus("Digite o código da sala."); return; }
    try {
      const stream = await ensureMic();
      peer = new Peer();
      peer.on("open", () => {
        const call = peer.call(PREFIX + code, stream);
        call.on("stream", (remote) => { playRemote(remote); roomStatus("Você entrou na sala 🎮"); });
        call.on("error", () => roomStatus("Não consegui entrar. Confira o código."));
      });
      peer.on("error", (e) => roomStatus("Erro: " + e.type));
    } catch (e) { roomStatus("Ative o microfone primeiro."); }
  });

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();

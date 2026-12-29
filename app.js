(() => {
  let selectedFile = null;
  let targetMB = 10;
  let activeCancel = null;
  let mergeFiles = [];

  // Elementos UI
  const tabs = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.panel');
  const presets = document.querySelectorAll('.preset[data-mb]');
  const customMbInput = document.getElementById('customMb');
  const dropzone = document.getElementById('dropzone');
  const fileInput = document.getElementById('fileInput');
  const fileCard = document.getElementById('fileCard');
  const fileNameEl = document.getElementById('fileName');
  const fileDetailsEl = document.getElementById('fileDetails');
  const imageOptions = document.getElementById('imageOptions');
  const imageFormatEl = document.getElementById('imageFormat');
  const videoNote = document.getElementById('videoNote');
  const clearBtn = document.getElementById('clearBtn');
  const processBtn = document.getElementById('processBtn');
  const cancelBtn = document.getElementById('cancelBtn');
  const progressWrap = document.getElementById('progressWrap');
  const progressText = document.getElementById('progressText');
  const progressPct = document.getElementById('progressPct');
  const progressFill = document.getElementById('progressFill');
  const resultCard = document.getElementById('resultCard');
  const resultBadge = document.getElementById('resultBadge');
  const resultSummary = document.getElementById('resultSummary');
  const origSizeEl = document.getElementById('origSize');
  const newSizeEl = document.getElementById('newSize');
  const savedPctEl = document.getElementById('savedPct');
  const downloadArea = document.getElementById('downloadArea');

  // Elementos UI - Juntar Partes
  const mergeDropzone = document.getElementById('mergeDropzone');
  const mergeInput = document.getElementById('mergeInput');
  const mergeCard = document.getElementById('mergeCard');
  const mergeTitle = document.getElementById('mergeTitle');
  const mergeList = document.getElementById('mergeList');
  const mergeBtn = document.getElementById('mergeBtn');
  const mergeClearBtn = document.getElementById('mergeClearBtn');

  // Utilitários
  function formatBytes(bytes) {
    if (bytes === 0) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB'];
    const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
    return `${(bytes / Math.pow(1024, i)).toFixed(i >= 2 ? 2 : 1)} ${units[i]}`;
  }

  function getTargetBytes() {
    // Margem de segurança de 5% para evitar rejeições por overhead do container
    return Math.floor(targetMB * 0.95 * 1024 * 1024);
  }

  function setProgress(pct, text) {
    progressWrap.classList.remove('hidden');
    const clamped = Math.max(0, Math.min(100, Math.round(pct)));
    progressFill.style.width = `${clamped}%`;
    progressPct.textContent = `${clamped}%`;
    if (text) progressText.textContent = text;
  }

  function baseName(name) {
    const idx = name.lastIndexOf('.');
    return idx > 0 ? name.slice(0, idx) : name;
  }

  function detectCategory(file) {
    if (file.type.startsWith('image/')) return 'image';
    if (file.type.startsWith('video/')) return 'video';
    if (file.type.startsWith('audio/')) return 'audio';
    const ext = file.name.split('.').pop().toLowerCase();
    if (['png', 'jpg', 'jpeg', 'webp', 'bmp'].includes(ext)) return 'image';
    if (['mp4', 'webm', 'mov', 'mkv'].includes(ext)) return 'video';
    if (['wav', 'mp3', 'ogg', 'flac', 'm4a'].includes(ext)) return 'audio';
    return 'other';
  }

  // Navegação por separadores
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      panels.forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(`tab-${tab.dataset.tab}`).classList.add('active');
    });
  });

  // Presets de tamanho
  presets.forEach((btn) => {
    btn.addEventListener('click', () => {
      presets.forEach((b) => b.classList.remove('active'));
      customMbInput.parentElement.classList.remove('active');
      customMbInput.value = '';
      btn.classList.add('active');
      targetMB = Number(btn.dataset.mb);
    });
  });

  customMbInput.addEventListener('input', () => {
    const val = Number(customMbInput.value);
    if (val >= 1) {
      presets.forEach((b) => b.classList.remove('active'));
      customMbInput.parentElement.classList.add('active');
      targetMB = val;
    }
  });

  // Dropzone principal
  dropzone.addEventListener('click', () => fileInput.click());
  dropzone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') fileInput.click();
  });
  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  });
  dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    if (e.dataTransfer.files.length) handleFileSelect(e.dataTransfer.files[0]);
  });
  fileInput.addEventListener('change', () => {
    if (fileInput.files.length) handleFileSelect(fileInput.files[0]);
  });

  function handleFileSelect(file) {
    selectedFile = file;
    const cat = detectCategory(file);
    const catLabels = {
      image: 'Imagem',
      video: 'Vídeo / Clip',
      audio: 'Áudio',
      other: 'Documento / Outro ficheiro',
    };

    fileNameEl.textContent = file.name;
    fileDetailsEl.textContent = `${catLabels[cat]} • ${formatBytes(file.size)}`;
    fileCard.classList.remove('hidden');
    resultCard.classList.add('hidden');
    progressWrap.classList.add('hidden');

    imageOptions.classList.toggle('hidden', cat !== 'image');
    videoNote.classList.toggle('hidden', cat !== 'video');
  }

  clearBtn.addEventListener('click', () => {
    if (activeCancel) activeCancel();
    selectedFile = null;
    fileInput.value = '';
    fileCard.classList.add('hidden');
    resultCard.classList.add('hidden');
    progressWrap.classList.add('hidden');
  });

  cancelBtn.addEventListener('click', () => {
    if (activeCancel) activeCancel();
  });

  // Botão principal
  processBtn.addEventListener('click', async () => {
    if (!selectedFile) return;

    const targetBytes = getTargetBytes();
    const cat = detectCategory(selectedFile);

    processBtn.disabled = true;
    resultCard.classList.add('hidden');
    downloadArea.innerHTML = '';

    try {
      if (selectedFile.size <= targetBytes && cat === 'other') {
        showSingleResult(
          selectedFile,
          selectedFile.name,
          'Já cabe no limite',
          'Este ficheiro já está abaixo do limite selecionado — não precisas de o comprimir.'
        );
        return;
      }

      if (cat === 'image') {
        await compressImage(selectedFile, targetBytes);
      } else if (cat === 'video') {
        await compressVideo(selectedFile, targetBytes);
      } else if (cat === 'audio') {
        await compressAudio(selectedFile, targetBytes);
      } else {
        await compressOrSplitOther(selectedFile, targetBytes);
      }
    } catch (err) {
      if (err && err.message === 'CANCELLED') {
        setProgress(0, 'Operação cancelada.');
      } else {
        alert(`Erro ao processar o ficheiro: ${err.message || err}`);
        progressWrap.classList.add('hidden');
      }
    } finally {
      processBtn.disabled = false;
      cancelBtn.classList.add('hidden');
      activeCancel = null;
    }
  });

  // 1) COMPRESSÃO DE IMAGEM
  async function compressImage(file, targetBytes) {
    setProgress(15, 'A carregar imagem...');
    const img = await loadImage(file);
    const mime = imageFormatEl.value;
    const ext = mime === 'image/webp' ? 'webp' : 'jpg';
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    const scales = [1, 0.85, 0.72, 0.6, 0.5, 0.4, 0.3, 0.2];
    let bestBlob = null;

    for (let s = 0; s < scales.length; s++) {
      const scale = scales[s];
      canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (mime === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      setProgress(20 + (s / scales.length) * 70, `A otimizar qualidade (${canvas.width}x${canvas.height})...`);

      // Pesquisa binária na qualidade para maximizar nitidez abaixo do limite
      let low = 0.15;
      let high = 0.95;
      let candidate = null;

      for (let i = 0; i < 6; i++) {
        const mid = (low + high) / 2;
        const blob = await canvasToBlob(canvas, mime, mid);
        if (blob.size <= targetBytes) {
          candidate = blob;
          low = mid;
        } else {
          high = mid;
        }
      }

      if (candidate) {
        bestBlob = candidate;
        break;
      }
    }

    if (!bestBlob) {
      bestBlob = await canvasToBlob(canvas, mime, 0.15);
    }

    setProgress(100, 'Concluído!');
    showSingleResult(
      bestBlob,
      `${baseName(file.name)}_fitcord.${ext}`,
      'Imagem comprimida',
      `Otimizada para ${canvas.width}x${canvas.height} abaixo do limite de ${targetMB} MB.`
    );
  }

  function loadImage(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Não foi possível ler esta imagem.'));
      };
      img.src = url;
    });
  }

  function canvasToBlob(canvas, mime, quality) {
    return new Promise((resolve) => canvas.toBlob(resolve, mime, quality));
  }

  // 2) COMPRESSÃO DE VÍDEO
  async function compressVideo(file, targetBytes) {
    if (typeof MediaRecorder === 'undefined') {
      throw new Error('O teu browser não suporta gravação de vídeo (MediaRecorder).');
    }

    setProgress(5, 'A analisar vídeo...');
    const url = URL.createObjectURL(file);
    const video = document.createElement('video');
    video.src = url;
    video.playsInline = true;
    video.preload = 'auto';

    await new Promise((resolve, reject) => {
      video.onloadedmetadata = resolve;
      video.onerror = () => reject(new Error('Formato de vídeo não suportado pelo browser.'));
    });

    const duration = isFinite(video.duration) && video.duration > 0 ? video.duration : 30;
    const totalBitsPerSec = (targetBytes * 8) / duration;
    const audioBitsPerSec = totalBitsPerSec > 280000 ? 96000 : 64000;
    const videoBitsPerSec = Math.max(150000, Math.floor(totalBitsPerSec - audioBitsPerSec));

    // Ajusta resolução consoante o bitrate disponível para evitar pixelização excessiva
    let maxHeight = 1080;
    if (videoBitsPerSec < 550000) maxHeight = 480;
    else if (videoBitsPerSec < 1400000) maxHeight = 720;

    const scale = video.videoHeight > maxHeight ? maxHeight / video.videoHeight : 1;
    const width = Math.max(2, Math.floor((video.videoWidth * scale) / 2) * 2);
    const height = Math.max(2, Math.floor((video.videoHeight * scale) / 2) * 2);

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    const mimeCandidates = [
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm',
      'video/mp4',
    ];
    const mimeType = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) || '';
    const ext = mimeType.includes('mp4') ? 'mp4' : 'webm';

    const canvasStream = canvas.captureStream(30);
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') await audioCtx.resume();

    const source = audioCtx.createMediaElementSource(video);
    const dest = audioCtx.createMediaStreamDestination();
    source.connect(dest); // Ligado apenas ao gravador (silencioso nas colunas)

    const combinedStream = new MediaStream([
      ...canvasStream.getVideoTracks(),
      ...dest.stream.getAudioTracks(),
    ]);

    const recorder = new MediaRecorder(combinedStream, {
      ...(mimeType ? { mimeType } : {}),
      videoBitsPerSecond: videoBitsPerSec,
      audioBitsPerSecond: audioBitsPerSec,
    });

    const chunks = [];
    let cancelled = false;
    let rafId = null;

    cancelBtn.classList.remove('hidden');

    const resultBlob = await new Promise((resolve, reject) => {
      activeCancel = () => {
        cancelled = true;
        if (rafId) cancelAnimationFrame(rafId);
        video.pause();
        if (recorder.state !== 'inactive') recorder.stop();
        audioCtx.close().catch(() => {});
        URL.revokeObjectURL(url);
        reject(new Error('CANCELLED'));
      };

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };

      recorder.onstop = () => {
        if (cancelled) return;
        audioCtx.close().catch(() => {});
        URL.revokeObjectURL(url);
        resolve(new Blob(chunks, { type: mimeType || 'video/webm' }));
      };

      recorder.onerror = (e) => {
        audioCtx.close().catch(() => {});
        URL.revokeObjectURL(url);
        reject(e.error || new Error('Erro durante a codificação do vídeo.'));
      };

      const drawFrame = () => {
        if (cancelled || video.ended) return;
        ctx.drawImage(video, 0, 0, width, height);
        const pct = (video.currentTime / duration) * 100;
        setProgress(pct, `A comprimir vídeo (${width}x${height} • ${Math.round(videoBitsPerSec / 1000)} kbps)...`);
        rafId = requestAnimationFrame(drawFrame);
      };

      video.onended = () => {
        if (rafId) cancelAnimationFrame(rafId);
        if (recorder.state !== 'inactive') recorder.stop();
      };

      recorder.start(250);
      video.play().then(drawFrame).catch(reject);
    });

    setProgress(100, 'Vídeo comprimido!');
    showSingleResult(
      resultBlob,
      `${baseName(file.name)}_fitcord.${ext}`,
      'Clip pronto',
      `Exportado em ${width}x${height} (${ext.toUpperCase()}) para caber no limite de ${targetMB} MB.`
    );
  }

  // 3) COMPRESSÃO DE ÁUDIO (Reamostragem WAV instantânea via OfflineAudioContext)
  async function compressAudio(file, targetBytes) {
    setProgress(20, 'A descodificar áudio...');
    const arrayBuffer = await file.arrayBuffer();
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    let decoded;

    try {
      decoded = await audioCtx.decodeAudioData(arrayBuffer);
    } finally {
      await audioCtx.close().catch(() => {});
    }

    const duration = decoded.duration;
    // WAV 16-bit mono = 2 bytes por amostra
    const maxSampleRate = Math.floor((targetBytes - 44) / (duration * 2));
    const allowedRates = [44100, 32000, 22050, 16000, 11025, 8000];
    const chosenRate = allowedRates.find((r) => r <= maxSampleRate);

    if (!chosenRate) {
      // Áudio demasiado longo para WAV abaixo do limite -> dividir em partes
      setProgress(60, 'Áudio muito longo para 1 ficheiro — a preparar divisão em partes...');
      await compressOrSplitOther(file, targetBytes);
      return;
    }

    setProgress(55, `A reamostrar áudio para ${chosenRate} Hz (mono)...`);
    const frameCount = Math.ceil(duration * chosenRate);
    const offline = new OfflineAudioContext(1, frameCount, chosenRate);
    const src = offline.createBufferSource();
    src.buffer = decoded;
    src.connect(offline.destination);
    src.start(0);

    const rendered = await offline.startRendering();
    setProgress(90, 'A gerar ficheiro WAV...');
    const wavBlob = encodeWavMono16(rendered.getChannelData(0), chosenRate);

    setProgress(100, 'Áudio comprimido!');
    showSingleResult(
      wavBlob,
      `${baseName(file.name)}_fitcord.wav`,
      'Áudio otimizado',
      `Convertido para WAV mono (${chosenRate} Hz) pronto para tocar diretamente no Discord.`
    );
  }

  function encodeWavMono16(samples, sampleRate) {
    const buffer = new ArrayBuffer(44 + samples.length * 2);
    const view = new DataView(buffer);
    const writeStr = (offset, str) => {
      for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
    };

    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + samples.length * 2, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, samples.length * 2, true);

    let offset = 44;
    for (let i = 0; i < samples.length; i++) {
      const s = Math.max(-1, Math.min(1, samples[i]));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      offset += 2;
    }
    return new Blob([buffer], { type: 'audio/wav' });
  }

  // 4) OUTROS FICHEIROS (ZIP nativo + Divisão automática em partes)
  async function compressOrSplitOther(file, targetBytes) {
    setProgress(35, 'A comprimir ficheiro em ZIP...');
    const zipBlob = await createSingleFileZip(file);

    if (zipBlob.size <= targetBytes) {
      setProgress(100, 'ZIP criado!');
      showSingleResult(
        zipBlob,
        `${baseName(file.name)}.zip`,
        'ZIP pronto',
        `O ficheiro comprimido em ZIP ficou abaixo do limite de ${targetMB} MB.`
      );
      return;
    }

    // Se mesmo comprimido continuar maior, divide o ficheiro (ou o ZIP se for mais pequeno)
    const sourceBlob = zipBlob.size < file.size ? zipBlob : file;
    const sourceName = zipBlob.size < file.size ? `${baseName(file.name)}.zip` : file.name;

    setProgress(75, 'Ainda acima do limite — a dividir em partes...');
    const parts = [];
    let offset = 0;
    let index = 1;

    while (offset < sourceBlob.size) {
      const chunk = sourceBlob.slice(offset, offset + targetBytes);
      const num = String(index).padStart(3, '0');
      parts.push({ blob: chunk, name: `${sourceName}.part${num}` });
      offset += targetBytes;
      index++;
    }

    setProgress(100, `Dividido em ${parts.length} partes!`);
    showSplitResult(file.size, sourceBlob.size, parts);
  }

  // Criador de ZIP nativo (Deflate via CompressionStream + CRC32)
  const crcTable = (() => {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) {
        c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      }
      table[n] = c >>> 0;
    }
    return table;
  })();

  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      crc = crcTable[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  async function createSingleFileZip(file) {
    const rawBytes = new Uint8Array(await file.arrayBuffer());
    const nameBytes = new TextEncoder().encode(file.name);
    const crc = crc32(rawBytes);

    let compBytes = rawBytes;
    let method = 0;

    if (typeof CompressionStream !== 'undefined') {
      try {
        const cs = new CompressionStream('deflate-raw');
        const compressedStream = new Blob([rawBytes]).stream().pipeThrough(cs);
        compBytes = new Uint8Array(await new Response(compressedStream).arrayBuffer());
        method = 8;
      } catch (_) {
        compBytes = rawBytes;
        method = 0;
      }
    }

    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true);
    lv.setUint16(8, method, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, compBytes.length, true);
    lv.setUint32(22, rawBytes.length, true);
    lv.setUint16(26, nameBytes.length, true);
    localHeader.set(nameBytes, 30);

    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, method, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, compBytes.length, true);
    cv.setUint32(24, rawBytes.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint32(42, 0, true);
    centralHeader.set(nameBytes, 46);

    const cdOffset = localHeader.length + compBytes.length;
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, 1, true);
    ev.setUint16(10, 1, true);
    ev.setUint32(12, centralHeader.length, true);
    ev.setUint32(16, cdOffset, true);

    return new Blob([localHeader, compBytes, centralHeader, eocd], { type: 'application/zip' });
  }

  // Mostrar resultados
  function showSingleResult(blob, filename, badge, summary) {
    const saved = selectedFile.size > 0 ? Math.round((1 - blob.size / selectedFile.size) * 100) : 0;
    resultBadge.textContent = badge;
    resultSummary.textContent = summary;
    origSizeEl.textContent = formatBytes(selectedFile.size);
    newSizeEl.textContent = formatBytes(blob.size);
    savedPctEl.textContent = saved >= 0 ? `-${saved}%` : `+${Math.abs(saved)}%`;

    const url = URL.createObjectURL(blob);
    downloadArea.innerHTML = '';
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.className = 'btn-download';
    link.textContent = `Descarregar ${filename} (${formatBytes(blob.size)})`;
    downloadArea.appendChild(link);

    resultCard.classList.remove('hidden');
  }

  function showSplitResult(origSize, totalNewSize, parts) {
    const saved = origSize > 0 ? Math.round((1 - totalNewSize / origSize) * 100) : 0;
    resultBadge.textContent = `${parts.length} partes prontas`;
    resultSummary.textContent =
      'Envia estas partes no Discord. Quem receber pode reuni-las no separador "Juntar Partes".';
    origSizeEl.textContent = formatBytes(origSize);
    newSizeEl.textContent = `${parts.length} × ≤ ${targetMB} MB`;
    savedPctEl.textContent = saved > 0 ? `-${saved}%` : 'Dividido';

    downloadArea.innerHTML = '';
    parts.forEach((part) => {
      const url = URL.createObjectURL(part.blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = part.name;
      link.className = 'btn-download';
      link.textContent = `Descarregar ${part.name} (${formatBytes(part.blob.size)})`;
      downloadArea.appendChild(link);
    });

    resultCard.classList.remove('hidden');
  }

  // 5) SEPARADOR: JUNTAR PARTES (.part001, .part002...)
  mergeDropzone.addEventListener('click', () => mergeInput.click());
  mergeDropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    mergeDropzone.classList.add('dragover');
  });
  mergeDropzone.addEventListener('dragleave', () => mergeDropzone.classList.remove('dragover'));
  mergeDropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    mergeDropzone.classList.remove('dragover');
    if (e.dataTransfer.files.length) handleMergeSelect(e.dataTransfer.files);
  });
  mergeInput.addEventListener('change', () => {
    if (mergeInput.files.length) handleMergeSelect(mergeInput.files);
  });

  function handleMergeSelect(fileList) {
    mergeFiles = Array.from(fileList).sort((a, b) => {
      const ma = a.name.match(/\.part(\d+)$/i);
      const mb = b.name.match(/\.part(\d+)$/i);
      const na = ma ? parseInt(ma[1], 10) : 0;
      const nb = mb ? parseInt(mb[1], 10) : 0;
      return na - nb || a.name.localeCompare(b.name);
    });

    const restoredName = mergeFiles[0].name.replace(/\.part\d+$/i, '') || 'ficheiro_reconstruido';
    mergeTitle.textContent = `${mergeFiles.length} partes → ${restoredName}`;
    mergeList.innerHTML = '';

    mergeFiles.forEach((f) => {
      const li = document.createElement('li');
      li.innerHTML = `<span>${f.name}</span><span>${formatBytes(f.size)}</span>`;
      mergeList.appendChild(li);
    });

    mergeCard.classList.remove('hidden');
  }

  mergeClearBtn.addEventListener('click', () => {
    mergeFiles = [];
    mergeInput.value = '';
    mergeCard.classList.add('hidden');
  });

  mergeBtn.addEventListener('click', () => {
    if (!mergeFiles.length) return;
    const restoredName = mergeFiles[0].name.replace(/\.part\d+$/i, '') || 'ficheiro_reconstruido';
    const mergedBlob = new Blob(mergeFiles, { type: 'application/octet-stream' });
    const url = URL.createObjectURL(mergedBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = restoredName;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  });
})();

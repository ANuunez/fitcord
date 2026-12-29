(() => {
  const LANGUAGES = [
    { code: "en", label: "English" },
    { code: "pt", label: "Português" },
    { code: "es", label: "Español" },
    { code: "fr", label: "Français" },
    { code: "de", label: "Deutsch" },
    { code: "it", label: "Italiano" },
    { code: "nl", label: "Nederlands" },
    { code: "pl", label: "Polski" },
    { code: "ru", label: "Русский" },
    { code: "uk", label: "Українська" },
    { code: "tr", label: "Türkçe" },
    { code: "ja", label: "日本語" },
    { code: "ko", label: "한국어" },
    { code: "zh", label: "中文 (简体)" },
    { code: "ar", label: "العربية" },
    { code: "hi", label: "हिन्दी" },
    { code: "sv", label: "Svenska" },
    { code: "cs", label: "Čeština" },
    { code: "ro", label: "Română" },
    { code: "id", label: "Bahasa Indonesia" }
  ];

  const RTL = new Set(["ar"]);

  const T = {
    en: {
      title: "FitCord — File Compressor for Discord", h1: "Fit any file into Discord", sub: "Compress clips, images, audio, or split large files right in your browser. Nothing leaves your PC.",
      tabC: "Compress / Fit", tabM: "Merge Parts (.part)", lblMax: "Maximum output size", pDisc: "Discord Free", pMail: "Email / General", pNitro: "Nitro Basic", pPh: "Other (MB)", pCust: "Custom",
      dPre: "Drop a file here or ", dAct: "click to choose", dHint: "Videos (MP4, WebM, MOV) • Images (PNG, JPG, WebP) • Audio • PDFs & more", bChange: "Change",
      imgLbl: "Image format:", imgWebp: "WebP (smallest size)", imgJpg: "JPEG (best compatibility)", vNote: "Video compression runs in real time in your browser (a 30s clip takes ~30s). Keep this tab open.",
      bComp: "Compress now", bCancel: "Cancel", progDef: "Processing...", sOrig: "Original", sRes: "Result", sSave: "Saved", sSplit: "Split",
      mPre: "Drop all parts (.part001, .part002...) or ", mAct: "click to select", mHint: "FitCord sorts and rebuilds the original file with no data loss.", mBtn: "Merge and download file", bClear: "Clear",
      foot: "100% open-source and processed locally on your device.", cImg: "Image", cVid: "Video / Clip", cAud: "Audio", cOth: "Document / Other file",
      stCanc: "Cancelled.", stDone: "Done!", stImgL: "Loading image...", stImgO: "Optimizing ({res})...", stVidA: "Analyzing video...", stVidC: "Compressing video ({res} • {kbps} kbps)...",
      stAudD: "Decoding audio...", stAudL: "Audio too long — splitting into parts...", stAudR: "Resampling to {rate} Hz (mono)...", stAudW: "Generating WAV...",
      stZipC: "Compressing to ZIP...", stSpP: "Still over limit — splitting...", stSpD: "Split into {n} parts!",
      rFitB: "Already fits", rFitS: "This file is already under the selected limit.", rImgB: "Image compressed", rImgS: "Optimized to {res} under {mb} MB.",
      rVidB: "Clip ready", rVidS: "Exported at {res} ({ext}) under {mb} MB.", rAudB: "Audio optimized", rAudS: "Mono WAV ({rate} Hz), playable on Discord.",
      rZipB: "ZIP ready", rZipS: "ZIP fits under {mb} MB.", rSpB: "{n} parts ready", rSpS: "Send on Discord. Recipients can reassemble them in Merge Parts.",
      dlBtn: "Download {file} ({size})", mTitle: "{n} parts → {name}", mDef: "restored_file",
      eProc: "Processing error: {err}", eImg: "Could not read this image.", eMR: "Video recording (MediaRecorder) not supported.", eVidF: "Video format not supported.", eVidE: "Video encoding error."
    },
    pt: {
      title: "FitCord — Compressor de Ficheiros para Discord", h1: "Faz qualquer ficheiro caber no Discord", sub: "Comprime clips, imagens, áudio ou divide ficheiros grandes no teu browser. Nada sai do teu PC.",
      tabC: "Comprimir / Ajustar", tabM: "Juntar Partes (.part)", lblMax: "Limite máximo de saída", pDisc: "Discord Grátis", pMail: "Email / Geral", pNitro: "Nitro Basic", pPh: "Outro (MB)", pCust: "Personalizado",
      dPre: "Arrasta um ficheiro para aqui ou ", dAct: "clica para escolher", dHint: "Vídeos (MP4, WebM, MOV) • Imagens (PNG, JPG, WebP) • Áudio • PDFs e outros", bChange: "Trocar",
      imgLbl: "Formato de imagem:", imgWebp: "WebP (menor tamanho)", imgJpg: "JPEG (máxima compatibilidade)", vNote: "A compressão de vídeo corre em tempo real no browser (um clip de 30s demora ~30s). Mantém o separador aberto.",
      bComp: "Comprimir agora", bCancel: "Cancelar", progDef: "A processar...", sOrig: "Original", sRes: "Resultado", sSave: "Poupança", sSplit: "Dividido",
      mPre: "Arrasta todas as partes (.part001, .part002...) ou ", mAct: "clica para selecionar", mHint: "O FitCord ordena e reconstrói o ficheiro original sem perda de dados.", mBtn: "Juntar e descarregar ficheiro", bClear: "Limpar",
      foot: "100% open-source e processado localmente no teu dispositivo.", cImg: "Imagem", cVid: "Vídeo / Clip", cAud: "Áudio", cOth: "Documento / Outro ficheiro",
      stCanc: "Operação cancelada.", stDone: "Concluído!", stImgL: "A carregar imagem...", stImgO: "A otimizar ({res})...", stVidA: "A analisar vídeo...", stVidC: "A comprimir vídeo ({res} • {kbps} kbps)...",
      stAudD: "A descodificar áudio...", stAudL: "Áudio longo — a dividir em partes...", stAudR: "A reamostrar para {rate} Hz (mono)...", stAudW: "A gerar WAV...",
      stZipC: "A comprimir em ZIP...", stSpP: "Acima do limite — a dividir...", stSpD: "Dividido em {n} partes!",
      rFitB: "Já cabe no limite", rFitS: "Este ficheiro já está abaixo do limite escolhido.", rImgB: "Imagem comprimida", rImgS: "Otimizada para {res} abaixo de {mb} MB.",
      rVidB: "Clip pronto", rVidS: "Exportado em {res} ({ext}) abaixo de {mb} MB.", rAudB: "Áudio otimizado", rAudS: "WAV mono ({rate} Hz), pronto para o Discord.",
      rZipB: "ZIP pronto", rZipS: "O ZIP ficou abaixo de {mb} MB.", rSpB: "{n} partes prontas", rSpS: "Envia no Discord. Quem receber pode reuni-las em Juntar Partes.",
      dlBtn: "Descarregar {file} ({size})", mTitle: "{n} partes → {name}", mDef: "ficheiro_reconstruido",
      eProc: "Erro ao processar: {err}", eImg: "Não foi possível ler esta imagem.", eMR: "Browser sem suporte a MediaRecorder.", eVidF: "Formato de vídeo não suportado.", eVidE: "Erro na codificação do vídeo."
    },
    es: {
      title: "FitCord — Compresor de Archivos para Discord", h1: "Haz que cualquier archivo quepa en Discord", sub: "Comprime clips, imágenes, audio o divide archivos grandes en tu navegador. Nada sale de tu PC.",
      tabC: "Comprimir / Ajustar", tabM: "Unir Partes (.part)", lblMax: "Tamaño máximo de salida", pDisc: "Discord Gratis", pMail: "Correo / General", pNitro: "Nitro Basic", pPh: "Otro (MB)", pCust: "Personalizado",
      dPre: "Arrastra un archivo aquí o ", dAct: "haz clic para elegir", dHint: "Videos (MP4, WebM, MOV) • Imágenes (PNG, JPG, WebP) • Audio • PDFs y más", bChange: "Cambiar",
      imgLbl: "Formato de imagen:", imgWebp: "WebP (menor tamaño)", imgJpg: "JPEG (mayor compatibilidad)", vNote: "La compresión de video corre en tiempo real (un clip de 30s tarda ~30s). Mantén esta pestaña abierta.",
      bComp: "Comprimir ahora", bCancel: "Cancelar", progDef: "Procesando...", sOrig: "Original", sRes: "Resultado", sSave: "Ahorro", sSplit: "Dividido",
      mPre: "Arrastra todas las partes (.part001, .part002...) o ", mAct: "haz clic para elegir", mHint: "FitCord ordena y reconstruye el archivo original sin pérdida de datos.", mBtn: "Unir y descargar archivo", bClear: "Limpiar",
      foot: "100% código abierto y procesado localmente en tu dispositivo.", cImg: "Imagen", cVid: "Video / Clip", cAud: "Audio", cOth: "Documento / Otro archivo",
      stCanc: "Cancelado.", stDone: "¡Listo!", stImgL: "Cargando imagen...", stImgO: "Optimizando ({res})...", stVidA: "Analizando video...", stVidC: "Comprimiendo video ({res} • {kbps} kbps)...",
      stAudD: "Decodificando audio...", stAudL: "Audio muy largo — dividiendo...", stAudR: "Remuestreando a {rate} Hz (mono)...", stAudW: "Generando WAV...",
      stZipC: "Comprimiendo en ZIP...", stSpP: "Supera el límite — dividiendo...", stSpD: "¡Dividido en {n} partes!",
      rFitB: "Ya cabe", rFitS: "Este archivo ya está por debajo del límite elegido.", rImgB: "Imagen comprimida", rImgS: "Optimizada a {res} bajo {mb} MB.",
      rVidB: "Clip listo", rVidS: "Exportado en {res} ({ext}) bajo {mb} MB.", rAudB: "Audio optimizado", rAudS: "WAV mono ({rate} Hz), reproducible en Discord.",
      rZipB: "ZIP listo", rZipS: "El ZIP cabe bajo {mb} MB.", rSpB: "{n} partes listas", rSpS: "Envíalas por Discord. Se pueden unir en la pestaña Unir Partes.",
      dlBtn: "Descargar {file} ({size})", mTitle: "{n} partes → {name}", mDef: "archivo_restaurado",
      eProc: "Error al procesar: {err}", eImg: "No se pudo leer la imagen.", eMR: "Grabación de video (MediaRecorder) no compatible.", eVidF: "Formato de video no compatible.", eVidE: "Error al codificar el video."
    },
    fr: {
      title: "FitCord — Compresseur de Fichiers pour Discord", h1: "Faites tenir n'importe quel fichier sur Discord", sub: "Compressez clips, images, audio ou découpez de gros fichiers dans votre navigateur. Rien ne quitte votre PC.",
      tabC: "Compresser / Ajuster", tabM: "Assembler (.part)", lblMax: "Taille maximale de sortie", pDisc: "Discord Gratuit", pMail: "Email / Général", pNitro: "Nitro Basic", pPh: "Autre (Mo)", pCust: "Personnalisé",
      dPre: "Déposez un fichier ici ou ", dAct: "cliquez pour choisir", dHint: "Vidéos (MP4, WebM, MOV) • Images (PNG, JPG, WebP) • Audio • PDF et plus", bChange: "Changer",
      imgLbl: "Format d'image :", imgWebp: "WebP (plus léger)", imgJpg: "JPEG (compatibilité max)", vNote: "La compression vidéo tourne en temps réel (un clip de 30s prend ~30s). Gardez cet onglet ouvert.",
      bComp: "Compresser", bCancel: "Annuler", progDef: "Traitement...", sOrig: "Original", sRes: "Résultat", sSave: "Gain", sSplit: "Découpé",
      mPre: "Déposez toutes les parties (.part001, .part002...) ou ", mAct: "cliquez pour choisir", mHint: "FitCord trie et reconstruit le fichier d'origine sans perte.", mBtn: "Assembler et télécharger", bClear: "Effacer",
      foot: "100% open-source et traité localement sur votre appareil.", cImg: "Image", cVid: "Vidéo / Clip", cAud: "Audio", cOth: "Document / Autre",
      stCanc: "Annulé.", stDone: "Terminé !", stImgL: "Chargement...", stImgO: "Optimisation ({res})...", stVidA: "Analyse vidéo...", stVidC: "Compression vidéo ({res} • {kbps} kbps)...",
      stAudD: "Décodage audio...", stAudL: "Audio trop long — découpage...", stAudR: "Rééchantillonnage {rate} Hz (mono)...", stAudW: "Création WAV...",
      stZipC: "Compression ZIP...", stSpP: "Toujours trop grand — découpage...", stSpD: "Découpé en {n} parties !",
      rFitB: "Déjà conforme", rFitS: "Ce fichier est déjà sous la limite choisie.", rImgB: "Image compressée", rImgS: "Optimisée en {res} sous {mb} Mo.",
      rVidB: "Clip prêt", rVidS: "Exporté en {res} ({ext}) sous {mb} Mo.", rAudB: "Audio optimisé", rAudS: "WAV mono ({rate} Hz), lisible sur Discord.",
      rZipB: "ZIP prêt", rZipS: "Le ZIP passe sous {mb} Mo.", rSpB: "{n} parties prêtes", rSpS: "Envoyez-les sur Discord puis assemblez-les dans l'onglet Assembler.",
      dlBtn: "Télécharger {file} ({size})", mTitle: "{n} parties → {name}", mDef: "fichier_restaure",
      eProc: "Erreur : {err}", eImg: "Impossible de lire cette image.", eMR: "MediaRecorder non pris en charge.", eVidF: "Format vidéo non pris en charge.", eVidE: "Erreur d'encodage vidéo."
    },
    de: {
      title: "FitCord — Dateikomprimierer für Discord", h1: "Jede Datei passend für Discord", sub: "Komprimiere Clips, Bilder, Audio oder teile große Dateien direkt im Browser. Nichts verlässt deinen PC.",
      tabC: "Komprimieren", tabM: "Teile zusammenfügen", lblMax: "Maximale Dateigröße", pDisc: "Discord Free", pMail: "E-Mail / Allgemein", pNitro: "Nitro Basic", pPh: "Andere (MB)", pCust: "Eigener Wert",
      dPre: "Datei hier ablegen oder ", dAct: "zum Auswählen klicken", dHint: "Videos (MP4, WebM, MOV) • Bilder (PNG, JPG, WebP) • Audio • PDFs & mehr", bChange: "Ändern",
      imgLbl: "Bildformat:", imgWebp: "WebP (kleinste Datei)", imgJpg: "JPEG (beste Kompatibilität)", vNote: "Videokomprimierung läuft in Echtzeit im Browser (30s Clip ≈ 30s). Tab geöffnet lassen.",
      bComp: "Jetzt komprimieren", bCancel: "Abbrechen", progDef: "Verarbeitung...", sOrig: "Original", sRes: "Ergebnis", sSave: "Ersparnis", sSplit: "Geteilt",
      mPre: "Alle Teile (.part001, .part002...) ablegen oder ", mAct: "klicken", mHint: "FitCord sortiert und fügt die Originaldatei verlustfrei wieder zusammen.", mBtn: "Zusammenfügen & herunterladen", bClear: "Leeren",
      foot: "100% Open-Source und lokal auf deinem Gerät verarbeitet.", cImg: "Bild", cVid: "Video / Clip", cAud: "Audio", cOth: "Dokument / Sonstige",
      stCanc: "Abgebrochen.", stDone: "Fertig!", stImgL: "Bild laden...", stImgO: "Optimiere ({res})...", stVidA: "Video analysieren...", stVidC: "Komprimiere Video ({res} • {kbps} kbps)...",
      stAudD: "Audio dekodieren...", stAudL: "Audio zu lang — wird geteilt...", stAudR: "Resampling auf {rate} Hz (Mono)...", stAudW: "WAV erstellen...",
      stZipC: "Erstelle ZIP...", stSpP: "Noch zu groß — wird geteilt...", stSpD: "In {n} Teile geteilt!",
      rFitB: "Passt bereits", rFitS: "Diese Datei liegt bereits unter dem Limit.", rImgB: "Bild komprimiert", rImgS: "Optimiert auf {res} unter {mb} MB.",
      rVidB: "Clip bereit", rVidS: "Exportiert als {res} ({ext}) unter {mb} MB.", rAudB: "Audio optimiert", rAudS: "Mono-WAV ({rate} Hz), direkt in Discord abspielbar.",
      rZipB: "ZIP bereit", rZipS: "ZIP liegt unter {mb} MB.", rSpB: "{n} Teile bereit", rSpS: "Auf Discord senden und im Tab Teile zusammenfügen vereinen.",
      dlBtn: "{file} herunterladen ({size})", mTitle: "{n} Teile → {name}", mDef: "datei_wiederhergestellt",
      eProc: "Fehler: {err}", eImg: "Bild konnte nicht gelesen werden.", eMR: "MediaRecorder wird nicht unterstützt.", eVidF: "Videoformat nicht unterstützt.", eVidE: "Fehler beim Video-Encoding."
    },
    it: {
      title: "FitCord — Compressore File per Discord", h1: "Fai entrare qualsiasi file su Discord", sub: "Comprimi clip, immagini, audio o dividi file grandi nel browser. Nulla lascia il tuo PC.",
      tabC: "Comprimi / Adatta", tabM: "Unisci Parti (.part)", lblMax: "Dimensione massima", pDisc: "Discord Free", pMail: "Email / Generale", pNitro: "Nitro Basic", pPh: "Altro (MB)", pCust: "Personalizzato",
      dPre: "Trascina un file qui o ", dAct: "clicca per scegliere", dHint: "Video (MP4, WebM, MOV) • Immagini (PNG, JPG, WebP) • Audio • PDF e altro", bChange: "Cambia",
      imgLbl: "Formato immagine:", imgWebp: "WebP (più leggero)", imgJpg: "JPEG (più compatibile)", vNote: "La compressione video avviene in tempo reale (30s ≈ 30s). Tieni aperta questa scheda.",
      bComp: "Comprimi ora", bCancel: "Annulla", progDef: "Elaborazione...", sOrig: "Originale", sRes: "Risultato", sSave: "Risparmio", sSplit: "Diviso",
      mPre: "Trascina tutte le parti (.part001, .part002...) o ", mAct: "clicca", mHint: "FitCord ordina e ricostruisce il file originale senza perdite.", mBtn: "Unisci e scarica file", bClear: "Pulisci",
      foot: "100% open-source ed elaborato localmente sul tuo dispositivo.", cImg: "Immagine", cVid: "Video / Clip", cAud: "Audio", cOth: "Documento / Altro",
      stCanc: "Annullato.", stDone: "Fatto!", stImgL: "Caricamento immagine...", stImgO: "Ottimizzazione ({res})...", stVidA: "Analisi video...", stVidC: "Compressione video ({res} • {kbps} kbps)...",
      stAudD: "Decodifica audio...", stAudL: "Audio troppo lungo — divisione...", stAudR: "Ricampionamento a {rate} Hz (mono)...", stAudW: "Creazione WAV...",
      stZipC: "Compressione ZIP...", stSpP: "Ancora troppo grande — divisione...", stSpD: "Diviso in {n} parti!",
      rFitB: "Già compatibile", rFitS: "Il file è già sotto il limite scelto.", rImgB: "Immagine compressa", rImgS: "Ottimizzata a {res} sotto {mb} MB.",
      rVidB: "Clip pronta", rVidS: "Esportata a {res} ({ext}) sotto {mb} MB.", rAudB: "Audio ottimizzato", rAudS: "WAV mono ({rate} Hz), riproducibile su Discord.",
      rZipB: "ZIP pronto", rZipS: "Lo ZIP è sotto {mb} MB.", rSpB: "{n} parti pronte", rSpS: "Inviale su Discord e riuniscile nella scheda Unisci Parti.",
      dlBtn: "Scarica {file} ({size})", mTitle: "{n} parti → {name}", mDef: "file_ripristinato",
      eProc: "Errore: {err}", eImg: "Impossibile leggere l'immagine.", eMR: "MediaRecorder non supportato.", eVidF: "Formato video non supportato.", eVidE: "Errore codifica video."
    },
    nl: {
      title: "FitCord — Bestandscompressor voor Discord", h1: "Laat elk bestand op Discord passen", sub: "Comprimeer clips, afbeeldingen, audio of splits grote bestanden in je browser. Niets verlaat je pc.",
      tabC: "Comprimeren", tabM: "Delen samenvoegen", lblMax: "Maximale grootte", pDisc: "Discord Gratis", pMail: "E-mail / Algemeen", pNitro: "Nitro Basic", pPh: "Anders (MB)", pCust: "Aangepast",
      dPre: "Sleep een bestand hierheen of ", dAct: "klik om te kiezen", dHint: "Video (MP4, WebM, MOV) • Afbeelding (PNG, JPG, WebP) • Audio • PDF's & meer", bChange: "Wijzigen",
      imgLbl: "Afbeeldingsformaat:", imgWebp: "WebP (kleinste)", imgJpg: "JPEG (beste compatibiliteit)", vNote: "Videocompressie draait realtime in je browser (30s clip ≈ 30s). Houd dit tabblad open.",
      bComp: "Nu comprimeren", bCancel: "Annuleren", progDef: "Bezig...", sOrig: "Origineel", sRes: "Resultaat", sSave: "Bespaard", sSplit: "Gesplitst",
      mPre: "Sleep alle delen (.part001, .part002...) of ", mAct: "klik om te kiezen", mHint: "FitCord sorteert en herstelt het originele bestand zonder verlies.", mBtn: "Samenvoegen & downloaden", bClear: "Wissen",
      foot: "100% open-source en lokaal verwerkt op je apparaat.", cImg: "Afbeelding", cVid: "Video / Clip", cAud: "Audio", cOth: "Document / Overig",
      stCanc: "Geannuleerd.", stDone: "Klaar!", stImgL: "Afbeelding laden...", stImgO: "Optimaliseren ({res})...", stVidA: "Video analyseren...", stVidC: "Video comprimeren ({res} • {kbps} kbps)...",
      stAudD: "Audio decoderen...", stAudL: "Audio te lang — splitsen...", stAudR: "Resamplen naar {rate} Hz (mono)...", stAudW: "WAV maken...",
      stZipC: "ZIP maken...", stSpP: "Nog te groot — splitsen...", stSpD: "Gesplitst in {n} delen!",
      rFitB: "Past al", rFitS: "Dit bestand valt al onder de limiet.", rImgB: "Afbeelding gecomprimeerd", rImgS: "Geoptimaliseerd naar {res} onder {mb} MB.",
      rVidB: "Clip klaar", rVidS: "Geëxporteerd als {res} ({ext}) onder {mb} MB.", rAudB: "Audio geoptimaliseerd", rAudS: "Mono WAV ({rate} Hz), afspeelbaar op Discord.",
      rZipB: "ZIP klaar", rZipS: "ZIP past onder {mb} MB.", rSpB: "{n} delen klaar", rSpS: "Verstuur via Discord en voeg samen in Delen samenvoegen.",
      dlBtn: "Download {file} ({size})", mTitle: "{n} delen → {name}", mDef: "hersteld_bestand",
      eProc: "Fout: {err}", eImg: "Kan afbeelding niet lezen.", eMR: "MediaRecorder wordt niet ondersteund.", eVidF: "Videoformaat niet ondersteund.", eVidE: "Fout bij coderen video."
    },
    pl: {
      title: "FitCord — Kompresor plików do Discorda", h1: "Zmieść każdy plik na Discordzie", sub: "Kompresuj klipy, obrazy, audio lub dziel duże pliki w przeglądarce. Nic nie opuszcza Twojego komputera.",
      tabC: "Kompresuj / Dopasuj", tabM: "Połącz części (.part)", lblMax: "Maksymalny rozmiar", pDisc: "Discord Darmowy", pMail: "E-mail / Ogólne", pNitro: "Nitro Basic", pPh: "Inny (MB)", pCust: "Własny",
      dPre: "Upuść plik tutaj lub ", dAct: "kliknij, aby wybrać", dHint: "Wideo (MP4, WebM, MOV) • Obrazy (PNG, JPG, WebP) • Audio • PDF i inne", bChange: "Zmień",
      imgLbl: "Format obrazu:", imgWebp: "WebP (najmniejszy)", imgJpg: "JPEG (najwyższa zgodność)", vNote: "Kompresja wideo działa w czasie rzeczywistym (30s ≈ 30s). Nie zamykaj tej karty.",
      bComp: "Kompresuj teraz", bCancel: "Anuluj", progDef: "Przetwarzanie...", sOrig: "Oryginał", sRes: "Wynik", sSave: "Oszczędność", sSplit: "Podzielono",
      mPre: "Upuść wszystkie części (.part001, .part002...) lub ", mAct: "kliknij", mHint: "FitCord sortuje i składa oryginalny plik bez utraty danych.", mBtn: "Połącz i pobierz plik", bClear: "Wyczyść",
      foot: "100% open-source, przetwarzane lokalnie na Twoim urządzeniu.", cImg: "Obraz", cVid: "Wideo / Klip", cAud: "Audio", cOth: "Dokument / Inny",
      stCanc: "Anulowano.", stDone: "Gotowe!", stImgL: "Ładowanie obrazu...", stImgO: "Optymalizacja ({res})...", stVidA: "Analiza wideo...", stVidC: "Kompresja wideo ({res} • {kbps} kbps)...",
      stAudD: "Dekodowanie audio...", stAudL: "Za długie audio — dzielenie...", stAudR: "Zmiana próbkowania {rate} Hz (mono)...", stAudW: "Tworzenie WAV...",
      stZipC: "Kompresja ZIP...", stSpP: "Nadal za duży — dzielenie...", stSpD: "Podzielono na {n} części!",
      rFitB: "Już się mieści", rFitS: "Ten plik już mieści się w wybranym limicie.", rImgB: "Obraz skompresowany", rImgS: "Zoptymalizowano do {res} poniżej {mb} MB.",
      rVidB: "Klip gotowy", rVidS: "Wyeksportowano w {res} ({ext}) poniżej {mb} MB.", rAudB: "Audio zoptymalizowane", rAudS: "WAV mono ({rate} Hz), odtwarzalny na Discordzie.",
      rZipB: "ZIP gotowy", rZipS: "Archiwum ZIP mieści się poniżej {mb} MB.", rSpB: "{n} części gotowych", rSpS: "Wyślij na Discorda i połącz w zakładce Połącz części.",
      dlBtn: "Pobierz {file} ({size})", mTitle: "{n} części → {name}", mDef: "odtworzony_plik",
      eProc: "Błąd: {err}", eImg: "Nie można odczytać obrazu.", eMR: "Brak obsługi MediaRecorder.", eVidF: "Nieobsługiwany format wideo.", eVidE: "Błąd kodowania wideo."
    },
    ru: {
      title: "FitCord — Сжатие файлов для Discord", h1: "Вместите любой файл в Discord", sub: "Сжимайте клипы, картинки, аудио или делите файлы прямо в браузере. Ничего не загружается на сервер.",
      tabC: "Сжать / Подогнать", tabM: "Собрать части (.part)", lblMax: "Макс. размер файла", pDisc: "Discord Free", pMail: "Почта / Общее", pNitro: "Nitro Basic", pPh: "Другой (МБ)", pCust: "Свой размер",
      dPre: "Перетащите файл сюда или ", dAct: "нажмите для выбора", dHint: "Видео (MP4, WebM, MOV) • Фото (PNG, JPG, WebP) • Аудио • PDF и др.", bChange: "Сменить",
      imgLbl: "Формат изображения:", imgWebp: "WebP (меньше вес)", imgJpg: "JPEG (совместимость)", vNote: "Сжатие видео идёт в реальном времени (30с клип ≈ 30с). Не закрывайте вкладку.",
      bComp: "Сжать сейчас", bCancel: "Отмена", progDef: "Обработка...", sOrig: "Было", sRes: "Стало", sSave: "Сэкономлено", sSplit: "Разделено",
      mPre: "Перетащите все части (.part001, .part002...) или ", mAct: "выберите", mHint: "FitCord сам отсортирует и соберёт исходный файл без потерь.", mBtn: "Собрать и скачать", bClear: "Очистить",
      foot: "100% open-source. Всё обрабатывается локально на вашем ПК.", cImg: "Изображение", cVid: "Видео / Клип", cAud: "Аудио", cOth: "Документ / Другой файл",
      stCanc: "Отменено.", stDone: "Готово!", stImgL: "Загрузка изображения...", stImgO: "Оптимизация ({res})...", stVidA: "Анализ видео...", stVidC: "Сжатие видео ({res} • {kbps} кбит/с)...",
      stAudD: "Декодирование аудио...", stAudL: "Слишком длинное аудио — деление...", stAudR: "Ресемплинг {rate} Гц (моно)...", stAudW: "Создание WAV...",
      stZipC: "Упаковка в ZIP...", stSpP: "Всё ещё больше лимита — делим...", stSpD: "Разделено на {n} частей!",
      rFitB: "Уже подходит", rFitS: "Файл уже меньше выбранного лимита.", rImgB: "Фото сжато", rImgS: "Оптимизировано до {res}, менее {mb} МБ.",
      rVidB: "Клип готов", rVidS: "Экспорт {res} ({ext}), менее {mb} МБ.", rAudB: "Аудио оптимизировано", rAudS: "Моно WAV ({rate} Гц), играет в Discord.",
      rZipB: "ZIP готов", rZipS: "Архив ZIP меньше {mb} МБ.", rSpB: "Готово частей: {n}", rSpS: "Отправьте в Discord и соберите во вкладке Собрать части.",
      dlBtn: "Скачать {file} ({size})", mTitle: "{n} частей → {name}", mDef: "restored_file",
      eProc: "Ошибка: {err}", eImg: "Не удалось прочитать изображение.", eMR: "MediaRecorder не поддерживается.", eVidF: "Формат видео не поддерживается.", eVidE: "Ошибка кодирования видео."
    },
    uk: {
      title: "FitCord — Стиснення файлів для Discord", h1: "Вмістіть будь-який файл у Discord", sub: "Стискайте кліпи, фото, аудіо або діліть великі файли у браузері. Нічого не залишає ваш ПК.",
      tabC: "Стиснути / Підігнати", tabM: "Зібрати частини (.part)", lblMax: "Макс. розмір файлу", pDisc: "Discord Free", pMail: "Пошта / Загальне", pNitro: "Nitro Basic", pPh: "Інший (МБ)", pCust: "Свій розмір",
      dPre: "Перетягніть файл сюди або ", dAct: "натисніть для вибору", dHint: "Відео (MP4, WebM, MOV) • Фото (PNG, JPG, WebP) • Аудіо • PDF та ін.", bChange: "Змінити",
      imgLbl: "Формат зображення:", imgWebp: "WebP (менша вага)", imgJpg: "JPEG (сумісність)", vNote: "Стиснення відео триває в реальному часі (30с ≈ 30с). Не закривайте вкладку.",
      bComp: "Стиснути зараз", bCancel: "Скасувати", progDef: "Обробка...", sOrig: "Було", sRes: "Стало", sSave: "Економія", sSplit: "Поділено",
      mPre: "Перетягніть усі частини (.part001, .part002...) або ", mAct: "виберіть", mHint: "FitCord сам впорядкує та відновить вихідний файл без втрат.", mBtn: "Зібрати та завантажити", bClear: "Очистити",
      foot: "100% open-source, усе обробляється локально на вашому пристрої.", cImg: "Зображення", cVid: "Відео / Кліп", cAud: "Аудіо", cOth: "Документ / Інший файл",
      stCanc: "Скасовано.", stDone: "Готово!", stImgL: "Завантаження фото...", stImgO: "Оптимізація ({res})...", stVidA: "Аналіз відео...", stVidC: "Стиснення відео ({res} • {kbps} кбіт/с)...",
      stAudD: "Декодування аудіо...", stAudL: "Задовге аудіо — поділ...", stAudR: "Ресемплінг {rate} Гц (моно)...", stAudW: "Створення WAV...",
      stZipC: "Пакування в ZIP...", stSpP: "Понад ліміт — ділимо...", stSpD: "Поділено на {n} частин!",
      rFitB: "Вже підходить", rFitS: "Файл уже менший за вибраний ліміт.", rImgB: "Фото стиснуто", rImgS: "Оптимізовано до {res}, менше {mb} МБ.",
      rVidB: "Кліп готовий", rVidS: "Експорт {res} ({ext}), менше {mb} МБ.", rAudB: "Аудіо оптимізовано", rAudS: "Моно WAV ({rate} Гц), працює в Discord.",
      rZipB: "ZIP готовий", rZipS: "ZIP менший за {mb} МБ.", rSpB: "Готово частин: {n}", rSpS: "Надішліть у Discord і зберіть у вкладці Зібрати частини.",
      dlBtn: "Завантажити {file} ({size})", mTitle: "{n} частин → {name}", mDef: "restored_file",
      eProc: "Помилка: {err}", eImg: "Не вдалося прочитати зображення.", eMR: "MediaRecorder не підтримується.", eVidF: "Формат відео не підтримується.", eVidE: "Помилка кодування відео."
    },
    tr: {
      title: "FitCord — Discord Dosya Sıkıştırıcı", h1: "Her dosyayı Discord boyutuna sığdırın", sub: "Klipleri, görselleri, sesleri sıkıştırın veya büyük dosyaları tarayıcıda bölün. Hiçbir şey bilgisayarınızdan çıkmaz.",
      tabC: "Sıkıştır / Uydur", tabM: "Parçaları Birleştir", lblMax: "Maksimum çıktı boyutu", pDisc: "Discord Ücretsiz", pMail: "E-posta / Genel", pNitro: "Nitro Basic", pPh: "Diğer (MB)", pCust: "Özel",
      dPre: "Bir dosya bırakın veya ", dAct: "seçmek için tıklayın", dHint: "Video (MP4, WebM, MOV) • Görsel (PNG, JPG, WebP) • Ses • PDF ve daha fazlası", bChange: "Değiştir",
      imgLbl: "Görsel formatı:", imgWebp: "WebP (en küçük)", imgJpg: "JPEG (en uyumlu)", vNote: "Video sıkıştırma gerçek zamanlı çalışır (30sn klip ≈ 30sn). Bu sekmeyi açık tutun.",
      bComp: "Şimdi sıkıştır", bCancel: "İptal", progDef: "İşleniyor...", sOrig: "Orijinal", sRes: "Sonuç", sSave: "Tasarruf", sSplit: "Bölündü",
      mPre: "Tüm parçaları (.part001, .part002...) bırakın veya ", mAct: "tıklayın", mHint: "FitCord dosyaları sıralar ve kayıpsız olarak yeniden birleştirir.", mBtn: "Birleştir ve indir", bClear: "Temizle",
      foot: "%100 açık kaynak ve tamamen cihazınızda yerel olarak işlenir.", cImg: "Görsel", cVid: "Video / Klip", cAud: "Ses", cOth: "Belge / Diğer dosya",
      stCanc: "İptal edildi.", stDone: "Tamamlandı!", stImgL: "Görsel yükleniyor...", stImgO: "Optimize ediliyor ({res})...", stVidA: "Video inceleniyor...", stVidC: "Video sıkıştırılıyor ({res} • {kbps} kbps)...",
      stAudD: "Ses çözülüyor...", stAudL: "Ses çok uzun — bölünüyor...", stAudR: "{rate} Hz (mono) dönüştürülüyor...", stAudW: "WAV oluşturuluyor...",
      stZipC: "ZIP sıkıştırılıyor...", stSpP: "Hâlâ büyük — bölünüyor...", stSpD: "{n} parçaya bölündü!",
      rFitB: "Zaten sığıyor", rFitS: "Bu dosya zaten seçili sınırın altında.", rImgB: "Görsel sıkıştırıldı", rImgS: "{mb} MB altında {res} olarak optimize edildi.",
      rVidB: "Klip hazır", rVidS: "{mb} MB altında {res} ({ext}) olarak dışa aktarıldı.", rAudB: "Ses optimize edildi", rAudS: "Discord için mono WAV ({rate} Hz).",
      rZipB: "ZIP hazır", rZipS: "ZIP {mb} MB sınırının altında.", rSpB: "{n} parça hazır", rSpS: "Discord üzerinden gönderin ve Parçaları Birleştir sekmesinde toplayın.",
      dlBtn: "İndir {file} ({size})", mTitle: "{n} parça → {name}", mDef: "birlestirilmis_dosya",
      eProc: "Hata: {err}", eImg: "Bu görsel okunamadı.", eMR: "MediaRecorder desteklenmiyor.", eVidF: "Video formatı desteklenmiyor.", eVidE: "Video kodlama hatası."
    },
    ja: {
      title: "FitCord — Discord用ファイル圧縮ツール", h1: "あらゆるファイルをDiscordに収める", sub: "動画・画像・音声の圧縮や大容量ファイルの分割をブラウザだけで完結。サーバー送信はゼロ。",
      tabC: "圧縮 / 調整", tabM: "分割ファイルを結合", lblMax: "最大出力サイズ", pDisc: "Discord 無料", pMail: "メール / 汎用", pNitro: "Nitro Basic", pPh: "その他 (MB)", pCust: "カスタム",
      dPre: "ここにドロップするか ", dAct: "クリックして選択", dHint: "動画 (MP4, WebM, MOV) • 画像 (PNG, JPG, WebP) • 音声 • PDF等", bChange: "変更",
      imgLbl: "画像形式:", imgWebp: "WebP (最小サイズ)", imgJpg: "JPEG (高い互換性)", vNote: "動画圧縮はリアルタイム処理されます（30秒の動画で約30秒）。このタブを開いたままにしてください。",
      bComp: "圧縮する", bCancel: "キャンセル", progDef: "処理中...", sOrig: "元サイズ", sRes: "結果", sSave: "削減率", sSplit: "分割",
      mPre: "すべてのパート (.part001...) をドロップするか ", mAct: "選択", mHint: "FitCordが順番通りに並び替え、無劣化で元ファイルに復元します。", mBtn: "結合してダウンロード", bClear: "クリア",
      foot: "100%オープンソース・すべてお使いの端末内で処理されます。", cImg: "画像", cVid: "動画 / クリップ", cAud: "音声", cOth: "書類 / その他",
      stCanc: "キャンセルしました。", stDone: "完了！", stImgL: "画像を読み込み中...", stImgO: "最適化中 ({res})...", stVidA: "動画を解析中...", stVidC: "動画を圧縮中 ({res} • {kbps} kbps)...",
      stAudD: "音声をデコード中...", stAudL: "音声が長いため分割を準備中...", stAudR: "{rate} Hz (モノラル) に変換中...", stAudW: "WAV生成中...",
      stZipC: "ZIP圧縮中...", stSpP: "まだ上限超過のため分割中...", stSpD: "{n} 個に分割しました！",
      rFitB: "制限内です", rFitS: "このファイルはすでに上限サイズ以下です。", rImgB: "画像圧縮完了", rImgS: "{mb} MB以下・{res}に最適化しました。",
      rVidB: "クリップ完成", rVidS: "{mb} MB以下・{res} ({ext})で書き出しました。", rAudB: "音声最適化完了", rAudS: "Discord対応モノラルWAV ({rate} Hz)。",
      rZipB: "ZIP完成", rZipS: "ZIPファイルが {mb} MB以下に収まりました。", rSpB: "{n} パート準備完了", rSpS: "Discordで送信後、「分割ファイルを結合」タブで復元できます。",
      dlBtn: "{file} を保存 ({size})", mTitle: "{n} パート → {name}", mDef: "restored_file",
      eProc: "エラー: {err}", eImg: "画像を読み込めませんでした。", eMR: "MediaRecorder非対応のブラウザです。", eVidF: "未対応の動画形式です。", eVidE: "動画エンコードエラー。"
    },
    ko: {
      title: "FitCord — Discord용 파일 압축기", h1: "모든 파일을 Discord 용량에 맞추세요", sub: "클립, 이미지, 오디오 압축 및 대용량 파일 분할을 브라우저에서 바로 처리합니다. 서버 전송 없음.",
      tabC: "압축 / 맞추기", tabM: "분할 파일 합치기", lblMax: "최대 출력 크기", pDisc: "Discord 무료", pMail: "이메일 / 일반", pNitro: "Nitro Basic", pPh: "직접 입력(MB)", pCust: "사용자 지정",
      dPre: "여기에 파일을 놓거나 ", dAct: "클릭해서 선택", dHint: "동영상 (MP4, WebM, MOV) • 이미지 (PNG, JPG, WebP) • 오디오 • PDF 등", bChange: "변경",
      imgLbl: "이미지 형식:", imgWebp: "WebP (가장 작음)", imgJpg: "JPEG (높은 호환성)", vNote: "영상 압축은 실시간으로 진행됩니다 (30초 영상 ≈ 30초). 이 탭을 닫지 마세요.",
      bComp: "지금 압축", bCancel: "취소", progDef: "처리 중...", sOrig: "원본", sRes: "결과", sSave: "절약", sSplit: "분할",
      mPre: "모든 파트 (.part001...)를 놓거나 ", mAct: "선택", mHint: "FitCord가 순서대로 정렬해 원본 파일을 무손실로 복원합니다.", mBtn: "합치고 다운로드", bClear: "비우기",
      foot: "100% 오픈소스이며 내 기기에서만 로컬 처리됩니다.", cImg: "이미지", cVid: "동영상 / 클립", cAud: "오디오", cOth: "문서 / 기타 파일",
      stCanc: "취소되었습니다.", stDone: "완료!", stImgL: "이미지 불러오는 중...", stImgO: "최적화 중 ({res})...", stVidA: "영상 분석 중...", stVidC: "영상 압축 중 ({res} • {kbps} kbps)...",
      stAudD: "오디오 디코딩 중...", stAudL: "오디오가 길어 분할 준비 중...", stAudR: "{rate} Hz (모노) 변환 중...", stAudW: "WAV 생성 중...",
      stZipC: "ZIP 압축 중...", stSpP: "여전히 커서 분할 중...", stSpD: "{n}개로 분할 완료!",
      rFitB: "이미 충분함", rFitS: "이미 선택한 용량 제한 이하의 파일입니다.", rImgB: "이미지 압축됨", rImgS: "{mb} MB 이하, {res}로 최적화되었습니다.",
      rVidB: "클립 준비됨", rVidS: "{mb} MB 이하, {res} ({ext})로 내보냈습니다.", rAudB: "오디오 최적화됨", rAudS: "Discord에서 바로 재생되는 모노 WAV ({rate} Hz).",
      rZipB: "ZIP 준비됨", rZipS: "ZIP이 {mb} MB 이하입니다.", rSpB: "{n}개 파트 준비됨", rSpS: "Discord로 보낸 뒤 '분할 파일 합치기' 탭에서 복원하세요.",
      dlBtn: "{file} 다운로드 ({size})", mTitle: "{n}개 파트 → {name}", mDef: "restored_file",
      eProc: "오류: {err}", eImg: "이미지를 읽을 수 없습니다.", eMR: "MediaRecorder를 지원하지 않습니다.", eVidF: "지원하지 않는 영상 형식입니다.", eVidE: "영상 인코딩 오류."
    },
    zh: {
      title: "FitCord — Discord 文件压缩工具", h1: "让任何文件轻松发到 Discord", sub: "直接在浏览器中压缩视频、图片、音频或拆分大文件。绝不上传至服务器。",
      tabC: "压缩 / 适配", tabM: "合并分卷 (.part)", lblMax: "最大输出大小", pDisc: "Discord 免费版", pMail: "邮件 / 通用", pNitro: "Nitro Basic", pPh: "其他 (MB)", pCust: "自定义",
      dPre: "拖放文件到此处，或", dAct: "点击选择", dHint: "视频 (MP4, WebM, MOV) • 图片 (PNG, JPG, WebP) • 音频 • PDF 等", bChange: "更换",
      imgLbl: "图片格式：", imgWebp: "WebP (体积更小)", imgJpg: "JPEG (兼容性好)", vNote: "视频压缩在浏览器内实时进行（30秒视频约需30秒），请保持此标签页打开。",
      bComp: "立即压缩", bCancel: "取消", progDef: "处理中...", sOrig: "原始大小", sRes: "压缩后", sSave: "节省", sSplit: "已拆分",
      mPre: "拖放所有分卷 (.part001...) 或", mAct: "点击选择", mHint: "FitCord 会自动排序并无损还原原始文件。", mBtn: "合并并下载", bClear: "清空",
      foot: "100% 开源，所有操作仅在本地设备完成。", cImg: "图片", cVid: "视频 / 剪辑", cAud: "音频", cOth: "文档 / 其他文件",
      stCanc: "已取消。", stDone: "完成！", stImgL: "正在加载图片...", stImgO: "正在优化 ({res})...", stVidA: "正在分析视频...", stVidC: "正在压缩视频 ({res} • {kbps} kbps)...",
      stAudD: "正在解码音频...", stAudL: "音频过长，准备拆分...", stAudR: "重采样至 {rate} Hz (单声道)...", stAudW: "正在生成 WAV...",
      stZipC: "正在打包 ZIP...", stSpP: "仍超出限制，正在拆分...", stSpD: "已拆分为 {n} 个分卷！",
      rFitB: "已符合限制", rFitS: "此文件本身已低于所选大小限制。", rImgB: "图片已压缩", rImgS: "已优化至 {res}，低于 {mb} MB。",
      rVidB: "剪辑已就绪", rVidS: "已导出为 {res} ({ext})，低于 {mb} MB。", rAudB: "音频已优化", rAudS: "单声道 WAV ({rate} Hz)，可在 Discord 直接播放。",
      rZipB: "ZIP 已就绪", rZipS: "ZIP 大小低于 {mb} MB。", rSpB: "{n} 个分卷已就绪", rSpS: "发送至 Discord，接收方可在“合并分卷”标签页还原。",
      dlBtn: "下载 {file} ({size})", mTitle: "{n} 个分卷 → {name}", mDef: "restored_file",
      eProc: "处理出错：{err}", eImg: "无法读取该图片。", eMR: "浏览器不支持 MediaRecorder。", eVidF: "不支持该视频格式。", eVidE: "视频编码出错。"
    },
    ar: {
      title: "FitCord — ضاغط الملفات لـ Discord", h1: "اجعل أي ملف يناسب حجم Discord", sub: "اضغط المقاطع والصور والصوت أو قسّم الملفات الكبيرة مباشرة في متصفحك. لا يغادر شيء جهازك.",
      tabC: "ضغط / ملاءمة", tabM: "دمج الأجزاء (.part)", lblMax: "الحد الأقصى للحجم", pDisc: "Discord المجاني", pMail: "بريد / عام", pNitro: "Nitro Basic", pPh: "أخرى (MB)", pCust: "مخصص",
      dPre: "اسحب ملفاً إلى هنا أو ", dAct: "اضغط للاختيار", dHint: "فيديو (MP4, WebM, MOV) • صور (PNG, JPG, WebP) • صوت • PDF والمزيد", bChange: "تغيير",
      imgLbl: "صيغة الصورة:", imgWebp: "WebP (أصغر حجماً)", imgJpg: "JPEG (توافق أفضل)", vNote: "يعمل ضغط الفيديو في الوقت الفعلي (مقطع 30 ثانية يستغرق ≈ 30 ثانية). أبقِ التبويب مفتوحاً.",
      bComp: "اضغط الآن", bCancel: "إلغاء", progDef: "جارٍ المعالجة...", sOrig: "الأصلي", sRes: "النتيجة", sSave: "التوفير", sSplit: "مقسّم",
      mPre: "اسحب جميع الأجزاء (.part001...) أو ", mAct: "اضغط للتحديد", mHint: "يرتب FitCord الأجزاء ويعيد بناء الملف الأصلي بدون فقدان بيانات.", mBtn: "دمج وتنزيل الملف", bClear: "مسح",
      foot: "مفتوح المصدر 100% ويعمل محلياً بالكامل على جهازك.", cImg: "صورة", cVid: "فيديو / مقطع", cAud: "صوت", cOth: "مستند / ملف آخر",
      stCanc: "تم الإلغاء.", stDone: "تم!", stImgL: "تحميل الصورة...", stImgO: "تحسين ({res})...", stVidA: "تحليل الفيديو...", stVidC: "ضغط الفيديو ({res} • {kbps} kbps)...",
      stAudD: "فك ترميز الصوت...", stAudL: "الصوت طويل — جارٍ التقسيم...", stAudR: "تحويل إلى {rate} Hz (أحادي)...", stAudW: "إنشاء WAV...",
      stZipC: "ضغط بصيغة ZIP...", stSpP: "لا يزال أكبر من الحد — جارٍ التقسيم...", stSpD: "تم التقسيم إلى {n} أجزاء!",
      rFitB: "مناسب مسبقاً", rFitS: "هذا الملف أصغر من الحد المختار بالفعل.", rImgB: "تم ضغط الصورة", rImgS: "تم التحسين إلى {res} أقل من {mb} MB.",
      rVidB: "المقطع جاهز", rVidS: "تم التصدير بدقة {res} ({ext}) أقل من {mb} MB.", rAudB: "تم تحسين الصوت", rAudS: "WAV أحادي ({rate} Hz) قابل للتشغيل في Discord.",
      rZipB: "ZIP جاهز", rZipS: "حجم ZIP أقل من {mb} MB.", rSpB: "{n} أجزاء جاهزة", rSpS: "أرسلها عبر Discord ثم ادمجها في تبويب دمج الأجزاء.",
      dlBtn: "تنزيل {file} ({size})", mTitle: "{n} أجزاء → {name}", mDef: "restored_file",
      eProc: "خطأ: {err}", eImg: "تعذر قراءة هذه الصورة.", eMR: "المتصفح لا يدعم MediaRecorder.", eVidF: "صيغة الفيديو غير مدعومة.", eVidE: "خطأ أثناء ترميز الفيديو."
    },
    hi: {
      title: "FitCord — Discord फ़ाइल कंप्रेसर", h1: "किसी भी फ़ाइल को Discord के अनुकूल बनाएँ", sub: "क्लिप, इमेज, ऑडियो कंप्रेस करें या बड़ी फ़ाइलें सीधे ब्राउज़र में बाँटें। कुछ भी आपके PC से बाहर नहीं जाता।",
      tabC: "कंप्रेस / फिट करें", tabM: "हिस्से जोड़ें (.part)", lblMax: "अधिकतम आउटपुट आकार", pDisc: "Discord मुफ़्त", pMail: "ईमेल / सामान्य", pNitro: "Nitro Basic", pPh: "अन्य (MB)", pCust: "कस्टम",
      dPre: "यहाँ फ़ाइल छोड़ें या ", dAct: "चुनने के लिए क्लिक करें", dHint: "वीडियो (MP4, WebM, MOV) • इमेज (PNG, JPG, WebP) • ऑडियो • PDF आदि", bChange: "बदलें",
      imgLbl: "इमेज फ़ॉर्मैट:", imgWebp: "WebP (सबसे छोटा)", imgJpg: "JPEG (बेहतर संगतता)", vNote: "वीडियो कंप्रेशन रीयल-टाइम चलता है (30s क्लिप ≈ 30s)। यह टैब खुला रखें।",
      bComp: "अभी कंप्रेस करें", bCancel: "रद्द करें", progDef: "प्रोसेस हो रहा है...", sOrig: "मूल आकार", sRes: "परिणाम", sSave: "बचत", sSplit: "विभाजित",
      mPre: "सभी हिस्से (.part001...) छोड़ें या ", mAct: "क्लिक करें", mHint: "FitCord बिना डेटा खोए मूल फ़ाइल को जोड़ता है।", mBtn: "जोड़ें और डाउनलोड करें", bClear: "साफ़ करें",
      foot: "100% ओपन-सोर्स और पूरी तरह आपके डिवाइस पर प्रोसेस होता है।", cImg: "इमेज", cVid: "वीडियो / क्लिप", cAud: "ऑडियो", cOth: "दस्तावेज़ / अन्य फ़ाइल",
      stCanc: "रद्द किया गया।", stDone: "पूर्ण!", stImgL: "इमेज लोड हो रही है...", stImgO: "ऑप्टिमाइज़ ({res})...", stVidA: "वीडियो विश्लेषण...", stVidC: "वीडियो कंप्रेशन ({res} • {kbps} kbps)...",
      stAudD: "ऑडियो डिकोड हो रहा है...", stAudL: "ऑडियो लंबा है — भागों में बँट रहा है...", stAudR: "{rate} Hz (मोनो) रीसैंपलिंग...", stAudW: "WAV बन रहा है...",
      stZipC: "ZIP बन रहा है...", stSpP: "सीमा से अधिक — विभाजन जारी...", stSpD: "{n} हिस्सों में बाँटा गया!",
      rFitB: "पहले से फ़िट है", rFitS: "यह फ़ाइल पहले ही चुनी गई सीमा से छोटी है।", rImgB: "इमेज कंप्रेस हुई", rImgS: "{mb} MB के भीतर {res} पर ऑप्टिमाइज़ हुई।",
      rVidB: "क्लिप तैयार", rVidS: "{mb} MB के भीतर {res} ({ext}) में निर्यात की गई।", rAudB: "ऑडियो बेहतर हुआ", rAudS: "मोनो WAV ({rate} Hz), Discord में चलेगी।",
      rZipB: "ZIP तैयार", rZipS: "ZIP फ़ाइल {mb} MB से छोटी है।", rSpB: "{n} हिस्से तैयार", rSpS: "Discord पर भेजें और 'हिस्से जोड़ें' टैब में पुनर्स्थापित करें।",
      dlBtn: "डाउनलोड {file} ({size})", mTitle: "{n} हिस्से → {name}", mDef: "restored_file",
      eProc: "त्रुटि: {err}", eImg: "इमेज पढ़ी नहीं जा सकी।", eMR: "MediaRecorder समर्थित नहीं है।", eVidF: "वीडियो फ़ॉर्मैट समर्थित नहीं।", eVidE: "वीडियो एन्कोडिंग त्रुटि।"
    },
    sv: {
      title: "FitCord — Filkomprimerare för Discord", h1: "Få vilken fil som helst att rymmas på Discord", sub: "Komprimera klipp, bilder, ljud eller dela stora filer direkt i webbläsaren. Inget lämnar din dator.",
      tabC: "Komprimera", tabM: "Slå ihop delar (.part)", lblMax: "Max filstorlek", pDisc: "Discord Gratis", pMail: "E-post / Allmänt", pNitro: "Nitro Basic", pPh: "Annan (MB)", pCust: "Anpassad",
      dPre: "Släpp en fil här eller ", dAct: "klicka för att välja", dHint: "Video (MP4, WebM, MOV) • Bilder (PNG, JPG, WebP) • Ljud • PDF m.m.", bChange: "Byt",
      imgLbl: "Bildformat:", imgWebp: "WebP (minst)", imgJpg: "JPEG (bäst kompatibilitet)", vNote: "Videokomprimering körs i realtid (30s klipp ≈ 30s). Håll fliken öppen.",
      bComp: "Komprimera nu", bCancel: "Avbryt", progDef: "Bearbetar...", sOrig: "Original", sRes: "Resultat", sSave: "Sparat", sSplit: "Delad",
      mPre: "Släpp alla delar (.part001...) eller ", mAct: "klicka", mHint: "FitCord sorterar och återskapar originalfilen utan dataförlust.", mBtn: "Slå ihop & ladda ner", bClear: "Rensa",
      foot: "100% öppen källkod och bearbetas lokalt på din enhet.", cImg: "Bild", cVid: "Video / Klipp", cAud: "Ljud", cOth: "Dokument / Annan fil",
      stCanc: "Avbrutet.", stDone: "Klart!", stImgL: "Laddar bild...", stImgO: "Optimerar ({res})...", stVidA: "Analyserar video...", stVidC: "Komprimerar ({res} • {kbps} kbps)...",
      stAudD: "Avkodar ljud...", stAudL: "För långt ljud — delar upp...", stAudR: "Omprovtagning {rate} Hz (mono)...", stAudW: "Skapar WAV...",
      stZipC: "Skapar ZIP...", stSpP: "Fortfarande för stor — delar...", stSpD: "Delad i {n} delar!",
      rFitB: "Passar redan", rFitS: "Filen är redan under vald storleksgräns.", rImgB: "Bild komprimerad", rImgS: "Optimerad till {res} under {mb} MB.",
      rVidB: "Klipp klart", rVidS: "Exporterad i {res} ({ext}) under {mb} MB.", rAudB: "Ljud optimerat", rAudS: "Mono WAV ({rate} Hz), redo för Discord.",
      rZipB: "ZIP klar", rZipS: "ZIP-filen ryms under {mb} MB.", rSpB: "{n} delar redo", rSpS: "Skicka på Discord och slå ihop i fliken Slå ihop delar.",
      dlBtn: "Ladda ner {file} ({size})", mTitle: "{n} delar → {name}", mDef: "aterstalld_fil",
      eProc: "Fel: {err}", eImg: "Kunde inte läsa bilden.", eMR: "MediaRecorder stöds inte.", eVidF: "Videoformat stöds inte.", eVidE: "Fel vid videokodning."
    },
    cs: {
      title: "FitCord — Komprese souborů pro Discord", h1: "Vejděte jakýkoli soubor na Discord", sub: "Komprimujte klipy, obrázky, audio nebo rozdělte velké soubory v prohlížeči. Nic neopouští váš počítač.",
      tabC: "Komprimovat", tabM: "Spojit části (.part)", lblMax: "Maximální velikost", pDisc: "Discord Zdarma", pMail: "E-mail / Obecné", pNitro: "Nitro Basic", pPh: "Jiné (MB)", pCust: "Vlastní",
      dPre: "Přetáhněte soubor sem nebo ", dAct: "klikněte", dHint: "Videa (MP4, WebM, MOV) • Obrázky (PNG, JPG, WebP) • Audio • PDF a další", bChange: "Změnit",
      imgLbl: "Formát obrázku:", imgWebp: "WebP (nejmenší)", imgJpg: "JPEG (kompatibilita)", vNote: "Komprese videa běží v reálném čase (30s ≈ 30s). Nechte kartu otevřenou.",
      bComp: "Komprimovat", bCancel: "Zrušit", progDef: "Zpracování...", sOrig: "Původní", sRes: "Výsledek", sSave: "Úspora", sSplit: "Rozděleno",
      mPre: "Přetáhněte všechny části (.part001...) nebo ", mAct: "vyberte", mHint: "FitCord seřadí a bezeztrátově složí původní soubor.", mBtn: "Spojit a stáhnout", bClear: "Vyčistit",
      foot: "100% open-source, vše běží lokálně na vašem zařízení.", cImg: "Obrázek", cVid: "Video / Klip", cAud: "Audio", cOth: "Dokument / Jiný soubor",
      stCanc: "Zrušeno.", stDone: "Hotovo!", stImgL: "Načítání obrázku...", stImgO: "Optimalizace ({res})...", stVidA: "Analýza videa...", stVidC: "Komprese ({res} • {kbps} kbps)...",
      stAudD: "Dekódování zvuku...", stAudL: "Příliš dlouhé audio — dělení...", stAudR: "Převzorkování {rate} Hz (mono)...", stAudW: "Tvorba WAV...",
      stZipC: "Komprese ZIP...", stSpP: "Stále nad limit — dělení...", stSpD: "Rozděleno na {n} částí!",
      rFitB: "Už se vejde", rFitS: "Soubor je již pod zvoleným limitem.", rImgB: "Obrázek zkomprimován", rImgS: "Optimalizováno na {res} pod {mb} MB.",
      rVidB: "Klip připraven", rVidS: "Exportováno v {res} ({ext}) pod {mb} MB.", rAudB: "Audio optimalizováno", rAudS: "Mono WAV ({rate} Hz), přehratelné na Discordu.",
      rZipB: "ZIP připraven", rZipS: "ZIP se vejde pod {mb} MB.", rSpB: "Připraveno částí: {n}", rSpS: "Pošlete na Discord a spojte v záložce Spojit části.",
      dlBtn: "Stáhnout {file} ({size})", mTitle: "{n} částí → {name}", mDef: "obnoveny_soubor",
      eProc: "Chyba: {err}", eImg: "Obrázek nelze načíst.", eMR: "MediaRecorder není podporován.", eVidF: "Nepodporovaný formát videa.", eVidE: "Chyba kódování videa."
    },
    ro: {
      title: "FitCord — Compresor de Fișiere pentru Discord", h1: "Fă orice fișier să încapă pe Discord", sub: "Comprimă clipuri, imagini, audio sau împarte fișiere mari direct în browser. Nimic nu părăsește PC-ul.",
      tabC: "Comprimă / Adaptează", tabM: "Unește Părți (.part)", lblMax: "Dimensiune maximă", pDisc: "Discord Gratuit", pMail: "Email / General", pNitro: "Nitro Basic", pPh: "Altul (MB)", pCust: "Personalizat",
      dPre: "Trage un fișier aici sau ", dAct: "click pentru a alege", dHint: "Video (MP4, WebM, MOV) • Imagini (PNG, JPG, WebP) • Audio • PDF și altele", bChange: "Schimbă",
      imgLbl: "Format imagine:", imgWebp: "WebP (cel mai mic)", imgJpg: "JPEG (compatibilitate)", vNote: "Compresia video rulează în timp real (30s ≈ 30s). Păstrează fila deschisă.",
      bComp: "Comprimă acum", bCancel: "Anulează", progDef: "Se procesează...", sOrig: "Original", sRes: "Rezultat", sSave: "Economie", sSplit: "Împărțit",
      mPre: "Trage toate părțile (.part001...) sau ", mAct: "click", mHint: "FitCord sortează și reconstruiește fișierul original fără pierderi.", mBtn: "Unește și descarcă", bClear: "Golește",
      foot: "100% open-source și procesat local pe dispozitivul tău.", cImg: "Imagine", cVid: "Video / Clip", cAud: "Audio", cOth: "Document / Alt fișier",
      stCanc: "Anulat.", stDone: "Gata!", stImgL: "Se încarcă imaginea...", stImgO: "Optimizare ({res})...", stVidA: "Analiză video...", stVidC: "Compresie ({res} • {kbps} kbps)...",
      stAudD: "Decodare audio...", stAudL: "Audio prea lung — împărțire...", stAudR: "Reeșantionare {rate} Hz (mono)...", stAudW: "Generare WAV...",
      stZipC: "Arhivare ZIP...", stSpP: "Încă prea mare — împărțire...", stSpD: "Împărțit în {n} părți!",
      rFitB: "Încape deja", rFitS: "Acest fișier este deja sub limita aleasă.", rImgB: "Imagine comprimată", rImgS: "Optimizată la {res} sub {mb} MB.",
      rVidB: "Clip gata", rVidS: "Exportat la {res} ({ext}) sub {mb} MB.", rAudB: "Audio optimizat", rAudS: "WAV mono ({rate} Hz), redabil pe Discord.",
      rZipB: "ZIP gata", rZipS: "Arhiva ZIP este sub {mb} MB.", rSpB: "{n} părți gata", rSpS: "Trimite pe Discord și unește-le în fila Unește Părți.",
      dlBtn: "Descarcă {file} ({size})", mTitle: "{n} părți → {name}", mDef: "fisier_restaurat",
      eProc: "Eroare: {err}", eImg: "Nu s-a putut citi imaginea.", eMR: "MediaRecorder nu este suportat.", eVidF: "Format video nesuportat.", eVidE: "Eroare la codarea video."
    },
    id: {
      title: "FitCord — Kompresor File untuk Discord", h1: "Buat file apa pun muat di Discord", sub: "Kompres klip, gambar, audio, atau pecah file besar langsung di browser. Tidak ada yang keluar dari PC Anda.",
      tabC: "Kompres / Sesuaikan", tabM: "Gabung Bagian (.part)", lblMax: "Ukuran maksimal output", pDisc: "Discord Gratis", pMail: "Email / Umum", pNitro: "Nitro Basic", pPh: "Lainnya (MB)", pCust: "Kustom",
      dPre: "Tarik file ke sini atau ", dAct: "klik untuk memilih", dHint: "Video (MP4, WebM, MOV) • Gambar (PNG, JPG, WebP) • Audio • PDF & lainnya", bChange: "Ganti",
      imgLbl: "Format gambar:", imgWebp: "WebP (paling kecil)", imgJpg: "JPEG (kompatibel)", vNote: "Kompresi video berjalan real-time (klip 30d ≈ 30d). Biarkan tab ini tetap terbuka.",
      bComp: "Kompres sekarang", bCancel: "Batal", progDef: "Memproses...", sOrig: "Asli", sRes: "Hasil", sSave: "Hemat", sSplit: "Terbagi",
      mPre: "Tarik semua bagian (.part001...) atau ", mAct: "klik", mHint: "FitCord mengurutkan dan menyusun ulang file asli tanpa kehilangan data.", mBtn: "Gabung & unduh file", bClear: "Bersihkan",
      foot: "100% open-source dan diproses secara lokal di perangkat Anda.", cImg: "Gambar", cVid: "Video / Klip", cAud: "Audio", cOth: "Dokumen / File lain",
      stCanc: "Dibatalkan.", stDone: "Selesai!", stImgL: "Memuat gambar...", stImgO: "Mengoptimalkan ({res})...", stVidA: "Menganalisis video...", stVidC: "Mengompres ({res} • {kbps} kbps)...",
      stAudD: "Mendekode audio...", stAudL: "Audio terlalu panjang — membagi...", stAudR: "Resampling {rate} Hz (mono)...", stAudW: "Membuat WAV...",
      stZipC: "Mengompres ZIP...", stSpP: "Masih melebihi batas — membagi...", stSpD: "Dibagi menjadi {n} bagian!",
      rFitB: "Sudah muat", rFitS: "File ini sudah di bawah batas ukuran yang dipilih.", rImgB: "Gambar dikompres", rImgS: "Dioptimalkan ke {res} di bawah {mb} MB.",
      rVidB: "Klip siap", rVidS: "Diekspor di {res} ({ext}) di bawah {mb} MB.", rAudB: "Audio dioptimalkan", rAudS: "WAV mono ({rate} Hz), siap diputar di Discord.",
      rZipB: "ZIP siap", rZipS: "Arsip ZIP muat di bawah {mb} MB.", rSpB: "{n} bagian siap", rSpS: "Kirim lewat Discord lalu satukan di tab Gabung Bagian.",
      dlBtn: "Unduh {file} ({size})", mTitle: "{n} bagian → {name}", mDef: "file_dipulihkan",
      eProc: "Error: {err}", eImg: "Gambar tidak dapat dibaca.", eMR: "MediaRecorder tidak didukung.", eVidF: "Format video tidak didukung.", eVidE: "Error saat encoding video."
    }
  };

  let current = "en";
  const listeners = [];

  function detectInitialLang() {
    const saved = localStorage.getItem("fitcord_lang");
    if (saved && T[saved]) return saved;
    const navs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
    for (const raw of navs) {
      const base = raw.toLowerCase().split("-")[0];
      if (T[base]) return base;
    }
    return "en";
  }

  function t(key, vars = {}) {
    const str = (T[current] && T[current][key]) || T.en[key] || key;
    return str.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : `{${k}}`));
  }

  function applyDom() {
    document.documentElement.lang = current;
    document.documentElement.dir = RTL.has(current) ? "rtl" : "ltr";
    document.title = t("title");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      el.placeholder = t(el.dataset.i18nPh);
    });
  }

  function setLang(code) {
    if (!T[code]) return;
    current = code;
    localStorage.setItem("fitcord_lang", code);
    const select = document.getElementById("langSelect");
    if (select && select.value !== code) select.value = code;
    applyDom();
    listeners.forEach((fn) => fn(code));
  }

  function init() {
    current = detectInitialLang();
    const select = document.getElementById("langSelect");
    if (select) {
      select.innerHTML = "";
      LANGUAGES.forEach(({ code, label }) => {
        const opt = document.createElement("option");
        opt.value = code;
        opt.textContent = label;
        select.appendChild(opt);
      });
      select.value = current;
      select.addEventListener("change", () => setLang(select.value));
    }
    applyDom();
  }

  window.FitCordI18n = {
    t,
    setLang,
    getLang: () => current,
    onChange: (fn) => listeners.push(fn),
    init
  };
})();

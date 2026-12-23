/* Mockup Studio — lettura dei file Photoshop (.psd, .psb): immagine finale e livelli da accendere e spegnere. */
(function (MK) {
  'use strict';

  const R = MK.render;
  // ag-psd (MIT, github.com/Agamnentzar/ag-psd): legge i PSD nel browser. Si scarica solo al primo PSD (~1 MB).
  const AGPSD = ['https://cdn.jsdelivr.net/npm/ag-psd@34.2.8/dist/bundle.js', 'sha384-IYnRBx1+53zLIaAFa6g5YCEqxk5o4TRuE23D1RlhVFy2xoA8BgqtZdPaP/++cSYT'];
  const AREA_MAX = 100e6;   // pixel del documento: oltre, il browser rischia di restare senza memoria
  const MEMORIA_MAX = 60e6; // pixel dei livelli già pronti tenuti da un cambio di spunte all'altro
  const METODI_COLORE = { 0: 'Bitmap', 1: 'Grayscale', 2: 'Indexed', 3: 'RGB', 4: 'CMYK', 7: 'Multichannel', 8: 'Duotone', 9: 'Lab' };
  const COLORE_LEGGIBILE = [0, 1, 2, 3, 4];
  const ERRORE_LIVELLI = 'Could not read the layers of this Photoshop file: re-save it in Photoshop, or export the logo as PNG.';
  const ERRORE = 'Could not read the Photoshop file: re-save it in Photoshop, or export the logo as PNG (with transparency) or PDF.';

  // Metodi di fusione che il canvas riproduce; gli altri si disegnano normali e il livello viene segnalato.
  const FUSIONI = {
    'pass through': 'source-over', normal: 'source-over', multiply: 'multiply', screen: 'screen', overlay: 'overlay',
    darken: 'darken', lighten: 'lighten', 'color dodge': 'color-dodge', 'color burn': 'color-burn', 'hard light': 'hard-light',
    'soft light': 'soft-light', 'linear dodge': 'lighter', difference: 'difference', exclusion: 'exclusion',
    hue: 'hue', saturation: 'saturation', color: 'color', luminosity: 'luminosity',
  };

  let libreria = null;
  function caricaLibreria() {
    if (!libreria) {
      libreria = MK.loghi.caricaScript(AGPSD[0], AGPSD[1]).then(() => window.agPsd).catch((e) => {
        libreria = null;
        console.warn('ag-psd:', e);
        throw new Error('Reading Photoshop files requires an internet connection (ag-psd library).');
      });
    }
    return libreria;
  }

  // Controlli sull'intestazione, prima di scaricare la libreria e di occupare memoria.
  function controllaIntestazione(bytes) {
    const v = new DataView(bytes);
    if (v.byteLength < 26 || v.getUint32(0) !== 0x38425053 /* 8BPS */ || ![1, 2].includes(v.getUint16(4))) {
      throw new Error('This is not a valid Photoshop file: export the logo as PNG (with transparency) or PDF.');
    }
    const h = v.getUint32(14), w = v.getUint32(18), metodo = v.getUint16(24);
    if (!COLORE_LEGGIBILE.includes(metodo)) {
      throw new Error('Photoshop files in the ' + (METODI_COLORE[metodo] || 'unknown') + ' colour mode are not supported: convert the file to RGB, or export the logo as PNG.');
    }
    if (w * h > AREA_MAX) {
      throw new Error('This Photoshop file is too large (' + w + ' × ' + h + ' px): reduce the image size, or export the logo as PNG.');
    }
  }

  // ---------- lettura ----------

  /**
   * Legge un PSD. Restituisce { canvas, larghezza, altezza, livelli, iniziali, finale, infedeli, vuoto }:
   * canvas = immagine finale salvata nel file (o ricomposta dai livelli se manca: finale = false),
   * livelli = [{ id, nome, profondita, gruppo, padre }] dall'alto in basso, iniziali = Set degli id accesi nel file;
   * infedeli e vuoto come in componi().
   */
  async function apri(bytes) {
    controllaIntestazione(bytes);
    const ag = await caricaLibreria();
    try {
      const psd = ag.readPsd(bytes, {
        useRawData: true, skipThumbnail: true, skipLinkedFilesData: true,
        imageResourcesWhitelist: ['versionInfo', 'iccProfile', 'iccUntaggedProfile'],
      });
      const doc = {
        psd,
        larghezza: psd.width, altezza: psd.height,
        k: Math.min(1, MK.loghi.LATO_MAX_RASTER / Math.max(psd.width, psd.height)),
        profilo: profiloDaConvertire(psd),
        livelli: [], iniziali: new Set(),
        pezzi: new Map(), inMemoria: 0,
      };
      elencaLivelli(doc, psd.children || [], 0, null);
      const intera = ag.getCompositeCanvas(psd);
      doc.finale = !doc.livelli.length || !(dichiaratoSenzaFinale(psd) || tuttaUguale(intera));
      return Object.assign(doc, doc.finale
        ? { canvas: await inSrgb(doc, riduci(doc, intera)), infedeli: [], vuoto: false }
        : await componi(doc, doc.iniziali));
    } catch (e) {
      console.warn('PSD:', e);
      throw new Error(ERRORE);
    }
  }

  // Photoshop scrive i livelli dal basso: qui si elencano come nel suo pannello, dall'alto.
  function elencaLivelli(doc, figli, profondita, padre) {
    for (const l of figli.slice().reverse()) {
      const id = 'l' + doc.livelli.length;
      l.idApp = id;
      doc.livelli.push({ id, nome: l.name || 'Layer', profondita, gruppo: !!l.children, padre });
      if (!l.hidden) doc.iniziali.add(id);
      if (l.children) elencaLivelli(doc, l.children, profondita + 1, id);
    }
  }

  // File salvato senza "Massimizza compatibilità": l'immagine finale non c'è.
  function dichiaratoSenzaFinale(psd) {
    const v = psd.imageResources && psd.imageResources.versionInfo;
    return !!v && v.hasRealMergedData === false;
  }

  // Alcuni programmi scrivono un'immagine finale vuota (tutta bianca, nera o trasparente) senza dichiararlo.
  function tuttaUguale(canvas) {
    const d = R.contesto(canvas).getImageData(0, 0, canvas.width, canvas.height).data;
    const p = new Uint32Array(d.buffer);
    return p.every((v) => v === p[0]);
  }

  function riduci(doc, canvas) {
    if (doc.k === 1) return canvas;
    const c = R.creaCanvas(doc.larghezza * doc.k, doc.altezza * doc.k);
    R.contesto(c).drawImage(canvas, 0, 0, c.width, c.height);
    return c;
  }

  // ---------- colore ----------

  // Profilo RGB del file diverso da sRGB (es. Adobe RGB): i colori vanno convertiti, altrimenti escono spenti.
  function profiloDaConvertire(psd) {
    const r = psd.imageResources || {};
    if (!r.iccProfile || r.iccUntaggedProfile || ![2, 3].includes(psd.colorMode) || psd.bitsPerChannel === 32) return null;
    const nome = new TextDecoder('latin1').decode(r.iccProfile).replace(/\0/g, '');
    return /sRGB/i.test(nome) ? null : r.iccProfile;
  }

  // La conversione la fa il browser: legge un PNG che porta il profilo del file.
  async function inSrgb(doc, canvas) {
    if (!doc.profilo) return canvas;
    try {
      const bmp = await createImageBitmap(await MK.archivio.canvasConProfilo(canvas, doc.profilo));
      const c = R.creaCanvas(canvas.width, canvas.height);
      R.contesto(c).drawImage(bmp, 0, 0);
      bmp.close();
      return c;
    } catch (e) {
      console.warn('Profilo colore del PSD non convertito:', e);
      return canvas;
    }
  }

  // ---------- composizione dei livelli ----------

  /**
   * Ricompone il logo con i soli livelli accesi (Set di id; un livello dentro un gruppo spento non si vede).
   * Restituisce { canvas, infedeli: nomi dei livelli con qualcosa di non riproducibile, vuoto }.
   */
  async function componi(doc, accesi) {
    const giro = { doc, accesi, infedeli: [] };
    const c = telaDocumento(doc);
    try {
      disegnaFigli(giro, R.contesto(c), doc.psd.children || []);
    } catch (e) {
      console.warn('PSD, livelli:', e);
      throw new Error(ERRORE_LIVELLI);
    }
    return { canvas: await inSrgb(doc, c), infedeli: giro.infedeli.reverse(), vuoto: !MK.loghi.riquadroVisibile(c) };
  }

  function telaDocumento(doc) { return R.creaCanvas(doc.larghezza * doc.k, doc.altezza * doc.k); }

  // Disegna i livelli dal basso; quelli "ritagliati" seguono la loro base e spariscono con lei.
  function disegnaFigli(giro, ctx, figli) {
    for (let i = 0; i < figli.length; i++) {
      const base = figli[i];
      const ritagliati = [];
      while (i + 1 < figli.length && figli[i + 1].clipping) ritagliati.push(figli[++i]);
      if (!giro.accesi.has(base.idApp)) continue;
      const sopra = ritagliati.filter((l) => giro.accesi.has(l.idApp));
      if (base.children && attraversabile(base) && !sopra.length) {
        disegnaFigli(giro, ctx, base.children);
        continue;
      }
      let p = pezzo(giro, base);
      if (p && sopra.length) p = conRitagliati(giro, p, sopra);
      if (p) stendi(ctx, giro.doc.k, p, base);
    }
  }

  // Gruppo che non cambia nulla: i suoi livelli si fondono direttamente con ciò che sta sotto.
  function attraversabile(g) {
    return (!g.blendMode || g.blendMode === 'pass through') && opacita(g.opacity) === 1 && !maschera(g) && !g.artboard && riproducibile(g) && !effetti(g).length;
  }

  function opacita(v) { return v == null ? 1 : Math.max(0, Math.min(1, v)); }

  function stendi(ctx, k, p, l) {
    ctx.save();
    ctx.globalAlpha = opacita(l.opacity);
    ctx.globalCompositeOperation = FUSIONI[l.blendMode || 'normal'] || 'source-over';
    ctx.drawImage(p.canvas, p.x * k, p.y * k, p.w * k, p.h * k);
    ctx.restore();
  }

  function segnala(giro, l) {
    if (!giro.infedeli.includes(l.name)) giro.infedeli.push(l.name || 'Layer');
  }

  // Immagine di un livello o di un gruppo, già mascherata: { canvas, x, y, w, h } in pixel del documento.
  function pezzo(giro, l) {
    if (!riproducibile(l)) segnala(giro, l);
    if (l.children) return pezzoGruppo(giro, l);
    return pezzoLivello(giro.doc, l);
  }

  function pezzoGruppo(giro, g) {
    const doc = giro.doc;
    const c = telaDocumento(doc);
    const ctx = R.contesto(c);
    if (g.artboard) {
      const r = g.artboard.rect, k = doc.k;
      ctx.beginPath();
      ctx.rect(r.left * k, r.top * k, (r.right - r.left) * k, (r.bottom - r.top) * k);
      ctx.clip();
      const fondo = { 1: '#fff', 2: '#000', 4: coloreCss(g.artboard.color) }[g.artboard.backgroundType];
      if (fondo) { ctx.fillStyle = fondo; ctx.fillRect(0, 0, c.width, c.height); }
    }
    disegnaFigli(giro, ctx, g.children);
    return rifinisci({ canvas: c, x: 0, y: 0, w: doc.larghezza, h: doc.altezza }, g);
  }

  function pezzoLivello(doc, l) {
    if (doc.pezzi.has(l.idApp)) return doc.pezzi.get(l.idApp);
    const c = window.agPsd.getLayerCanvas(l);
    if (!c) return null;
    const p = rifinisci({ canvas: c, x: l.left, y: l.top, w: c.width, h: c.height }, l);
    const pixel = c.width * c.height;
    if (doc.inMemoria + pixel <= MEMORIA_MAX) {
      doc.inMemoria += pixel;
      doc.pezzi.set(l.idApp, p);
    }
    return p;
  }

  // Maschera, riempimento e sovrapposizione colore.
  function rifinisci(p, l) {
    const m = maschera(l);
    const riempimento = opacita(l.fillOpacity);
    const tinte = tinteUnite(l);
    if (!m && riempimento === 1 && !tinte.length) return p;
    const c = R.copia(p.canvas);
    const ctx = R.contesto(c);
    if (m) {
      ctx.globalCompositeOperation = 'destination-in';
      ctx.drawImage(telaMaschera(p, m), 0, 0, c.width, c.height);
    }
    const forma = tinte.length ? R.copia(c) : null;
    if (riempimento < 1) {
      ctx.globalCompositeOperation = 'destination-in';
      ctx.globalAlpha = riempimento;
      ctx.fillRect(0, 0, c.width, c.height);
    }
    for (const t of tinte) {
      const x = R.contesto(forma);
      x.globalCompositeOperation = 'source-in';
      x.fillStyle = coloreCss(t.color);
      x.fillRect(0, 0, c.width, c.height);
      ctx.globalCompositeOperation = riempimento === 1 ? 'source-atop' : 'source-over';
      ctx.globalAlpha = opacita(t.opacity);
      ctx.drawImage(forma, 0, 0);
    }
    return Object.assign({}, p, { canvas: c });
  }

  function maschera(l) {
    return l.mask && !l.mask.disabled && l.rawData ? { livello: l, dati: l.mask } : null;
  }

  // La maschera come trasparenza, grande quanto il pezzo; fuori dal suo riquadro vale il colore di base.
  function telaMaschera(p, { livello, dati }) {
    const minimo = 1 - (dati.userMaskDensity == null ? 1 : dati.userMaskDensity);
    const vale = (v) => minimo + (1 - minimo) * v / 255;
    const c = R.creaCanvas(p.w, p.h);
    const ctx = R.contesto(c);
    ctx.globalAlpha = vale(dati.defaultColor || 0);
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.globalAlpha = 1;
    const sua = window.agPsd.getLayerMaskCanvas(livello);
    if (sua) {
      const x = R.contesto(sua);
      const img = x.getImageData(0, 0, sua.width, sua.height);
      for (let o = 0; o < img.data.length; o += 4) img.data[o + 3] = Math.round(vale(img.data[o]) * 255);
      x.putImageData(img, 0, 0);
      const mx = dati.left - p.x, my = dati.top - p.y;
      ctx.clearRect(mx, my, sua.width, sua.height);
      ctx.drawImage(sua, mx, my);
    }
    return c;
  }

  // Livelli ritagliati sulla base: si fondono sopra e la forma resta quella della base.
  function conRitagliati(giro, base, sopra) {
    const c = R.copia(base.canvas);
    const ctx = R.contesto(c);
    const forma = ctx.getImageData(0, 0, c.width, c.height).data;
    const kx = c.width / base.w, ky = c.height / base.h;
    for (const l of sopra) {
      const p = pezzo(giro, l);
      if (p) {
        ctx.save();
        ctx.scale(kx, ky);
        stendi(ctx, 1, Object.assign({}, p, { x: p.x - base.x, y: p.y - base.y }), l);
        ctx.restore();
      }
    }
    const img = ctx.getImageData(0, 0, c.width, c.height);
    for (let o = 3; o < forma.length; o += 4) img.data[o] = forma[o];
    ctx.putImageData(img, 0, 0);
    return Object.assign({}, base, { canvas: c });
  }

  // ---------- cosa si riproduce ----------

  function effetti(l) {
    const e = l.effects;
    if (!e || e.disabled) return [];
    return Object.keys(e).flatMap((nome) => [].concat(e[nome]).filter((v) => v && typeof v === 'object' && v.enabled).map((v) => ({ nome, v })));
  }

  function tinteUnite(l) {
    return effetti(l).filter(({ nome, v }) => nome === 'solidFill' && (v.blendMode || 'normal') === 'normal' && coloreCss(v.color)).map(({ v }) => v);
  }

  function riproducibile(l) {
    const m = l.mask && !l.mask.disabled ? l.mask : {};
    return !l.adjustment
      && !!FUSIONI[l.blendMode || 'normal']
      && effetti(l).length === tinteUnite(l).length
      && !m.userMaskFeather && !m.vectorMaskFeather
      && !fondeSe(l)
      && !(l.vectorMask && !l.vectorMask.disable && !l.vectorFill && !l.mask)   // tracciato di ritaglio senza la sua immagine
      && !(l.vectorFill && !(l.right > l.left && l.bottom > l.top));   // riempimento senza pixel salvati
  }

  // "Fondi se" di Photoshop: il livello sparisce in parte secondo la luminosità.
  function fondeSe(l) {
    const b = l.blendingRanges;
    if (!b) return false;
    const pieno = (r) => !r || (r[0] === 0 && r[1] === 0 && r[2] === 255 && r[3] === 255);
    return ![b.compositeGrayBlendSource, b.compositeGraphBlendDestinationRange].concat((b.ranges || []).flatMap((r) => [r.sourceRange, r.destRange])).every(pieno);
  }

  function coloreCss(c) {
    if (!c) return null;
    const rgb = 'r' in c ? [c.r, c.g, c.b] : 'fr' in c ? [c.fr * 255, c.fg * 255, c.fb * 255] : null;
    return rgb && 'rgb(' + rgb.map((v) => Math.round(v)).join(',') + ')';
  }

  MK.psd = { apri, componi };
})(window.MK = window.MK || {});

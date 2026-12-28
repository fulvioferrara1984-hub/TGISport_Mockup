/* Mockup Studio — accesso con l'account della Piattaforma TGI Sport: la chiave dei dati cifrati la consegna la piattaforma (app/passaggio.js). */
(function (MK) {
  'use strict';

  const $ = (id) => document.getElementById(id);
  // Per il riquadro Encryption key dell'editor: con quale chiave si sono aperti i template ('attuale', 'precedente', 'a mano', null se non sono
  // cifrati) e, se è arrivata dalla piattaforma, la chiave attuale con cui ricifrarli.
  const ora = { quale: null, attuale: null };

  // Un messaggio al posto di «Opening…». Riprovare è sempre un clic, mai automatico: niente giri infiniti fra pagina e piattaforma.
  function blocca(messaggio, riprovabile) {
    $('accesso-testo').hidden = true;
    $('accesso-errore').textContent = messaggio;
    $('accesso-errore').hidden = false;
    $('accesso-riprova').hidden = !riprovabile;
    $('accesso-riprova').addEventListener('click', () => location.reload());
    return new Promise(() => {});
  }

  // Copia aperta in locale: la piattaforma non la conosce, quindi la chiave si incolla a mano.
  function chiediChiave(prova) {
    return new Promise((fatto) => {
      const form = $('accesso-form'), campo = $('accesso-chiave'), errore = $('accesso-errore'), bottone = $('accesso-entra');
      $('accesso-testo').textContent = 'Paste the key to open this local copy.';
      $('accesso-campo').hidden = false;
      bottone.hidden = false;
      requestAnimationFrame(() => campo.focus());
      const invio = async (e) => {
        e.preventDefault();
        const segreto = TGIPassaggio.pulisci(campo.value);
        if (!segreto) return;
        bottone.disabled = true;
        bottone.textContent = 'Checking…';
        errore.hidden = true;
        const chiave = await prova(segreto).catch(() => null);
        bottone.disabled = false;
        bottone.textContent = 'Open';
        if (!chiave) {
          errore.textContent = 'Wrong key.';
          errore.hidden = false;
          campo.select();
          return;
        }
        form.removeEventListener('submit', invio);
        campo.value = '';
        fatto(chiave);
      };
      form.addEventListener('submit', invio);
    });
  }

  // Si risolve quando si può usare la piattaforma (subito se i template non sono cifrati).
  async function sblocca() {
    const protezione = MK.template.protezione();
    if (!protezione) { $('accesso').hidden = true; return; }
    if (!MK.cifra.disponibile()) return blocca('This browser cannot open the protected templates. Please use an up-to-date version of Google Chrome.');
    MK.archivio.scrivi('chiave-team', null); // la chiave che le versioni con la password ricordavano nel browser
    const prova = async (segreto) => {
      const chiave = await MK.cifra.derivaChiave(segreto, protezione.sale, protezione.iterazioni);
      return (await MK.cifra.chiaveValida(chiave, protezione)) ? chiave : null;
    };
    const passaggio = TGIPassaggio.crea('mockup');
    let chiave;
    if (passaggio.aMano()) {
      chiave = await chiediChiave(prova);
      ora.quale = 'a mano';
    } else {
      let trovata;
      try {
        const chiavi = await passaggio.chiavi();
        trovata = await TGIPassaggio.scegli(chiavi, prova);
        ora.attuale = chiavi.attuale;
      } catch (e) {
        console.warn('Accesso dalla piattaforma non riuscito:', e);
        return blocca('Could not sign in with TGI Platform.', true);
      }
      if (!trovata) return blocca('This key does not open Mockup Studio: ask an administrator.', true);
      chiave = trovata.valore;
      ora.quale = trovata.quale;
    }
    $('accesso').hidden = true;
    await MK.template.impostaChiave(chiave);
  }

  MK.accesso = { sblocca, stato: () => Object.assign({}, ora), segnaRicifrati: () => { ora.quale = 'attuale'; } };
})(window.MK = window.MK || {});

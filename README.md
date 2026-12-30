# Mockup Studio · TGI Sport

Strumento per preparare in pochi secondi i mockup per i clienti: si trascina il logo, si sceglie lo sfondo e le posizioni, e si salvano insieme **PNG di produzione** e **JPG del mockup** con il nome del brand.

Funziona interamente nel browser: i loghi caricati e i mockup creati restano sul computer di chi li usa e non vengono inviati da nessuna parte.

L'interfaccia è in inglese: in questa guida i nomi di sezioni e pulsanti sono scritti come compaiono a schermo.

## Come si apre

- **Online**: apri *Mockup Studio* da **TGI Platform → Tools**, oppure il link del sito: si entra con il proprio **account della piattaforma**, senza altre password. In fondo alla colonna a sinistra ci sono *TGI Platform*, per tornare alla piattaforma, e *Light mode* / *Dark mode* per passare dal tema scuro al chiaro: la scelta resta salvata nel browser.
- **Dal computer**: doppio clic su **`Mockup Studio.html`** nella cartella del progetto. La piattaforma non conosce la copia sul computer, quindi la pagina chiede la **chiave**: un Admin la copia da *TGI Platform → Settings → Tools*.

Consigliato **Google Chrome** (o Edge): permette di salvare direttamente in una cartella a scelta. Con Safari i file finiscono nella cartella Download.

> I file `.ai` e `.pdf` vengono letti con una libreria (pdf.js) caricata da internet al momento: per quei formati serve la connessione.
> Anche i file Photoshop (`.psd`, `.psb`): la libreria che li legge (circa 1 MB) si scarica solo al primo PSD.
> Anche i file `.eps`: vengono convertiti in PDF nel browser con Ghostscript, scaricato solo al primo EPS (circa 15 MB, poi resta nella cache del browser). Il logo non viene mai inviato a nessun server.

## Tipologie di mockup

| Tipologia | Area nella foto | PNG di produzione | Nome dei file |
|---|---|---|---|
| Centre circle (centro campo) | cerchio (4 punti sul cerchio) | 500 × 500, cerchio | `Brand_CC` |
| Mats (tappeti) | rettangolo (4 angoli) | 900 × 100 | `Brand_MATS` |
| Additional | rettangolo (4 angoli) | 248 × 100 | `Brand_Additional` |
| Behind goal ground (retroporta ground) | rettangolo (4 angoli) | 700 × 200 | `Brand_Retroporta_ground` |
| Behind goal vertical (retroporta vertical) | rettangolo (4 angoli) | 480 × 181 | `Brand_Retroporta_vertical` |

Per ogni cliente compaiono le tipologie per cui il template ha almeno un'immagine; le altre sono in grigio e si aggiungono dalla scheda *Templates*.

## Creare un mockup (*Create mockup*)

1. **Client and type**: scegli il cliente e la tipologia (vedi tabella sopra).
2. **Logo**: trascina il file del cliente (`.ai`, `.pdf`, `.eps`, `.psd`, `.svg`, `.png`, `.jpg`) nel riquadro, oppure incollalo con ⌘V.
   - Se il file è **già composto** (PNG 500×500 con il cerchio e gli angoli trasparenti, oppure 900×100 pieno), viene riconosciuto e usato così com'è: il PNG di produzione è il file originale, identico.
   - Altrimenti il logo viene **composto** automaticamente: inscritto nel cerchio da 500 px (CC) o centrato nel rettangolo 900×100 (MATS).
   - Sotto il nome del file compare l'anteprima del file originale, su scacchiera: così si vede subito se ha uno sfondo.
3. **Composition**, nell'ordine:
   - **Logo file background**: toglie un colore dal file, *everywhere* oppure *only around the logo* (utile se dentro al logo ci sono parti dello stesso colore da tenere). Il colore si sceglie con il selettore, scrivendo il codice o con il contagocce (Chrome), anche prelevandolo dall'anteprima del file. I fondi bianchi vengono tolti in automatico; con *Tolerance* si regola quanto togliere.
   - **Logo colour**: *Original* oppure *Change colour*, che ricolora tutto il logo in tinta unita (es. logo nero → giallo). Va fatto dopo aver tolto lo sfondo del file, altrimenti si colora anche quello.
   - **Artwork background**: un colore (quelli presi dal logo, bianco, nero o uno qualsiasi) oppure **trasparente** (il primo quadratino a scacchi): il PNG di produzione avrà solo il logo. Nel mockup attorno al logo si vede la foto, quindi serve una foto senza vecchi loghi in quella posizione.
   - Dimensione e posizione del logo.
4. **Positions**: scegli dove inserire il logo; passando il mouse su una posizione, si evidenzia nell'anteprima. Se l'immagine ha delle **competizioni** (es. i tappeti con enilive e 1xbet), scegli *Domestic* o *International*: sulle posizioni fisse (i tappeti interni) va la grafica di quella competizione.
5. **Save**: scrivi il nome del brand (*Brand name*) e premi *Save PNG + JPG*, che con *PNG only* e *JPG only* resta sempre in vista ai piedi della colonna. Si ottengono:
   - `Brand_<tipologia>.png` (es. `Brand_CC.png`, `Brand_Retroporta_ground.png`) → file per la produzione
   - `Brand_<tipologia>.jpg` → mockup da inviare al cliente; se c'è una competizione il suo nome è aggiunto al JPG (es. `Brand_MATS_International.jpg`)

### Loghi in PSD: accendere e spegnere i livelli (*Layers*)

Un file Photoshop si carica come gli altri: il logo entra com'è nell'immagine finale salvata nel file. Se il file ha più livelli, sotto l'anteprima compare **Layers**, con livelli e gruppi nello stesso ordine di Photoshop:

- **togli o metti le spunte** per togliere lo sfondo o passare a un'altra versione del logo (es. quella bianca, spesso nascosta). I livelli in grigio sono dentro un gruppo spento;
- **Reset layers** rimette le spunte del file e torna all'immagine originale;
- dimensione, posizione e colore scelti per il logo restano; il fondo del file viene ricontrollato a ogni cambio.

Quando cambi le spunte il logo viene ricomposto dalla piattaforma, che non riproduce tutto quello che fa Photoshop: ombre, bagliori, tracce, sfumature sovrapposte e livelli di regolazione mancano. In quel caso un avviso dice quali livelli controllare. Se il risultato non va bene, serve un PNG esportato da Photoshop.

In anteprima: *Detail* ingrandisce sulle posizioni, *Hold for original* (tenuto premuto) mostra la foto senza logo. Sul telefono l'anteprima sta in alto e resta ferma mentre si scorrono i passi.

### Due brand sui tappeti (*Two brands*)

Nei tappeti (*Mats*) si possono mettere due loghi diversi nello stesso mockup, es. Adidas su un tappeto e Nike sull'altro:

1. Al passo **Logo** scegli **Two brands**: compaiono le schede *Logo 1* e *Logo 2*. Carica un file in ognuna; la **Composition** (sfondo, colore, dimensione…) vale per il logo della scheda selezionata.
2. Al passo **Positions**, per ogni tappeto scegli quale logo ci va, oppure *None*. All'inizio il primo tappeto ha il logo 1 e il secondo il logo 2.
3. Al passo **Save** scrivi i nomi dei due brand. Si ottengono un PNG di produzione per brand (es. `Adidas_MATS.png` e `Nike_MATS.png`) e un solo JPG con entrambi (es. `Adidas_Nike_MATS_Domestic.jpg`). Togli la spunta a uno dei PNG per salvare solo l'altro.

Con *One brand* tutto funziona come prima.

### Additional e Behind goal ground nello stesso mockup

Se nella foto degli Additional il template ha anche la zona del Behind goal ground, al passo **Logo** compare la scelta **Additional only** / **+ Behind goal ground**. All'inizio è su *Additional only* e tutto funziona come sempre. Per avere entrambe le aree:

1. Scegli **+ Behind goal ground**: compaiono le schede *Additional* e *Behind goal ground*. Ogni area ha il **suo file** e la **sua Composition** (sfondo, colore, dimensione, spostamento…): le modifiche valgono solo per la scheda selezionata. Se il logo è lo stesso, caricalo in entrambe.
2. Al passo **Positions** ci sono le posizioni delle due aree: togli la spunta a quelle che non servono.
3. Al passo **Save** scrivi il nome del brand di ogni area (se il secondo resta vuoto vale il primo). Si ottengono un PNG di produzione per area, ognuno con le sue misure, e un solo JPG:
   - stesso brand: `Nike_Additional.png` (248 × 100), `Nike_Retroporta_ground.png` (700 × 200), `Nike_Additional_Retroporta_ground.jpg`;
   - brand diversi: `Nike_Additional.png`, `Adidas_Retroporta_ground.png`, `Nike_Additional_Adidas_Retroporta_ground.jpg`.

   Togli la spunta a uno dei PNG per salvare solo l'altro.

## Aggiungere o modificare un cliente (template)

**Prima di iniziare:** servono le foto di base del cliente, 1920×1080, **pulite** (senza loghi nelle aree da usare): così le posizioni non selezionate e i loghi su sfondo trasparente mostrano la superficie vera. Le foto in PNG vengono salvate in automatico come JPG di alta qualità, per tenere leggeri i template. Lavora sulla copia della cartella del progetto sul tuo computer, con Chrome.

Nella scheda **Templates**:

1. *+ New* e scrivi il nome del cliente (per modificarne uno esistente, sceglilo dal menu).
2. **Centro campo**: *+ Add image* → foto del centrocampo → tipologia *Centre circle* → *+ Add position*. Porta i 4 punti sulla linea del cerchio: *top* e *bottom* dove la linea di metà campo incrocia il cerchio, *right* e *left* all'altezza del dischetto. L'ellisse deve combaciare con il cerchio e il mirino cadere sul dischetto.
3. **Tappeti, Additional, Retroporta ground e vertical**: *+ Add image* → foto → scegli la tipologia → una posizione per ogni area (vedi sotto). Porta i 4 angoli sull'area dove andrà la grafica, nell'ordine in cui si legge il logo (*top left*, *top right*, *bottom right*, *bottom left*).
   - Per ogni area usa **+ Logo position** (riceve il logo del brand) oppure **+ Competition position** (es. i tappeti interni enilive / 1xbet). La nuova posizione compare al centro della vista: **trascinala dall'interno** fin sulla zona giusta, poi sistema i 4 punti. Il tipo si cambia anche dopo, con *Logo / Competition* sotto il nome della posizione.
   - **Behind goal ground nella foto degli Additional**: se nella foto *Additional* si vede anche la zona dietro la porta, aggiungila con **+ Behind goal ground position**. Nasce già con le proporzioni 700 × 200 e in *Create mockup* si accende e si spegne, con logo e PNG propri. Se ne aggiungi più d'una (es. ai due lati della porta) ricevono tutte lo stesso logo.
   - **Competizioni** (*Competitions*): la prima *Competition position* copia in automatico le competizioni da un cliente che le ha già (es. *Domestic* = enilive, *International* = 1xbet). Si possono anche copiare con *Copy from a client…* o aggiungere a mano con *+ Add artwork* (stesso formato della tipologia, es. 900×100) e rinominare. In *Create mockup* compare la scelta della competizione.
   - **Spessore dei tappeti** (*Mat thickness*, solo nel mockup, non nel PNG di produzione): spunta *Add thickness in the mockup* e scegli colore (*Colour*), profondità in pixel (*Depth*) e lato (*Side*). *Automatic* mette lo spessore in alto e sul lato corto più basso (*Goal on the left* → a sinistra, *Goal on the right* → a destra). Nelle foto dei tappeti (*Mats*) vale per tutti, competizioni comprese; nelle foto *Additional* e *Behind goal* solo per i tappeti *Competition*: le posizioni per il logo restano senza spessore.
4. **Dai un nome chiaro alle posizioni** (es. *Outer Left*): è quello che si vede in *Create mockup*.
5. **Bleed (px)**: lascia 0 con foto pulite; metti 0,6–0,7 se nella foto c'è già un vecchio logo da coprire.
6. **Controlla** con *Show test artwork*: il motivo deve coprire esattamente la zona e la scritta *TOP* deve stare dalla parte lontana del campo.
7. *Save to the templates folder*, ai piedi della colonna (finché non salvi sopra si legge *Unsaved changes*), e scegli la cartella `templates` del progetto (solo la prima volta). I file vengono salvati **già cifrati**. Con Safari: *Download the files* e sposta i due file nella cartella `templates`, sostituendo `elenco.js`.
8. Prova il nuovo cliente in *Create mockup* con un logo di `loghi-di-prova`.
9. **Pubblica** per i colleghi: in GitHub Desktop scrivi una descrizione generica (es. "Aggiornamento template": il repository è pubblico), *Commit to main*, poi *Push origin*. Il sito si aggiorna da solo in un paio di minuti.

### Sostituire una foto (es. con quella pulita)

1. Scheda **Templates** → scegli il cliente → clicca l'immagine nell'elenco *Images*.
2. **Replace the photo (positions are kept)** → scegli la nuova foto. Posizioni e competizioni restano quelle di prima:
   - stessa inquadratura e stessa misura: i punti combaciano già;
   - stessa inquadratura ma risoluzione diversa (es. 3840×2160): i punti vengono riportati in scala da soli;
   - proporzioni diverse: la piattaforma lo segnala e i punti vanno ricontrollati.
3. Controlla con *Show test artwork* che le aree combacino. Con le foto pulite il **Bleed** delle posizioni può tornare a 0.
4. Salva nella cartella `templates` e pubblica.

Strumenti utili nell'editor: rotella per lo zoom; trascina **dentro** una posizione per spostarla tutta, **su un punto** per spostare solo quello; trascina lo sfondo (o tieni premuta la barra spaziatrice e trascina) per spostare la vista; frecce per muovere il punto selezionato, oppure tutta la posizione se non è selezionato un punto (⇧ = 10 px, ⌥ = 0,1 px); lente d'ingrandimento durante lo spostamento dei punti.

## Chiave dei template

- I template (foto dei clienti, posizioni e nomi) sono **cifrati** (AES-256, chiave derivata con PBKDF2): nel repository pubblico si vedono solo dati illeggibili. Il codice della piattaforma invece è visibile a tutti, come in ogni repository pubblico.
- La chiave sta nella **Piattaforma TGI Sport**, che la consegna alla pagina solo a chi ha un account attivo con il ruolo giusto. La pagina non la conserva: a ogni apertura la chiede di nuovo.
- **Cambiarla** (per esempio quando qualcuno lascia il team):
  1. *TGI Platform → Settings → Tools* → *New key* su Mockup Studio (solo Admin). I template si aprono ancora, con la chiave precedente;
  2. in GitHub Desktop controlla che la cartella sia allineata: niente da pubblicare e niente da scaricare (*Pull*). Se la cartella e la pagina non coincidono, Mockup Studio si ferma e lo dice;
  3. apri Mockup Studio dalla piattaforma, scheda *Templates* → *Encryption key* → *Re-encrypt with the new key* → scegli la cartella `templates`;
  4. pubblica i template su GitHub, aspetta un paio di minuti, **ricarica** il sito e controlla che *Encryption key* dica *Templates use the current key*;
  5. in *Settings → Tools* togli la chiave precedente.
- Non caricare mai su GitHub template non cifrati né file con la chiave.

## Cartelle

```
Mockup Studio.html   ← da aprire (index.html la apre in automatico sul sito)
app/                 ← programma (non serve toccarlo; a ogni modifica si alza il numero dopo «?v=» in Mockup Studio.html)
templates/           ← un file cifrato per cliente + elenco.js
Logo/                ← logo TGI Sport mostrato nella piattaforma
loghi-di-prova/      ← loghi finti per fare prove
```

La cartella `export/`, le foto originali dei clienti e i file di sistema `.DS_Store` sono esclusi da GitHub (vedi `.gitignore`).

## Limiti attuali

- File `.ai` salvati **senza** "Crea file compatibile PDF" (*Create PDF Compatible File* in Illustrator in inglese) non sono leggibili: vanno risalvati con quell'opzione o esportati in PDF/SVG/PNG. TIFF e PostScript (`.ps`) vanno esportati in un altro formato.
- Negli EPS i colori CMYK e Pantone vengono convertiti in RGB con la gestione colore di Ghostscript; se il file contiene un fondo bianco o una cornice, restano come nel file: si tolgono da *Logo file background* → *Remove a colour only around the logo*.
- Nei PSD in CMYK i colori vengono convertiti in RGB in modo approssimato (profilo SWOP, non quello del file): qualche tinta può differire un po' da Photoshop. I PSD in Lab, Duotone o Multichannel, o oltre 100 milioni di pixel, non si leggono. Il PSD vale per i loghi: foto dei template e grafiche delle competizioni restano JPG o PNG.
- Se la foto di base contiene già dei loghi, le posizioni non selezionate mostrano quello che c'è nella foto.

## Librerie esterne

Caricate da internet solo quando servono, con controllo di integrità del file:

- **pdf.js** 3.11.174 (Apache-2.0), da cdnjs, per `.ai` e `.pdf`.
- **Ghostscript** 10.06 compilato in WebAssembly ([okathira/ghostpdl-wasm](https://github.com/okathira/ghostpdl-wasm) 1.1.0; sorgente originale [ArtifexSoftware/ghostpdl](https://github.com/ArtifexSoftware/ghostpdl)), licenza AGPL-3.0, da jsDelivr, per `.eps`.
- **ag-psd** 34.2.8 ([Agamnentzar/ag-psd](https://github.com/Agamnentzar/ag-psd), MIT), da jsDelivr, per `.psd` e `.psb`.

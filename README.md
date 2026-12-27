# Tenda+ / Awning+ card

![Tenda+](images/icon.png)

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz)
![Home Assistant](https://img.shields.io/badge/Home%20Assistant-2024.10%2B-03a9f4)
![Versione](https://img.shields.io/badge/versione-1.2.2-orange)
![License](https://img.shields.io/badge/license-MIT-green)

**🇮🇹 [Italiano](#-italiano) · 🇬🇧 [English](#-english)**

![Awning+ card](images/preview.png)

## 🇮🇹 Italiano

Una card per **Home Assistant** che disegna la tua tenda da sole in 3D e la muove davvero: si apre e si chiude seguendo la posizione reale. Funziona con qualsiasi entità `cover`.

- 🎬 **Animazione** in apertura e chiusura, o ferma alla percentuale in cui si trova la tenda.
- 🎨 **Tessuto su misura**: fino a 3 colori, strisce dal muro verso l'esterno, parallele, diagonali o assenti, numero e tipo di strisce, mantovana.
- 🌦️ **Meteo vero nella scena**: sole, nuvole, pioggia, neve, notte e tessuto mosso dal vento, con le previsioni delle prossime ore.
- 🌡️ **Sensori a piacere**: anemometro, raffiche, pioggia, luce, termometri con umidità.
- 🤖 **Automazioni create dalla card**: protezione (vento, pioggia, freddo, tramonto, sensore guasto), sole e caldo, orari. Sono automazioni vere di Home Assistant.
- ⚠️ **Avviso** se provi ad aprire con vento o pioggia.
- 📱 Telefono e tablet, tutto dall'editor visuale, italiano e inglese.

![Automazioni](images/automations.png)
![Stili](images/styles.png)

### Installazione con HACS

1. **HACS** → **⋮** → **Repository personalizzati**.
2. Incolla `https://github.com/alfazulu77/awning-plus-card`, categoria **Dashboard**, **Aggiungi**.
3. Cerca **Tenda+ / Awning+ card** e premi **Scarica**.
4. Ricarica la pagina (nell'app: chiudila e riaprila).

HACS aggiunge da solo la risorsa `/hacsfiles/awning-plus-card/awning-plus-card.js`.

### Installazione manuale

1. Scarica [`awning-plus-card.js`](https://github.com/alfazulu77/awning-plus-card/raw/main/awning-plus-card.js).
2. Copialo nella cartella `www` dentro la configurazione di Home Assistant: `/config/www/awning-plus-card.js`. Se `www` non esiste, creala e riavvia Home Assistant.
3. **Impostazioni → Plance → ⋮ → Risorse → Aggiungi risorsa** (serve la *Modalità avanzata* nel profilo):
   - URL: `/local/awning-plus-card.js`
   - Tipo: **Modulo JavaScript**
4. Ricarica la pagina.

Quando aggiorni il file, cambia l'URL in `/local/awning-plus-card.js?v=2` (poi `?v=3`…), altrimenti resta in memoria la versione vecchia.

> Usa **un solo** metodo: con entrambi la card viene caricata due volte.

### Personalizzare dall'editor visuale

1. Apri la plancia e tocca la **matita** in alto a destra.
2. Tocca **Modifica** sulla card.
3. Se vedi il codice YAML, tocca **Mostra editor visuale** in basso a sinistra.
4. Apri una sezione, cambia le opzioni (l'anteprima si aggiorna subito) e premi **Salva**.

| Sezione | Cosa si cambia |
|---|---|
| **Tessuto e strisce** | colori, senso, tipo e numero di strisce, mantovana |
| **Meteo e sensori che comandano la tenda** | meteo, anemometro, pioggia, termometro, luce, limite vento |
| **Altri termometri e sensori** | sensori a piacere con nome, icona e umidità |
| **Struttura e sfondo** | **punto di vista**, sfondo, specchia, colori di struttura e muro, misure, lucine |
| **Animazioni** | complete, ridotte o spente, tempo di apertura |
| **Comandi** | inverti, mostra il riquadro Apertura, avvisi, automazioni, luci |

**Cambiare la vista:** in **Struttura e sfondo → Punto di vista** scegli *Dal basso, di lato*, *Di fronte* o *Dall'alto*. **Specchia** gira la scena dall'altro lato. In YAML: `view: below`, `view: front`, `view: above` e `mirror: true`.

## 🇬🇧 English

A **Home Assistant** card that draws your awning in 3D and really moves it, following the actual position. It works with any `cover` entity: animated opening and closing, custom fabric (colours, stripe direction, valance), live weather in the scene, any sensors you like, and real Home Assistant automations created from the card (wind/rain protection, sun and heat, times).

### Install with HACS

HACS → ⋮ → Custom repositories → `https://github.com/alfazulu77/awning-plus-card`, category **Dashboard**. Download **Tenda+ / Awning+ card** and reload the page. HACS adds the resource `/hacsfiles/awning-plus-card/awning-plus-card.js` by itself.

### Manual install

1. Download [`awning-plus-card.js`](https://github.com/alfazulu77/awning-plus-card/raw/main/awning-plus-card.js) and copy it to `/config/www/awning-plus-card.js` (create `www` if missing, then restart Home Assistant).
2. **Settings → Dashboards → ⋮ → Resources → Add resource**: URL `/local/awning-plus-card.js`, type **JavaScript module**.
3. Reload the page. After each update change the URL to `/local/awning-plus-card.js?v=2`, `?v=3`… Use only one of the two methods.

### Customise with the visual editor

1. Open the dashboard and tap the **pencil** at the top right.
2. Tap **Edit** on the card.
3. If you see YAML code, tap **Show visual editor** at the bottom left.
4. Open a section, change the options (the preview updates at once) and press **Save**.

| Section | What you can change |
|---|---|
| **Fabric and stripes** | colours, stripe direction, type and number, valance |
| **Weather and sensors controlling the awning** | weather, anemometer, rain, thermometer, light, wind limit |
| **Other thermometers and sensors** | any sensor with name, icon and humidity |
| **Frame and background** | **point of view**, background, mirror, frame and wall colours, sizes, fairy lights |
| **Animations** | full, reduced or off, opening time |
| **Controls** | invert, show the Position box, warnings, automations, lights |

**Change the view:** in **Frame and background → Point of view** choose *From below, side*, *Front* or *From above*. **Mirror** flips the scene. In YAML: `view: below`, `view: front`, `view: above` and `mirror: true`.

## Uso / Usage

```yaml
type: custom:awning-plus-card
entity: cover.awning
color1: '#4a322a'
color2: '#dcc18f'
stripes: along
wind_sensor: sensor.anemometer
rain_sensor: binary_sensor.rain
extra:
  - entity: sensor.terrace_temperature
    humidity: sensor.terrace_humidity
    name: Terrazzo
```

| Opzione / Option | Valori / Values | Predefinito / Default |
|---|---|---|
| `entity` | `cover.*` | |
| `name`, `language` | testo / text, `auto` `it` `en` | |
| `color1` `color2` `color3` | `'#4a322a'` o/or `[74, 50, 42]` | |
| `stripes` | `along` `across` `diagonal` `none` | `along` |
| `pattern`, `stripe_count` | `regular` `mixed` `thin`, 2–60 | `regular`, `22` |
| `valance`, `valance_height`, `valance_color` | `wavy` `scalloped` `straight` `none`, cm, colore / colour | `wavy`, `28` |
| `view`, `mirror` | `below` `front` `above`, `true` `false` | `below`, `false` |
| `scene` | `garden` `sea` `city` `plain` | `garden` |
| `frame_color` `wall_color` `floor_color` `door_color` `show_door` | | |
| `width_m`, `depth_m` | metri / metres | `4`, `3` |
| `decoration` | `none` `party` `christmas` | `none` |
| `weather` | `weather.*` | auto |
| `wind_sensor` `gust_sensor` `rain_sensor` `temperature_sensor` `lux_sensor` | entità / entity | |
| `wind_limit` | km/h | `28` |
| `extra`, `extra_title` | elenco / list: `entity` `name` `icon` `humidity` | |
| `travel_time` | secondi / seconds | `25` |
| `invert` | `true` se 100% = chiusa / if 100% = closed | `false` |
| `light` | `light.*`, `switch.*` | |
| `controls` | `full` `compact` `none` | `full` |
| `animations` | `full` `light` `off` (anche per singolo dispositivo dalla finestra Info / also per device, in the Info window) | `full` |
| `show_wind` `show_rain` `show_weather` `show_slider` `show_auto` `confirm` | `true` `false` | `true` |

## Sicurezza / Safety

Le automazioni dipendono da Home Assistant, dalla rete e dai sensori: **non sostituiscono** il sensore vento collegato direttamente al motore. Il vento dei servizi meteo è una stima della zona. Rispetta i limiti del manuale della tenda. / Automations depend on Home Assistant, your network and your sensors: they **do not replace** a wind sensor wired to the motor. Wind from weather services is an area estimate. Respect the limits in your awning manual.

Licenza MIT / MIT licence.

## Funziona con / Works with

**Italiano.** Queste card si integrano tra loro. Ognuna funziona anche da sola.

| Card | Cosa aggiunge |
|---|---|
| [Home3D Dashboard](https://github.com/alfazulu77/Home3D-Dashboard) | la casa in una schermata: apre la stanza in 3D e le card di stufa, tende e stampanti |
| [Home3D](https://github.com/alfazulu77/Home3D) | la casa in 3D: toccando stufa, tenda o stampante si apre la sua card |
| [Stove+](https://github.com/alfazulu77/stove-plus-card) | la stufa disegnata, con comandi e orari |
| [Tapparella+ / Shutter+](https://github.com/alfazulu77/shutter-plus-card) | la tapparella elettrica, con automazioni e comandi per tutte |
| [Stampa3D+ / Printer3D+](https://github.com/alfazulu77/bambulab-printer3d-card) | le stampanti Bambu Lab con AMS e accessori |

Non serve configurare nulla: **Home3D Dashboard** e **Home3D** trovano questa card nelle tue plance e la aprono con le sue impostazioni, comprese quelle fatte dall'editor. Puoi anche metterle tutte nella stessa vista.

**English.** These cards work together. Each one also works on its own.

| Card | What it adds |
|---|---|
| [Home3D Dashboard](https://github.com/alfazulu77/Home3D-Dashboard) | your house on one screen: opens rooms in 3D and the stove, awning and printer cards |
| [Home3D](https://github.com/alfazulu77/Home3D) | your house in 3D: tap the stove, awning or printer to open its card |
| [Stove+](https://github.com/alfazulu77/stove-plus-card) | your stove, drawn, with controls and schedules |
| [Tapparella+ / Shutter+](https://github.com/alfazulu77/shutter-plus-card) | your roller shutters, with automations and group controls |
| [Stampa3D+ / Printer3D+](https://github.com/alfazulu77/bambulab-printer3d-card) | Bambu Lab printers with AMS and accessories |

Nothing to set up: **Home3D Dashboard** and **Home3D** find this card in your dashboards and open it with its own settings, including those made in the visual editor. You can also place them all in the same view.

## Versioni / Changelog

La versione installata si legge in fondo alla scheda **Info** della card. / The installed version is shown at the bottom of the **Info** tab.

- **1.2.2** – su telefono e tablet la card non sparisce più con «Errore di configurazione» / no more “Configuration error” on phones and tablets
- **1.2.1** – tessuto sempre coprente e inquadratura giusta per le tende larghe / solid fabric and correct framing for wide awnings
- **1.2.0** – opzione per nascondere il riquadro Apertura / option to hide the Position box
- **1.1.0** – animazioni complete, ridotte o spente, anche per singolo dispositivo / full, reduced or no animations, also per device
- **1.0.0** – prima versione / first version

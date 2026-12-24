# Tenda+ / Awning+ card

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz)
![Home Assistant](https://img.shields.io/badge/Home%20Assistant-2024.10%2B-03a9f4)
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

**Installazione:** HACS → ⋮ → Repository personalizzati → `https://github.com/alfazulu77/awning-plus-card`, categoria **Dashboard**. Scarica **Tenda+ / Awning+ card** e ricarica la pagina.

## 🇬🇧 English

A **Home Assistant** card that draws your awning in 3D and really moves it, following the actual position. It works with any `cover` entity: animated opening and closing, custom fabric (colours, stripe direction, valance), live weather in the scene, any sensors you like, and real Home Assistant automations created from the card (wind/rain protection, sun and heat, times).

**Install:** HACS → ⋮ → Custom repositories → `https://github.com/alfazulu77/awning-plus-card`, category **Dashboard**.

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
| `show_wind` `show_rain` `show_weather` `show_auto` `confirm` | `true` `false` | `true` |

## Sicurezza / Safety

Le automazioni dipendono da Home Assistant, dalla rete e dai sensori: **non sostituiscono** il sensore vento collegato direttamente al motore. Il vento dei servizi meteo è una stima della zona. Rispetta i limiti del manuale della tenda. / Automations depend on Home Assistant, your network and your sensors: they **do not replace** a wind sensor wired to the motor. Wind from weather services is an area estimate. Respect the limits in your awning manual.

Licenza MIT / MIT licence.

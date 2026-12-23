# Santa Kulai's Nice & Naughty List - Revamp Plan

## Overview
Transform the current search-based single page into a **scene-by-scene storytelling experience** where Santa Kulai reveals who's Nice and Naughty. Mobile-first, Christmas-themed with snow animations, music, and a red background.

---

## Tech Stack
- HTML / CSS / Vanilla JS (keep current stack)
- No frameworks needed

---

## Image Assets

### General (from `public/images/`)
| File | Usage |
|------|-------|
| `santa.png` | Santa Kulai character for intro scenes |
| `kulai-2-logo.png` | Shown during **Nice** reveals |
| `kulai-sad-logo.png` | Shown during **Naughty** reveals |

### Kids (from `public/images/new-kids/`)
Kids with photos use their image; others get a placeholder (`kulai-logo.png`). Category reveal uses a funny GIF (not a category photo).

**Nice List:**
| Name | Photo | Type |
|------|-------|------|
| Alab Thadeo Pineda | placeholder | Nice |
| Kubo Javier De Leon | placeholder | Nice |
| Gabriel Nicholas Pineda | placeholder | Nice |

**Naughty List:**
| Name | Photo | Type |
|------|-------|------|
| Oshea Tacud | placeholder | Naughty |
| Storya Olivia Pineda | story.jpg | Naughty |
| Anikka Victoria Devilla | anikka.jpg | Naughty |
| Katrina Lucia Pineda | katrina.jpg | Naughty |
| Rafael Weston Devilla | weston.jpg | Naughty |
| Thomas George Pineda | placeholder | Naughty |
| Tobias Rafael De Leon | placeholder | Naughty |
| Elias Levi De Leon | placeholder | Naughty |
| Liam Gabriel De Leon | placeholder | Naughty |
| Theo Maximus De Leon | placeholder | Naughty |
| Kidlat Iñigo De Leon | placeholder | Naughty |
| Gab Lorenzana | placeholder | Naughty |
| Nadia Dorothy Ramos | placeholder | Naughty |

---

## Scene Flow

### Scene 1 — Santa's Greeting
- **Visual:** `santa.png` centered, fades in with a bounce animation
- **Text (typed out or faded in sequentially):**
  - "Ho ho ho! Merry Christmas!"
  - "I wonder who are in my Nice and Naughty List?"
- **Interaction:** Auto-advance after ~4 seconds, or tap/click to skip
- **Background:** Red Christmas theme with snow falling

### Scene 2 — "Are You Ready?"
- **Visual:** `santa.png` still showing
- **Text:** "Are you ready?" (dramatic fade-in)
- **Interaction:** Auto-advance after ~2 seconds, or tap/click to skip

### Scene 3..N — Kid Reveal Scenes (Randomized Order)
Each kid gets their own scene with a two-phase reveal:

#### Phase 1 — Introduction (~2-3 seconds)
- Show the kid's **regular photo** (`.png`) with a fade/slide-in animation
- Display the kid's **name** below the photo
- Christmas background continues

#### Phase 2 — Category Reveal (transition)
- Card flip transition from regular photo to a **funny GIF** (random from pool)
- **If Nice:**
  - Show `kulai-2-logo.png` alongside or above the GIF
  - Text: "NICE LIST" with gold/green styling
  - Sparkle/angel animations
  - Random funny nice/angel/Christmas GIF from GIPHY
- **If Naughty:**
  - Show `kulai-sad-logo.png` alongside or above the GIF
  - Text: "NAUGHTY LIST" with red styling
  - Fire/coal/mischief animations
  - Random funny naughty list/coal Christmas GIF from GIPHY

#### Auto-advance to next kid after ~4-5 seconds, or tap to skip

### Final Scene — Closing
- Santa returns: "Merry Christmas to all! Ho ho ho!"
- Option to **replay** (re-shuffle order)

---

## Implementation Details

### HTML Structure
Replace current search-based layout with a full-viewport scene container:

```
<div id="scene-container">
  <div class="scene active" data-scene="intro-1"> ... </div>
  <div class="scene" data-scene="intro-2"> ... </div>
  <div class="scene" data-scene="kid-reveal"> ... </div>
  <div class="scene" data-scene="closing"> ... </div>
</div>
```

Each scene is a full-screen (100vh) div. Only one is visible at a time.

### CSS Changes
- **Background:** Change from dark blue (`hsl(220, 30%, 12%)`) to a **deep Christmas red** (e.g., `hsl(350, 50%, 20%)` or a red gradient)
- **Snow animation:** Keep existing snowfall, adjust for red background
- **Scene transitions:** CSS transitions/animations for fade, slide, or flip between scenes
- **Mobile-first:** Design for 375px+ width, all elements should be comfortable on mobile
- **New animations needed:**
  - Text typewriter or fade-in-sequentially effect
  - Photo card flip/morph transition
  - Sparkle effect (nice) and fire/shake effect (naughty)
  - Pulse/glow for the Kulai logos

### JavaScript Changes
- **Kids data array** — built from filenames, shuffled at runtime:
  ```js
  const kids = [
    { name: "Annika", photo: "annika.png", categoryPhoto: "annika-naughty.jpg", type: "naughty" },
    { name: "Elias", photo: "elias.png", categoryPhoto: "elias-nice.jpg", type: "nice" },
    // ... etc
  ];
  ```
- **Scene manager** — controls which scene is active, handles transitions, auto-advance timers
- **Shuffle function** — Fisher-Yates to randomize kids order each time
- **Preload images** — load all kid images upfront to avoid flicker during transitions
- **Background music** — add a Merry Christmas song (audio element, autoplay with user gesture, mute toggle button)
- Remove old search functionality entirely

### Audio
- Add a Christmas background music file (need to source one — royalty-free)
- `<audio>` element with loop, play on first user interaction (browser autoplay policy)
- Mute/unmute toggle button (floating, always visible)

---

## File Changes Summary

| File | Action |
|------|--------|
| `index.html` | **Rewrite** — new scene-based layout, add audio element |
| `public/styles.css` | **Rewrite** — red theme, scene styles, new animations, mobile-first |
| `public/script.js` | **Rewrite** — scene manager, shuffle, transitions, audio control |
| Old assets in `public/assets/` | Can be cleaned up (old images no longer needed) |

---

## Resolved Questions
1. **Music file:** Use a royalty-free Christmas song
2. **Auto-advance timing:** 4s intro, 2s ready, 4-5s per kid — confirmed
3. **Navigation:** Auto-advance with ability to tap/click right side to skip forward (don't wait for timer). Allow going back too.
4. **Additional kids:** Exclude names without image files (Yael, Kelsey, Adam, etc.)

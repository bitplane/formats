---
id: gnome-timed-wallpaper
name: "GNOME timed wallpaper"
also_known_as: ["GNOME slideshow wallpaper"]
kinds: ["animation"]
extensions: ["xml"]
mime_types: []
platforms: ["Linux", "Unix"]
developers: ["GNOME Project"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool; library"
status: researched
needs: ["date"]
---

# GNOME timed wallpaper

A list of pictures for a desktop background that changes with the time of day. It holds no pixels itself. The pictures are separate files, and the list says how long each one stays and how slowly it fades into the next.

## How to recognise it

XML with `<background>` as its outer element, and `<starttime>`, `<static>` and `<transition>` in it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GNOME](https://github.com/GNOME/gnome-desktop/blob/6a16e56d21f43ef3b996c6c59745805f24612dbe/libgnome-desktop/gnome-bg-slide-show.c) | shows the background |
| [wallutils](https://github.com/xyproto/wallutils/blob/3aa1716cc483790e3e2658ed3fac35034090522a/pkg/simpletimed/stw-1.0.0.md) | its tool `xml2stw` converts the list to [Simple Timed Wallpaper](../s/simple-timed-wallpaper.md) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [gnome-desktop: `gnome-bg-slide-show.c`](https://github.com/GNOME/gnome-desktop/blob/6a16e56d21f43ef3b996c6c59745805f24612dbe/libgnome-desktop/gnome-bg-slide-show.c), source of the reader
- [Opensource.com: Create your own wallpaper slideshow](https://opensource.com/article/17/12/create-your-own-wallpaper-slideshow-gnome)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Simple Timed Wallpaper](../s/simple-timed-wallpaper.md): a shorter form of the same thing

## Technical specification

From GNOME's reader.

| Element | Inside | Meaning |
|---|---|---|
| `starttime` | `year`, `month`, `day`, `hour`, `minute`, `second` | start of the first round, in local time. Months count from 1 |
| `static` | `duration`, `file` | one picture that stays |
| `transition` | `duration`, `from`, `to` | the first picture fades into the second |

`duration` is in seconds and may have a decimal point. The steps follow each other in the order of the file. After the last one the list starts again. So a list for one day has 86,400 seconds in all.

In place of a file name, `file`, `from` and `to` may hold several elements `<size width="…" height="…">`, each with a file name. GNOME looks first among those at least as large as the screen. It takes the one whose shape fits best, and among equal shapes the one with the nearest width.

Lists often have `<transition type="overlay">`. The reader ignores `type`.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gnome-desktop: `gnome-bg-slide-show.c`](https://github.com/GNOME/gnome-desktop/blob/6a16e56d21f43ef3b996c6c59745805f24612dbe/libgnome-desktop/gnome-bg-slide-show.c)
- `type="overlay"`: [examples in the specification of Simple Timed Wallpaper](https://github.com/xyproto/wallutils/blob/3aa1716cc483790e3e2658ed3fac35034090522a/pkg/simpletimed/stw-1.0.0.md)
- [Opensource.com: Create your own wallpaper slideshow](https://opensource.com/article/17/12/create-your-own-wallpaper-slideshow-gnome)

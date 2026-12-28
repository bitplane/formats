---
id: gkrellm-theme
name: "GKrellM theme"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["Linux", "Unix"]
developers: ["Bill Wilson", "Stefan Gehn"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# GKrellM theme

The look of GKrellM, a stack of small system monitors for the X desktop. A theme is a folder of pictures with fixed names and an optional text file, `gkrellmrc`.

## How to recognise it

A folder that holds pictures such as `bg_chart.png`, `bg_panel.png`, `frame_top.png` and `krell_panel.png`, usually with a file `gkrellmrc`. There is no packed form of its own.

## Versions and variants

- The pictures may be PNG, JPEG or XPM.
- `decal_button` is new in version 2.0.0 of the program. Versions 1.x don't use it. Versions 2.1.0 and 1.3.0 added spacers, caps and overlaps.
- Since 2.2.0 the program no longer takes fonts from the theme.
- A line `theme_alternatives = N` offers N further looks in the same folder. For look 2 the program also reads `gkrellmrc_2`, and it takes `bg_meter_2.png` instead of `bg_meter.png` where that exists.

## What opens it

| Program | What it does |
|---|---|
| GKrellM | reads the folder |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GKrellM Themes Reference](https://github.com/pete4abw/gkrellm/blob/daaa09fc20140bb1dc57773925fd7c808c09edda/Themes.html), the makers' manual, in a copy of the source
- [Changelog of the themes](https://github.com/pete4abw/gkrellm/blob/daaa09fc20140bb1dc57773925fd7c808c09edda/Changelog-themes.html)

## Samples

- [Dracula theme](https://github.com/dracula/gkrellm/blob/7fa39ac9cf145cd62d5caa8c5286a07af0de4a58/gkrellmrc), text file and PNG pictures

## Original software

GKrellM, a free program for Linux and other Unix systems.

## Related formats

- [PNG](../p/png.md), [XPM](../x/xpm.md) and [JPEG](../j/jpeg.md), the forms of the pictures
- [SuperKaramba theme](../s/superkaramba-theme.md), another desktop monitor

## Technical specification

### Pictures in the main folder

| Name | Shows |
|---|---|
| `frame_top`, `frame_bottom`, `frame_left`, `frame_right` | the frame around the stack |
| `bg_chart` | background of a curve |
| `bg_grid`, `bg_separator` | lines across a curve |
| `bg_panel` | background of the bar under a curve |
| `bg_meter` | background of a monitor without a curve |
| `krell_panel`, `krell_meter`, `krell_slider` | the small pointer that moves across a bar |
| `button_panel_in`, `button_panel_out`, `button_meter_in`, `button_meter_out`, `decal_button` | buttons |
| `decal_misc`, `decal_alarm`, `decal_warn` | small signs and warnings |
| `data_in`, `data_in_grid`, `data_out`, `data_out_grid` | optional: the pattern with which curves are drawn |
| `spacer_top`, `spacer_bottom` and forms ending in `_chart` or `_meter` | optional: space between monitors |
| `cap_top_left_chart` and seven others | optional: pieces on the frame beside a monitor |

A folder named after one monitor, such as `cpu`, `net`, `mail`, `mem` or `clock`, can hold other versions of the backgrounds and of the pointer for this monitor alone. There the pointer is called `krell`.

### Several pictures in one

A pointer or a sign can have several states. They stand one below the other in the same picture. The number of states is not in the picture: it is set in `gkrellmrc`, or it is the program's default.

| Picture | Default states |
|---|---|
| `krell_panel` | 4 |
| `krell_meter` | 1 |
| `krell_slider` | 7 |
| `decal_button` | 2: normal, pressed |
| `net/decal_net_leds` | 4: receive off, receive on, send off, send on |
| `timer/decal_timer_button` | 4: off, pressed, waiting, on |

With two states the pointer shows state 0 at the left end and state 1 elsewhere. With more it shows state 0 at the left end, the last one at the right end, and the others in between.

### Text file

`gkrellmrc` has lines of the form `name = value`, and lines for styles:

```
StylePanel *.border = 0,0,2,2
StyleMeter mem.label_position = 100
```

`StyleChart`, `StylePanel` and `StyleMeter` stand for the three kinds of area. A star means all monitors, a name only that one.

Four numbers for a border or a margin are in the order left, right, top, bottom. The border is the part of a picture that is not stretched when the picture is drawn larger. Colours are `#rrggbb` or the colour names of X. `krell_depth` is the number of states of a pointer. `krell_x_hot` is the column in the pointer picture that marks the value.

## Open questions and notes

- The manual was read in a copy of the source on GitHub, not on the makers' site.

## Sources

- Date: no source
- [Dracula theme: README](https://github.com/dracula/gkrellm/blob/7fa39ac9cf145cd62d5caa8c5286a07af0de4a58/README.md)
- [GKrellM Themes Reference](https://github.com/pete4abw/gkrellm/blob/daaa09fc20140bb1dc57773925fd7c808c09edda/Themes.html)
- [Changelog of the themes](https://github.com/pete4abw/gkrellm/blob/daaa09fc20140bb1dc57773925fd7c808c09edda/Changelog-themes.html)
- [Wikipedia: GKrellM](https://en.wikipedia.org/wiki/GKrellM): the makers

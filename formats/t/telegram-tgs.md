---
id: telegram-tgs
name: "Telegram animated sticker (TGS)"
also_known_as: []
kinds: ["vector", "animation"]
extensions: ["tgs"]
mime_types: []
platforms: []
developers: ["Telegram"]
first_released: "~2019"
date_basis: "estimate, with a sourced limit of >=2015"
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

# Telegram animated sticker (TGS)

TGS is the format of animated stickers in the message service Telegram. It is a [Lottie](../l/lottie.md) animation packed with gzip.

## How to recognise it

Extension `.tgs`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| rlottie (C++) | draws the Lottie animation inside; whether it unpacks the file itself was not checked |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Telegram: Stickers](https://core.telegram.org/stickers): the rules for such files

## Samples

None recorded yet.

## Original software

- Bodymovin-TG, a plug-in for Adobe After Effects; writes the format. Telegram's page above has a link

## Related formats

- [Lottie](../l/lottie.md): what is inside

## Technical specification

From Telegram's rules: a Lottie animation, 512 by 512 pixels. Telegram does not allow all the features of After Effects.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Lottie_(file_format)>
- <https://github.com/Samsung/rlottie>
- [Telegram: Stickers](https://core.telegram.org/stickers)

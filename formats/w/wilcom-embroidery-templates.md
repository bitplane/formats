---
id: wilcom-embroidery-templates
name: "Wilcom embroidery templates (EMT, AMT, JMT)"
also_known_as: ["EMT", "AMT", "AMT42", "JMT"]
kinds: ["vector"]
extensions: ["emt", "amt", "amt42", "jmt"]
mime_types: []
platforms: ["Windows"]
developers: ["Wilcom"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "reverse engineering"]
---

# Wilcom embroidery templates (EMT, AMT, JMT)

Templates of embroidery programs made by Wilcom: a file with the settings, and perhaps some objects, that a new design starts from. EmbroideryStudio also keeps its styles and its "program splits" in `.emt` files. The other endings belong to programs that Wilcom made for Bernina and Janome.

They are said to be the same as the program's design files with another ending: `.emt` like [`.emb`](../w/wilcom-emb-embroidery.md), `.amt` like [`.art`](../b/bernina-art-embroidery.md), `.jmt` like [`.jan`](../j/janome-jan-embroidery.md). We found nobody who shows it.

## How to recognise it

Only the endings are known.

## Versions and variants

| Ending | Program | EmbroideryStudio |
|---|---|---|
| `.emt` | Wilcom EmbroideryStudio | reads and writes |
| `.amt` | artista V4.0 (Bernina) | reads |
| `.amt42` | Explorations | reads |
| `.jmt` | Janome Embroidery Software | reads |

## What opens it

| Program | What it does |
|---|---|
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-6.htm) | see the table |
| [Wilcom Embroidery Web API](https://wilcom.com/web-api/developers/guide) | reads and writes `.emt` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wilcom: supported design files](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-6.htm): the table above
- [Wilcom: where files are kept](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Management/manage_assets/Asset_locations.htm): what `.emt` files are used for
- [Wilcom Embroidery Web API guide](https://wilcom.com/web-api/developers/guide)

One search found no layout and no open reader.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Wilcom ESA embroidery font](../w/wilcom-esa-embroidery-font.md): fonts and other parts for the same programs.

## Technical specification

No description of the layout was found.

## Open questions and notes

- Whether a template is a design file with another ending needs a look at real files.

## Sources

- Date: no source
- [Wilcom: supported design files](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-6.htm)
- [Wilcom: where files are kept](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Management/manage_assets/Asset_locations.htm)
- [Wilcom Embroidery Web API guide](https://wilcom.com/web-api/developers/guide)

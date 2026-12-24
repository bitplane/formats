---
id: wilcom-esa-embroidery-font
name: "Wilcom ESA embroidery font"
also_known_as: ["ESA"]
kinds: ["vector"]
extensions: ["esa"]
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

# Wilcom ESA embroidery font

A font for embroidery programs by Wilcom. The letters are kept as outlines that the program turns into stitches, so a font can be made larger and smaller. EmbroideryStudio uses the same ending for its files of motifs, borders, beads and carving stamps.

## How to recognise it

Only the ending is known.

## Versions and variants

| Kept in | Holds |
|---|---|
| `Fonts` | letters |
| `BEADS` | beads |
| `STAMPS` | carving stamps |
| other folders | borders, motifs |

Whether all of them have the same layout is not known.

## What opens it

| Program | What it does |
|---|---|
| [Wilcom EmbroideryStudio](https://wilcom.com/resources/blog/create-your-own-wilcom-esa-font-with-font-creator) | reads; its Font Creator makes them |
| Hatch (Wilcom) and version 5 of Janome's program | read them, says [Embroidery Legacy](https://help.embroiderylegacy.com/article/47-how-to-install-esa-fonts-hatch-wilcom-embroidery-software) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wilcom: making letters](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Lettering/lettering_custom/lettering_custom-11.htm) and [saving the font](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Lettering/lettering_custom/lettering_custom-12.htm): what is stored for a letter and a font
- [Wilcom: where files are kept](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Management/manage_assets/Asset_locations.htm): the other uses of the ending
- [Wilcom: ESA fonts with Font Creator](https://wilcom.com/resources/blog/create-your-own-wilcom-esa-font-with-font-creator)
- [Artapli: ESA files and font mapping](https://artapli.shop/blogs/embroidery-technical-reference/wilcom-esa-files-and-font-mapping): a shop's explanation

One search found no layout and no open reader.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Wilcom EMB](../w/wilcom-emb-embroidery.md): the design file of the same program.
- [Wilcom embroidery templates (EMT, AMT, JMT)](../w/wilcom-embroidery-templates.md): templates for the same program.
- [tarz-text embroidery font (TZF)](../t/tarz-text-embroidery-font.md), [Open Embroidery Format (OED, OEF)](../o/open-embroidery-format.md): embroidery fonts with a public layout.

## Technical specification

No description of the bytes was found. From Wilcom's help, a font holds:

- a name, a standard gap between letters as a percentage of the height, and the way letters are joined: as drawn, at the closest place, or at the bottom
- for each letter a name, which can be more than one character, a reference height, usually 20 to 40 mm, and two reference points that give the width and the line it stands on
- the letter's embroidery objects

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Wilcom: making letters](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Lettering/lettering_custom/lettering_custom-11.htm)
- [saving the font](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Lettering/lettering_custom/lettering_custom-12.htm)
- [Wilcom: where files are kept](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Management/manage_assets/Asset_locations.htm)
- [Wilcom: ESA fonts with Font Creator](https://wilcom.com/resources/blog/create-your-own-wilcom-esa-font-with-font-creator)
- [Artapli: ESA files and font mapping](https://artapli.shop/blogs/embroidery-technical-reference/wilcom-esa-files-and-font-mapping)

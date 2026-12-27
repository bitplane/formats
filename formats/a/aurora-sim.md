---
id: aurora-sim
name: "Aurora SIM"
also_known_as: ["SIM"]
kinds: ["raster"]
extensions: ["sim"]
mime_types: []
platforms: []
developers: ["Aurora Systems"]
first_released: "<=1997"
date_basis: "sourced limit: the Liberty manual of October 1997 lists it, [Chyron](https://archive.org/details/manualzilla-id-5828918)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "samples", "original software", "reverse engineering"]
---

# Aurora SIM

A picture from the paint and animation machines of Aurora Systems, a firm for television graphics. Chyron bought the firm in December 1988.

## How to recognise it

By the ending `.sim`, which many other programs use too. No mark at the start is known.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Liberty (Chyron; Windows, IRIX) | reads and writes `.sim` files with 8 bits each for red, green, blue and alpha, says its [manual](https://archive.org/details/manualzilla-id-5828918) |
| XnView (closed) | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description of the bytes was found.

- [Liberty Artist's Manual](https://archive.org/details/manualzilla-id-5828918), Chyron, October 1997, pages 4-171 and 4-173: the program names the format "AU sim"

## Samples

None recorded yet.

## Original software

No copy was found. The programs ran on the machines that Aurora Systems sold. In April 1988 these were the AU/280, the AU/220 and a third one, for $15,000 to $125,000 ([Broadcasting, 25 April 1988](https://archive.org/details/bc-1988-04-25)).

## Related formats

- [Liberty IM](../l/liberty-im.md): the picture file of the Chyron program that reads and writes `.sim`

## Technical specification

Not known.

## Open questions and notes

- That the format belongs to Aurora Systems is put together from three things: XnView calls it "Aurora", Chyron's program "AU sim", and Chyron had bought Aurora Systems.
- The manual lists a second format, "Aurora 280", also with 8 bits per colour and alpha. How the two differ is not known.
- FileInfo describes `.sim` only as an obsolete picture format of an unknown maker.
- Searched TrID's definitions, PNGCrushCS and the web by name and extension.

## Sources

- Date: [Liberty Artist's Manual](https://archive.org/details/manualzilla-id-5828918), October 1997
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 51
- [FileInfo: .sim](https://fileinfo.com/extension/sim)
- [Broadcasting, 25 April 1988](https://archive.org/details/bc-1988-04-25): Aurora Systems and its machines
- [Chyron, annual report 1989](https://archive.org/details/micro_IA41159625_0719): the purchase of Aurora Systems

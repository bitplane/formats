---
id: wlm
name: "WLM"
also_known_as: ["CompW"]
kinds: ["raster"]
extensions: ["wlm"]
mime_types: []
platforms: ["Windows"]
developers: ["Paralelo Computação"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1998"
registry_ids:
  just_solve: "WLM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["compW"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "reverse engineering"]
---

# WLM

Pictures packed with wavelets, a way of packing with loss. They come from CompW, a set of programs by the Brazilian company Paralelo Computação.

## How to recognise it

Files start with `D3 23`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| CompW (Windows 95, also for web pages) | the original programs; made and showed the files |
| XnView | with a closed plug-in for Windows |
| Konvertor | named by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- CompW website
  - [2000 archive](https://web.archive.org/web/20000620182803/http://www.paralelo.com.br/main.htm)
  - [2003 archive](https://web.archive.org/web/20030403015026/http://www.paralelo.com.br/pt/solucoes/tecnologia/compw/index.htm) (in Portuguese)

## Samples

- [dexvert samples: compW](https://sembiance.com/fileFormatSamples/image/compW/)
- The maker's own examples in the web archive: [aguia.wlm](https://web.archive.org/web/20040111182551/http://www.paralelo.com.br/compw/aguia.wlm) (13 kB), [nave.wlm](https://web.archive.org/web/20040114072008/http://www.paralelo.com.br/compw/nave.wlm) (70 kB) and [tenis.wlm](https://web.archive.org/web/20040114081004/http://www.paralelo.com.br/compw/tenis.wlm) (18 kB)

## Original software

- [CompW10.exe](https://web.archive.org/web/20030404161002/http://www.paralelo.com.br/arquivos/CompW10.exe) (863 kB): the CompW package for Windows 95, from the maker's page of April 2003. The page says that CompW has a program that writes `.wlm` files, an applet in Java and an ActiveX control for web pages, and C++ source code for reading and writing the files
- [wlmview.cab](https://web.archive.org/web/20031110135454/http://www.paralelo.com.br/compw/wlmview.cab) (8 kB): the ActiveX control for web pages, copy of November 2003
- [CompW_OLE.doc](https://web.archive.org/web/20030727215121/http://www.paralelo.com.br/compw/CompW_OLE.doc) (37 kB): the maker's example of a Word file with a `.wlm` picture in it

None of them was opened for this page.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- The CompW page of 2003 said that the package had C++ source code for reading and writing WLM files. The package is under Original software. Whether the source code is in it was not checked.
- A copyright line in XnView's plug-in is said to have the year 1998, so the format is probably at least that old.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- <http://fileformats.archiveteam.org/wiki/WLM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WLM), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 94
- [dexvert: `src/format/image/compW.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/compW.js)
- <https://xnview.com/wiki/index.php/XnView_User_Guide>
- [CompW website (archived 2003)](https://web.archive.org/web/20030403015026/http://www.paralelo.com.br/pt/solucoes/tecnologia/compw/index.htm), in Portuguese

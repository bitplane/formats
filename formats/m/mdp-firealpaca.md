---
id: mdp-firealpaca
name: "MDP (FireAlpaca)"
also_known_as: []
kinds: ["raster"]
extensions: ["mdp"]
mime_types: []
platforms: []
developers: []
first_released: "~2011"
date_basis: "sourced"
registry_ids:
  just_solve: "MDP (FireAlpaca)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification", "samples"]
---

# MDP (FireAlpaca)

The following computer art drawing programs share a common file format with the extension ".mdp":
- FireAlpaca, released ca. 2011 (source: <https://web.archive.org/web/20111119195016/http://firealpaca.com/)>
- CloudAlpaca, released in 2014 (source: <https://medibangpaint.com/en/news/2014/11/ca/)> and renamed in 2015 (source: <https://web.archive.org/web/20150621014809/http://medibangpaint.com/en)> to Medibang Paint Pro
- Jump Paint, a version of Medibang Paint Pro that seems to be branded for something called "Jump"
- Possibly several (source: <https://medibangpaint.com/en/ipad/)> (source: <https://medibangpaint.com/en/iphone/)> (source: <https://medibangpaint.com/en/android/)> programs for "mobile" operating systems that are just called "Medibang Paint", although it appears that at least one was called Medibang Paint Mini at some point (source: <https://medibang.com/press/99)>
- Possibly Manganame, an [iOS](https://fileformats.archiveteam.org/wiki/iOS) drawing program presented as a spinoff of Medibang Paint Pro (source: <https://medibangpaint.com/en/manganame/)>

FireAlpaca, Medibang Paint Pro, and Jump Paint, at least, all save to this format, which has the extension ".mdp". It is not clear what, if anything, this stands for.

## How to recognise it

.mdp files start with ASCII `mdipack`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| gimp-file-mdp-plugin and mdp2ora (open source) | decodes the picture: mdp2ora is archived and unfinished; includes a Kaitai Struct file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [FireAlpaca](https://firealpaca.com/)
  - [PGN Inc.](https://pgn.co.jp/) (Japanese)
- [Medibang Paint](https://medibangpaint.com/en/)
- [Firealpaca autosave turned off and now it's crashing nonstop?!](https://muut.com/i/everythingfirealpaca/general:firealpaca-autosave-turned)
- [Some unofficial documentation on the format](https://web.archive.org/web/20211228023818/<https://um6ra1.blog.fc2.com/blog-entry-28.html)> (Japanese)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Development

It is not clear what the exact relationship between FireAlpaca and Medibang (and its offshoots) is. PGN, which develops FireAlpaca (as well as [OpenCanvas](https://fileformats.archiveteam.org/wiki/OpenCanvas), which is otherwise unrelated), does not have an office address, nor apparently anything else, in common with Medibang (the organization) (source: <http://www.portalgraphics.net/en/info/company.html)> (source: <https://medibang.com/about/company)>, except for that they are both Japanese companies based in the Tokyo area. CloudAlpaca was described somewhat ambiguously as "retaining the same features" as FireAlpaca in its initial press release, but, other than that, the only reference to one from the website of the other is a brief mention of the common file format on the Medibang Paint Pro site (source: <https://medibangpaint.com/en/faq/2375/)>. Medibang Paint Pro does seem to be a modified version of FireAlpaca, which is closed-source, suggesting that there is some sort of relationship between the two organizations; an unofficial source claims that FireAlpaca is still used as the upstream of Medibang Paint Pro (source: <https://fpacatuto.tumblr.com/post/155175573767/whats-the-difference-between-medibang-and)>.

### Examples

- [yohaku_370x320.mdp](https://firealpaca.com/images/tips/lectures/yohaku_370x320.mdp)

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MDP_(FireAlpaca)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MDP_(FireAlpaca)), CC0
- <https://github.com/weeb-poly/gimp-file-mdp-plugin>

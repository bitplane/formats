---
id: cdview-encrypted-image
name: "CDView encrypted image"
also_known_as: []
kinds: ["raster"]
extensions: ["jpg"]
mime_types: []
platforms: ["Windows"]
developers: ["E.S.I."]
first_released: "2001"
date_basis: "sourced"
registry_ids:
  just_solve: "CDView encrypted image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["cdViewEncryptedJPG"]
opened_by: "open tool"
status: researched
needs: []
---

# CDView encrypted image

CDView encrypted image refers to an encrypted image file format that was used on some adult-content French-language CDROMs and DVDs.

It is apparently associated with CDView, a specialized viewer for 32-bit Windows, credited to "E.S.I.". The known version of CDView is named "CDView 2001", though it sometimes accidentally(?) calls itself "CDView 98".

## How to recognise it

Encrypted JPEG files start with bytes `5a 7d 5a`. It's possible to be more precise, but the JPEG files used for this are fairly diverse, so it would take some effort.

Encrypted GIF files start with bytes `e2 ec e3 9d 92 c4` (=GIF87a) or `e2 ec e3 9d 9c c4` (=GIF89a).

Names other tools give it: `CDView Encrypted JPG`, `CDView encrypted JPEG bitmap`.

## Versions and variants

There are no versions.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: unlocks the JPEG inside |
| CDView2001 (run by dexvert, win7) | original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

CDView might require some sort of passcode to make it work.

## Documentation

- [deark: `jpeg.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/jpeg.c), module `cdview_enc`

## Samples

- [dexvert samples: cdViewEncryptedJPG](https://sembiance.com/fileFormatSamples/image/cdViewEncryptedJPG/)
- <https://discmaster.textfiles.com/browse/34243/samuko.iso/pc/SAMUKO/IDCODE/MANGA202> - Some JPEG, some GIF (the site refuses automated readers; not checked)

## Original software

- [this directory](https://discmaster.textfiles.com/browse/7329/PCCREATION3.iso/Pc_creation/idcode) on DiscMaster, from the ArchiveTeam wiki; not checked

## Related formats

- [JPEG](../j/jpeg.md) and [GIF](../g/gif.md): what is inside

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

An encrypted file decrypts to a standard [JPEG](../j/jpeg.md), or rarely [GIF](../g/gif.md), file. Other formats might also be supported, but have not been observed. The known GIF files have the misleading extension .jpg.

Essentially, to decrypt or encrypt a file, [xor](https://fileformats.archiveteam.org/wiki/Exclusive_Or) every byte with 0xa5. But there is an apparent bug where the last byte of the file doesn't always get encrypted, particularly if the file size equals 3 (mod 4).

## Open questions and notes

- The original files hold adult content. The links to DiscMaster are from the wiki; that site refuses automated readers, so they were not opened.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/CDView_encrypted_image>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CDView_encrypted_image), CC0
- [deark: `modules/jpeg.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/jpeg.c)
- [dexvert: `src/format/image/cdViewEncryptedJPG.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/cdViewEncryptedJPG.js)

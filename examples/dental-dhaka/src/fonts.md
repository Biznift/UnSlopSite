Fonts (all SIL Open Font License, self-hosted):
- Schibsted Grotesk (display), latin subset from Google Fonts.
- Figtree (body), latin subset.
- Anek Bangla, instanced at weight 500 and subset to the Bangla characters used on the site (re-run the subset after
  editing Bangla text: fonttools varLib.instancer + pyftsubset --text-file, see build notes in DESIGN.md).
- anek-taka.woff2: only the ৳ sign, so English pages show taka without loading the Bangla font.

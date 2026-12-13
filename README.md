# Cosmodome

**Author** — Takayuki R. Saitoh

Explore supernovae in a rotating glass globe. Right ascension and declination set the direction. The radius is the scale factor **a = 1/(1+z)**, so high-redshift sources lie toward the center. This is a visualization of cosmic epochs, not a distance map.

[日本語の公開手順](PUBLISH-ja.md) · [Data sources and acknowledgements](docs/sources.html) · [Data policy](DATA.md)

## Explore

Drag to rotate, pinch or scroll to zoom and select a point to compare observations. A white ring flags multiple color bins or surveys. Switch between Japanese and English, enter full screen or browse the JWST list. Diamond and triangle markers distinguish spectroscopic and photometric redshifts. Neither symbol confirms the transient type.

## Run locally

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` and open http://127.0.0.1:8000/. No build, API key or database is required. Use HTTPS in production for Web Crypto.

## Deploy

For GitHub Pages use Settings → Pages → Deploy from a branch → main → /docs → Save. For another HTTPS host, serve the contents of docs/ together, including LICENSE.txt. Relative URLs support a subdirectory. Permit browser connections to https://raw.githubusercontent.com. The HTML uses inline scripts and styles. Test the host's content security policy before publication.

## Verify

With Node.js 22 or newer run `node tests/verify.cjs` for a live check or `node tests/verify.cjs /path/to/Pantheon+SH0ES.dat` for an offline check. The script checks the SHA-256 digest, grouping, observation counts, JWST sample and rejection of modified files. Keep local data files outside this repository.

## Credit

Use CITATION.cff to cite the software. Cite the original papers for scientific use. Read the bilingual Sources & Credits page in the running application for the 15 references, selection criteria and limitations. The original code is MIT licensed. Observational data are outside that grant. This independent project is unaffiliated with the surveys.

## Releases

The live [Cosmodome site](https://tsaitoh.github.io/Cosmodome/) is served from `main/docs`. For versioned downloads, check [GitHub Releases](https://github.com/tsaitoh/Cosmodome/releases). Release archives belong with their matching tags. The working tree excludes generated ZIPs and Pantheon+ data files. See [maintenance instructions](PUBLISH-ja.md).

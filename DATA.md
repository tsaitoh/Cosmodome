# Data and licensing

The MIT license covers original software and original documentation. No license for third-party scientific data, papers or catalogs is granted by this project.

## Pantheon+ and SH0ES

The browser requests [the upstream distance table](https://github.com/PantheonPlusSH0ES/DataRelease/tree/82af1443540fa9e046c317545c9b93cbbad573f8/Pantheon%2B_Data/4_DISTANCES_AND_COVAR) from GitHub at runtime. No raw or processed Pantheon+ table is included. GitHub receives ordinary network information such as the visitor's IP address. Local file recovery verifies the same digest and performs no upload. The app saves the language preference locally.

SHA-256: 1cb0fc379ef066afdc2ffd1857681cc478024570d8a3eba284fb645775198cf8

The table contains 1,701 rows grouped by matching RA, DEC and zHD into 1,533 provisional groups. The published count of 1,550 differs. Do not interpret the visualization as a revised catalog. Use the original covariance matrices for analysis. The Zenodo license statement described in docs/sources.html has not been independently established as authorization to redistribute this table.

## JWST

docs/jwst.js contains 39 selected literature entries with candidates, including 36 JADES entries, SN Eos, BEACON 4770 and SN 2023aeaf. The paper field is the primary arXiv identifier. docs/sources.html lists additional coordinate and classification sources. These selected values are not part of the MIT grant. Review applicable terms before publishing. This is not a complete or statistically uniform sample.

## Updates

When changing the upstream table, verify the source and its terms first. Update the revision and checksum in docs/pantheon.js, both source pages, this notice and the tests together. Check counts and discrepancies against the new release.

When changing data or scripts, bump the same `?v=` value for pantheon.js, jwst.js and app.js together in docs/index.html to keep browser caches consistent.

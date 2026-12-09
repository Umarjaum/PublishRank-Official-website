# PublishRank 2.27.1 — release report

## Release change

When “Hide the WordPress version” is enabled, WordPress core CSS and JavaScript URLs retain an opaque, non-revealing cache token that changes with each core release. This fixes stale cached toolbar CSS and doubled icons after a core update.

The supplied release details describe a targeted reproduction on WordPress 7.2. That reproduction concerns this fix only; it is not general compatibility testing through WordPress 7.2.

## Package metadata

The supplied package declares WordPress 6.3 or later and PHP 7.4 or later. It lists testing up to WordPress 7.1.

## Package verification performed for this website update

The website download asset is the locally built `PublishRank-v2.27.1.zip` supplied for this release. Its SHA-256 is `53e788941413d7dc3b64ce4e1d3821e60dfbf815e89705c13f9e5ad83f2bf0db`.

The archive contains 385 files. ZIP integrity validation completed without errors. A byte-level comparison against the preserved `PublishRank-2.27.0.zip` found five changed files, with no paths added or removed:

- `publishrank/UPGRADE-STATUS.md`
- `publishrank/changelog.txt`
- `publishrank/publishrank.php`
- `publishrank/readme.txt`
- `publishrank/src/AccessShield/Hardening.php`

## Website validation

The PublishRank official-site test suite passed: 8 files and 98 tests. ESLint reported zero errors and 6 Fast Refresh warnings. The production build completed successfully.

No WordPress/PHP runtime, database, browser, or site-compatibility tests were run as part of this website update. The WordPress 7.2 reproduction is release information supplied with the package, not a test performed here. The 2.27.0 archive, report, and screenshots remain available as historical release evidence.

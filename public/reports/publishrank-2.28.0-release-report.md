# PublishRank 2.28.0 — release report

PublishRank 2.28.0 shortens the WordPress admin menu and block-editor SEO panel, adds one-save Minor edit for typo fixes on published posts, and corrects the read-only state for users who lack Edit SEO permission.

## Release changes

The admin sidebar keeps the main PublishRank screens visible and groups other screens under a folded “More tools” section. No screen was removed, and direct links remain available. The block-editor SEO panel fits six tabs on one row and uses a compact score summary.

Minor edit is available in the block editor and Classic Editor for published content. It preserves the last real modified date for one save. It never changes the publication date, is skipped when the headline, date or status changes, and records each use on the post. The feature can be disabled with the `publishrank_minor_edit_enabled` filter.

The block-editor panel now shows SEO fields as read-only and explains the Edit SEO permission to users who cannot edit those fields. The server-side permission check remains in place.

## Package metadata

The package requires WordPress 6.3 or later and PHP 7.4 or later. Its readme lists WordPress 7.1 as tested up to. The supplied release-status note reports a sandbox run on WordPress 7.2, PHP 8.4 and SQLite. That targeted environment does not change the package’s tested-up-to metadata.

## Package verification

The final release archive is `PublishRank-v2.28.0.zip`. It is 2,716,032 bytes and has SHA-256 `643a6f0161456bfa60242e7fb58ba37a0ba2969283a803012a6b9e2f7e85917b`. ZIP integrity validation passed. Its 387 entries and file paths match the supplied archive.

A byte-level comparison with the supplied archive found two metadata-copy adjustments: `publishrank/publishrank.php` retains the approved WordPress SEO description, and `publishrank/readme.txt` carries forward the approved search-focused directory copy and FAQs while adding 2.28.0 release details. The other 385 files are unchanged from the supplied ZIP. Compared with 2.27.1, the release adds `assets/js/minor-edit.js` and `src/Newsroom/MinorEdit.php`, changes 12 existing files and removes none.

All 281 PHP files in the source checkout passed PHP syntax checks with PHP 8.3.6. This is a syntax check, not a WordPress runtime test.

## Test record and limits

The supplied `UPGRADE-STATUS.md` reports 346 integration checks on sandbox WordPress 7.2, PHP 8.4 and SQLite, plus browser checks as administrator, author and contributor. It also reports one Minor edit save through the Classic Editor. These results are recorded as supplied; they were not independently repeated during package preparation because WP-CLI is not installed in this environment.

The supplied status note says PHP 7.4, MySQL/MariaDB and the owner’s live site were not verified. The package’s “Tested up to” value remains WordPress 7.1.

## Website validation

The PublishRank website suite passed 98 tests across 8 files. The UmarJaum suite passed 9 tests across 4 files. Both sites passed lint with zero errors and completed production builds. Lint reported 6 Fast Refresh warnings for PublishRank and 7 for UmarJaum.

## Release links

The plugin is available from the [WordPress.org directory](https://wordpress.org/plugins/publishrank/), the [GitHub 2.28.0 release](https://github.com/Umarjaum/PublishRank/releases/tag/v2.28.0), and the [PublishRank download page](https://publishrankseo.vercel.app/download). The [full changelog](https://publishrankseo.vercel.app/changelog#v2-28-0) retains earlier release history.

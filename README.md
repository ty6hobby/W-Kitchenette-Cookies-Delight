# W Kitchenette Website

This repository contains the W Kitchenette static website and its project documentation. The website is a one-page site with business context, social links, a menu framework, and news section.

## Project Context

- Instagram: https://www.instagram.com/w_kitchenette/
- Facebook: https://www.facebook.com/WKitchenettebakery/

Public Instagram and Facebook profile details were reviewed on 2026-10-08. The site uses embeds of public Instagram posts and the Facebook-listed WhatsApp number. The profiles identify a Penang royal-icing cookie artist offering classes/workshops and show baby milestone cookie designs. No prices, opening hours, or street address were found, so those are not stated on the site.

## Repository Setup

- Default branch: `main`
- `docs/` contains the public-site files. Configure GitHub Pages to publish from the `main` branch's `/docs` folder.
- `archive/prototypes/` keeps the older multi-page prototypes for reference; they are not part of the published site.
- Text files use LF line endings; image files are treated as binary.
- Do not commit credentials, private customer information, or unapproved brand assets.

## Updating the Gallery

The gallery embeds a fixed list of Instagram posts; it does not pull new posts automatically. To feature a new post, edit the `POSTS` array at the top of `docs/script.js`:

1. Open the post on Instagram and copy the code after `/p/` in its URL (e.g. `DeLzx5ygZfS`).
2. Add a new line at the top of `POSTS` with that `id`, the post `date` (YYYY-MM-DD), and a short `title`.
3. Remove the last line so the list stays at nine posts, then commit and push.

Each embed loads the live photo and like count from Instagram; if a post is deleted there, its frame will go blank and should be swapped out.

See [LICENSE](LICENSE) for the repository's usage terms.

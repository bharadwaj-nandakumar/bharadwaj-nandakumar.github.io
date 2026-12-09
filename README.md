# Bharadwaj Nandakumar — Research Portfolio

A publication-first academic portfolio built for **GitHub Pages**. The site is intentionally lightweight: no JavaScript framework, no database, and no paid hosting dependency. GitHub Pages builds it with Jekyll.

## What is included

- Publication-focused home page with research themes, selected papers, current direction, methods, and career trajectory.
- A filterable **Research** page containing all peer-reviewed papers and current preprints represented in the supplied CV.
- A dedicated page for every paper with a brief overview, representative figure, role, methods, DOI, citation, and keywords.
- An **About** page based on the supplied CV.
- A blog-ready **Notes** section using standard Jekyll `_posts`.
- Responsive navigation, mobile layouts, accessible alt text, lightweight SVG graphics, and no external font dependency.
- A downloadable CV at `assets/docs/Bharadwaj_Nandakumar_CV.pdf`.

## Deploy on GitHub Pages

### Option A — personal site

1. Create a repository named `YOUR_GITHUB_USERNAME.github.io`.
2. Copy the contents of this folder into the repository root.
3. Commit and push to `main`.
4. In **GitHub → Settings → Pages**, choose **Deploy from a branch**, `main`, `/ (root)`.
5. Leave `url` and `baseurl` in `_config.yml` blank until you know your final GitHub username, then optionally set:

```yaml
url: "https://YOUR_GITHUB_USERNAME.github.io"
baseurl: ""
```

### Option B — project repository

If the repository will be something like `YOUR_GITHUB_USERNAME/research-portfolio`, use:

```yaml
url: "https://YOUR_GITHUB_USERNAME.github.io"
baseurl: "/research-portfolio"
```

The templates use Jekyll's `relative_url` filter so assets and internal links will respect the base URL.

## Add a new publication

1. Add the figure or graphical abstract to `assets/figures/`.
2. Duplicate any file in `_publications/`.
3. Update the YAML front matter: title, date, venue, role, DOI, figure, tags, and summaries.
4. Write three short sections in Markdown: **The question**, **What we found**, and **Why it matters**.
5. Push to GitHub. The new paper will appear automatically on the Publications page.

To feature it on the home page, add:

```yaml
featured: true
featured_order: 1
```

## Add a blog post

An unpublished example lives at `_drafts/example-research-note.md`.

To publish a post, move/copy it to `_posts/` and rename it in this format:

```text
2027-01-15-title-of-post.md
```

Required front matter:

```yaml
---
title: "Post title"
description: "A one-sentence description."
---
```

GitHub Pages will add the post to `/blog/` automatically.

## Recommended edits before launch

- Add your GitHub, Google Scholar, ORCID, or LinkedIn links once you decide which public profiles you want to use. They were not guessed or auto-linked.
- Consider adding a professional headshot later; the current hero deliberately works without one.
- Update the current-role text whenever your appointment changes.
- If you want analytics, add a privacy-respecting analytics snippet to `_layouts/default.html`.
- Add a `CNAME` file if you connect a custom domain.

## Publication-figure rights

The website code is MIT-licensed, but **publication figures are not**. Figure assets retain their original publisher/author licenses and terms. Some supplied papers are open access; others may have publisher-specific reuse rules. Before a public launch, confirm that each figure can be displayed on an author portfolio, or replace it with an original visual summary / graphical abstract you have permission to share.

The conductive-ring preprint currently uses an original portfolio visual summary rather than a reproduced manuscript figure. The eye-behavior preprint loads Figure 2 from the public PMC copy when available and falls back to an original summary graphic.

A paper-by-paper provenance/reuse checklist is included in [`FIGURE_SOURCES.md`](FIGURE_SOURCES.md).

## Local development

GitHub Pages handles the Jekyll build automatically. For a local Jekyll preview:

```bash
bundle install
bundle exec jekyll serve
```

Then open `http://localhost:4000`.

## v3 additions

This package includes the approved simplified academic design plus a dedicated Dissertation page.

- Homepage: minimal academic introduction with headshot and profile links
- Publications: figure carousel + searchable/filterable archive
- Dissertation: flagship PhD project page with a link to the complete dissertation at UC Davis and related publications
- About: professional biography and expertise
- Writing: blog-ready structure
- Google Scholar and LinkedIn links are configured in `_config.yml`

The complete dissertation is linked from the official [UC Davis repository](https://escholarship.org/uc/item/8gz994t2). The previous bundled preview is not needed.


## Media and academic journey

- Add talks and episodes to `media.html` (the route is `/media/`). For an audio player, use a publisher-hosted HTTPS audio URL from the episode feed and keep a working episode link as a fallback. The Spotify link points to the series; Apple Podcasts and the publisher links open the individual episodes.
- The academic timeline is at the bottom of `about.html`. These institutional marks identify education and appointments and do not imply endorsement. See the image sources below. They are not part of the site's code license; follow institution brand requirements before public use.
- This build contains the phone-free CV. If replacing an older public build, clean the Git history separately before making the repository public again.

### Institution image sources

- Amrita Vishwa Vidyapeetham: [official brand page](https://www.amrita.edu/branding/)
- Drexel University: dragon artwork from the [official university website](https://drexel.edu/)
- UC Davis: [official university wordmark](https://www.ucdavis.edu/sites/default/files/uc-davis-extended-logo.svg)
- University of Minnesota: [official wordmark source](https://asr.umn.edu/asr-units-and-teams/one-stop-student-services); the [university restricts use of its marks](https://umarcomm.umn.edu/resources/logo-download)
- University of Miami: [official university logo](https://cdn.miami.edu/_assets-common/images/system/um-print-logo.png)

## ToolboxMaps

The `/toolboxmaps/` page connects four method families to selected studies. To add a branch, copy a branch in `toolboxmaps.html` and link it to a published portfolio entry. Keep the method description separate from the study example so the link does not imply every listed technique was used in that paper. About now contains the research overview and academic timeline; presentations are on `/media/`.

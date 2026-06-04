# Research Transcript Archive

Static transcript archive for public research podcast episodes.

This folder is ready for GitHub Pages free hosting from a public repository.

## Add A Transcript

1. Copy `transcripts/example-episode.html`.
2. Rename it with a search-friendly slug, such as `guest-name-research-topic.html`.
3. Update the title, description, summary, details, source links, and transcript text.
4. Add a link to the new page in `index.html`.

## Convert SRT To HTML Paragraphs

```bash
node tools/srt-to-html.js episode.srt > transcript-fragment.html
```

Then paste the generated paragraphs into the transcript section of the episode page.

## Free Publishing Targets

- WordPress.com Free: public transcript posts, no paid plan required.
- Substack: free public posts, do not enable paid subscriptions.
- GitHub Pages: public static site hosting, no paid plan required.

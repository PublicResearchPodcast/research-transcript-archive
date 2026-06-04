# Free Transcript Publishing Setup Checklist

Use only permanent free options. Do not start trials. Do not enter payment information.

## WordPress.com Free

Official free plan page: https://wordpress.com/free/

1. Create or log into a WordPress.com account.
2. Choose the free site address ending in `wordpress.com`.
3. Skip domain purchase prompts.
4. Skip paid plan prompts.
5. Create a category named `Transcripts`.
6. Publish one post per episode.
7. Use this structure:
   - Episode title
   - Short summary
   - Guest and topic keywords
   - Listen link
   - Source links
   - Full cleaned transcript

## Substack

Official pricing page: https://support.substack.com/hc/en-us/articles/360037607131-How-much-does-Substack-cost

1. Create or log into a Substack account.
2. Create a publication for the podcast.
3. Keep publishing free.
4. Do not enable paid subscriptions.
5. Do not connect a custom domain.
6. Publish one free post per episode transcript.

## GitHub Pages

Official GitHub Pages docs: https://docs.github.com/en/pages

1. Create or log into a GitHub account.
2. Create a public repository named `research-transcript-archive`.
3. Upload this folder's files.
4. Open repository settings.
5. Go to Pages.
6. Set source to the main branch and root folder.
7. Use the free `github.io` URL.
8. Do not use Codespaces, paid private Pages, paid custom domains, or paid add-ons.

## SRT Cleanup

Convert an SRT file into HTML transcript paragraphs:

```bash
node tools/srt-to-html.js path/to/episode.srt > transcript-fragment.html
```

Paste the generated paragraph lines into the transcript section of a new episode page.

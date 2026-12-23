# DarPaws blog — how to publish an article

1. Create a Markdown file in `fr/`, `en/` and/or `ar/`.
   The file name becomes the URL: `fr/vacciner-son-chat.md` → `/blog/vacciner-son-chat`,
   `en/vacciner-son-chat.md` → `/en/blog/vacciner-son-chat`.
   Use lowercase letters, numbers and dashes. Use the **same file name** in each language folder
   for the translations of one article (the language switch then links them together).
2. Start the file with this header (keep the quotes):

   ```
   ---
   title: "Le titre de l'article"
   seoTitle: "Titre court"   # optional, max 60 characters: the title Google shows when `title` is long
   description: "Une phrase pour Google et le partage sur WhatsApp/Facebook"
   date: 2026-11-05
   emoji: "🐱"          # big picture on the card and at the top of the article
   draft: false        # true = hidden until you are ready
   ---
   ```
3. Write the article in Markdown: `## Title`, `**bold**`, `- list`, `> tip`.
   Links to other articles end with a slash: `[text](/ar/blog/some-article/)`.
   Three related articles are added under each article automatically.
4. Commit and push to `main`. Render rebuilds the site and the article is online in ~1 minute
   (home page "Blog" section, the blog list, and the sitemap).

## Photo of an article

One photo per article, shared by the 3 languages:

1. Choose a free photo on pexels.com and crop it to 1600 x 900 (JPEG).
2. Name it `darpaws-blog-<slug>.jpg` and upload it to Cloudinary, folder `darpaws-blog`.
3. Add a line in `src/data/blogPhotos.ts`: Pexels number + short description in fr, en and ar.

Without a photo, the article shows its `emoji`.

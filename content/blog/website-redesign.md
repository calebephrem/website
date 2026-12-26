---
title: I Redesigned My Website, Here's Why
description: I recently redesigned my personal website, for several reasons...
banner: ../imgs/site-v1-banner.png
publishedAt: Dec 21, 2026
updatedAt: Dec 25, 2026
---

Comparing [the older version](https://v1.caleb.is-a.dev) of this website to the current one, we can see major differences in the design, layouts, and technologies used. And in today's post, we're going to see why I remade the website in the first place, what did and didn't change, and the benefits you and I get from the redesign.

# Why Redesign

First and foremost, the handwritten-like fonts gave the previous website the feel of a real student notebook:

![Previous Website Design](../imgs/site-v1.png)

I used [Caveat Brush](https://fonts.google.com/specimen/Caveat+Brush) and [Patrick Hand](https://fonts.google.com/specimen/Patrick+Hand) for the headings and body texts respectively, which, in my opinion, are the _perfect_ fonts for the website. However, they don't seem to provide comfort to the eyes when reading pages with long forms of text (like blogposts for example), as some of you guys have mentioned. And, other fonts don't look as good as the ones above for this specific website.

In addition to that, there are other tools/frameworks that I thought better suit this website. Frameworks that are faster, simpler, and provide <abbr title="Quality of Life">QOL</abbr> features out of the box. The frameworks are discussed in the next section.

Lastly, some parts of the code in the previous website were written by AI. But this one, It's written from top to bottom [by hand](/ai), which I'm happy about 😸

# What Changed

First is migration of the JavaScript framework used, from [Next.js](https://nextjs.org/) to [Astro](https://astro.build/). Astro is "The web framework for content-driven websites"[^1], supporting wide range of features out of the box for personal and/or blogging websites. I chose it over Next.js because it provides faster loading times, optimized images, Markdown parsing (supports fontmatter and schema validation with zod) and rendering, <abbr title="Really Simple Syndication">RSS</abbr>, and many other features that just work with very low effort from my end.

[^1]: Astro refers to itself as "The web framework for content-driven website" on their [landing page](https://astro.build/).

In addition, there's a major change in the user interface. I've changed it from a notebook-styled, playful and informal to a more professional, or at least, formal one. There's no custom emoji overuse, no skewed or clipped cards or anything. Colors changed, spacing changed, fonts changed, layouts changed, everything changed.

# What Didn't Change

The only unchanged thing that I can think of is the 88x31 button (web badge) row on the footer. That's it.

# Benefits of the Changes

- **Best core web vitals**: Lower <abbr title="Largest Contentful Paint">LCP</abbr> and <abbr title="Cumulative Layout Shift">CLS</abbr> measures.
- **Faster loading times**: Since Astro ships way less JavaScript by default, and optimizes & compresses images (down to 0.1 kilobytes each), the website now loads much faster than before.
- **Easier for your eyes**: No more handy fonts that are difficult to read.
- **And most importantly, no AI**: This website is now a place where you don't see anything from [AI](/ai). Just me, and maybe some friends' ideas/suggestions.

# Archive

I've archived the old site so you have access if you need anything, [here](https://v1.caleb.is-a.dev). You can also find the source code hosted under a [`v1` branch](/r/website/tree/v1) in the [same repo](/r/website).

I've also set up Cloudflare redirects for the blogposts, so if you attempt to open a blog post from the previous website in the current one, you're going to land on the post in the old website.

# Why Did I Delete the Previous Blogposts?

They're still there, in the old website. The reason why I didn't want to bring them here is because I used AI for rephrasing, spelling, and grammar checks in many of the blogposts in the previous website, which I'm not going to do here.

Blogging is just a way of sharing thoughts on the web anyways, and having AI touch it was… not a good idea at all. Though I'm not even good at writing in English (B1+ by the way, still not afraid to write), I think posts fully written by me is better than letting AI enhance it.

# Conclusion

In short, I remade this website with Astro (and TailwindCSS). Better speed, better fonts, and no AI usage in the new version of the website.

'til the next post, peace!

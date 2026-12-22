<?xml version="1.0" encoding="utf-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
	<xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>

  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title><xsl:value-of select="/rss/channel/title" /></title>
        <meta name="description" content="A hobbyist, independant, full-stack developer based in Ethiopia." />
        <meta name="author" content="Caleb Ephrem" />
        <link rel="icon" href="/icon.svg" />

        <style>
          :root {
            --bg-primary: #f7f7ff;
            --fg-primary: #2a2a2a;
            --fg-secondary: #505050;
            --accent: #2563ea;
            --border: #dddddd;

            --xs: 0.25rem;
            --sm: 0.75rem;
            --md: 1.5rem;
            --lg: 3rem;
            --br: 8px;
          }

          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            transition-duration: 200ms;
          }

          body {
            font-family: system-ui, -apple-system, sans-serif;
            color: var(--fg-primary);
            background-color: var(--bg-primary);
            max-width: 720px;
            margin-left: auto;
            margin-right: auto;
            display: flex;
            flex-direction: column;
            gap: var(--md);
            padding: var(--md);
            padding-bottom: var(--lg);
          }

          img {
            border-radius: var(--br);
          }

          a {
            text-underline-offset: var(--xs);
            text-decoration-style: dashed;
            color: var(--accent);
            text-decoration-color: color-mix(in oklab, var(--accent) 40%, transparent);
          }
          a:hover {
            text-decoration-color: var(--accent);
          }

          h1, h2, h3, h4, h5, h6 {
            font-weight: normal;
          }

          header {
            display: flex;
            align-items: center;
            flex-direction: column;
            gap: var(--md);
            border-bottom: 2px dashed var(--border);
            padding-bottom: var(--md);
          }

          header div {
            display: flex;
            flex-direction: column;
            gap: var(--sm);
          }

          main {
            display: flex;
            flex-direction: column;
            gap: var(--md);
          }

          main .item {
            display: flex;
            flex-direction: column;
            gap: var(--sm);
          }

          main .item time {
            color: var(--fg-secondary);
            font-size: var(--sm);
          }

          .secondary {
            color: var(--fg-secondary);
          }

          @media (width >= 48rem) {
            body {
              padding: var(--lg);
            }

            header {
              flex-direction: row;
            }
          }

           @media (width >= 30rem) {
            header {
              flex-direction: row;
            }
          }
        </style>
      </head>
      <body>
        <header>
          <img src="/icon.svg" alt="Me" width="100px" />
          <div>
            <h1><xsl:value-of select="/rss/channel/title" /></h1>
            <p class="secondary">This is the <a href="https://aboutfeeds.com/" target="_blank" rel="noopener">RSS feed</a> for my blog. You can copy its URL from the address bar into your feed reader to subscribe!</p>
          </div>
        </header>

        <main>
          <xsl:for-each select="/rss/channel/item">
						<div class="item">
							<h3>
								<a target="_blank">
									<xsl:attribute name="href">
										<xsl:value-of select="link"/>
									</xsl:attribute>
									<xsl:value-of select="title"/>
								</a>
							</h3>
              <p><xsl:value-of select="description" /></p>
							<time>
								<xsl:value-of select="pubDate" />
							</time>
						</div>
					</xsl:for-each>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>

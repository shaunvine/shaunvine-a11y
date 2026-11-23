import React from "react"
import { Link, graphql } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image"
import { documentToReactComponents } from "@contentful/rich-text-react-renderer"
import { BLOCKS } from "@contentful/rich-text-types"
import SEOmeta from "../../components/SEOmeta"
import Layout from "../../components/Layout"
import ExternalLink from "../../components/ExternalLink"

// Same chip colors as the blog index (approved pairings, see main.css).
const CATEGORY_CLASS = {
  Travel: "blog-chip--travel",
  Surf: "blog-chip--surf",
  Work: "blog-chip--work",
  Life: "blog-chip--life",
}

// Plain text of a rich-text node, so a link with bold or italic text inside it
// still gets a full accessible name (same helper as the Portfolio template).
const getNodeText = node =>
  node.value ?? (node.content || []).map(getNodeText).join("")

// About 200 words a minute, never less than 1.
const getReadingMinutes = raw => {
  try {
    const words = getNodeText(JSON.parse(raw)).split(/\s+/).filter(Boolean)
    return Math.max(1, Math.ceil(words.length / 200))
  } catch (error) {
    return 1
  }
}

// Builds the renderer settings. It is a function (not a constant) because the
// embedded-image renderer needs this post's list of referenced assets.
const getRenderOptions = assets => {
  const assetsById = new Map(assets.map(asset => [asset.contentful_id, asset]))

  // The post title is the page's only <h1>, so headings written in Contentful
  // move down one level: "Heading 1" becomes <h2>, "Heading 2" becomes <h3>.
  const heading = Tag => (node, children) => <Tag>{children}</Tag>

  return {
    renderNode: {
      [BLOCKS.HEADING_1]: heading("h2"),
      [BLOCKS.HEADING_2]: heading("h3"),
      [BLOCKS.HEADING_3]: heading("h4"),
      [BLOCKS.HEADING_4]: heading("h5"),
      [BLOCKS.HEADING_5]: heading("h6"),
      [BLOCKS.HEADING_6]: heading("h6"),

      // Photos inside the post. The alt text is the image's Description field
      // in Contentful. An empty Description gives alt="", which tells screen
      // readers the image is decorative, so fill it in for every real photo.
      [BLOCKS.EMBEDDED_ASSET]: node => {
        const asset = assetsById.get(node.data.target.sys.id)
        const image = getImage(asset)
        if (!image) return null
        return (
          <figure className="blog-post__figure">
            <GatsbyImage image={image} alt={asset.description || ""} />
          </figure>
        )
      },

      // Links: pages on this site stay in the same tab, mailto: and tel: are
      // plain links, everything else opens in a new tab and says so in its
      // accessible name (the pattern from the Portfolio template and Footer).
      hyperlink: (node, children) => {
        const uri = node.data.uri
        if (uri.startsWith("/")) {
          return (
            <Link to={uri} className="richtext-link">
              {children}
            </Link>
          )
        }
        if (/^(mailto|tel):/i.test(uri)) {
          return (
            <a href={uri} className="richtext-link">
              {children}
            </a>
          )
        }
        return (
          <ExternalLink
            href={uri}
            className="richtext-link"
            ariaLabel={`${getNodeText(node)} | Opens in new tab`}
          >
            {children}
          </ExternalLink>
        )
      },
    },
  }
}

const BlogPostTemplate = ({ data }) => {
  const { contentfulBlogPost: post, allContentfulBlogPost } = data
  const coverImage = getImage(post.coverImage)
  const minutes = getReadingMinutes(post.body.raw)

  // Posts come back newest first, so the next one in the list is older.
  const posts = allContentfulBlogPost.nodes
  const index = posts.findIndex(p => p.id === post.id)
  const newer = index > 0 ? posts[index - 1] : null
  const older = index >= 0 && index < posts.length - 1 ? posts[index + 1] : null

  return (
    <Layout>
      <div className="page blog-post-page">
        <article className="blog-post">
          <header className="blog-post__header">
            <Link to="/blog" className="project-back-link">
              <span aria-hidden="true">← </span>All posts
            </Link>
            <p className="blog-card__meta">
              <span
                className={`blog-chip ${
                  CATEGORY_CLASS[post.category] || ""
                }`.trim()}
              >
                {post.category}
              </span>
              <span>
                <time dateTime={post.isoDate}>{post.date}</time> · {minutes} min
                read
              </span>
            </p>
            <h1 className="blog-post__title">{post.title}</h1>
            {post.excerpt?.excerpt && (
              <p className="blog-post__excerpt">{post.excerpt.excerpt}</p>
            )}
          </header>

          {coverImage && (
            <figure className="blog-post__cover">
              <GatsbyImage
                image={coverImage}
                alt={post.coverImageAlt || ""}
                className="blog-post__cover-image"
                objectFit="cover"
                objectPosition="center"
              />
            </figure>
          )}

          <div className="blog-post__body">
            {documentToReactComponents(
              JSON.parse(post.body.raw),
              getRenderOptions(post.body.references || [])
            )}
          </div>
        </article>

        {(newer || older) && (
          <nav className="blog-post__more" aria-label="More posts">
            <ul className="blog-post__more-list">
              {older && (
                <li className="blog-post__more-item">
                  <span className="blog-post__more-label">Older post</span>
                  <Link to={`/blog/${older.slug}`}>{older.title}</Link>
                </li>
              )}
              {newer && (
                <li className="blog-post__more-item blog-post__more-item--newer">
                  <span className="blog-post__more-label">Newer post</span>
                  <Link to={`/blog/${newer.slug}`}>{newer.title}</Link>
                </li>
              )}
            </ul>
          </nav>
        )}
      </div>
    </Layout>
  )
}

export default BlogPostTemplate

// $id comes from the file name: {ContentfulBlogPost.slug}.js makes Gatsby
// build one page per post at /blog/<slug> and pass that post's id in.
// NEXTJS-MIGRATION: becomes a dynamic route (app/blog/[slug]/page.js) with its
// own data fetching; the renderers above should carry over unchanged.
export const query = graphql`
  query getSingleBlogPost($id: String!) {
    contentfulBlogPost(id: { eq: $id }) {
      id
      title
      date(formatString: "MMMM D, YYYY")
      isoDate: date(formatString: "YYYY-MM-DD")
      category
      coverImageAlt
      excerpt {
        excerpt
      }
      coverImage {
        gatsbyImageData(layout: FULL_WIDTH, placeholder: DOMINANT_COLOR)
      }
      body {
        raw
        references {
          contentful_id
          description
          gatsbyImageData(
            layout: CONSTRAINED
            width: 800
            placeholder: DOMINANT_COLOR
          )
        }
      }
    }
    allContentfulBlogPost(sort: { date: DESC }) {
      nodes {
        id
        title
        slug
      }
    }
  }
`

export const Head = ({ data, location }) => {
  const { title, excerpt } = data.contentfulBlogPost
  return (
    <SEOmeta
      title={title}
      description={excerpt?.excerpt || ""}
      pathname={location?.pathname}
      noindex
    />
  )
}

import React, { useState } from "react"
import { Link, graphql } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image"
import SEOmeta from "../components/SEOmeta"
import Layout from "../components/Layout"

// Fixed order for the filter buttons. A button only appears if at least one
// post uses that category, so nobody clicks a filter that shows nothing.
const CATEGORY_ORDER = ["Travel", "Surf", "Work", "Life"]

// Chip colors use only the approved pairings: cream on dark blue 10.03:1,
// ink on sage 7.15:1, ink on mustard 7.02:1, ink on pink 8.92:1.
const CATEGORY_CLASS = {
  Travel: "blog-chip--travel",
  Surf: "blog-chip--surf",
  Work: "blog-chip--work",
  Life: "blog-chip--life",
}

const Blog = ({ data }) => {
  const posts = data.allContentfulBlogPost.nodes
  const [category, setCategory] = useState("All")

  const categories = CATEGORY_ORDER.filter(name =>
    posts.some(post => post.category === name)
  )
  const countFor = name =>
    name === "All" ? posts.length : posts.filter(p => p.category === name).length

  const visiblePosts =
    category === "All" ? posts : posts.filter(post => post.category === category)

  // Read out by the role="status" line each time a filter is pressed.
  const noun = visiblePosts.length === 1 ? "post" : "posts"
  const status =
    category === "All"
      ? `Showing all ${visiblePosts.length} ${noun}`
      : `Showing ${visiblePosts.length} ${noun} in ${category}`

  return (
    <Layout>
      <div className="page blog-page">
        <header className="blog-header">
          <div className="blog-header__text">
            <h1 className="section-title">Blog</h1>
            <p className="blog-header__intro">
              Travel notes, surf trips and the occasional work post.
            </p>
          </div>
          {/* Decorative Bauhaus shapes */}
          <div className="blog-header__shapes" aria-hidden="true">
            <span className="blog-shape blog-shape--arch" />
            <span className="blog-shape blog-shape--circle" />
            <span className="blog-shape blog-shape--square" />
          </div>
        </header>

        {posts.length === 0 ? (
          <div className="blog-empty">
            <p className="blog-empty__title">Nothing here yet.</p>
            <p>New posts are on their way. Check back soon.</p>
          </div>
        ) : (
          <>
            {/* One category (or none) means a filter would do nothing. */}
            {categories.length > 1 && (
              <section
                className="blog-filter"
                aria-labelledby="blog-filter-heading"
              >
                <h2 id="blog-filter-heading" className="blog-filter__heading">
                  Filter by category
                </h2>
                <ul className="blog-filter__list">
                  {["All", ...categories].map(name => (
                    <li key={name}>
                      <button
                        type="button"
                        className="blog-filter__button"
                        aria-pressed={category === name}
                        onClick={() => setCategory(name)}
                      >
                        {name} ({countFor(name)})
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section aria-labelledby="blog-posts-heading">
              <h2 id="blog-posts-heading" className="visually-hidden">
                Posts
              </h2>
              <p role="status" className="blog-status">
                {status}
              </p>
              <ul className="blog-list">
                {visiblePosts.map(post => {
                  const image = getImage(post.coverImage)
                  return (
                    <li key={post.id}>
                      <article className="blog-card">
                        {image && (
                          <GatsbyImage
                            image={image}
                            alt={post.coverImageAlt || ""}
                            className="blog-card__image"
                            objectFit="cover"
                            objectPosition="center"
                          />
                        )}
                        <div className="blog-card__body">
                          <p className="blog-card__meta">
                            <span
                              className={`blog-chip ${
                                CATEGORY_CLASS[post.category] || ""
                              }`.trim()}
                            >
                              {post.category}
                            </span>
                            <time dateTime={post.isoDate}>{post.date}</time>
                          </p>
                          <h3 className="blog-card__title">
                            <Link
                              to={`/blog/${post.slug}`}
                              className="blog-card__link"
                            >
                              {post.title}
                            </Link>
                          </h3>
                          {post.excerpt?.excerpt && (
                            <p className="blog-card__excerpt">
                              {post.excerpt.excerpt}
                            </p>
                          )}
                        </div>
                      </article>
                    </li>
                  )
                })}
              </ul>
            </section>
          </>
        )}
      </div>
    </Layout>
  )
}

export default Blog

// Newest first. `date` is the text people read; `isoDate` goes in the
// <time datetime> attribute so browsers and assistive tech get a clean value.
// NEXTJS-MIGRATION: this page query becomes a server-side data fetch.
export const query = graphql`
  {
    allContentfulBlogPost(sort: { date: DESC }) {
      nodes {
        id
        title
        slug
        date(formatString: "MMMM D, YYYY")
        isoDate: date(formatString: "YYYY-MM-DD")
        category
        coverImageAlt
        excerpt {
          excerpt
        }
        coverImage {
          gatsbyImageData(
            layout: FULL_WIDTH
            breakpoints: [400, 800, 1200]
            placeholder: DOMINANT_COLOR
          )
        }
      }
    }
  }
`

export const Head = ({ location }) => (
  <SEOmeta
    title="Blog"
    description="Travel notes, surf trips and the occasional work post from Shaun Vine."
    pathname={location?.pathname}
    noindex
  />
)

// Tool pages are no longer generated programmatically.
// Filtering is handled client-side on the /work page.

// Declare fields we query so the build never fails when no entry has them set.
// Without this, Gatsby infers a field's type from the data it finds; if no
// Portfolio entry has `featured` switched on, the field would not exist and
// the Selected work query on the homepage would break the build.
//
// The same applies to the blog: with zero published posts there is nothing to
// infer from, so `contentfulBlogPost` would not exist and the blog queries
// would fail the build. gatsby-source-contentful hands us:
//   - Long text (excerpt) as a separate child node, linked by `excerpt___NODE`.
//     Its type name starts with a lowercase letter (the plugin builds it with
//     camelCase), and the name must match exactly or the link finds nothing.
//   - Rich text (body) as { raw, references___NODE }
//   - Media (coverImage) as `coverImage___NODE`
// The @link lines tell Gatsby to turn those IDs into real objects.
exports.createSchemaCustomization = ({ actions }) => {
  actions.createTypes(`
    type ContentfulPortfolio implements Node {
      featured: Boolean
    }

    type contentfulBlogPostExcerptTextNode implements Node {
      excerpt: String
    }

    type ContentfulBlogPostBody {
      raw: String
      references: [ContentfulAsset] @link(by: "id", from: "references___NODE")
    }

    type ContentfulBlogPost implements Node {
      title: String
      slug: String
      date: Date @dateformat
      excerpt: contentfulBlogPostExcerptTextNode @link(by: "id", from: "excerpt___NODE")
      body: ContentfulBlogPostBody
      coverImage: ContentfulAsset @link(by: "id", from: "coverImage___NODE")
      coverImageAlt: String
      category: String
    }
  `)
}

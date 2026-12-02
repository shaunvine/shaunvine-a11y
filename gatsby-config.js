require("dotenv").config({
  path: `.env.${process.env.NODE_ENV}`,
})
;(require("events").EventEmitter.defaultMaxListeners = 15),
  (module.exports = {
    siteMetadata: {
      title: "Creative Technologist | Shaun Vine",
      siteDescription:
        "Creative Technologist specializing in manual QA with an accessibility focus, CMS support, and AI-assisted workflows. Practical, detail-oriented, remote-friendly.",
      author: "Shaun Vine",
      siteUrl: "https://shaunvine.com",
      // NEW: used by SEOmeta.js when a page doesn't pass an image prop
      defaultImage: "/assets/images/About.png",
    },
    plugins: [
      {
        resolve: "gatsby-plugin-webpack-bundle-analyser-v2",
        options: {
          // Only "npm run analyze" sets ANALYZE, so normal and Netlify builds
          // don't publish report.html.
          disable: process.env.ANALYZE !== "true",
          analyzerMode: "static",
          reportFilename: "report.html",
          openAnalyzer: false,
        },
      },
      `gatsby-plugin-image`,
      `gatsby-plugin-sharp`,
      `gatsby-transformer-sharp`,
      {
        resolve: `gatsby-source-filesystem`,
        options: {
          name: `images`,
          path: `${__dirname}/src/assets/images/general/`,
        },
      },
      {
        resolve: `gatsby-source-filesystem`,
        options: {
          name: `outdoors`,
          path: `${__dirname}/src/assets/images/outdoors/`,
        },
      },

      {
        resolve: `gatsby-source-contentful`,
        options: {
          spaceId: `er6tmlqx991h`,
          accessToken:
            process.env.NODE_ENV === "development"
              ? process.env.CONTENTFUL_PREVIEW_API_KEY
              : process.env.CONTENTFUL_API_KEY,
          host:
            process.env.NODE_ENV === "development"
              ? "preview.contentful.com"
              : "cdn.contentful.com",
        },
      },
      {
        resolve: `gatsby-plugin-sitemap`,
        options: {
          // The blog is for friends and family: keep it out of the sitemap.
          // Matching uses minimatch globs, so "/blog/*" covers every post.
          // The thank-you page is only reached by sending the Contact form.
          excludes: [`/blog`, `/blog/*`, `/thankyou`],
        },
      },
    ],
  })

import React from "react"
import OutdoorList from "./OutdoorList"
import { graphql, useStaticQuery } from "gatsby"

const query = graphql`
  {
    allFile(
      filter: { sourceInstanceName: { eq: "outdoors" } }
      sort: { name: ASC }
    ) {
      nodes {
        id
        name
        childImageSharp {
          gatsbyImageData(layout: FULL_WIDTH, placeholder: DOMINANT_COLOR)
        }
      }
    }
  }
`

const OutdoorImages = () => {
  const data = useStaticQuery(query)

  const ALT = {
    "outdoors-01":
      "Shaun carving a toe-side turn on a red snowboard, with snow-covered trees behind him.",
    "outdoors-02":
      "Shaun snowboarding down a groomed run under a deep blue sky, with frosted trees along the ridge.",
    "outdoors-03":
      "Shaun snowboarding down a steep, snowy slope above a valley of forested mountains.",
  }

  const outdoors = data.allFile.nodes.map(node => ({
    id: node.id,
    title: node.name,
    // IMPORTANT: OutdoorList expects `image` to be compatible with getImage()
    image: node.childImageSharp.gatsbyImageData,
    altText: ALT[node.name] || node.name.replace(/-/g, " "),
  }))

  return (
    <section aria-labelledby="about-outdoors-heading">
      <div className="section-header section-header--center">
        <h2 id="about-outdoors-heading" className="section-title">
          Away from the screen
        </h2>
      </div>
      <OutdoorList outdoors={outdoors} />
    </section>
  )
}

export default OutdoorImages

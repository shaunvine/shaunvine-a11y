import React from "react"

export const onRenderBody = ({ setHeadComponents, setPreBodyComponents }) => {
  setHeadComponents([
    // -------------------------------
    // "js" class on <html>, added before first paint. CSS uses it to turn on
    // the collapsible mobile menu; without JavaScript the links stay visible.
    // NEXTJS-MIGRATION: becomes a beforeInteractive script in the root layout.
    // -------------------------------
    <script
      key="js-class"
      dangerouslySetInnerHTML={{
        __html: `document.documentElement.classList.add("js");`,
      }}
    />,

    // -------------------------------
    // Google Fonts (global)
    // -------------------------------
    <link
      key="preconnect-google-fonts"
      rel="preconnect"
      href="https://fonts.googleapis.com"
    />,
    <link
      key="preconnect-gstatic"
      rel="preconnect"
      href="https://fonts.gstatic.com"
      crossOrigin="anonymous"
    />,
    <link
      key="google-fonts-css"
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=League+Spartan:wght@700;800&family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&display=swap"
    />,

    // -------------------------------
    // Set default consent mode BEFORE GTM loads
    // -------------------------------
    <script
      key="gtag-consent-default"
      dangerouslySetInnerHTML={{
        __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}

          gtag('consent', 'default', {
            ad_storage: 'denied',
            analytics_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
          });

          gtag('set', 'ads_data_redaction', true);
        `,
      }}
    />,

    // -------------------------------
    // Load GTM (Consent Mode handles blocking)
    // -------------------------------
    <script
      key="gtm-loader"
      dangerouslySetInnerHTML={{
        __html: `
          (function(w,d,s,l,i){
            w[l]=w[l]||[];
            w[l].push({'gtm.start': new Date().getTime(), event:'gtm.js'});
            var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),
                dl=l!='dataLayer'?'&l='+l:'';
            j.async=true;
            j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
            f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-5JMVV55D');
        `,
      }}
    />,
  ])

  setPreBodyComponents([
    // -------------------------------
    // First-visit flag for the logo animation.
    // Runs before the page paints, so there is no flicker.
    // After the 3s animation, switch to "visited" so moving between
    // pages in the same session doesn't replay it.
    // -------------------------------
    <script
      key="first-visit-flag"
      dangerouslySetInnerHTML={{
        __html: `
          (function () {
            try {
              var body = document.body;
              if (localStorage.getItem("hasVisitedBefore")) {
                body.classList.add("visited");
              } else {
                body.classList.add("first-visit");
                localStorage.setItem("hasVisitedBefore", "true");
                setTimeout(function () {
                  body.classList.replace("first-visit", "visited");
                }, 3200);
              }
            } catch (e) {}
          })();
        `,
      }}
    />,
    <noscript
      key="gtm-noscript"
      aria-hidden="true"
      dangerouslySetInnerHTML={{
        __html: `
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5JMVV55D"
            height="0"
            width="0"
            style="display:none;visibility:hidden"
          ></iframe>
        `,
      }}
    />,
  ])
}

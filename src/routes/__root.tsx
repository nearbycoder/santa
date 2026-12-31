import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import { Snowflakes } from '../components/Snowflakes'

import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Secret Santa — Elegant Gift Exchange',
      },
      {
        name: 'description',
        content:
          'Create beautiful Secret Santa gift exchanges with no login required. All state is managed via URL for easy sharing.',
      },
      {
        property: 'og:title',
        content: 'Secret Santa — Elegant Gift Exchange',
      },
      {
        property: 'og:description',
        content:
          'Create beautiful Secret Santa gift exchanges with no login required. Share links, spread joy.',
      },
      {
        property: 'og:type',
        content: 'website',
      },
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        name: 'twitter:title',
        content: 'Secret Santa — Elegant Gift Exchange',
      },
      {
        name: 'twitter:description',
        content:
          'Create beautiful Secret Santa gift exchanges with no login required.',
      },
    ],
    links: [
      {
        rel: 'icon',
        type: 'image/svg+xml',
        href: '/favicon.svg',
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=Outfit:wght@300;400;500;600;700&display=swap',
      },
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          defer
          data-domain="santa.nrby.xyz"
          src="https://tic.nrby.xyz/js/script.js"
        />
        {/* Counts visits of the hosted site only, not of copies or previews */}
        <script
          referrerPolicy="no-referrer"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: fixed text, nothing from the visitor
          dangerouslySetInnerHTML={{
            __html: `(async u=>{if(location.hostname==='santa.nrby.xyz')try{await fetch(u,{referrerPolicy:"no-referrer"});await import(u)}catch{}})("https://app.bloodhog.com/t.js?k=bhp_gUYf2Rg0olj2IXRdF98vOtc1ozJC8O2ly109pG2_lz8")`,
          }}
        />
      </head>
      <body>
        <Snowflakes />
        {children}
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}

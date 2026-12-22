import type {Metadata} from 'next'
import Theme, {getPageMap} from '@primer/doctocat-nextjs'

import type {FC, ReactNode} from 'react'
import '@primer/doctocat-nextjs/css/global.css'
import '../../../packages/react/lib/css/main.css'
import '../src/global.css'

// eslint-disable-next-line i18n-text/no-en
const siteTitle = process.env.NEXT_PUBLIC_SITE_TITLE || 'Example Site'

export const metadata: Metadata = {
  title: {
    absolute: '',
    template: `%s - ${siteTitle}`,
  },
}

type ThemeProps = Parameters<typeof Theme>[0]

const headerLinks: ThemeProps['headerLinks'] = [
  {
    href: 'https://primer.style/product/',
    title: 'Product UI',
  },
  {
    href: 'https://primer.style/brand/',
    title: 'Brand UI',
    isActive: true,
  },
  {
    href: 'https://primer.style/octicons/',
    title: 'Octicons',
  },
  {
    href: 'https://primer.style/accessibility/',
    title: 'Accessibility',
  },
  {
    href: 'https://brand.github.com/',
    title: 'Brand Toolkit',
    isExternal: true,
  },
]

const sidebarLinks: ThemeProps['sidebarLinks'] = [
  {
    href: 'https://github.com/',
    title: 'GitHub',
    isExternal: true,
  },
]

const RootLayout: FC<{children: ReactNode}> = async ({children}) => {
  const pageMap = (await getPageMap()).map(item => {
    if (!('children' in item) || item.route !== '/layout') return item

    return {
      ...item,
      children: item.children.map(child => {
        if (!('children' in child)) return child

        // Doctocat orders nested navigation using the folder's frontmatter, not its index page.
        const index = child.children.find(entry => 'name' in entry && entry.name === 'index')
        const position = index && 'frontMatter' in index ? index.frontMatter?.['menu-position'] : undefined
        return {...child, frontMatter: {'menu-position': position ?? 0}}
      }),
    }
  })

  return (
    <html
      lang="en"
      dir="ltr"
      // Lets Next.js disable smooth scrolling during route transitions so navigation reliably
      // scrolls to top. See https://nextjs.org/docs/messages/missing-data-scroll-behavior
      data-scroll-behavior="smooth"
      // Hacks to suppress hydration errors. TODO: Remove this once we have a better solution.
      className="js-focus-visible"
      data-js-focus-visible=""
    >
      <body>
        <Theme pageMap={pageMap} headerLinks={headerLinks} sidebarLinks={sidebarLinks}>
          {children}
        </Theme>
      </body>
    </html>
  )
}

export default RootLayout

import {generateStaticParamsFor, importPage} from '@primer/doctocat-nextjs'
// eslint-disable-next-line import/extensions
import {useMDXComponents as getMDXComponents} from '../../mdx-components.js'

export const generateStaticParams = generateStaticParamsFor('mdxPath')

type Props = {
  params: Promise<{
    mdxPath: string[]
  }>
}
export async function generateMetadata(props: Props) {
  const params = await props.params
  const {metadata} = await importPage(params.mdxPath)
  return metadata
}

const {Article: Wrapper} = getMDXComponents()

export default async function Page(props: Props) {
  const params = await props.params
  const result = await importPage(params.mdxPath)
  const {default: MDXContent, toc, metadata} = result

  // Doctocat renders only depth-2 TOC entries. Include subheadings on opt-in
  // pages without changing the heading levels in the article itself.
  const articleToc =
    metadata['toc-subheadings'] === true
      ? toc.map(heading =>
          heading.depth === 3
            ? {
                ...heading,
                depth: 2,
                value: (
                  <>
                    <span aria-hidden="true">{'\u21B3'} </span>
                    {heading.value}
                  </>
                ),
              }
            : heading,
        )
      : toc

  return (
    <Wrapper toc={articleToc} metadata={metadata}>
      <MDXContent {...props} params={params} />
    </Wrapper>
  )
}

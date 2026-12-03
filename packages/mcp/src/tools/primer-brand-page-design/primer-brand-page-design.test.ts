import {makeContext} from '../../test-utils/catalog.js'
import {primerPageDesignTool} from './primer-brand-page-design.js'

describe('primer_brand_page_design', () => {
  it('describes when to call the tool without duplicating its guidance', () => {
    expect(primerPageDesignTool.description).toContain('Read before building')
    expect(primerPageDesignTool.description).toContain('page-level composition guidance')
    expect(primerPageDesignTool.description).toContain('current-brand reference templates')
    expect(primerPageDesignTool.description).toContain('primer_brand_component')
    expect(primerPageDesignTool.description).toContain('primer_brand_review')
    expect(primerPageDesignTool.description).not.toContain('SubdomainNavBar')
    expect(primerPageDesignTool.description).not.toContain('gridline')
    expect(primerPageDesignTool.description).not.toContain('Card/Pillar')
  })

  it('returns the bundled page-design guidance', async () => {
    const result = await primerPageDesignTool.run({}, makeContext())
    expect(result.isError).toBeFalsy()
    expect(result.text).toContain('SubdomainNavBar')
    expect(result.text).toContain('gridline')
    expect(result.text).toContain('FlexSuiteAIOverview')
    expect(result.text).toContain('### Hero')
    expect(result.text).toContain('### River')
  })

  it('names the Asset Generator media tools only when it is available', async () => {
    const result = await primerPageDesignTool.run({}, makeContext({assetGenerator: {available: true}}))
    expect(result.text).toContain('asset-generator')
    expect(result.text).toContain('create_dither_patterns')
    expect(result.text).toContain('create_full_screen_product_shot')
    expect(result.text).toContain('create_product_landscape')
  })

  it('never mentions the internal Asset Generator when it is absent', async () => {
    const result = await primerPageDesignTool.run({}, makeContext())
    expect(result.text).not.toContain('asset-generator')
    expect(result.text).not.toContain('create_dither_patterns')
    expect(result.text).not.toContain('create_full_screen_product_shot')
    expect(result.text).not.toContain('create_product_landscape')
    expect(result.text).not.toContain('create_social_square')
  })
})

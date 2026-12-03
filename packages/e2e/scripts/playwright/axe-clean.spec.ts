// eslint-disable-next-line import/no-nodejs-modules
import fs from 'fs'
// eslint-disable-next-line import/no-nodejs-modules
import path from 'path'
import {Result} from 'axe-core'

import {chromium, Browser, Page} from 'playwright'
import {test, expect} from '@playwright/test'
import {injectAxe, getViolations} from 'axe-playwright'
import {waitForStoryReady} from './wait-for-story-ready'
// Don't remove the import/no-unresolved, this is needed to avoid breaking CI
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
// eslint-disable-next-line import/extensions, import/no-unresolved
import IndexData from '../../../../apps/storybook/storybook-static/index.json'

type StoryIndex = {
  entries: Record<
    string,
    {
      id: string
      title: string
      name: string
      importPath: string
    }
  >
}

declare const __dirname: string

const {describe, beforeAll, afterAll} = test

const allViolations: Result[] = []

const hostname = 'http://localhost:6006/iframe.html?viewMode=story'
const testsToSkip = [
  'components-river--video', // video is an example and not an official primer pattern
  'components-videoplayer--default', // video makes this too flakey
  'components-videoplayer-features--with-poster', // video makes this too flakey
  'components-videoplayer-features--without-branding', // video makes this too flakey
  'components-videoplayer--playground', // video makes this too flakey
  'components-eyebrowbanner-features--on-custom-background-dark', // custom, unrelated background image
  'components-eyebrowbanner-features--on-custom-background-light', // custom, unrelated background image
  'components-subdomainnavbar-features--skip-to-main-tag', // contains main tag which is in conflict with the default role="main" element
  'components-subdomainnavbar-features--skip-to-main-tag-with-id', // contains main tag which is in conflict with the default role="main" element
  'components-ide--default', // presentational component and contains animation
  'components-ide--playground', // presentational component and contains animation
  'components-ide-features--editor-only', // presentational component and contains animation
  'components-ide-features--editor-no-replay-button', // presentational component and contains animation
  'components-ide-features--chat-only', // presentational component and contains animation
  'components-ide-features--with-river', // presentational component and contains animation
  'components-ide-features--perspective-example', // presentational component and contains animation
  'components-ide-features--perspective-example-light', // presentational component and contains animation
  'components-ide-features--all-glass', // presentational component and contains animation
  'components-ide-features--editor-custom-icons', // presentational component and contains animation
]

const ignoreViolations = {
  'landmark-one-main': {except: []}, // on most of the stories we don't have a main landmark
  'page-has-heading-one': {except: ['components-hero']}, // on some stories we dont have a heading,
  region: {except: []}, // on most of the stories we don't have a region landmark
}

function matchesStoryId(storyId: string, fragment: string): boolean {
  return storyId.includes(fragment)
}

function shouldIgnoreViolation(violation: Result, story: {id: string}) {
  const ignoreViolation = ignoreViolations[violation.id]
  if (!ignoreViolation) return false
  return !ignoreViolation.except.some((except: string) => matchesStoryId(story.id, except))
}

function colorViolationImpact(impact: string | null | undefined) {
  let color = '\x1b[37m' // white
  switch (impact) {
    case 'minor':
      color = '\x1b[32m' // green
      break
    case 'moderate':
      color = '\x1b[33m' // yellow
      break
    case 'serious':
      color = '\x1b[35m' // magenta
      break
    case 'critical':
      color = '\x1b[31m' // red
      break
  }
  return `${color}${impact}\x1b[0m`
}

function formatViolation(violation: Result, index: number): string {
  return `${index + 1}.[${violation.impact?.toUpperCase()}] ${violation.id}: ${violation.help}
    Description: ${violation.description}
    Help URL: ${violation.helpUrl}
    Affected elements:
${violation.nodes
  .map(node => {
    const target = node.target.join(', ')
    const html = node.html ? `\n    HTML: ${node.html.substring(0, 500)}${node.html.length > 500 ? '...' : ''}` : ''
    return `  - Element: ${target}${html}`
  })
  .join('\n')}`
}

function formatViolationsForError(violations: Result[]): string {
  return violations.map((v, i) => formatViolation(v, i)).join('\n\n')
}

function printViolations(violations: Result[]) {
  for (let i = 0; i < violations.length; i++) {
    const violation = violations[i]
    // eslint-disable-next-line no-console
    console.log(
      `    🪓 \x1b[90m${i + 1}\x1b[0m \x1b[31mviolation:\x1b[0m ${violation.id} [${colorViolationImpact(
        violation.impact,
      )}] ${violation.help}`,
    )
  }
}

// prevents flaky failures when Storybook or prior checks briefly overlap with axe.run.
async function getViolationsWithRetry(page: Page): Promise<Result[]> {
  const maxAttempts = 3

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    await page.waitForFunction(
      () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const axe = (window as any).axe
        return !axe || !axe._running
      },
      undefined,
      {timeout: 5000},
    )

    try {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      return await getViolations(page, null, {
        detailedReport: true,
        detailedReportOptions: {
          html: true,
        },
      })
    } catch (error) {
      const isAxeAlreadyRunning =
        error instanceof Error &&
        // eslint-disable-next-line i18n-text/no-en
        error.message.includes('Axe is already running')

      if (!isAxeAlreadyRunning || attempt === maxAttempts) {
        throw error
      }

      await page.waitForTimeout(attempt * 250)
    }
  }

  return []
}

const testsWithCustomDelay = {
  'components-iconbutton-features--long-delayed-tooltip': 2000, // waits for the delayed tooltip to finish opening
  'components-subdomainnavbar-features--mobile-menu-open': 5000, // takes a while for the menu to open
  'components-hero-examples--custom-background-inline-end-padded-video': 5000, // recipe / example that features long animation sequence
  'components-hero-examples--custom-background-block-end-video': 5000, // recipe / example that features long animation sequence
  'components-hero-examples--custom-background-inline-end-padded-image': 5000, // recipe / example that features long animation sequence
  'components-hero-examples--custom-background-block-end-image': 5000, // recipe / example that features long animation sequence
  'components-hero-examples--hero-with-octovisual': 3200, // waits for Hero animation to finish before checking contrast
  'components-hero-examples--gridline-expressive-block-end-padded-trailing-component': 6000, // recipe / example that features long animation sequence
  'components-hero-examples--gridline-expressive-with-image-carousel': 6000, // recipe / example that features long animation sequence
  'recipes-flexsuite-overview--ai': 6000, // recipe with hero animation sequence
  'recipes-flexsuite-category--security': 6000, // recipe with hero animation sequence
  'recipes-github-resources-category-index--ebooks-and-whitepapers': 3200, // wait for hero and staggered cards
  'recipes-github-resources-category-index--ebooks-and-whitepapers-tablet': 3200,
  'recipes-github-resources-category-index--ebooks-and-whitepapers-narrow': 3200,
  'recipes-github-resources-category-index--ebooks-and-whitepapers-narrow-filters-open': 3200,
  'recipes-github-resources-category-index--ebooks-and-whitepapers-tablet-filters-open': 3200,
  'recipes-github-resources-seo-category-index--light': 3200,
  'recipes-github-resources-seo-category-index--narrow-light': 3200,
  'recipes-github-resources-seo-category-index--narrow-filters-open': 3200,
  'recipes-github-resources-seo-category-index--tablet': 3200,
  'recipes-github-resources-seo-category-index--tablet-filters-open': 3200,
  'recipes-github-resources-thank-you-page--light': 3200, // wait for the hero and card animations before checking contrast
  'recipes-github-resources-thank-you-page--narrow-light': 3200,
  'recipes-github-resources-thank-you-page--tablet': 3200,
}
const defaultDelay = 1000

const storybookRoutes = Object.values((IndexData as StoryIndex).entries)
  .map(
    story =>
      ({
        id: story.id,
        path: `/story/${story.id}`,
        name: story.title,
        component: story.importPath,
        story: story.name,
      } as const),
  )
  .filter(({id}) => {
    return !testsToSkip.includes(id)
  })

describe.configure({mode: 'parallel'})

// eslint-disable-next-line i18n-text/no-en
describe('Story readiness', () => {
  const storyId = 'readiness-fixture'

  async function prepareStory(page: Page, waitForPlay: boolean, phase: string) {
    await page.goto('about:blank')
    await page.evaluate(
      ({fixtureId, shouldWait, initialPhase}) => {
        const canvas = document.createElement('div')
        canvas.id = 'readiness-canvas'
        canvas.setAttribute('data-story-id', fixtureId)
        canvas.setAttribute('data-story-loaded', 'true')
        canvas.setAttribute('data-phase', initialPhase)
        document.body.appendChild(canvas)
        document.body.classList.add('sb-show-main')
        Object.assign(window, {
          __STORYBOOK_PREVIEW__: {
            storyRenders: [
              {
                get id() {
                  return canvas.getAttribute('data-story-id')
                },
                get phase() {
                  return canvas.getAttribute('data-phase')
                },
                canvasElement: canvas,
                get story() {
                  return canvas.hasAttribute('data-story-loaded')
                    ? {parameters: {axe: {waitForPlay: shouldWait}}}
                    : undefined
                },
              },
            ],
          },
        })
      },
      {fixtureId: storyId, shouldWait: waitForPlay, initialPhase: phase},
    )
  }

  test('waits for an opted-in interaction to finish', async ({page}) => {
    await prepareStory(page, true, 'playing')
    const canvas = page.locator('#readiness-canvas')
    await canvas.evaluate(element => element.setAttribute('data-axe-ready', 'true'))
    await expect(waitForStoryReady(page, storyId, 500)).rejects.toThrow(/Timeout/)
    await canvas.evaluate(element => element.setAttribute('data-phase', 'finished'))
    await waitForStoryReady(page, storyId)
  })

  test('requires a success marker from opted-in interactions', async ({page}) => {
    await prepareStory(page, true, 'finished')
    const canvas = page.locator('#readiness-canvas')
    await expect(waitForStoryReady(page, storyId, 500)).rejects.toThrow(/Timeout/)
    await canvas.evaluate(element => {
      element.textContent = 'Content'
    })
    await expect(waitForStoryReady(page, storyId, 500)).rejects.toThrow(/Timeout/)
    await canvas.evaluate(element => element.setAttribute('data-axe-ready', 'true'))
    await waitForStoryReady(page, storyId)
  })

  test('does not require a success marker for other stories', async ({page}) => {
    await prepareStory(page, false, 'rendering')
    await waitForStoryReady(page, storyId)
  })

  test('waits for the requested story to register', async ({page}) => {
    await prepareStory(page, false, 'rendering')
    const canvas = page.locator('#readiness-canvas')
    await canvas.evaluate(element => {
      element.setAttribute('data-story-id', 'another-story')
      element.removeAttribute('data-story-loaded')
    })
    await expect(waitForStoryReady(page, storyId, 500)).rejects.toThrow(/Timeout/)
    await canvas.evaluate((element, id) => element.setAttribute('data-story-id', id), storyId)
    await expect(waitForStoryReady(page, storyId, 500)).rejects.toThrow(/Timeout/)
    await canvas.evaluate(element => element.setAttribute('data-story-loaded', 'true'))
    await waitForStoryReady(page, storyId)
  })
})

for (const story of storybookRoutes) {
  // eslint-disable-next-line i18n-text/no-en
  describe(`Web page accessibility test for ${story.name} - ${story.story}`, () => {
    let browser: Browser
    let page: Page

    beforeAll(async () => {
      browser = await chromium.launch()
      page = await browser.newPage()

      const route = `${hostname}&id=${story.id}`
      // eslint-disable-next-line no-console
      console.info(`Navigating to ${route}`)
      await page.goto(route)
      await waitForStoryReady(page, story.id)
      await page.waitForTimeout(testsWithCustomDelay[story.id] ? testsWithCustomDelay[story.id] : defaultDelay)
      await injectAxe(page)
      // inject github house rules
      const configSrc = fs.readFileSync(
        path.resolve(
          __dirname,
          '../../../../node_modules/@github/axe-github/dist/configure-browser/configure-browser.js',
        ),
        'utf8',
      )
      // eslint-disable-next-line @typescript-eslint/no-shadow
      await page.evaluate(configSrc => {
        window.eval(configSrc)
      }, configSrc)
    })

    test('it completes AXE page validation', async () => {
      let violations = await getViolationsWithRetry(page)

      violations = violations.filter(violation => !shouldIgnoreViolation(violation, story))

      if (violations.length > 0) {
        allViolations.push(...violations)

        printViolations(violations)

        // eslint-disable-next-line i18n-text/no-en
        const errorMessage = `Found ${violations.length} accessibility violation(s):
${formatViolationsForError(violations)}`
        expect(violations.length, errorMessage).toBe(0)
      }

      expect(violations.length).toBe(0)
    })

    afterAll(async () => {
      await browser.close()
      if (allViolations.length > 0) {
        // eslint-disable-next-line no-console
        console.warn(`${allViolations.length} violations found}`)
        fs.writeFileSync('a11y-violations.json', JSON.stringify(allViolations, null, 2))
      }
    })
  })
}

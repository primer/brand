import {expect, test} from '@playwright/test'

const storyBase = 'http://localhost:6006/iframe.html?viewMode=story&id='
const stories = [
  {
    name: 'Thank You',
    id: 'recipes-github-resources-thank-you-page--light',
    selector: '[class*="successIconGraphic"]',
  },
  {
    name: 'Ebooks',
    id: 'recipes-github-resources-category-index--ebooks-and-whitepapers',
    selector: '[class*="wikiIcon"]',
  },
  {
    name: 'SEO',
    id: 'recipes-github-resources-seo-category-index--light',
    selector: '[class*="documentGraphic"]',
  },
]

test('Thank You ring scales in before the check is drawn', async ({page}) => {
  await page.emulateMedia({reducedMotion: 'no-preference'})
  await page.goto(`${storyBase}${stories[0].id}`)
  const icon = page.locator(stories[0].selector)
  await expect(icon).toBeVisible()

  const frames = await page.evaluate(() => {
    const ring = document.querySelector<SVGElement>('[class*="successIconGraphic"] path[stroke]')!
    const check = document.querySelector<SVGElement>('[class*="checkMaskStroke"]')!
    for (const element of [ring, check]) element.style.animation = 'none'
    getComputedStyle(ring).getPropertyValue('animation-name')
    for (const element of [ring, check]) element.style.removeProperty('animation')
    const animations = [ring, check].flatMap(element => element.getAnimations())
    for (const animation of animations) {
      animation.pause()
      animation.currentTime = 800
    }
    const start = {ring: getComputedStyle(ring).transform, check: getComputedStyle(check).strokeDashoffset}
    for (const animation of animations) animation.currentTime = 1440
    return {
      start,
      middle: {ring: getComputedStyle(ring).transform, check: getComputedStyle(check).strokeDashoffset},
      count: animations.length,
    }
  })

  expect(frames.count).toBe(2)
  expect(frames.start.ring).not.toBe(frames.middle.ring)
  expect(Number.parseFloat(frames.start.check)).toBeGreaterThan(Number.parseFloat(frames.middle.check))
})

test('Ebooks outline draws while the GitHub mark scales in', async ({page}) => {
  await page.emulateMedia({reducedMotion: 'no-preference'})
  await page.goto(`${storyBase}${stories[1].id}`)
  const icon = page.locator(stories[1].selector)
  await expect(icon).toBeVisible()

  const frames = await icon.evaluate(svg => {
    const paths = Array.from(svg.querySelectorAll<SVGElement>('g > path'))
    for (const path of paths) path.style.animation = 'none'
    getComputedStyle(paths[0]).getPropertyValue('animation-name')
    for (const path of paths) path.style.removeProperty('animation')
    const animations = paths.flatMap(path => path.getAnimations())
    for (const animation of animations) {
      animation.pause()
      animation.currentTime = 0
    }
    const start = {outline: getComputedStyle(paths[0]).strokeDashoffset, mark: getComputedStyle(paths[1]).transform}
    for (const animation of animations) animation.currentTime = 750
    return {
      start,
      middle: {outline: getComputedStyle(paths[0]).strokeDashoffset, mark: getComputedStyle(paths[1]).transform},
      count: animations.length,
    }
  })

  expect(frames.count).toBe(5)
  expect(Number.parseFloat(frames.start.outline)).toBeGreaterThan(Number.parseFloat(frames.middle.outline))
  expect(frames.start.mark).not.toBe(frames.middle.mark)
})

test('SEO document folds in and returns to the installed icon', async ({page}) => {
  await page.emulateMedia({reducedMotion: 'no-preference'})
  await page.goto(`${storyBase}${stories[2].id}`)
  const icon = page.locator(stories[2].selector)
  await expect(icon).toBeVisible()

  const frames = await page.evaluate(() => {
    const graphic = document.querySelector<SVGSVGElement>('[class*="documentGraphic"]')!
    const overlay = document.querySelector<SVGSVGElement>('[class*="documentPaper"]')!
    const corner = overlay.querySelector<SVGPathElement>('path')!
    const animated = [
      overlay,
      ...Array.from(overlay.querySelectorAll<SVGElement>('g')),
      ...Array.from(graphic.querySelectorAll('path')),
    ]
    for (const element of animated) element.style.animation = 'none'
    getComputedStyle(overlay).getPropertyValue('animation-name')
    for (const element of animated) element.style.removeProperty('animation')
    const animations = animated.flatMap(element => element.getAnimations())
    for (const animation of animations) {
      animation.pause()
      animation.currentTime = 0
    }
    const start = {
      paper: getComputedStyle(graphic.querySelector('path')!).visibility,
      overlay: getComputedStyle(overlay).visibility,
      dot: getComputedStyle(graphic.querySelectorAll('path')[1]).transform,
    }
    overlay.pauseAnimations()
    overlay.setCurrentTime(0)
    const unfolded = corner.getTotalLength()
    overlay.setCurrentTime(0.4)
    const folding = corner.getTotalLength()
    for (const animation of animations) animation.currentTime = 1500
    return {
      start,
      end: {
        paper: getComputedStyle(graphic.querySelector('path')!).visibility,
        overlay: getComputedStyle(overlay).visibility,
        dot: getComputedStyle(graphic.querySelectorAll('path')[1]).transform,
      },
      unfolded,
      folding,
    }
  })

  expect(frames.start.paper).toBe('hidden')
  expect(frames.start.overlay).toBe('visible')
  expect(frames.folding).not.toBeCloseTo(frames.unfolded)
  expect(frames.end.paper).toBe('visible')
  expect(frames.end.overlay).toBe('hidden')
  expect(frames.start.dot).not.toBe(frames.end.dot)

  await page.emulateMedia({reducedMotion: 'reduce'})
  await expect(page.locator('[class*="documentPaper"]')).toBeHidden()
  await expect(icon.locator('path').first()).toHaveCSS('visibility', 'visible')
})

for (const story of stories) {
  test(`${story.name} shows its complete icon with reduced motion`, async ({page}) => {
    await page.emulateMedia({reducedMotion: 'reduce'})
    await page.goto(`${storyBase}${story.id}`)
    const icon = page.locator(story.selector)
    await expect(icon).toBeVisible()
    const state = await icon.evaluate(svg => ({
      animations: svg.getAnimations({subtree: true}).length,
      paths: Array.from(svg.querySelectorAll('path')).map(path => ({
        visibility: getComputedStyle(path).visibility,
        transform: getComputedStyle(path).transform,
        mask: getComputedStyle(path).maskImage,
      })),
    }))
    expect(state.animations).toBe(0)
    expect(
      state.paths.every(path => path.visibility === 'visible' && path.transform === 'none' && path.mask === 'none'),
    ).toBe(true)
    if (story.name === 'SEO') await expect(page.locator('[class*="documentPaper"]')).toBeHidden()
  })
}

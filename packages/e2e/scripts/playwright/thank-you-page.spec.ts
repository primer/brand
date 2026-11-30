import {expect, test} from '@playwright/test'

const storyUrl = 'http://localhost:6006/iframe.html?id=recipes-github-resources-thank-you-page--light&viewMode=story'

test('Thank You hero matches the desktop design height', async ({page}) => {
  await page.emulateMedia({reducedMotion: 'reduce'})
  await page.setViewportSize({width: 1600, height: 900})
  await page.goto(storyUrl, {waitUntil: 'networkidle'})
  const hero = page.getByTestId('Hero')
  await expect(hero).toBeVisible()
  await page.evaluate(() => document.fonts.ready)

  const height = await hero.evaluate(element => {
    const nextSection = element.closest('main')?.querySelector(':scope > section')
    if (!nextSection) throw new Error('Resource section not found')
    return nextSection.getBoundingClientRect().top - element.getBoundingClientRect().top
  })

  expect(height).toBeCloseTo(467, 0)
})

test('Thank You hero grows for wrapped translated content', async ({page}) => {
  await page.emulateMedia({reducedMotion: 'reduce'})
  await page.setViewportSize({width: 320, height: 800})
  await page.goto(`${storyUrl}&globals=locale:fr`, {waitUntil: 'networkidle'})
  const download = page.getByTestId('Hero').getByRole('link', {name: 'Télécharger le PDF'})
  await expect(download).toBeVisible()
  await page.evaluate(() => document.fonts.ready)

  const overflow = await download.evaluate(element => {
    const hero = element.closest('section')
    if (!hero) throw new Error('Hero section not found')
    return element.getBoundingClientRect().bottom - hero.getBoundingClientRect().bottom
  })

  expect(overflow).toBeLessThanOrEqual(0)
})

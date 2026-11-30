import {expect, test} from '@playwright/test'

const storyUrl = 'http://localhost:6006/iframe.html?id=components-pillar-examples--gridline&viewMode=story'
const playgroundUrl = 'http://localhost:6006/iframe.html?id=components-gridlinegroup--playground&viewMode=story'

for (const [width, gridWidth] of [
  [375, 375],
  [768, 586],
  [834, 652],
  [1012, 1012],
  [1440, 1280],
]) {
  test(`GridlineGroup centers a ${gridWidth}px grid in a ${width}px frame`, async ({page}) => {
    await page.setViewportSize({width, height: 900})
    await page.goto(storyUrl)
    const frame = page.getByTestId('GridlineGroup')
    const grid = page.getByTestId('GridlineGroup__grid')
    await expect(grid).toBeVisible()

    await expect(frame).toHaveCSS('border-top-width', '1px')
    await expect(frame).toHaveCSS('border-bottom-width', '1px')
    await expect(grid).toHaveCSS('border-left-width', '1px')
    await expect(grid).toHaveCSS('border-right-width', '1px')
    const frameBox = await frame.boundingBox()
    const gridBox = await grid.boundingBox()
    expect(frameBox?.width).toBe(width)
    expect(gridBox?.width).toBe(gridWidth)
    expect(gridBox?.x).toBe((width - gridWidth) / 2)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  })
}

test('GridlineGroup frames the parent, not the viewport', async ({page}) => {
  await page.setViewportSize({width: 1440, height: 900})
  await page.goto(playgroundUrl)
  const frame = page.getByTestId('GridlineGroup')
  await expect(frame).toBeVisible()
  await frame.evaluate(element => {
    const parent = element.parentElement
    if (!parent) throw new Error('GridlineGroup parent not found')
    parent.style.inlineSize = '600px'
    parent.style.marginInline = 'auto'
  })

  const frameBox = await frame.boundingBox()
  const gridBox = await page.getByTestId('GridlineGroup__grid').boundingBox()
  expect(frameBox?.width).toBe(600)
  expect(gridBox?.width).toBe(600)
  expect(gridBox?.x).toBe(frameBox?.x)
})

test('GridlineGroup fullWidth removes tablet and desktop constraints', async ({page}) => {
  for (const width of [834, 1440]) {
    await page.setViewportSize({width, height: 900})
    await page.goto(`${playgroundUrl}&args=fullWidth:!true`)
    const frame = page.getByTestId('GridlineGroup')
    const grid = page.getByTestId('GridlineGroup__grid')
    await expect(grid).toBeVisible()
    expect((await grid.boundingBox())?.width).toBe((await frame.boundingBox())?.width)
  }
})

test('GridlineGroup draws full-width block borders around a fullWidth grid', async ({page}) => {
  await page.setViewportSize({width: 834, height: 900})
  await page.goto(`${playgroundUrl}&args=fullWidth:!true;outerBorder:block`)
  const frame = page.getByTestId('GridlineGroup')
  const grid = page.getByTestId('GridlineGroup__grid')
  await expect(grid).toBeVisible()
  await expect(frame).toHaveCSS('border-top-width', '1px')
  await expect(frame).toHaveCSS('border-bottom-width', '1px')
  await expect(grid).toHaveCSS('border-left-width', '0px')
  await expect(grid).toHaveCSS('border-right-width', '0px')
  expect((await grid.boundingBox())?.width).toBe((await frame.boundingBox())?.width)
})

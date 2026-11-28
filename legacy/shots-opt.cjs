// 优化项验证截图
const { chromium } = require('playwright-core')
const path = require('path')

const EXE = path.join(
  process.env.USERPROFILE,
  'AppData',
  'Local',
  'ms-playwright',
  'chromium-1234',
  'chrome-win64',
  'chrome.exe',
)
const URL = 'http://localhost:4173'

async function main() {
  const browser = await chromium.launch({ executablePath: EXE })

  // 桌面:scrollspy + hero 数字滚动
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1800)
  await page.screenshot({ path: 'shots/o-hero.png' })

  // 滚到能力区,验证 spy 高亮 + 聚光灯
  await page.evaluate(() => document.documentElement.style.setProperty('scroll-behavior', 'auto'))
  await page.evaluate(() => document.querySelector('#features').scrollIntoView())
  await page.mouse.move(500, 500)
  await page.waitForTimeout(900)
  await page.screenshot({ path: 'shots/o-spy.png' })

  // 新 Dialog(带图标)
  await page.evaluate(() => document.querySelector('#demos').scrollIntoView())
  await page.waitForTimeout(600)
  await page.getByText('删除生产环境…').click()
  await page.waitForTimeout(600)
  await page.screenshot({ path: 'shots/o-dialog.png' })
  await page.keyboard.press('Escape')

  // 移动端:hero + 汉堡菜单展开
  const mp = await browser.newPage({ viewport: { width: 390, height: 844 } })
  await mp.goto(URL, { waitUntil: 'networkidle' })
  await mp.waitForTimeout(1500)
  await mp.screenshot({ path: 'shots/o-mobile.png' })
  await mp.locator('.navBurger').click()
  await mp.waitForTimeout(500)
  await mp.screenshot({ path: 'shots/o-mobile-menu.png' })
  // 点菜单项验证滚动
  await mp.locator('.menuItem', { hasText: '组件全景' }).click()
  await mp.waitForTimeout(1200)
  await mp.screenshot({ path: 'shots/o-mobile-after-nav.png' })

  console.log(errors.length ? `ERRORS:\n${errors.join('\n')}` : 'NO PAGE ERRORS')
  await browser.close()
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})

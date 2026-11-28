// 视觉走查脚本:全页截图 + 关键区块视口截图 + 交互状态截图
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
const OUT = 'shots'

async function main() {
  const browser = await chromium.launch({ executablePath: EXE })
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })

  const errors = []
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`console: ${m.text()}`)
  })

  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1200)

  // 逐步滚动到底,触发所有 data-reveal(instant,绕过 smooth scroll)
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = 'auto'
    const step = 600
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' })
      await new Promise((r) => setTimeout(r, 120))
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  })
  await page.waitForTimeout(1200)

  // 1. 全页
  await page.screenshot({ path: `${OUT}/full.png`, fullPage: true })

  // 2. Hero 视口
  await page.screenshot({ path: `${OUT}/hero.png` })

  // 3. 打开 Dialog
  await page.getByText('删除生产环境…').click()
  await page.waitForTimeout(600)
  await page.screenshot({ path: `${OUT}/dialog.png` })
  await page.keyboard.press('Escape')
  await page.waitForTimeout(400)

  // 4. 打开 Select
  await page.locator('.selTrigger').first().click()
  await page.waitForTimeout(500)
  await page.screenshot({ path: `${OUT}/select.png` })
  await page.keyboard.press('Escape')
  await page.waitForTimeout(300)

  // 5. 打开 Menu
  await page.getByText('导出画布').click()
  await page.waitForTimeout(500)
  await page.screenshot({ path: `${OUT}/menu.png` })
  await page.keyboard.press('Escape')

  // 6. Toast
  await page.getByText('触发一条通知').click()
  await page.waitForTimeout(700)
  await page.screenshot({ path: `${OUT}/toast.png` })

  // 7. 移动端
  const mp = await browser.newPage({ viewport: { width: 390, height: 844 } })
  await mp.goto(URL, { waitUntil: 'networkidle' })
  await mp.waitForTimeout(1000)
  await mp.screenshot({ path: `${OUT}/mobile.png` })

  console.log(errors.length ? `ERRORS:\n${errors.join('\n')}` : 'NO PAGE ERRORS')
  await browser.close()
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})

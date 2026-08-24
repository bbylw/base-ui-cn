// 分区高清截图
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
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.waitForTimeout(800)

  // 触发所有 reveal
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = 'auto'
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo({ top: y, behavior: 'instant' })
      await new Promise((r) => setTimeout(r, 110))
    }
  })
  await page.waitForTimeout(900)

  const sections = [
    ['features', '#features'],
    ['gallery', '#demos'],
    ['render', '#render'],
    ['quickstart', '#quickstart'],
    ['release', '#release'],
    ['panorama', '#components'],
  ]

  for (const [name, sel] of sections) {
    const el = page.locator(sel)
    await el.scrollIntoViewIfNeeded()
    await page.waitForTimeout(350)
    await el.screenshot({ path: `shots/sec-${name}.png` })
  }

  // CTA + footer
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
  await page.waitForTimeout(400)
  await page.screenshot({ path: 'shots/sec-cta-footer.png' })

  // Toast 打开状态
  await page.evaluate(() => document.querySelector('#demos').scrollIntoView({ behavior: 'instant' }))
  await page.getByText('触发一条通知').click()
  await page.waitForTimeout(600)
  await page.screenshot({ path: 'shots/toast.png' })

  await browser.close()
  console.log('done')
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})

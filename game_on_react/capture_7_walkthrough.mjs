import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEMO_PUBLIC_DIR = path.resolve(__dirname, '../game_on_react_demonstration/public/screenshots');

async function run() {
  console.log('Target directory for screenshots:', DEMO_PUBLIC_DIR);
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  // Load game & force English
  await page.goto('http://localhost:4173', { waitUntil: 'networkidle0' });
  await page.evaluate(() => localStorage.setItem('aurora7_language', 'en'));
  await page.reload({ waitUntil: 'networkidle0' });

  // -------------------------------------------------------------
  // SLIDE 1: Main Menu
  // -------------------------------------------------------------
  console.log('Capturing Slide 1: Main Menu...');
  await page.waitForSelector('button');
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(DEMO_PUBLIC_DIR, '01_main_menu.png') });

  // Enter game
  const menuButtons = await page.$$('button');
  await menuButtons[0].click();
  await new Promise(r => setTimeout(r, 800));

  // -------------------------------------------------------------
  // SLIDE 2: Mission Selection Screen
  // -------------------------------------------------------------
  console.log('Capturing Slide 2: Mission Selection...');
  await page.waitForFunction(() => document.body.innerText.includes('Eye of the Cyclone'));
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(DEMO_PUBLIC_DIR, '02_mission_select.png') });

  // Select Mission: Click first ACCEPT
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button')).filter(b => b.innerText.trim() === 'ACCEPT');
    if (btns[0]) btns[0].click();
  });
  await new Promise(r => setTimeout(r, 800));

  // Click SCIENTIST dock button to open directive modal
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const sci = btns.find(b => b.innerText.includes('SCIENTIST'));
    if (sci) sci.click();
  });
  await new Promise(r => setTimeout(r, 800));

  // -------------------------------------------------------------
  // SLIDE 3: Scientist Directive Selection (Dropdown / Modal open)
  // -------------------------------------------------------------
  console.log('Capturing Slide 3: Scientist Directives Selection...');
  await page.waitForFunction(() => document.body.innerText.includes('Maximum Observation Accuracy'));
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(DEMO_PUBLIC_DIR, '03_sci_directive.png') });

  // Assign directive: Maximum Observation Accuracy
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const assignBtn = btns.find(b => b.innerText.includes('Assign Directive') || b.innerText.includes('Maximum Observation Accuracy'));
    if (assignBtn) assignBtn.click();
  });
  console.log('Waiting 18 seconds for Scientist simulation to finish...');
  await new Promise(r => setTimeout(r, 18000));

  // Go to ALERTS
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const alertBtn = btns.find(b => b.innerText.includes('ALERT // 01') || b.innerText.includes('Alerts'));
    if (alertBtn) alertBtn.click();
  });
  await new Promise(r => setTimeout(r, 1000));

  // -------------------------------------------------------------
  // SLIDE 4: Alerts Review & Scientist Equipment Approval
  // -------------------------------------------------------------
  console.log('Capturing Slide 4: Alerts & Hardware Approval...');
  await page.waitForFunction(() => document.body.innerText.includes('NASA JPL RainCube Ka-Band'));
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(DEMO_PUBLIC_DIR, '04_alerts_scientist_report.png') });

  // Click "Accept Equipment"
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const acceptEquip = btns.find(b => b.innerText.includes('Accept Equipment'));
    if (acceptEquip) acceptEquip.click();
  });
  await new Promise(r => setTimeout(r, 800));

  // Switch to Mission Progress folder to show Step 01 Commissioned & Step 02 in progress
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const progBtn = btns.find(b => b.innerText.includes('Mission Progress'));
    if (progBtn) progBtn.click();
  });
  await new Promise(r => setTimeout(r, 1000));

  // -------------------------------------------------------------
  // SLIDE 5: Flight Engineer Bus Sizing & Staged Progress
  // -------------------------------------------------------------
  console.log('Capturing Slide 5: Staged Progress & Flight Engineer Bus Calculation...');
  await page.waitForFunction(() => document.body.innerText.includes('FLIGHT READINESS'));
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(DEMO_PUBLIC_DIR, '05_progress_engineer_bus.png') });

  // Wait for Engineer to finish bus calculation (13 seconds)
  console.log('Waiting 14 seconds for Engineer bus alert...');
  await new Promise(r => setTimeout(r, 14000));

  // Go to ALERTS to see Navigator launcher recommendations
  // First approve the Bus
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const alertBtn = btns.find(b => b.innerText.includes('ALERT // 01') || b.innerText.includes('Alerts'));
    if (alertBtn) alertBtn.click();
  });
  await new Promise(r => setTimeout(r, 800));

  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const acceptBus = btns.find(b => b.innerText.includes('Accept Equipment'));
    if (acceptBus) acceptBus.click();
  });
  console.log('Approved satellite bus. Waiting 14 seconds for Navigator launcher alert...');
  await new Promise(r => setTimeout(r, 14000));

  // Open Alerts to show the Navigator's launch vehicle evaluation report
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const alertBtn = btns.find(b => b.innerText.includes('ALERT // 01') || b.innerText.includes('Alerts'));
    if (alertBtn) alertBtn.click();
  });
  await new Promise(r => setTimeout(r, 1000));

  // -------------------------------------------------------------
  // SLIDE 6: Flight Navigator Launch Vehicle & Orbital Matching
  // -------------------------------------------------------------
  console.log('Capturing Slide 6: Flight Navigator Launch Vehicle Evaluation...');
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(DEMO_PUBLIC_DIR, '06_alerts_navigator_rocket.png') });

  // Approve Launch Vehicle
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const acceptRocket = btns.find(b => b.innerText.includes('Accept Equipment'));
    if (acceptRocket) acceptRocket.click();
  });
  await new Promise(r => setTimeout(r, 800));

  // Navigate to Mission Progress showing 100% (3 / 3) complete!
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const progBtn = btns.find(b => b.innerText.includes('Mission Progress'));
    if (progBtn) progBtn.click();
  });
  await new Promise(r => setTimeout(r, 1000));

  // -------------------------------------------------------------
  // SLIDE 7: Final Flight Readiness (100% Commissioned)
  // -------------------------------------------------------------
  console.log('Capturing Slide 7: 100% Flight Readiness & Launch Pad Ready...');
  await page.waitForFunction(() => document.body.innerText.includes('100%'));
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(DEMO_PUBLIC_DIR, '07_mission_ready_100.png') });

  console.log('All 7 unique screenshots successfully captured!');
  await browser.close();
}

run().catch(err => {
  console.error('Error during capture:', err);
  process.exit(1);
});


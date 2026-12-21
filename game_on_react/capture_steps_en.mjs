import puppeteer from 'puppeteer';
import path from 'path';

const SCREENSHOT_DIR = path.resolve('game_on_react_demonstration/public/screenshots');

async function capture() {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1280,720'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 2 });

  await page.goto('http://localhost:4173/');
  await page.evaluate(() => {
    localStorage.clear();
    localStorage.setItem('aurora7_language', 'en');
  });
  await page.reload({ waitUntil: 'networkidle0' });

  // 1. Main Menu
  console.log('1. Capturing 01_main_menu.png...');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '01_main_menu.png') });

  // 2. Mission Selection
  console.log('2. Entering Mission Selection...');
  await page.click('button.btn-primary');
  await new Promise((r) => setTimeout(r, 600));
  console.log('Capturing 02_mission_select.png...');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '02_mission_select.png') });
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '02_mission_select.jpg') });

  // 3. Accept Eye of the Cyclone & Click Scientist in dock
  console.log('3. Accepting Eye of the Cyclone & opening Scientist directive...');
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const accept = buttons.find(b => b.textContent && b.textContent.includes('ACCEPT'));
    if (accept) accept.click();
  });
  await new Promise((r) => setTimeout(r, 600));

  await page.evaluate(() => {
    const els = Array.from(document.querySelectorAll('button, div'));
    const sci = els.find(e => e.textContent && e.textContent.includes('SCIENTIST'));
    if (sci) sci.click();
  });
  await new Promise((r) => setTimeout(r, 600));
  console.log('Capturing 03_sci_directive.png...');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '03_sci_directive.png') });

  // 4. Click Maximum Observation Accuracy, and capture DURING simulation countdown
  console.log('4. Assigning Scientist directive and capturing active simulation countdown...');
  await page.evaluate(() => {
    const els = Array.from(document.querySelectorAll('button, div'));
    const opt = els.find(e => e.textContent && e.textContent.includes('Maximum Observation Accuracy'));
    if (opt) opt.click();
  });
  // Wait 1.5s so the task starts and spinner is running
  await new Promise((r) => setTimeout(r, 1500));
  console.log('Capturing 04_simulation_active.png...');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '04_simulation_active.png') });

  // Wait 14s for simulation to finish so Scientist report lands in Alerts
  console.log('Waiting for simulation to finish...');
  await new Promise((r) => setTimeout(r, 15000));

  // 5. Open Alerts tab to show the Scientist report with "Accept Equipment"
  console.log('5. Navigating to Alerts to inspect Scientist hardware report...');
  await page.evaluate(() => {
    const els = Array.from(document.querySelectorAll('aside div, aside button'));
    const alerts = els.find(e => e.textContent && (e.textContent.includes('ALERT // 01') || e.textContent.includes('Alerts')));
    if (alerts) alerts.click();
  });
  await new Promise((r) => setTimeout(r, 800));
  console.log('Capturing 05_alerts_reports.png...');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '05_alerts_reports.png') });

  // 6. Click "Accept Equipment" on Scientist report -> triggers Engineer auto-task!
  console.log('6. Accepting Scientist equipment (starts Engineer auto-task)...');
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const acc = btns.find(b => b.textContent && b.textContent.includes('Accept Equipment'));
    if (acc) acc.click();
  });
  // This automatically routes to Mission Progress!
  await new Promise((r) => setTimeout(r, 1000));
  console.log('Capturing 04_mission_progress.png (Step 1 commissioned, Step 2 active)...');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '04_mission_progress.png') });

  // Wait for Engineer task to complete (15s) and Navigator task
  console.log('Waiting 15 seconds for Engineer task to complete...');
  await new Promise((r) => setTimeout(r, 15000));

  // Open Alerts and accept Engineer satellite bus report
  await page.evaluate(() => {
    const els = Array.from(document.querySelectorAll('aside div, aside button'));
    const alerts = els.find(e => e.textContent && (e.textContent.includes('ALERT // 01') || e.textContent.includes('Alerts')));
    if (alerts) alerts.click();
  });
  await new Promise((r) => setTimeout(r, 800));

  // Click accept on satellite bus report
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const acc = btns.find(b => b.textContent && b.textContent.includes('Accept Equipment'));
    if (acc) acc.click();
  });
  await new Promise((r) => setTimeout(r, 1000));

  // Wait for Navigator rocket task to finish (15s)
  console.log('Waiting 15 seconds for Navigator rocket task to complete...');
  await new Promise((r) => setTimeout(r, 15000));

  // Open Alerts to show the final Falcon 9 Rocket report
  await page.evaluate(() => {
    const els = Array.from(document.querySelectorAll('aside div, aside button'));
    const alerts = els.find(e => e.textContent && (e.textContent.includes('ALERT // 01') || e.textContent.includes('Alerts')));
    if (alerts) alerts.click();
  });
  await new Promise((r) => setTimeout(r, 800));
  console.log('Capturing 06_rocket_alert_final.png...');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '06_rocket_alert_final.png') });

  // Click Accept Equipment on rocket to reach 100% Mission Commissioning!
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const acc = btns.find(b => b.textContent && b.textContent.includes('Accept Equipment'));
    if (acc) acc.click();
  });
  await new Promise((r) => setTimeout(r, 1000));
  console.log('Capturing 07_mission_complete_100.png...');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '07_mission_complete_100.png') });

  // Also capture real Weather map
  await page.evaluate(() => {
    const els = Array.from(document.querySelectorAll('aside div, aside button'));
    const weather = els.find(e => e.textContent && (e.textContent.includes('METEO // 02') || e.textContent.includes('Weather')));
    if (weather) weather.click();
  });
  await new Promise((r) => setTimeout(r, 800));
  console.log('Capturing weather map...');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'extra_weather_map.png') });

  // Also capture real Conflict tab
  await page.evaluate(() => {
    const els = Array.from(document.querySelectorAll('aside div, aside button'));
    const conflict = els.find(e => e.textContent && (e.textContent.includes('ALERT // 04') || e.textContent.includes('Conflict')));
    if (conflict) conflict.click();
  });
  await new Promise((r) => setTimeout(r, 800));
  console.log('Capturing conflict screen...');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'extra_conflict_resolution.png') });

  await browser.close();
  console.log('ALL UNIQUE ENGLISH SCREENSHOTS CAPTURED SUCCESSFULLY!');
}

capture().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});

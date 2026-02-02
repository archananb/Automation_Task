import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { chromium } from 'playwright-extra';
import stealth from 'puppeteer-extra-plugin-stealth';

// Apply stealth plugin
chromium.use(stealth());

test('test', async () => {
  const browser = await chromium.launch({ headless: false }); // Run in headed mode
  const context = await browser.newContext({
  userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'});
  let page = await context.newPage();
  await page.waitForTimeout(10000);
  
  await page.goto('https://www.epexspot.com/en/market-results?market_area=GB&auction=&trading_date=&delivery_date=2026-01-30&underlying_year=&modality=Continuous&sub_modality=&technology=&data_mode=table&period=&production_period=&product=30');
  slowMo: 5000; //delay
  
  //considered rows with data, rows that are empty are skipped
  const eachRow = [3,5,6,8,9,11,12,14,15,17,18,20,21,23,24];  
  
  for (const row of eachRow){
    const my_data = await page.locator(`#epex-md-common-data-container tr:nth-child(${row})`).textContent() ?? '';

    // only data from 4 columns (low, high, last and weight Avg) sliced
    const firstFourValues = my_data.split('\n').map(line => line.trim()).filter(line => line).slice(0, 4);             // take first 4 values
    
    //join the data, seperated by ',' , in a csv format  
    const csvRow = firstFourValues.join(' , ');
    
    //append the data to existing csv file, with a '\n' at the end
    fs.appendFileSync('prices.csv', csvRow + '\n', { encoding: 'utf-8'});
    
    //random delay added
    await page.waitForTimeout(Math.random() * (200 - 50) + 50);
  }

  //delay added to avoid captcha / captcha can be avoided on non-prod environments by disabling it
  await page.waitForTimeout(10000);
});
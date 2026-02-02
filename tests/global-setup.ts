
import * as fs from 'fs';

async function globalSetup() {
  const csvFile = 'prices.csv';

  // Create or reset CSV file
  const header = 'low , high , last , weight Avg\n';
  fs.writeFileSync(csvFile, header, { encoding: 'utf-8' });

  console.log('CSV file created with headers');
}

export default globalSetup;
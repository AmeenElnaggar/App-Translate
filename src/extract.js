const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const baseDir = './src/app/pages';
const outputBase = './public/assets/i18n';
const components = fs.readdirSync(baseDir);

components.forEach((comp) => {
  const compPath = path.join(baseDir, comp);
  if (fs.lstatSync(compPath).isDirectory()) {
    console.log(`Extracting translations for ${comp}...`);

    const outDir = path.join(outputBase, comp);
    if (!fs.existsSync(outDir)) {
      fs.mkdirSync(outDir, { recursive: true });
    }

    execSync(
      `npx ngx-translate-extract --input ${compPath} --output ${outDir}/en.json --clean --sort --format namespaced-json --key-as-default-value`,
      { stdio: 'inherit' }
    );

    execSync(
      `npx ngx-translate-extract --input ${compPath} --output ${outDir}/ar.json --clean --sort --format namespaced-json --key-as-default-value`,
      { stdio: 'inherit' }
    );
  }
});

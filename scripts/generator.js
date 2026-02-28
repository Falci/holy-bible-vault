import fs from 'fs';
import path from 'path';
import { db } from './database.js';
import { VAULT_PATH } from './config.js';
import { meta } from './generator.meta.js';
import { getTemplate } from './utils.js';

db.serialize(async () => {
  for (const { name, query, map, filename } of meta) {
    console.log(`Generating ${name}...`);
    await new Promise((resolve) => {
      db.all(query, [], (err, rows) => {
        if (err) {
          console.error(err.message);
          return;
        }
        console.log(`Found ${rows.length} ${name}(s)`);

        const template = getTemplate(name);

        rows.map(map).forEach((row) => {
          const filePath = path.join(VAULT_PATH, `${filename(row)}.md`);
          fs.mkdirSync(path.dirname(filePath), { recursive: true });

          const content = template(row);

          fs.writeFileSync(filePath, content);
        });
        resolve();
      });
    });
  }
});

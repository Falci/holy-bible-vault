import fs from 'fs';
import path from 'path';
import sqlite3 from 'sqlite3';
import csv from 'csv-parser';

// https://github.com/BradyStephenson/bible-data
// Commit: 1ccf0f57b086887e605c3bb5eb0e30556618d034
const CSV_DIRECTORY = process.env.CSV_DIRECTORY || '../bible-data';
const DB_NAME = './data/bible.db';

if (fs.existsSync(DB_NAME)) {
  fs.unlinkSync(DB_NAME);
}

const db = new sqlite3.Database(DB_NAME);

async function convertCsvToSqlite() {
  const files = fs.readdirSync(CSV_DIRECTORY).filter((f) => f.endsWith('.csv'));

  for (const file of files) {
    const tableName = path
      .parse(file)
      .name.replace('BibleData-', '')
      .replace(/[^a-zA-Z0-9]/g, '_');

    console.log(`Processing ${file} into table ${tableName}...`);
    await processFile(path.join(CSV_DIRECTORY, file), tableName);
  }

  db.close();
  console.log('🚀 All finished!');
}

function processFile(filePath, tableName) {
  return new Promise((resolve, reject) => {
    let stmt;
    let headersInitialized = false;

    const stream = fs.createReadStream(filePath).pipe(csv());

    stream.on('data', (row) => {
      if (!headersInitialized) {
        headersInitialized = true;
        stream.pause(); // Stop reading file

        const columns = Object.keys(row)
          .map((col) => `"${col.replace(/\uFEFF/g, '')}" TEXT`)
          .join(', ');
        const placeholders = Object.keys(row)
          .map(() => '?')
          .join(', ');

        // db.serialize ensures these happen in order
        db.serialize(() => {
          db.run(`CREATE TABLE "${tableName}" (${columns})`);
          db.run('BEGIN TRANSACTION'); // Start transaction for speed

          stmt = db.prepare(
            `INSERT INTO "${tableName}" VALUES (${placeholders})`
          );
          stmt.run(Object.values(row));

          stream.resume(); // Resume file reading
        });
        return;
      }

      stmt.run(Object.values(row));
    });

    stream.on('end', () => {
      if (stmt) {
        db.serialize(() => {
          stmt.finalize();
          db.run('COMMIT', (err) => {
            if (err) reject(err);
            else resolve();
          });
        });
      } else {
        resolve();
      }
    });

    stream.on('error', reject);
  });
}

convertCsvToSqlite().catch(console.error);

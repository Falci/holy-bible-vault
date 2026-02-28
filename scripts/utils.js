import fs from 'fs';
import path from 'path';
import Handlebars from 'handlebars';
import { db } from './database.js';

const __dirname = path.dirname(new URL(import.meta.url).pathname);
export const BOOKS_BY_NAME = {};
export const BOOKS_BY_ID = {};

db.serialize(() => {
  db.all('select book_name name, usx_code code from Book', [], (err, rows) => {
    if (err) {
      console.error(err.message);
      return;
    }
    rows.forEach(({ code, name }) => {
      BOOKS_BY_NAME[name] = code;
      BOOKS_BY_ID[code] = name;
    });
  });
});

export function era(value) {
  const num = parseInt(value, 10);
  if (num > 0) {
    return `${num} AD`;
  } else if (num < 0) {
    return `${-num} BC`;
  }
  return value;
}

Handlebars.registerHelper('era', era);

export function id(value) {
  if (typeof value === 'string') {
    return value.replace(/_1$/, '');
  }
  return value;
}

Handlebars.registerHelper('id', id);

export function ref(value) {
  if (typeof value === 'string') {
    const [, code, chapter, , verse] = /([0-9A-Z]{3})  ?(\d+)(:(\d+))?/.exec(
      value
    );
    const bookName = BOOKS_BY_ID[code];
    if (bookName) {
      const verseLabel = verse ? `:${verse}` : '';
      const verseLink = verse ? `#^${verse}` : '';
      return `[[books/${bookName}/${bookName} ${chapter}${verseLink}|${bookName} ${chapter}${verseLabel}]]`;
    }
  }
  return value;
}

Handlebars.registerHelper('ref', ref);

export const getTemplate = (templateName) => {
  const templateSource = fs.readFileSync(
    path.join(__dirname, `templates/${templateName}.hbs`),
    'utf-8'
  );
  return Handlebars.compile(templateSource);
};

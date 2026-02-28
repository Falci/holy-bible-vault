import sqlite3 from 'sqlite3';

const DB_NAME = './data/bible.db';

export const db = new sqlite3.Database(DB_NAME);

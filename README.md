# Holy Bible Vault

This project generates a [Obsidian](https://obsidian.md/) vault containing the text of the Bible, organized by book, chapter, and verse. The vault also includes semantic links between verses and people.

## Data Source

The Bible text is sourced from the [Brady Stephenson's Bible Data](https://github.com/BradyStephenson/bible-data) repository.

## Usage

2 Options:

### `vault` branch

The [vault branch](https://github.com/Falci/holy-bible-vault/tree/vault) contains the generated Obsidian vault. You can clone this branch directly to get the vault without needing to run the generation scripts.

### Generate the vault yourself

1. Clone the repository and navigate to the project directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the CSV to SQL conversion script to create the SQLite database:
   ```bash
   CSV_DIRECTORY=BradyStephenson/bible-data node scripts/csv-to-sql.js
   ```
4. Run the vault generation script to create the Obsidian vault:
   ```bash
   node scripts/generate-vault.js
   ```
5. The generated vault will be located in the `vault` directory. You can open this directory in Obsidian to explore the generated notes.

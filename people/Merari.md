---
type: person
person_id: Merari_1
---
# Merari 

## Tribe
Levi


## Relationships
 - [[books/Genesis/Genesis 46#^11|Genesis 46:11]]: son of [[Levi|Levi]] 
 - [[books/Exodus/Exodus 6#^19|Exodus 6:19]]: father of [[Mahli|Mahli]] 
 - [[books/Exodus/Exodus 6#^19|Exodus 6:19]]: father of [[Mushi|Mushi]] 
 - [[books/Numbers/Numbers 3#^35|Numbers 3:35]]: ancestor of [[Abihail|Abihail]] 
 - [[books/1 Chronicles/1 Chronicles 9#^14|1 Chronicles 9:14]]: ancestor of [[Hashabiah_2|Hashabiah]] 
 - [[books/1 Chronicles/1 Chronicles 24#^27|1 Chronicles 24:27]]: ancestor of [[Jaaziah|Jaaziah]] 
 - [[books/1 Chronicles/1 Chronicles 26#^10|1 Chronicles 26:10]]: ancestor of [[Hosah|Hosah]] 
 - [[books/2 Chronicles/2 Chronicles 29#^12|2 Chronicles 29:12]]: ancestor of [[Jehallelel_2|Jehallelel]] 
 - [[books/2 Chronicles/2 Chronicles 34#^12|2 Chronicles 34:12]]: ancestor of [[Jahath_6|Jahath]] 
 - [[books/2 Chronicles/2 Chronicles 34#^12|2 Chronicles 34:12]]: ancestor of [[Obadiah_8|Obadiah]] 
 - [[books/Ezra/Ezra 8#^19|Ezra 8:19]]: ancestor of [[Hashabiah_4|Hashabiah]] 
 - [[books/Ezra/Ezra 8#^19|Ezra 8:19]]: ancestor of [[Jeshaiah_4|Jeshaiah]] 
 - [[books/Nehemiah/Nehemiah 11#^14|Nehemiah 11:14]]: ancestor of [[Bunni_2|Bunni]] 


```dataviewjs
const currentPath = dv.current().file.path;
const chapters = dv.pages().where(p => p.type === "chapter");
let results = [];

for (let p of chapters) {
    // Load the actual text content of the chapter file
    const content = await dv.io.load(p.file.path);
    const lines = content.split('\n');

    // Find the line that links to the current file
    const matchingLine = lines.find(line => line.includes(`[[${currentPath.replace('.md', '')}`) || line.includes(`${p.file.outlinks.find(ol => ol.path === currentPath)?.display}]]`));

    if (matchingLine) {
        // Extract the anchor (the block ID after the ^)
        const anchorMatch = matchingLine.match(/\^(\d+)/);
        const anchor = anchorMatch ? anchorMatch[1] : "";
        
        // Construct display: "Exodus 2:5"
        const display = `${p.book} ${p.chapter}${anchor ? ":" + anchor : ""}`;
        
        // Link to the block: [[Exodus 2#^5|Exodus 2:5]]
        results.push(dv.fileLink(`${p.file.name}#^${anchor}`, false, display));
    }
}

dv.header(2, 'Mention in verses:')
if (results.length > 0) {
    dv.list(results);
} else {
	dv.paragraph('No verses found')
}
```
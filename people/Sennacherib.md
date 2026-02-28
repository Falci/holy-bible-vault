---
type: person
person_id: Sennacherib_1
---
# Sennacherib 



## Relationships
 - [[books/2 Kings/2 Kings 19#^37|2 Kings 19:37]]: killed by of [[Adrammelech|Adrammelech]] 
 - [[books/2 Kings/2 Kings 19#^37|2 Kings 19:37]]: killed by of [[Sharezer|Sharezer]] 
 - [[books/2 Kings/2 Kings 19#^37|2 Kings 19:37]]: father of [[Esarhaddon|Esarhaddon]] 
 - [[books/Isaiah/Isaiah 37#^38|Isaiah 37:38]]: father of [[Adrammelech|Adrammelech]] 
 - [[books/Isaiah/Isaiah 37#^38|Isaiah 37:38]]: father of [[Sharezer|Sharezer]] 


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
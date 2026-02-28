---
type: person
person_id: Jesse_1
---
# Jesse 

## Tribe
Judah


## Relationships
 - [[books/Ruth/Ruth 4#^17|Ruth 4:17]]: son of [[Obed|Obed]] 
 - [[books/Ruth/Ruth 4#^17|Ruth 4:17]]: father of [[David|David]] 
 - [[books/1 Samuel/1 Samuel 16#^6|1 Samuel 16:6]]: father of [[Eliab_3|Eliab]] 
 - [[books/1 Samuel/1 Samuel 16#^8|1 Samuel 16:8]]: father of [[Abinadab_2|Abinadab]] 
 - [[books/1 Samuel/1 Samuel 16#^9|1 Samuel 16:9]]: father of [[Shammah_2|Shammah]] 
 - [[books/1 Chronicles/1 Chronicles 2#^14|1 Chronicles 2:14]]: father of [[Nethanel_2|Nethanel]] 
 - [[books/1 Chronicles/1 Chronicles 2#^14|1 Chronicles 2:14]]: father of [[Raddai|Raddai]] 
 - [[books/1 Chronicles/1 Chronicles 2#^15|1 Chronicles 2:15]]: father of [[Ozem|Ozem]] 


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
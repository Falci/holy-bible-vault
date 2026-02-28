---
type: person
person_id: Gideon_1
---
# Gideon 

## Tribe
Manasseh


## Relationships
 - [[books/Judges/Judges 6#^11|Judges 6:11]]: son of [[Joash|Joash]] 
 - [[books/Judges/Judges 7#^10|Judges 7:10]]: master of [[Purah|Purah]] 
 - [[books/Judges/Judges 8#^20|Judges 8:20]]: father of [[Jether|Jether]] 
 - [[books/Judges/Judges 8#^21|Judges 8:21]]: killer of [[Zebah|Zebah]] 
 - [[books/Judges/Judges 8#^21|Judges 8:21]]: killer of [[Zalmunna|Zalmunna]] 
 - [[books/Judges/Judges 8#^31|Judges 8:31]]: father of [[Abimelech_2|Abimelech]] 
 - [[books/Judges/Judges 9#^5|Judges 9:5]]: father of [[Jotham|Jotham]] 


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
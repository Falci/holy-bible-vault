---
type: person
person_id: Perez_1
---
# Perez 

## Tribe
Judah


## Relationships
 - [[books/Genesis/Genesis 38#^29|Genesis 38:29]]: son of [[Judah|Judah]] 
 - [[books/Genesis/Genesis 38#^29|Genesis 38:29]]: son of [[Tamar|Tamar]] 
 - [[books/Genesis/Genesis 46#^12|Genesis 46:12]]: father of [[Hezron_2|Hezron]] 
 - [[books/Genesis/Genesis 46#^12|Genesis 46:12]]: father of [[Hamul|Hamul]] 
 - [[books/1 Chronicles/1 Chronicles 9#^4|1 Chronicles 9:4]]: ancestor of [[Bani_3|Bani]] 
 - [[books/1 Chronicles/1 Chronicles 27#^3|1 Chronicles 27:3]]: ancestor of [[Zabdiel|Zabdiel]] 
 - [[books/Nehemiah/Nehemiah 11#^4|Nehemiah 11:4]]: ancestor of [[Mahalalel_2|Mahalalel]] 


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
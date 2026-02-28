---
type: person
person_id: Reumah_1
---
# Reumah 



## Relationships
 - [[books/Genesis/Genesis 22#^24|Genesis 22:24]]: concubine of [[Nahor_2|Nahor]] 
 - [[books/Genesis/Genesis 22#^24|Genesis 22:24]]: mother of [[Tebah|Tebah]] 
 - [[books/Genesis/Genesis 22#^24|Genesis 22:24]]: mother of [[Gaham|Gaham]] 
 - [[books/Genesis/Genesis 22#^24|Genesis 22:24]]: mother of [[Tahash|Tahash]] 
 - [[books/Genesis/Genesis 22#^24|Genesis 22:24]]: mother of [[Maacah|Maacah]] 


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
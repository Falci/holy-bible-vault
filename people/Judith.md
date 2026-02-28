---
type: person
person_id: Judith_1
---
# Judith 

## Tribe
Hittite


## Relationships
 - [[books/Genesis/Genesis 26#^34|Genesis 26:34]]: wife of [[Esau|Esau]] 
 - [[books/Genesis/Genesis 26#^34|Genesis 26:34]]: daughter of [[Beeri|Beeri]] 
 - [[books/Genesis/Genesis 36#^2|Genesis 36:2]]: granddaughter of [[Zibeon|Zibeon]] 
 - [[books/Genesis/Genesis 36#^5|Genesis 36:5]]: mother of [[Jeush|Jeush]] 
 - [[books/Genesis/Genesis 36#^5|Genesis 36:5]]: mother of [[Jalam|Jalam]] 
 - [[books/Genesis/Genesis 36#^5|Genesis 36:5]]: mother of [[Korah|Korah]] 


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
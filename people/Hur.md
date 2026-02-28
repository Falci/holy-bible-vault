---
type: person
person_id: Hur_1
---
# Hur 

## Tribe
Judah


## Relationships
 - [[books/Exodus/Exodus 31#^2|Exodus 31:2]]: descendant of [[Judah|Judah]] 
 - [[books/Exodus/Exodus 31#^2|Exodus 31:2]]: father of [[Uri|Uri]] 
 - [[books/1 Chronicles/1 Chronicles 2#^20|1 Chronicles 2:20]]: son of [[Chelubai|Chelubai]] 
 - [[books/1 Chronicles/1 Chronicles 2#^50|1 Chronicles 2:50]]: father of [[Shobal_2|Shobal]] 
 - [[books/1 Chronicles/1 Chronicles 2#^51|1 Chronicles 2:51]]: father of [[Salma|Salma]] 
 - [[books/1 Chronicles/1 Chronicles 2#^51|1 Chronicles 2:51]]: father of [[Hareph|Hareph]] 
 - [[books/1 Chronicles/1 Chronicles 4#^4|1 Chronicles 4:4]]: father of [[Penuel|Penuel]] 
 - [[books/1 Chronicles/1 Chronicles 4#^4|1 Chronicles 4:4]]: father of [[Ezer_2|Ezer]] 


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
---
type: person
person_id: Shallum_7
---
# Shallum 

## Tribe
Levi


## Relationships
 - [[books/1 Chronicles/1 Chronicles 9#^19|1 Chronicles 9:19]]: son of [[Kore|Kore]] 
 - [[books/1 Chronicles/1 Chronicles 9#^21|1 Chronicles 9:21]]: father of [[Zechariah_4|Zechariah]] 
 - [[books/1 Chronicles/1 Chronicles 9#^31|1 Chronicles 9:31]]: father of [[Mattithiah|Mattithiah]] 
 - [[books/1 Chronicles/1 Chronicles 26#^2|1 Chronicles 26:2]]: father of [[Jediael_3|Jediael]] 
 - [[books/1 Chronicles/1 Chronicles 26#^2|1 Chronicles 26:2]]: father of [[Zebadiah_4|Zebadiah]] 
 - [[books/1 Chronicles/1 Chronicles 26#^2|1 Chronicles 26:2]]: father of [[Jathniel|Jathniel]] 
 - [[books/1 Chronicles/1 Chronicles 26#^3|1 Chronicles 26:3]]: father of [[Elam_3|Elam]] 
 - [[books/1 Chronicles/1 Chronicles 26#^3|1 Chronicles 26:3]]: father of [[Johanan_6|Johanan]] 
 - [[books/1 Chronicles/1 Chronicles 26#^3|1 Chronicles 26:3]]: father of [[Eliehoenai|Eliehoenai]] 
 - [[books/Jeremiah/Jeremiah 35#^4|Jeremiah 35:4]]: father of [[Maaseiah|Maaseiah]] 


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
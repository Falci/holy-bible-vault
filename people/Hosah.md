---
type: person
person_id: Hosah_1
---
# Hosah 

## Tribe
Levi


## Relationships
 - [[books/1 Chronicles/1 Chronicles 16#^38|1 Chronicles 16:38]]: descendant of [[Levi|Levi]] 
 - [[books/1 Chronicles/1 Chronicles 26#^10|1 Chronicles 26:10]]: descendant of [[Merari|Merari]] 
 - [[books/1 Chronicles/1 Chronicles 26#^10|1 Chronicles 26:10]]: father of [[Shimri_3|Shimri]] 
 - [[books/1 Chronicles/1 Chronicles 26#^11|1 Chronicles 26:11]]: father of [[Hilkiah_5|Hilkiah]] 
 - [[books/1 Chronicles/1 Chronicles 26#^11|1 Chronicles 26:11]]: father of [[Tebaliah|Tebaliah]] 
 - [[books/1 Chronicles/1 Chronicles 26#^11|1 Chronicles 26:11]]: father of [[Zechariah_7|Zechariah]] 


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
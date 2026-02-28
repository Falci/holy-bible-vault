---
type: person
person_id: Zechariah_13
---
# Zechariah 

## Tribe
Levi


## Relationships
 - [[books/Ezra/Ezra 5#^1|Ezra 5:1]]: grandson of [[Iddo_5|Iddo]] 
 - [[books/Nehemiah/Nehemiah 8#^4|Nehemiah 8:4]]: descendant of [[Levi|Levi]] 
 - [[books/Nehemiah/Nehemiah 12#^16|Nehemiah 12:16]]: grandson of [[Iddo_6|Iddo]] 
 - [[books/Zechariah/Zechariah 1#^1|Zechariah 1:1]]: son of [[Berechiah_6|Berechiah]] 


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
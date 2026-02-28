---
type: person
person_id: Kohath_1
---
# Kohath 

## Tribe
Levi


## Relationships
 - [[books/Genesis/Genesis 46#^11|Genesis 46:11]]: son of [[Levi|Levi]] 
 - [[books/Exodus/Exodus 6#^18|Exodus 6:18]]: father of [[Amram|Amram]] 
 - [[books/Exodus/Exodus 6#^18|Exodus 6:18]]: father of [[Izhar|Izhar]] 
 - [[books/Exodus/Exodus 6#^18|Exodus 6:18]]: father of [[Hebron|Hebron]] 
 - [[books/Exodus/Exodus 6#^18|Exodus 6:18]]: father of [[Uzziel|Uzziel]] 
 - [[books/Exodus/Exodus 6#^20|Exodus 6:20]]: brother of [[Jochebed|Jochebed]] 
 - [[books/2 Chronicles/2 Chronicles 29#^12|2 Chronicles 29:12]]: ancestor of [[Azariah_13|Azariah]] 
 - [[books/2 Chronicles/2 Chronicles 34#^12|2 Chronicles 34:12]]: ancestor of [[Zechariah_15|Zechariah]] 
 - [[books/2 Chronicles/2 Chronicles 34#^12|2 Chronicles 34:12]]: ancestor of [[Meshullam_7|Meshullam]] 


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
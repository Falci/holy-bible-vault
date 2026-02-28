---
type: person
person_id: Jehoshaphat_3
---
# Jehoshaphat 

## Tribe
Judah


## Relationships
 - [[books/1 Kings/1 Kings 15#^24|1 Kings 15:24]]: son of [[Asa|Asa]] 
 - [[books/1 Kings/1 Kings 22#^42|1 Kings 22:42]]: son of [[Azubah|Azubah]] 
 - [[books/1 Kings/1 Kings 22#^50|1 Kings 22:50]]: father of [[Jehoram|Jehoram]] 
 - [[books/2 Chronicles/2 Chronicles 21#^2|2 Chronicles 21:2]]: father of [[Azariah_9|Azariah]] 
 - [[books/2 Chronicles/2 Chronicles 21#^2|2 Chronicles 21:2]]: father of [[Jehiel_3|Jehiel]] 
 - [[books/2 Chronicles/2 Chronicles 21#^2|2 Chronicles 21:2]]: father of [[Zechariah_11|Zechariah]] 
 - [[books/2 Chronicles/2 Chronicles 21#^2|2 Chronicles 21:2]]: father of [[Azaryahu|Azaryahu]] 
 - [[books/2 Chronicles/2 Chronicles 21#^2|2 Chronicles 21:2]]: father of [[Michael_7|Michael]] 
 - [[books/2 Chronicles/2 Chronicles 21#^2|2 Chronicles 21:2]]: father of [[Sephatiah|Sephatiah]] 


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
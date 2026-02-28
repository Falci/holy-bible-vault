---
type: person
person_id: Jehoram_1
---
# Jehoram 

## Tribe
Judah


## Relationships
 - [[books/1 Kings/1 Kings 22#^50|1 Kings 22:50]]: son of [[Jehoshaphat_3|Jehoshaphat]] 
 - [[books/2 Kings/2 Kings 8#^25|2 Kings 8:25]]: father of [[Ahaziah_2|Ahaziah]] 
 - [[books/2 Kings/2 Kings 8#^18|2 Kings 8:18]]: husband of [[Athaliah|Athaliah]] 
 - [[books/2 Kings/2 Kings 11#^2|2 Kings 11:2]]: father of [[Jehosheba|Jehosheba]] 
 - [[books/2 Chronicles/2 Chronicles 21#^4|2 Chronicles 21:4]]: killer of [[Azariah_9|Azariah]] 
 - [[books/2 Chronicles/2 Chronicles 21#^4|2 Chronicles 21:4]]: killer of [[Jehiel_3|Jehiel]] 
 - [[books/2 Chronicles/2 Chronicles 21#^4|2 Chronicles 21:4]]: killer of [[Zechariah_11|Zechariah]] 
 - [[books/2 Chronicles/2 Chronicles 21#^4|2 Chronicles 21:4]]: killer of [[Azaryahu|Azaryahu]] 
 - [[books/2 Chronicles/2 Chronicles 21#^4|2 Chronicles 21:4]]: killer of [[Michael_7|Michael]] 
 - [[books/2 Chronicles/2 Chronicles 21#^4|2 Chronicles 21:4]]: killer of [[Sephatiah|Sephatiah]] 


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
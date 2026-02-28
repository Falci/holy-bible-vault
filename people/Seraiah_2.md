---
type: person
person_id: Seraiah_2
---
# Seraiah 

## Tribe
Levi


## Relationships
 - [[books/2 Kings/2 Kings 25#^18|2 Kings 25:18]]: descendant of [[Aaron|Aaron]] 
 - [[books/1 Chronicles/1 Chronicles 6#^14|1 Chronicles 6:14]]: son of [[Azariah_7|Azariah]] 
 - [[books/1 Chronicles/1 Chronicles 6#^14|1 Chronicles 6:14]]: father of [[Jehozadak|Jehozadak]] 
 - [[books/Ezra/Ezra 7#^1|Ezra 7:1]]: ancestor of [[Ezra|Ezra]] 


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
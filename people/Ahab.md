---
type: person
person_id: Ahab_1
---
# Ahab 



## Relationships
 - [[books/1 Kings/1 Kings 16#^28|1 Kings 16:28]]: son of [[Omri|Omri]] 
 - [[books/1 Kings/1 Kings 16#^31|1 Kings 16:31]]: husband of [[Jezebel|Jezebel]] 
 - [[books/1 Kings/1 Kings 22#^26|1 Kings 22:26]]: father of [[Joash_2|Joash]] 
 - [[books/1 Kings/1 Kings 22#^40|1 Kings 22:40]]: father of [[Ahaziah|Ahaziah]] 
 - [[books/2 Kings/2 Kings 3#^1|2 Kings 3:1]]: father of [[Jehoram_2|Jehoram]] 
 - [[books/2 Kings/2 Kings 8#^18|2 Kings 8:18]]: father of [[Athaliah|Athaliah]] 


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
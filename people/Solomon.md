---
type: person
person_id: Solomon_1
---
# Solomon 

## Tribe
Judah


## Relationships
 - [[books/2 Samuel/2 Samuel 5#^14|2 Samuel 5:14]]: son of [[David|David]] 
 - [[books/2 Samuel/2 Samuel 12#^24|2 Samuel 12:24]]: son of [[Bathsheba|Bathsheba]] 
 - [[books/1 Kings/1 Kings 3#^1|1 Kings 3:1]]: son-in-law of [[Pharaoh_5|Pharaoh]] 
 - [[books/1 Kings/1 Kings 4#^11|1 Kings 4:11]]: father of [[Taphath|Taphath]] 
 - [[books/1 Kings/1 Kings 4#^15|1 Kings 4:15]]: father of [[Basemath_2|Basemath]] 
 - [[books/1 Kings/1 Kings 11#^43|1 Kings 11:43]]: father of [[Rehoboam|Rehoboam]] 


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
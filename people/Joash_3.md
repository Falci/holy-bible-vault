---
type: person
person_id: Joash_3
---
# Joash 

## Tribe
Judah


## Relationships
 - [[books/2 Kings/2 Kings 11#^2|2 Kings 11:2]]: nephew of [[Jehosheba|Jehosheba]] 
 - [[books/2 Kings/2 Kings 11#^2|2 Kings 11:2]]: son of [[Ahaziah_2|Ahaziah]] 
 - [[books/2 Kings/2 Kings 12#^1|2 Kings 12:1]]: son of [[Zibiah|Zibiah]] 
 - [[books/2 Kings/2 Kings 12#^21|2 Kings 12:21]]: master of [[Jozacar|Jozacar]] 
 - [[books/2 Kings/2 Kings 12#^21|2 Kings 12:21]]: master of [[Jehozabad|Jehozabad]] 
 - [[books/2 Kings/2 Kings 12#^21|2 Kings 12:21]]: killed by of [[Jozacar|Jozacar]] 
 - [[books/2 Kings/2 Kings 12#^21|2 Kings 12:21]]: killed by of [[Jehozabad|Jehozabad]] 
 - [[books/2 Kings/2 Kings 12#^21|2 Kings 12:21]]: father of [[Amaziah|Amaziah]] 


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
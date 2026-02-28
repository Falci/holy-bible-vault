---
type: person
person_id: Eliphaz_1
---
# Eliphaz 

## Tribe
Edomite


## Relationships
 - [[books/Genesis/Genesis 36#^4|Genesis 36:4]]: son of [[Esau|Esau]] 
 - [[books/Genesis/Genesis 36#^4|Genesis 36:4]]: son of [[Basemath|Basemath]] 
 - [[books/Genesis/Genesis 36#^11|Genesis 36:11]]: father of [[Teman|Teman]] 
 - [[books/Genesis/Genesis 36#^11|Genesis 36:11]]: father of [[Omar|Omar]] 
 - [[books/Genesis/Genesis 36#^11|Genesis 36:11]]: father of [[Zepho|Zepho]] 
 - [[books/Genesis/Genesis 36#^11|Genesis 36:11]]: father of [[Gatam|Gatam]] 
 - [[books/Genesis/Genesis 36#^11|Genesis 36:11]]: father of [[Kenaz|Kenaz]] 
 - [[books/Genesis/Genesis 36#^12|Genesis 36:12]]: concubinator of [[Timna|Timna]] 
 - [[books/Genesis/Genesis 36#^12|Genesis 36:12]]: father of [[Amalek|Amalek]] 
 - [[books/Genesis/Genesis 36#^16|Genesis 36:16]]: father of [[Korah_2|Korah]] 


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
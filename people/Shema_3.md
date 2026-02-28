---
type: person
person_id: Shema_3
---
# Shema 

## Tribe
Benjamin


## Relationships
 - [[books/1 Chronicles/1 Chronicles 8#^13|1 Chronicles 8:13]]: son of [[Elpaal|Elpaal]] 
 - [[books/1 Chronicles/1 Chronicles 8#^19|1 Chronicles 8:19]]: father of [[Jakim|Jakim]] 
 - [[books/1 Chronicles/1 Chronicles 8#^19|1 Chronicles 8:19]]: father of [[Zichri_2|Zichri]] 
 - [[books/1 Chronicles/1 Chronicles 8#^19|1 Chronicles 8:19]]: father of [[Zabdi_2|Zabdi]] 
 - [[books/1 Chronicles/1 Chronicles 8#^20|1 Chronicles 8:20]]: father of [[Elienai|Elienai]] 
 - [[books/1 Chronicles/1 Chronicles 8#^20|1 Chronicles 8:20]]: father of [[Zillethai|Zillethai]] 
 - [[books/1 Chronicles/1 Chronicles 8#^20|1 Chronicles 8:20]]: father of [[Eliel_2|Eliel]] 
 - [[books/1 Chronicles/1 Chronicles 8#^21|1 Chronicles 8:21]]: father of [[Adaiah_3|Adaiah]] 
 - [[books/1 Chronicles/1 Chronicles 8#^21|1 Chronicles 8:21]]: father of [[Beraiah|Beraiah]] 
 - [[books/1 Chronicles/1 Chronicles 8#^21|1 Chronicles 8:21]]: father of [[Shimrath|Shimrath]] 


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
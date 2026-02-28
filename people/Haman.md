---
type: person
person_id: Haman_1
---
# Haman 



## Relationships
 - [[books/Esther/Esther 3#^1|Esther 3:1]]: son of [[Hammedatha|Hammedatha]] 
 - [[books/Esther/Esther 9#^7|Esther 9:7]]: father of [[Parshandatha|Parshandatha]] 
 - [[books/Esther/Esther 9#^7|Esther 9:7]]: father of [[Dalphon|Dalphon]] 
 - [[books/Esther/Esther 9#^7|Esther 9:7]]: father of [[Aspatha|Aspatha]] 
 - [[books/Esther/Esther 9#^8|Esther 9:8]]: father of [[Poratha|Poratha]] 
 - [[books/Esther/Esther 9#^8|Esther 9:8]]: father of [[Adalia|Adalia]] 
 - [[books/Esther/Esther 9#^8|Esther 9:8]]: father of [[Aridatha|Aridatha]] 
 - [[books/Esther/Esther 9#^9|Esther 9:9]]: father of [[Parmashta|Parmashta]] 
 - [[books/Esther/Esther 9#^9|Esther 9:9]]: father of [[Arisai|Arisai]] 
 - [[books/Esther/Esther 9#^9|Esther 9:9]]: father of [[Aridai|Aridai]] 
 - [[books/Esther/Esther 9#^9|Esther 9:9]]: father of [[Vaizatha|Vaizatha]] 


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
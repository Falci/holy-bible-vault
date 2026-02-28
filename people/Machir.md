---
type: person
person_id: Machir_1
---
# Machir 

## Tribe
Manasseh


## Relationships
 - [[books/Genesis/Genesis 50#^23|Genesis 50:23]]: son of [[Manasseh|Manasseh]] 
 - [[books/Numbers/Numbers 26#^29|Numbers 26:29]]: father of [[Gilead|Gilead]] 
 - [[books/1 Chronicles/1 Chronicles 2#^21|1 Chronicles 2:21]]: father of [[Abijah_3|Abijah]] 
 - [[books/1 Chronicles/1 Chronicles 7#^15|1 Chronicles 7:15]]: husband of [[Maacah_5|Maacah]] 
 - [[books/1 Chronicles/1 Chronicles 7#^15|1 Chronicles 7:15]]: husband of [[Zelophehad_2|Zelophehad]] 
 - [[books/1 Chronicles/1 Chronicles 7#^16|1 Chronicles 7:16]]: father of [[Peresh|Peresh]] 
 - [[books/1 Chronicles/1 Chronicles 7#^16|1 Chronicles 7:16]]: father of [[Sheresh|Sheresh]] 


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
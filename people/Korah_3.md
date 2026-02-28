---
type: person
person_id: Korah_3
---
# Korah 

## Tribe
Levi


## Relationships
 - [[books/Exodus/Exodus 6#^21|Exodus 6:21]]: son of [[Izhar|Izhar]] 
 - [[books/Exodus/Exodus 6#^24|Exodus 6:24]]: father of [[Assir|Assir]] 
 - [[books/Exodus/Exodus 6#^24|Exodus 6:24]]: father of [[Elkanah|Elkanah]] 
 - [[books/Exodus/Exodus 6#^24|Exodus 6:24]]: father of [[Abiasaph|Abiasaph]] 
 - [[books/1 Chronicles/1 Chronicles 9#^19|1 Chronicles 9:19]]: ancestor of [[Akkub_2|Akkub]] 
 - [[books/1 Chronicles/1 Chronicles 9#^19|1 Chronicles 9:19]]: ancestor of [[Talmon|Talmon]] 
 - [[books/1 Chronicles/1 Chronicles 9#^19|1 Chronicles 9:19]]: ancestor of [[Ahiman_2|Ahiman]] 
 - [[books/1 Chronicles/1 Chronicles 12#^6|1 Chronicles 12:6]]: ancestor of [[Elkanah_7|Elkanah]] 
 - [[books/1 Chronicles/1 Chronicles 12#^6|1 Chronicles 12:6]]: ancestor of [[Isshiah_2|Isshiah]] 
 - [[books/1 Chronicles/1 Chronicles 12#^6|1 Chronicles 12:6]]: ancestor of [[Azarel|Azarel]] 
 - [[books/1 Chronicles/1 Chronicles 12#^6|1 Chronicles 12:6]]: ancestor of [[Joezer|Joezer]] 
 - [[books/1 Chronicles/1 Chronicles 12#^6|1 Chronicles 12:6]]: ancestor of [[Jashobeam|Jashobeam]] 
 - [[books/1 Chronicles/1 Chronicles 9#^19|1 Chronicles 9:19]]: ancestor of [[Kore|Kore]] 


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
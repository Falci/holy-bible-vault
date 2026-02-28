---
type: person
person_id: Zophah_1
---
# Zophah 

## Tribe
Asher


## Relationships
 - [[books/1 Chronicles/1 Chronicles 7#^35|1 Chronicles 7:35]]: son of [[Hotham|Hotham]] 
 - [[books/1 Chronicles/1 Chronicles 7#^36|1 Chronicles 7:36]]: father of [[Suah|Suah]] 
 - [[books/1 Chronicles/1 Chronicles 7#^36|1 Chronicles 7:36]]: father of [[Harnepher|Harnepher]] 
 - [[books/1 Chronicles/1 Chronicles 7#^36|1 Chronicles 7:36]]: father of [[Shual|Shual]] 
 - [[books/1 Chronicles/1 Chronicles 7#^36|1 Chronicles 7:36]]: father of [[Beri|Beri]] 
 - [[books/1 Chronicles/1 Chronicles 7#^36|1 Chronicles 7:36]]: father of [[Imrah|Imrah]] 
 - [[books/1 Chronicles/1 Chronicles 7#^37|1 Chronicles 7:37]]: father of [[Bezer|Bezer]] 
 - [[books/1 Chronicles/1 Chronicles 7#^37|1 Chronicles 7:37]]: father of [[Hodaviah_3|Hodaviah]] 
 - [[books/1 Chronicles/1 Chronicles 7#^37|1 Chronicles 7:37]]: father of [[Shamma|Shamma]] 
 - [[books/1 Chronicles/1 Chronicles 7#^37|1 Chronicles 7:37]]: father of [[Shilshah|Shilshah]] 
 - [[books/1 Chronicles/1 Chronicles 7#^37|1 Chronicles 7:37]]: father of [[Ithran_2|Ithran]] 
 - [[books/1 Chronicles/1 Chronicles 7#^37|1 Chronicles 7:37]]: father of [[Beera|Beera]] 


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
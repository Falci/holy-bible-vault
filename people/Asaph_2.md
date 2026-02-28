---
type: person
person_id: Asaph_2
---
# Asaph 

## Tribe
Levi


## Relationships
 - [[books/1 Chronicles/1 Chronicles 6#^39|1 Chronicles 6:39]]: son of [[Berechiah_2|Berechiah]] 
 - [[books/1 Chronicles/1 Chronicles 25#^2|1 Chronicles 25:2]]: father of [[Zaccur_4|Zaccur]] 
 - [[books/1 Chronicles/1 Chronicles 25#^2|1 Chronicles 25:2]]: father of [[Joseph_3|Joseph]] 
 - [[books/1 Chronicles/1 Chronicles 25#^2|1 Chronicles 25:2]]: father of [[Nethaniah_2|Nethaniah]] 
 - [[books/1 Chronicles/1 Chronicles 25#^2|1 Chronicles 25:2]]: father of [[Asharelah|Asharelah]] 
 - [[books/2 Chronicles/2 Chronicles 29#^13|2 Chronicles 29:13]]: ancestor of [[Zechariah_14|Zechariah]] 
 - [[books/2 Chronicles/2 Chronicles 29#^13|2 Chronicles 29:13]]: ancestor of [[Mattaniah_4|Mattaniah]] 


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
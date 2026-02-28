---
type: person
person_id: Hebron_1
---
# Hebron 

## Tribe
Levi


## Relationships
 - [[books/Exodus/Exodus 6#^18|Exodus 6:18]]: son of [[Kohath|Kohath]] 
 - [[books/1 Chronicles/1 Chronicles 15#^9|1 Chronicles 15:9]]: ancestor of [[Eliel_7|Eliel]] 
 - [[books/1 Chronicles/1 Chronicles 23#^19|1 Chronicles 23:19]]: ancestor of [[Jeriah|Jeriah]] 
 - [[books/1 Chronicles/1 Chronicles 23#^19|1 Chronicles 23:19]]: ancestor of [[Amariah_3|Amariah]] 
 - [[books/1 Chronicles/1 Chronicles 23#^19|1 Chronicles 23:19]]: ancestor of [[Jahaziel_2|Jahaziel]] 
 - [[books/1 Chronicles/1 Chronicles 23#^19|1 Chronicles 23:19]]: ancestor of [[Jekameam|Jekameam]] 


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
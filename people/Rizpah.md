---
type: person
person_id: Rizpah_1
---
# Rizpah 



## Relationships
 - [[books/2 Samuel/2 Samuel 3#^7|2 Samuel 3:7]]: concubine of [[Saul|Saul]] 
 - [[books/2 Samuel/2 Samuel 3#^7|2 Samuel 3:7]]: daughter of [[Aiah_2|Aiah]] 
 - [[books/2 Samuel/2 Samuel 21#^8|2 Samuel 21:8]]: mother of [[Armoni|Armoni]] 
 - [[books/2 Samuel/2 Samuel 21#^8|2 Samuel 21:8]]: mother of [[Mephibosheth_2|Mephibosheth]] 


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
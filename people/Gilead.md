---
type: person
person_id: Gilead_1
---
# Gilead 

## Tribe
Reuben


## Relationships
 - [[books/Numbers/Numbers 26#^29|Numbers 26:29]]: son of [[Machir|Machir]] 
 - [[books/Numbers/Numbers 26#^30|Numbers 26:30]]: father of [[Iezer|Iezer]] 
 - [[books/Numbers/Numbers 26#^30|Numbers 26:30]]: father of [[Helek|Helek]] 
 - [[books/Numbers/Numbers 26#^31|Numbers 26:31]]: father of [[Asriel|Asriel]] 
 - [[books/Numbers/Numbers 26#^31|Numbers 26:31]]: father of [[Shechem_2|Shechem]] 
 - [[books/Numbers/Numbers 26#^32|Numbers 26:32]]: father of [[Shemida|Shemida]] 
 - [[books/Numbers/Numbers 26#^32|Numbers 26:32]]: father of [[Hepher|Hepher]] 
 - [[books/1 Chronicles/1 Chronicles 7#^18|1 Chronicles 7:18]]: brother of [[Hammolecheth|Hammolecheth]] 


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
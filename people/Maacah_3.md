---
type: person
person_id: Maacah_3
---
# Maacah 



## Relationships
 - [[books/1 Kings/1 Kings 15#^2|1 Kings 15:2]]: mother of [[Abijam|Abijam]] 
 - [[books/1 Kings/1 Kings 15#^2|1 Kings 15:2]]: daughter of [[Abishalom|Abishalom]] 
 - [[books/1 Kings/1 Kings 15#^10|1 Kings 15:10]]: mother of [[Asa|Asa]] 
 - [[books/2 Chronicles/2 Chronicles 11#^20|2 Chronicles 11:20]]: mother of [[Attai_3|Attai]] 
 - [[books/2 Chronicles/2 Chronicles 11#^20|2 Chronicles 11:20]]: mother of [[Ziza_2|Ziza]] 
 - [[books/2 Chronicles/2 Chronicles 11#^20|2 Chronicles 11:20]]: mother of [[Shelomith_4|Shelomith]] 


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
---
type: person
person_id: Bathsheba_1
---
# Bathsheba 



## Relationships
 - [[books/2 Samuel/2 Samuel 11#^3|2 Samuel 11:3]]: daughter of [[Eliam|Eliam]] 
 - [[books/2 Samuel/2 Samuel 11#^3|2 Samuel 11:3]]: wife of [[Uriah|Uriah]] 
 - [[books/2 Samuel/2 Samuel 11#^27|2 Samuel 11:27]]: wife of [[David|David]] 
 - [[books/2 Samuel/2 Samuel 12#^24|2 Samuel 12:24]]: mother of [[Solomon|Solomon]] 
 - [[books/1 Chronicles/1 Chronicles 3#^5|1 Chronicles 3:5]]: mother of [[Shammua_2|Shammua]] 
 - [[books/1 Chronicles/1 Chronicles 3#^5|1 Chronicles 3:5]]: mother of [[Shobab|Shobab]] 
 - [[books/1 Chronicles/1 Chronicles 3#^5|1 Chronicles 3:5]]: mother of [[Nathan|Nathan]] 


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
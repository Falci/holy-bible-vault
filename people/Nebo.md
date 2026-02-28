---
type: person
person_id: Nebo_1
---
# Nebo 



## Relationships
 - [[books/Ezra/Ezra 2#^29|Ezra 2:29]]: descendant of [[Jacob|Jacob]] 
 - [[books/Ezra/Ezra 10#^43|Ezra 10:43]]: ancestor of [[Jeiel_8|Jeiel]] 
 - [[books/Ezra/Ezra 10#^43|Ezra 10:43]]: ancestor of [[Mattithiah_4|Mattithiah]] 
 - [[books/Ezra/Ezra 10#^43|Ezra 10:43]]: ancestor of [[Zabad_6|Zabad]] 
 - [[books/Ezra/Ezra 10#^43|Ezra 10:43]]: ancestor of [[Zebina|Zebina]] 
 - [[books/Ezra/Ezra 10#^43|Ezra 10:43]]: ancestor of [[Jaddai|Jaddai]] 
 - [[books/Ezra/Ezra 10#^43|Ezra 10:43]]: ancestor of [[Joel_9|Joel]] 
 - [[books/Ezra/Ezra 10#^43|Ezra 10:43]]: ancestor of [[Benaiah_10|Benaiah]] 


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
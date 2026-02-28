---
type: person
person_id: Hashum_1
---
# Hashum 



## Relationships
 - [[books/Ezra/Ezra 2#^19|Ezra 2:19]]: descendant of [[Jacob|Jacob]] 
 - [[books/Ezra/Ezra 10#^33|Ezra 10:33]]: ancestor of [[Mattenai|Mattenai]] 
 - [[books/Ezra/Ezra 10#^33|Ezra 10:33]]: ancestor of [[Mattattah|Mattattah]] 
 - [[books/Ezra/Ezra 10#^33|Ezra 10:33]]: ancestor of [[Zabad_5|Zabad]] 
 - [[books/Ezra/Ezra 10#^33|Ezra 10:33]]: ancestor of [[Eliphelet_6|Eliphelet]] 
 - [[books/Ezra/Ezra 10#^33|Ezra 10:33]]: ancestor of [[Jeremai|Jeremai]] 
 - [[books/Ezra/Ezra 10#^33|Ezra 10:33]]: ancestor of [[Manasseh_5|Manasseh]] 
 - [[books/Ezra/Ezra 10#^33|Ezra 10:33]]: ancestor of [[Shimei_15|Shimei]] 
 - [[books/Nehemiah/Nehemiah 8#^4|Nehemiah 8:4]]: descendant of [[Levi|Levi]] 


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
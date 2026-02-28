---
type: person
person_id: Harim_2
---
# Harim 



## Relationships
 - [[books/Ezra/Ezra 2#^32|Ezra 2:32]]: descendant of [[Jacob|Jacob]] 
 - [[books/Ezra/Ezra 10#^31|Ezra 10:31]]: ancestor of [[Eliezer_8|Eliezer]] 
 - [[books/Ezra/Ezra 10#^31|Ezra 10:31]]: ancestor of [[Isshijah|Isshijah]] 
 - [[books/Ezra/Ezra 10#^31|Ezra 10:31]]: ancestor of [[Malchijah_6|Malchijah]] 
 - [[books/Ezra/Ezra 10#^31|Ezra 10:31]]: ancestor of [[Shemaiah_16|Shemaiah]] 
 - [[books/Ezra/Ezra 10#^31|Ezra 10:31]]: ancestor of [[Shimeon|Shimeon]] 
 - [[books/Ezra/Ezra 10#^32|Ezra 10:32]]: ancestor of [[Benjamin_3|Benjamin]] 
 - [[books/Ezra/Ezra 10#^32|Ezra 10:32]]: ancestor of [[Malluch_3|Malluch]] 
 - [[books/Ezra/Ezra 10#^32|Ezra 10:32]]: ancestor of [[Shemariah_3|Shemariah]] 
 - [[books/Nehemiah/Nehemiah 12#^15|Nehemiah 12:15]]: father of [[Adna_2|Adna]] 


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
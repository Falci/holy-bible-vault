---
type: person
person_id: Eliakim_2
---
# Eliakim 



## Relationships
 - [[books/2 Kings/2 Kings 23#^34|2 Kings 23:34]]: son of [[Josiah|Josiah]] 
 - [[books/2 Kings/2 Kings 23#^36|2 Kings 23:36]]: son of [[Zebidah|Zebidah]] 
 - [[books/2 Kings/2 Kings 24#^6|2 Kings 24:6]]: father of [[Jehoiachin|Jehoiachin]] 
 - [[books/1 Chronicles/1 Chronicles 3#^16|1 Chronicles 3:16]]: father of [[Zedekiah_2|Zedekiah]] 
 - [[books/Jeremiah/Jeremiah 36#^26|Jeremiah 36:26]]: father of [[Jerahmeel_3|Jerahmeel]] 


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
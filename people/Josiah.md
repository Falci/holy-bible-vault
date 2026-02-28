---
type: person
person_id: Josiah_1
---
# Josiah 



## Relationships
 - [[books/1 Kings/1 Kings 13#^2|1 Kings 13:2]]: descendant of [[David|David]] 
 - [[books/2 Kings/2 Kings 21#^26|2 Kings 21:26]]: son of [[Amon_2|Amon]] 
 - [[books/2 Kings/2 Kings 22#^1|2 Kings 22:1]]: son of [[Jedidah|Jedidah]] 
 - [[books/2 Kings/2 Kings 23#^30|2 Kings 23:30]]: father of [[Jehoahaz_2|Jehoahaz]] 
 - [[books/2 Kings/2 Kings 23#^34|2 Kings 23:34]]: father of [[Eliakim_2|Eliakim]] 
 - [[books/2 Kings/2 Kings 24#^18|2 Kings 24:18]]: father of [[Mattaniah|Mattaniah]] 
 - [[books/1 Chronicles/1 Chronicles 3#^15|1 Chronicles 3:15]]: father of [[Shallum_4|Shallum]] 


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
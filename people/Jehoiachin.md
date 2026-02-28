---
type: person
person_id: Jehoiachin_1
---
# Jehoiachin 



## Relationships
 - [[books/2 Kings/2 Kings 24#^6|2 Kings 24:6]]: son of [[Eliakim_2|Eliakim]] 
 - [[books/2 Kings/2 Kings 24#^8|2 Kings 24:8]]: son of [[Nehushta|Nehushta]] 
 - [[books/1 Chronicles/1 Chronicles 3#^17|1 Chronicles 3:17]]: father of [[Shealtiel|Shealtiel]] 
 - [[books/1 Chronicles/1 Chronicles 3#^18|1 Chronicles 3:18]]: father of [[Malchiram|Malchiram]] 
 - [[books/1 Chronicles/1 Chronicles 3#^18|1 Chronicles 3:18]]: father of [[Pedaiah_2|Pedaiah]] 
 - [[books/1 Chronicles/1 Chronicles 3#^18|1 Chronicles 3:18]]: father of [[Shenazzar|Shenazzar]] 
 - [[books/1 Chronicles/1 Chronicles 3#^18|1 Chronicles 3:18]]: father of [[Jekamiah_2|Jekamiah]] 
 - [[books/1 Chronicles/1 Chronicles 3#^18|1 Chronicles 3:18]]: father of [[Hoshama|Hoshama]] 
 - [[books/1 Chronicles/1 Chronicles 3#^18|1 Chronicles 3:18]]: father of [[Nedabiah|Nedabiah]] 
 - [[books/Esther/Esther 2#^6|Esther 2:6]]: exiled by of [[Nebuchadnezzar|Nebuchadnezzar]] 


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
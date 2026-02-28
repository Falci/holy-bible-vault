---
type: person
person_id: Benaiah_1
---
# Benaiah 

## Tribe
Levi


## Relationships
 - [[books/2 Samuel/2 Samuel 8#^18|2 Samuel 8:18]]: son of [[Jehoiada|Jehoiada]] 
 - [[books/1 Kings/1 Kings 2#^25|1 Kings 2:25]]: killer of [[Adonijah|Adonijah]] 
 - [[books/1 Kings/1 Kings 2#^34|1 Kings 2:34]]: killer of [[Joab|Joab]] 
 - [[books/1 Kings/1 Kings 2#^46|1 Kings 2:46]]: killer of [[Shimei_2|Shimei]] 
 - [[books/1 Chronicles/1 Chronicles 27#^6|1 Chronicles 27:6]]: father of [[Ammizabad|Ammizabad]] 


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
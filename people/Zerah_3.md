---
type: person
person_id: Zerah_3
---
# Zerah 

## Tribe
Judah


## Relationships
 - [[books/Genesis/Genesis 38#^30|Genesis 38:30]]: son of [[Judah|Judah]] 
 - [[books/Genesis/Genesis 38#^30|Genesis 38:30]]: son of [[Tamar|Tamar]] 
 - [[books/Joshua/Joshua 7#^1|Joshua 7:1]]: father of [[Zabdi|Zabdi]] 
 - [[books/1 Kings/1 Kings 4#^31|1 Kings 4:31]]: father of [[Ethan|Ethan]] 
 - [[books/1 Kings/1 Kings 4#^31|1 Kings 4:31]]: father of [[Heman|Heman]] 
 - [[books/1 Kings/1 Kings 4#^31|1 Kings 4:31]]: father of [[Calcol|Calcol]] 
 - [[books/1 Kings/1 Kings 4#^31|1 Kings 4:31]]: father of [[Darda|Darda]] 
 - [[books/1 Chronicles/1 Chronicles 9#^6|1 Chronicles 9:6]]: ancestor of [[Jeuel|Jeuel]] 
 - [[books/1 Chronicles/1 Chronicles 27#^11|1 Chronicles 27:11]]: ancestor of [[Sibbecai|Sibbecai]] 
 - [[books/1 Chronicles/1 Chronicles 27#^13|1 Chronicles 27:13]]: ancestor of [[Maharai|Maharai]] 
 - [[books/Nehemiah/Nehemiah 11#^24|Nehemiah 11:24]]: ancestor of [[Meshezabel_2|Meshezabel]] 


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
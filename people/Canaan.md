---
type: person
person_id: Canaan_1
---
# Canaan 



## Relationships
 - [[books/Genesis/Genesis 9#^18|Genesis 9:18]]: son of [[Ham|Ham]] 
 - [[books/Genesis/Genesis 10#^15|Genesis 10:15]]: father of [[Sidon|Sidon]] 
 - [[books/Genesis/Genesis 10#^15|Genesis 10:15]]: father of [[Heth|Heth]] 
 - [[books/Genesis/Genesis 10#^16|Genesis 10:16]]: father of [[Jebus|Jebus]] 
 - [[books/Genesis/Genesis 10#^16|Genesis 10:16]]: father of [[Amor|Amor]] 
 - [[books/Genesis/Genesis 10#^16|Genesis 10:16]]: father of [[Girgash|Girgash]] 
 - [[books/Genesis/Genesis 10#^17|Genesis 10:17]]: father of [[Hivi|Hivi]] 
 - [[books/Genesis/Genesis 10#^17|Genesis 10:17]]: father of [[Ark|Ark]] 
 - [[books/Genesis/Genesis 10#^17|Genesis 10:17]]: father of [[Sini|Sini]] 
 - [[books/Genesis/Genesis 10#^18|Genesis 10:18]]: father of [[Arvad|Arvad]] 
 - [[books/Genesis/Genesis 10#^18|Genesis 10:18]]: father of [[Zemar|Zemar]] 
 - [[books/Genesis/Genesis 10#^18|Genesis 10:18]]: father of [[Hamath|Hamath]] 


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
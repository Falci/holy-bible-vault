---
type: person
person_id: Mizraim_1
---
# Mizraim 



## Relationships
 - [[books/Genesis/Genesis 10#^6|Genesis 10:6]]: son of [[Ham|Ham]] 
 - [[books/Genesis/Genesis 10#^13|Genesis 10:13]]: father of [[Lud|Lud]] 
 - [[books/Genesis/Genesis 10#^13|Genesis 10:13]]: father of [[Anam|Anam]] 
 - [[books/Genesis/Genesis 10#^13|Genesis 10:13]]: father of [[Lehab|Lehab]] 
 - [[books/Genesis/Genesis 10#^13|Genesis 10:13]]: father of [[Naphtuh|Naphtuh]] 
 - [[books/Genesis/Genesis 10#^14|Genesis 10:14]]: father of [[Pathrus|Pathrus]] 
 - [[books/Genesis/Genesis 10#^14|Genesis 10:14]]: father of [[Casluh|Casluh]] 
 - [[books/Genesis/Genesis 10#^14|Genesis 10:14]]: father of [[Caphtor|Caphtor]] 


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
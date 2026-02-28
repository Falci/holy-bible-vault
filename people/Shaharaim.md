---
type: person
person_id: Shaharaim_1
---
# Shaharaim 

## Tribe
Benjamin


## Relationships
 - [[books/1 Chronicles/1 Chronicles 8#^8|1 Chronicles 8:8]]: son of [[Gera_4|Gera]] 
 - [[books/1 Chronicles/1 Chronicles 8#^8|1 Chronicles 8:8]]: husband of [[Hushim_3|Hushim]] 
 - [[books/1 Chronicles/1 Chronicles 8#^8|1 Chronicles 8:8]]: husband of [[Baara|Baara]] 
 - [[books/1 Chronicles/1 Chronicles 8#^9|1 Chronicles 8:9]]: husband of [[Hodesh|Hodesh]] 
 - [[books/1 Chronicles/1 Chronicles 8#^9|1 Chronicles 8:9]]: father of [[Jobab_4|Jobab]] 
 - [[books/1 Chronicles/1 Chronicles 8#^9|1 Chronicles 8:9]]: father of [[Zibia|Zibia]] 
 - [[books/1 Chronicles/1 Chronicles 8#^9|1 Chronicles 8:9]]: father of [[Mesha_3|Mesha]] 
 - [[books/1 Chronicles/1 Chronicles 8#^9|1 Chronicles 8:9]]: father of [[Malcam|Malcam]] 
 - [[books/1 Chronicles/1 Chronicles 8#^10|1 Chronicles 8:10]]: father of [[Jeuz|Jeuz]] 
 - [[books/1 Chronicles/1 Chronicles 8#^10|1 Chronicles 8:10]]: father of [[Sachia|Sachia]] 
 - [[books/1 Chronicles/1 Chronicles 8#^10|1 Chronicles 8:10]]: father of [[Mirmah|Mirmah]] 
 - [[books/1 Chronicles/1 Chronicles 8#^11|1 Chronicles 8:11]]: father of [[Abitub|Abitub]] 
 - [[books/1 Chronicles/1 Chronicles 8#^11|1 Chronicles 8:11]]: father of [[Elpaal|Elpaal]] 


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
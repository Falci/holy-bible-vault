---
type: person
person_id: Elpaal_1
---
# Elpaal 

## Tribe
Benjamin


## Relationships
 - [[books/1 Chronicles/1 Chronicles 8#^11|1 Chronicles 8:11]]: son of [[Shaharaim|Shaharaim]] 
 - [[books/1 Chronicles/1 Chronicles 8#^11|1 Chronicles 8:11]]: son of [[Hushim_3|Hushim]] 
 - [[books/1 Chronicles/1 Chronicles 8#^12|1 Chronicles 8:12]]: father of [[Eber_3|Eber]] 
 - [[books/1 Chronicles/1 Chronicles 8#^12|1 Chronicles 8:12]]: father of [[Misham|Misham]] 
 - [[books/1 Chronicles/1 Chronicles 8#^12|1 Chronicles 8:12]]: father of [[Shemed|Shemed]] 
 - [[books/1 Chronicles/1 Chronicles 8#^13|1 Chronicles 8:13]]: father of [[Beriah_3|Beriah]] 
 - [[books/1 Chronicles/1 Chronicles 8#^13|1 Chronicles 8:13]]: father of [[Shema_3|Shema]] 
 - [[books/1 Chronicles/1 Chronicles 8#^14|1 Chronicles 8:14]]: father of [[Ahio_2|Ahio]] 
 - [[books/1 Chronicles/1 Chronicles 8#^14|1 Chronicles 8:14]]: father of [[Shashak|Shashak]] 
 - [[books/1 Chronicles/1 Chronicles 8#^14|1 Chronicles 8:14]]: father of [[Jeremoth_2|Jeremoth]] 
 - [[books/1 Chronicles/1 Chronicles 8#^17|1 Chronicles 8:17]]: father of [[Zebadiah_2|Zebadiah]] 
 - [[books/1 Chronicles/1 Chronicles 8#^17|1 Chronicles 8:17]]: father of [[Meshullam_4|Meshullam]] 
 - [[books/1 Chronicles/1 Chronicles 8#^17|1 Chronicles 8:17]]: father of [[Hizki|Hizki]] 
 - [[books/1 Chronicles/1 Chronicles 8#^17|1 Chronicles 8:17]]: father of [[Heber_4|Heber]] 
 - [[books/1 Chronicles/1 Chronicles 8#^18|1 Chronicles 8:18]]: father of [[Ishmerai|Ishmerai]] 
 - [[books/1 Chronicles/1 Chronicles 8#^18|1 Chronicles 8:18]]: father of [[Izliah|Izliah]] 
 - [[books/1 Chronicles/1 Chronicles 8#^18|1 Chronicles 8:18]]: father of [[Jobab_5|Jobab]] 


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
import { Readable } from 'node:stream'
import fs from "node:fs";
import { parse } from "csv-parse";

const csvPath = new URL('../../data.csv', import.meta.url)

async function readCsv() {
    const parser = fs.createReadStream(csvPath).pipe(parse({ columns: true }));
    for await (const record of parser) {
        // Work with each record
        fetch('http://localhost:3333/tasks', {
            method: 'POST',
            body: JSON.stringify(record),
            headers: {
                'Content-Type': 'application/json'
            },
            duplex: 'half'
        })
    }
}

readCsv();

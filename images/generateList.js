
const fs = require('fs');

const jsonPath = './images/images.json';

// Recuperar títulos anteriores
let previousImages = [];

if (fs.existsSync(jsonPath)) {
    const previousData = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    previousImages = previousData.images || [];
}

fs.readdir('./images', (err, files) => {
    if (err) throw err;

    files = files.filter(file =>
        !file.endsWith('.js') &&
        !file.endsWith('.json')
    );

    files.sort((a, b) => a.localeCompare(b, undefined, {
        numeric: true,
        sensitivity: 'base'
    }));

    const list = files.map(file => {
        const previous = previousImages.find(img => img.file === file);

        return {
            title: previous ? previous.title : file.split('.').slice(0, -1).join('.'),
            file
        };
    });

    const json = JSON.stringify({ images: list }, null, 4);

    fs.writeFileSync(jsonPath, json);
});

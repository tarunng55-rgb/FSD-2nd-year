
const http = require('http');
const fs = require('fs');

let books = [
    { id: 1, title: "Java", author: "James", category: "Programming" },
    { id: 2, title: "Python", author: "Guido", category: "Programming" },
    { id: 3, title: "C++", author: "Bjarne", category: "Programming" },
    { id: 4, title: "HTML", author: "Tim", category: "Web Development" }
];

const server = http.createServer((req, res) => {

    res.setHeader('Content-Type', 'text/html');

    if (req.url === '/') {
        fs.readFile('index.html', (err, data) => {
            res.end(data);
        });
    }

    else if (req.url === '/books' && req.method === 'GET') {
        res.end(JSON.stringify(books));
    }

    else if (req.url === '/add' && req.method === 'POST') {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            const book = JSON.parse(body);
            book.id = books.length + 1;
            books.push(book);
            res.end('Book Added Successfully');
        });
    }

    else if (req.url.startsWith('/update/') && req.method === 'PUT') {
        let id = parseInt(req.url.split('/')[2]);
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            const updatedBook = JSON.parse(body);

            books = books.map(book =>
                book.id === id ? { id, ...updatedBook } : book
            );

            res.end('Book Updated Successfully');
        });
    }

    else if (req.url.startsWith('/delete/') && req.method === 'DELETE') {
        let id = parseInt(req.url.split('/')[2]);

        books = books.filter(book => book.id !== id);

        res.end('Book Deleted Successfully');
    }

    else {
        res.end('Page Not Found');
    }

});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});

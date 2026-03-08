import express from 'express';
import bodyParser from 'body-parser';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const port = 3000;  

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.get('/', (req, res) => {
    res.render("index.ejs");
});

app.get('/home', (req, res) => {
    res.render("index.ejs");
});

app.get('/fashion', submitHandler);

app.get('/edit', (req, res) => {
    res.render("index.ejs");
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

function submitHandler(req, res) {
    res.render("fashion.ejs");
}

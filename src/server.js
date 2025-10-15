import express from 'express';

const app = express();

app.get('/', (req, res) => {
    return res.send('c ta na pagina principal');
});
app.post('/', (req, res) => {
    return res.send('c ta na pagina principal usando o post');
});

app.listen(3333, () => {
    console.log('servidor rodando na porta http://localhost:3333');
});
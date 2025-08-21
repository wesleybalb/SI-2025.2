// importações
import express from 'express'
import games from './database/games.js';

// constantes
const PORT = 3000;
const HOST = '127.0.0.1';
const app = express();

// rotas temporárias
app.get('/',(req, res)=>{
    res.send("<h1> Serividor OK</h1>")
})

app.get("/sobre", (req, res)=>{
    res.send({
        sistema: 'aula 001',
        versão: '1.0',
        autor: 'Wesley Balbino'

    })
})

app.get(`/games`, (req, res)=>{
    res.json(games)
})


app.get(`/games/id/:id`, (req, res)=>{
    const id = req.params.id
    // const id = req.params('id')
    
    const game = games.find((g)=> g.id == id)
    res.json(game)
})
app.get(`/games/title/:titulo`, (req, res)=>{
    const titulo = req.params.titulo.toLocaleLowerCase() 
    // const id = req.params('id')
    console.log(titulo)
    
    const gameTit = games.find((g)=> g.titulo.toLocaleLowerCase() == titulo)
    if(game){
        res.status(200).json(game)
    }else{
        res.status(400).prependListener("<p>não encontrato</p>")
    }
    res.status().json(gameTit)
})

// iniciar o servidor
app.listen(PORT,HOST,()=>{
    console.log(`Server started in port ${PORT}`)
})

const express = require('express');
const app = express();
app.use((req, res, next) => {
    console.log('Petició rebuda:', req.url);
    next();
});
app.use(express.static(__dirname + '/public'));

//RUTES
app.get('/api/hola', (req, res) => {
    res.send('hola, soc en Toni');
    console.log("missatge en console");
});

function preuAmbIva(preu) {
    return preu * 1.21;
}
app.get('/api/iva', (req, res) => {
    const preu = Number(req.query.preu);
    res.send(`${preu} € amb IVA: ${preuAmbIva(preu)} €`);
});





app.get('/api/suma', (req, res) => {
    res.send(`Suma: ${Number(req.query.a) + Number(req.query.b)}`);
});

function esParell(n){
    return n%2===0;
}

app.get('/api/parell',(req,res)=>{
    const n=Number(req.query.n);
    let text="";
    if(esParell(n)){
        text=`${n} es parell`;
    }else{
        text=`${n} es senar`;
    }
    res.send(text);
})



app.listen(3000, () => {
    console.log('Servidor escoltant al port 3000');
});

require("dotenv").config(); 
const mongoose = require("mongoose");
const express = require("express");

const app= express();

app.use(express.json());

app.set("view engine","ejs");
app.set("views", require("node:path").join(__dirname, "views"));

const livres = require("./livres.json")

async function demarrerServeur (){
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connecté");
        app.listen(process.env.PORT, ()=>{
        console.log("Serveur connceté sur le port");
        })

    }catch (ex){
        console.error("Connexion impossible",ex.message);
        process.exit;
    };

}
app.get("/", (req,res)=>{
    res.status(200).render("bibliothécaire",{
        nom: "Christelle", 
        livres:livres
    });
})

app.get("/livres", async (req,res)=>{
    res.status(200).render("bibliothécaire",{livres:livres});
})

demarrerServeur();
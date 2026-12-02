require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", "./views");
app.use(express.static("public"));

app.use("/livres", require("./routes/livreRoutes"));         
app.use("/bibliotheque", require("./routes/pageRoutes"));    

//routes
app.use((req, res) => {
  res.status(404).json({ erreur: "Route introuvable" });
});

//  Middleware 
app.use((erreur, req, res, next) => {
  if (erreur.type === "entity.parse.failed") {
    return res.status(400).json({ erreur: "JSON invalide" });
  }
  if (erreur.name === "ValidationError") {
    return res.status(400).json({
      erreur: "Données invalides",
      details: Object.values(erreur.errors).map(e => e.message)
    });
  }
  if (erreur.name === "CastError") {
    return res.status(400).json({ erreur: "Valeur invalide  " + erreur.path });
  }
  console.error(erreur);
  res.status(500).json({ erreur: "Erreur interne du serveur" });
});

async function demarrerServeur() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connecté");
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`Serveur sur http://localhost:${PORT}`);
      console.log(`Interface : http://localhost:${PORT}/bibliotheque`);
    });
  } catch (erreur) {
    console.error("Connexion à MongoDB impossible :", erreur.message);
    process.exit(1);
  }
}

demarrerServeur();

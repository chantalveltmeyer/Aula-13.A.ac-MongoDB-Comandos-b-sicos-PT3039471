//listar bancos
show dbs

//criar bancos
use ifsp

//criar um objeto em javascript
var contato = {
    "nome": "Fábio Teixeira",
    "email": "fabio.teixeira@ifsp.edu.br"
}

//collections
db.contatos.insertOne(contato)

//listar bancos
show dbs
admin  0.000GB
ifsp   0.000GB
local  3.751GB
show collections
contatos

//buscar documentos
db.contatos.find();
{
  "_id" : ObjectId("5e7fcd17b3d6b85c2d634978"),
  "nome" : "Fábio Teixeira",
  "email" : "fabio.teixeira@ifsp.edu.br"
}

//criar documentos
var contato_A = {"nome":"Fabiano Teixeira","email":"fabiano.teixeira@ifsp.edu.br"};
var contato_B = {"nome":"Melissa Teixeira","email":"melissa.teixeira@ifsp.edu.br"};

db.contatos.insertOne(contato_A);
db.contatos.find();

db.contatos.insertOne(contato_B);
db.contatos.find();

//

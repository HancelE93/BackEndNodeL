const express = require("express");

const app = express();
const PORT = 3001;

// Permite recibir JSON
app.use(express.json());


app.use("/laptpos", (req,res,next)=>{

    console.log("Headers: ",req.headers);
    console.log("Body: ",req.body);


    console.log("Primero ingresa a middleware")

    next();
})

// 1. POST - Crear laptop
app.post("/laptops", (req, res) => {
    console.log(req.body);

    const laptop = {
        id: 100,
        ...req.body
    };

    res.json(laptop);
});

// 2. GET - Recuperar una laptop
app.get("/laptops/:id", (req, res) => {

    const laptop = {
        id: parseInt(req.params.id),
        marca: "Lenovo",
        procesador: "Intel Core i5",
        memoria: "16 GB",
        disco: "1 TB"
    };

    res.json(laptop);
});

// 3. GET - Recuperar todas las laptops
app.get("/laptops", (req, res) => {

    const laptops = [
        {
            id: 1,
            marca: "Lenovo",
            procesador: "Intel Core i5",
            memoria: "16 GB",
            disco: "1 TB"
        },
        {
            id: 2,
            marca: "HP",
            procesador: "Intel Core i7",
            memoria: "8 GB",
            disco: "512 GB SSD"
        },
        {
            id: 3,
            marca: "Dell",
            procesador: "Ryzen 5",
            memoria: "16 GB",
            disco: "512 GB SSD"
        },
        {
            id: 4,
            marca: "Asus",
            procesador: "Ryzen 7",
            memoria: "32 GB",
            disco: "1 TB SSD"
        },
        {
            id: 5,
            marca: "Acer",
            procesador: "Intel Core i3",
            memoria: "8 GB",
            disco: "256 GB SSD"
        }
    ];

    res.json(laptops);
});

// 4. PUT - Actualizar laptop
app.put("/laptops/:id", (req, res) => {

    console.log(req.params.id);

    res.json(req.body);
});

// 5. DELETE - Eliminar laptop
app.delete("/laptops/:id", (req, res) => {

    console.log(req.params.id);

    res.status(200).send();
});

app.listen(PORT, () => {
    console.log("Servidor listo en el puerto: ",PORT);
});

console.log("Iniciando el programa de tienda de velas...");

const url_API = "https://fakestoreapi.com";

const argumentos = process.argv.slice(2);

const argumentos_validos = ["GET", "POST", "DELETE"];

async function programa_principal(argumentos = []) {
    if (!argumentos_validos.includes(argumentos[0])) {
        console.log("Comando incorrecto");
        return;
    }

    switch (argumentos[0]) {
        case "GET":
            if (!argumentos[1].includes("/") && argumentos[1] == "products") {
                try {
                    const response = await fetch(`${url_API}/products`, {
                        method: "GET"
                    });

                    if (!response.ok) {
                        throw new Error("Falla en la solicitud");
                    }

                    const data = await response.json();

                    console.log("Listado de velas/productos:");
                    data.forEach(producto => {
                        console.log(producto);
                    });

                    break;
                } catch (error) {
                    console.log(error.message);
                    break;
                }
            } else if (argumentos[1].includes("/") && argumentos[1].includes("products")) {
                let id_sin_separar = argumentos[1].split("/");

                try {
                    const id = parseInt(id_sin_separar[1]);

                    const response = await fetch(`${url_API}/products/${id}`, {
                        method: "GET"
                    });

                    if (!response.ok) {
                        throw new Error("Error en la solicitud");
                    }

                    const data = await response.json();

                    console.log("Vela/producto encontrado:");
                    console.log(data);

                    break;
                } catch (error) {
                    console.log(error.message);
                    break;
                }
            } else {
                console.log("Comando incorrecto");
                break;
            }

        case "POST":
            if (argumentos.length == 5 && argumentos[1] == "products") {
                const [, , nombre, precio, categoria] = argumentos;

                try {
                    const nuevaVela = {
                        title: nombre,
                        price: Number(precio),
                        category: categoria,
                        description: "Vela aromática artesanal",
                        image: "https://i.imgur.com/QkIa5tT.jpeg"
                    };

                    const response = await fetch(`${url_API}/products`, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(nuevaVela)
                    });

                    if (!response.ok) {
                        throw new Error("Error en la solicitud");
                    }

                    const data = await response.json();

                    console.log("Vela creada:");
                    console.log(data);

                    break;
                } catch (error) {
                    console.log(error.message);
                    break;
                }
            } else {
                console.log("Solicitud incompleta");
                console.log("Ejemplo: npm run start POST products Vela-Lavanda 350 Aromatica");
                break;
            }

        case "DELETE":
            if (argumentos[1].includes("/") && argumentos[1].includes("products")) {
                let id_sin_separar = argumentos[1].split("/");

                try {
                    const id = parseInt(id_sin_separar[1]);

                    const response = await fetch(`${url_API}/products/${id}`, {
                        method: "DELETE"
                    });

                    if (!response.ok) {
                        throw new Error("Error en la solicitud");
                    }

                    const data = await response.json();

                    console.log("Vela/producto eliminado:");
                    console.log(data);

                    break;
                } catch (error) {
                    console.log(error.message);
                    break;
                }
            } else {
                console.log("Solicitud incorrecta");
                break;
            }
    }
}

programa_principal(argumentos);
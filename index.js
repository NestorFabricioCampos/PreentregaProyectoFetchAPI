// ===== Proyecto Fetch API =====//

console.log(process.argv);

const BASE_URL = 'https://fakestoreapi.com/products';
const method = (process.argv[2] || '').toUpperCase();
const route = process.argv[3] || '';
const [endpoint, id] = route.split('/');

const delay = (ms) => {
    return new Promise(obtener => setTimeout(obtener, ms));
};

/* ----- Middleware logger ----- */

function logger() {
    console.log('==========================');
    console.log(`Method: ${method}`);
    console.log(`Endpoint: ${endpoint}`);
    console.log(`ID: ${id || 'N/A'}`);
    console.log('==========================');
}

/* ----- URL ----- */

function consultarUrl() {
    return id ? `${BASE_URL}/${id}` : BASE_URL;
}

async function fetchData(url, options = {}) {

    try {

        await delay(2000);

        const response = await fetch(url, options);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        return await response.json();

    } catch (error) {

        throw error;

    } finally {

        console.log('Pedido finalizado.');
    }
}

/* ----- Mètodo GET ----- INICIO --*/
async function getProductos() {

    try {

        console.log('Recuperando productos...');

        const data = await fetchData(consultarUrl());

        console.log('Resultado:');
        console.log(data);

    } catch (error) {

        console.error('GET Error:', error.message);
    }
} /* ----- Método GET ----- FIN --*/

/* ----- Método POST ----- INICIO --*/
async function crearProducto() {

    try {
        console.log('Creando producto...');

        // -- Datos obtenidos desde los argumentos de línea de comando --//
        const title = process.argv[4] || 'Producto sin nombre';
        const price = parseFloat(process.argv[5]) || 0;
        const description = process.argv[6] || 'Sin descripción';
        const category = process.argv[7] || 'General';

        const nuevoProducto = {
            title,
            price,
            description,
            category
        };

        const data = await fetchData(BASE_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(nuevoProducto)
        });

        console.log('Producto creado:');
        console.log(data);

    } catch (error) {
        console.error('POST Error:', error.message);
    }
} /* ----- Método POST ----- FIN --*/

/* ----- Método PUT ----- INICIO --*/
async function updateProducto() {

   if (!id) {
        console.log('Error: Debe enviar un ID');
        console.log('Uso: node app.js PUT products/ID "Title" Price "Description" "Category"');
        return;
    }

    try {
        console.log(`Actualizando producto ${id}...`);

        // Toma todos los argumentos después del endpoint
        const args = process.argv.slice(4);

        if (args.length < 4) {
            console.log('Error: Debe proporcionar Title, Price, Description y Category');
            console.log('Ejemplo: node app.js PUT products/5 "Nuevo Titulo" 2500.99 "Descripción" "Categoria"');
            return;
        }

        const title = args[0];
        const price = parseFloat(args[1]);
        const description = args[2];
        const category = args[3];

        const updatedProduct = { title, price, description, category };

        const data = await fetchData(consultarUrl(), {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedProduct)
        });

        console.log('Producto actualizado:');
        console.log(data);

    } catch (error) {
        console.error('PUT Error:', error.message);
    }
} /* ----- Método PUT ----- FIN --*/

/* ----- Método DELETE ----- INICIO --*/
async function deleteProducto() {

    if (!id) {
        console.log('Error: Debe enviar un ID.');
        return;
    }

    try {

        console.log(`Eliminando producto ${id}...`);

        const data = await fetchData(consultarUrl(), {
            method: 'DELETE'
        });

        console.log('Producto eliminado:');
        console.log(data);

    } catch (error) {

        console.error('DELETE Error:', error.message);
    }
} /* ----- Método DELETE ----- FIN --*/

async function handleRequest() {

    logger();

    if (!method || !endpoint) {
        console.log('Uso correcto:');
        console.log('node app.js GET products');
        console.log('node app.js GET products/2');
        console.log('node app.js POST products');
        console.log('node app.js PUT products/2');
        console.log('node app.js DELETE products/2');
        return;
    }

    if (endpoint !== 'products') {
        console.log('Endpoint no reconocido.');
        return;
    }

    switch (method) {

        case 'GET':
            await getProductos();
            break;

        case 'POST':
            await crearProducto();
            break;

        case 'PUT':
            await updateProducto();
            break;

        case 'DELETE':
            await deleteProducto();
            break;

        default:
            console.log('Método no soportado.');
    }
}

/* ----- Inicio ----- */

handleRequest();


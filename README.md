# Proyecto 5: NoSQL (MongoDB) – API de Películas

Este proyecto implementa una API REST de películas usando **Node.js**, **Express** y **MongoDB** con **Mongoose**.

Incluye:

- Conexión a MongoDB.
- Modelo `Movie` (películas).
- Script de *seed* para insertar películas de ejemplo.
- Endpoints de lectura (GET) y escritura (POST, PUT, DELETE).

---

## 1. Requisitos

- Node.js y npm instalados.
- MongoDB Community Server en local (o una instancia remota accesible).

Para instalar MongoDB en tu sistema, sigue la guía oficial correspondiente a tu sistema operativo en la documentación de MongoDB: https://www.mongodb.com/docs/manual/installation/

---

## 2. Instalación del proyecto

```bash
# 1. Instala dependencias
npm install

# 2. Copia el archivo de entorno y ajusta valores si lo necesitas
cp .env.example .env
# (Opcional) Edita .env para cambiar MONGODB_URI o PORT
```

Por defecto, la aplicación intentará conectar a:

```text
mongodb://127.0.0.1:27017/moviesdb
```

---

## 3. Ejecutar el seed de películas

Asegúrate de que el servicio de MongoDB está levantado y luego ejecuta:

```bash
npm run seed
```

Esto hará lo siguiente:

- Conectar a la base de datos (`moviesdb` por defecto).
- Eliminar la colección `movies` si existe.
- Insertar 6 películas de ejemplo.

---

## 4. Arrancar el servidor

```bash
# Desarrollo (con nodemon)
npm run dev

# Producción
npm start
```

Por defecto, el servidor escucha en `http://localhost:3000` (o el puerto que pongas en `PORT`).

---

## 5. Endpoints disponibles

Base URL: `http://localhost:3000`

### 5.1. Lectura (GET)

- `GET /`  
  Comprueba que la API funciona.

- `GET /movies`  
  Devuelve todas las películas.

- `GET /movies/id/:id`  
  Devuelve una película por su `_id` de MongoDB.

- `GET /movies/title/:title`  
  Devuelve una película por su título (búsqueda *case-insensitive*).

- `GET /movies/genre/:genre`  
  Devuelve todas las películas de un género dado (búsqueda *case-insensitive*).

- `GET /movies/from/:year`  
  Devuelve todas las películas cuyo año sea **mayor o igual** que `year`.

### 5.2. Escritura (POST, PUT, DELETE)

- `POST /movies`  
  Crea una película nueva.  
  Cuerpo JSON esperado:

  ```json
  {
    "title": "Nuevo título",
    "director": "Nombre del director",
    "year": 2024,
    "genre": "Género"
  }
  ```

- `PUT /movies/:id`  
  Actualiza una película existente por su `_id`.  
  Cuerpo JSON con los campos a actualizar.

- `DELETE /movies/:id`  
  Elimina una película por su `_id`.

---

## 6. Resumen rápido de comandos

```bash
# Instalar dependencias
npm install

# Ejecutar seed
npm run seed

# Levantar servidor en desarrollo
npm run dev

# Levantar servidor en producción
npm start
```

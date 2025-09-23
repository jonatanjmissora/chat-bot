// server.js
import { Hono } from "hono"
import { serve } from "@hono/node-server"
import { cors } from "hono/cors"
import twilio from "twilio"

const app = new Hono()

// Middleware para CORS
app.use("*", cors())

//Ruta para manejar las peticiones GET
app.get("/webhook", async c => {
	return c.text("Servidor encendido")
})

// Ruta para manejar las peticiones POST de Twilio
app.post("/webhook", async c => {
	try {
		const formData = await c.req.parseBody()
		const twiml = new twilio.twiml.MessagingResponse()

		// Aquí puedes agregar lógica para manejar el mensaje entrante
		// Por ejemplo, puedes acceder al mensaje con formData.Body

		// Ejemplo de respuesta automática
		twiml.message("¡Hola! Hemos recibido tu mensaje. Pronto te contestaremos.")

		// Configurar la respuesta con el tipo de contenido correcto
		return new Response(twiml.toString(), {
			headers: { "Content-Type": "text/xml" },
			status: 200,
		})
	} catch (error) {
		console.error("Error al procesar la solicitud de Twilio:", error)
		return c.json({ error: "Error interno del servidor" }, 500)
	}
})

// Iniciar el servidor
const port = process.env.PORT || 3001
console.log(`Servidor escuchando en el puerto ${port}`)
serve({
	fetch: app.fetch,
	port,
})

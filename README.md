### CHATBOT Whatsapp (Baileys Provider)

<p align="center">
  <img width="300" src="https://i.imgur.com/Oauef6t.png">
</p>


**Con esta librería, puedes construir flujos automatizados de conversación de manera agnóstica al proveedor de WhatsApp,** configurar respuestas automatizadas para preguntas frecuentes, recibir y responder mensajes de manera automatizada, y hacer un seguimiento de las interacciones con los clientes.  Además, puedes configurar fácilmente disparadores que te ayudaran a expandir las funcionalidades sin límites. **[Ver documentación](https://bot-whatsapp.netlify.app/)**


```
npm install
npm start
```

---
## Recursos
- [📄 Documentación](https://bot-whatsapp.netlify.app/)
- [🚀 Roadmap](https://github.com/orgs/codigoencasa/projects/1)
- [💻 Discord](https://link.codigoencasa.com/DISCORD)
- [👌 Twitter](https://twitter.com/leifermendez)
- [🎥 Youtube](https://www.youtube.com/watch?v=5lEMCeWEJ8o&list=PL_WGMLcL4jzWPhdhcUyhbFU6bC0oJd2BR)

## MIS MODIFICACIONES
La configuracion por defecto de twilio, cada vez que envia un mensaje, tambien envia lo que el bot me responde, por lo que debo de cambiarle la url de webhooks. Ya que entramos en un bucle infinito entre el bot y twilio. Para evitar esto, creo un archivo server.js que me porporciona un endpoint en donde twilio se conecta, y espera una respuesta 200. Asi evito que se generen esas respuestas no deseadas. Twilio tampoco se puede conectar directamente a un localhost, por lo que debo de usar un servicio como ngrok para exponer mi localhost a internet.
Asi que :
hacemos un servidor que exponga una url para comunicarse con twilio.
node server.js
usamos ngrok para exponer mi localhost a internet.
ngrok http 3001
ponemos la url de ngrok como url de webhooks en twilio.
"en la plataforma de twilio"




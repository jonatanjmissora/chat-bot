const {
	createBot,
	createProvider,
	createFlow,
	addKeyword,
	EVENTS,
} = require("@bot-whatsapp/bot")

const QRPortalWeb = require("@bot-whatsapp/portal")
const BaileysProvider = require("@bot-whatsapp/provider/baileys")
const MockAdapter = require("@bot-whatsapp/database/mock")

const flowPrincipal = addKeyword([
	"hola",
	"buenas",
	"buenas tardes",
	"buenas noches",
	"buenos dias",
])
	.addAnswer("🙌 Hola bienvenido soy *Alba-bot*")
	.addAnswer(["¿Cómo te encuentras hoy?"])

const flowMaderoterapia = addKeyword(EVENTS.ACTION)
	.addAnswer("La maderoterapia es un tratamiento que se realiza con maderas")
	.addAnswer("Quieres saber mas?")
const flowLimpiezaFacial = addKeyword(EVENTS.ACTION)
	.addAnswer(
		"La limpieza facial es un tratamiento que se realiza con el rostro"
	)
	.addAnswer("Quieres saber mas?")
const flowLimpiezaCorporal = addKeyword(EVENTS.ACTION)
	.addAnswer(
		"La limpieza corporal es un tratamiento que se realiza con el cuerpo"
	)
	.addAnswer("Quieres saber mas?")
const flowDepilacionLaser = addKeyword(EVENTS.ACTION)
	.addAnswer(
		"La depilación laser es un tratamiento que se realiza con el cuerpo"
	)
	.addAnswer("Quieres saber mas?")
const flowHifu = addKeyword(EVENTS.ACTION)
	.addAnswer("La hifu es un tratamiento que se realiza con el rostro")
	.addAnswer("Quieres saber mas?")

const flowMenu = addKeyword(["menu", "Menu", "menú", "Menú", "MENU"]).addAnswer(
	[
		"Lista de servicios y productos, elige una opcion \n*1.* - Maderoterapia \n*2.* - Limpieza facial \n*3.* - Limpieza corporal \n*4.* -Depilación laser \n*5.* - Hifu \n*0.* - Regresar",
	],
	{ capture: true },
	async (ctx, { gotoFlow, flowDynamic }) => {
		const { body } = ctx
		if (![0, 1, 2, 3, 4, 5].includes(body)) {
			return await flowDynamic(
				"Por favor, elige una opcion valida del *0* al *5*, ya que te encuentras dentro del *menu*"
			)
		}
		switch (body) {
			case "0":
				return await flowDynamic("Saliendo de *menu*...", flowPrincipal)
			case "1":
				return gotoFlow(flowMaderoterapia)
			case "2":
				return gotoFlow(flowLimpiezaFacial)
			case "3":
				return gotoFlow(flowLimpiezaCorporal)
			case "4":
				return gotoFlow(flowDepilacionLaser)
			case "5":
				return gotoFlow(flowHifu)
		}
	}
)

const flowTurno = addKeyword(EVENTS.ACTION)
	.addAnswer(
		"Para agendar un turno, dime tu nombre:",
		{ capture: true },
		async (ctx, { fallback }) => {
			const { body } = ctx
			if (!body) {
				return fallback("Por favor, escribe tu nombre")
			}
			const nombre = body.addAnswer(
				"dime que dia te gustaria agendar el turno :",
				{ capture: true },
				async (ctx, { fallback }) => {
					const { body } = ctx
					if (!body) {
						return fallback("Por favor, escribe tu fecha")
					}
					const fecha = body
					const hora = new Date().getHours()
					return fallback(
						`${nombre}, tu turno quedó agendado para ${fecha} a las ${hora}`
					)
				}
			)
		}
	)
	.addAnswer("Quieres saber mas?")

const flowWelcome = addKeyword(EVENTS.WELCOME)
	.addAnswer(["Hola 🖐, mi nombre es Alba, y este es mi centro de estética"])
	.addAnswer([
		"Si deseas hablar conmigo, déjame tu consulta y en breve te estaré contestando",
	])
	.addAnswer([
		"Si quieres obtener mas información sobre mis servicios, productos y precios, escribe la palabra *menu*",
	])
	.addAnswer(["Si deseas agendar un turno, escribe la palabra *turno*"])

const main = async () => {
	const adapterDB = new MockAdapter()
	const adapterFlow = createFlow([
		// flowPrincipal,
		// flowWelcome,
		flowMenu,
		flowMaderoterapia,
		flowLimpiezaFacial,
		flowLimpiezaCorporal,
		flowDepilacionLaser,
		flowHifu,
		flowTurno,
	])
	const adapterProvider = createProvider(BaileysProvider)

	createBot({
		flow: adapterFlow,
		provider: adapterProvider,
		database: adapterDB,
	})

	QRPortalWeb()
}

main()

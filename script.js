//========================================
// RPG LOOT GENERATOR
//========================================

//---------------------------
// TIPOS
//---------------------------

const itemTypes = {

    Arma: [
        "Espada",
        "Espadón",
        "Katana",
        "Lanza",
        "Alabarda",
        "Hacha",
        "Gran Hacha",
        "Martillo",
        "Gran Martillo",
        "Maza",
        "Daga",
        "Arco",
        "Arco Largo",
        "Ballesta",
        "Báculo",
        "Catalizador",
        "Guadaña",
        "Látigo"
    ],

    Armadura: [
        "Casco",
        "Pechera",
        "Guantes",
        "Botas",
        "Escudo",
        "Capa",
        "Brazales",
        "Faja",
        "Cinturón",
        "Capucha",
        "Máscara",
        "Visera",
        "Túnica"
    ],

    Accesorio: [
        "Anillo",
        "Amuleto",
        "Talismán",
        "Reliquia",
        "Pendiente",
        "Collar",
        "Brazalete",
        "Pulsera",
        "Cinturón",
        "Broche",
        "Corona",
        "Diadema",
        "Máscara",
        "Medallón",
        "Gema",
        "Ojo Místico"
    ]

};

//---------------------------
// RAREZAS
//---------------------------

const rarities = {

    "Común":{
        weight:45,
        statMin:0,
        statMax:0,
        minStats:0,
        maxStats:0,
        modifierBudget:1,
        overflow:0

    },

    "Poco Común":{
        weight:25,
        statMin:1,
        statMax:2,
        minStats:1,
        maxStats:2,
        modifierBudget:2,
        overflow:2
    },

    "Raro":{
        weight:15,
        statMin:3,
        statMax:5,
        minStats:1,
        maxStats:3,
        modifierBudget:4,
        overflow:4
    },

    "Épico":{
        weight:8,
        statMin:6,
        statMax:10,
        minStats:2,
        maxStats:3,
        modifierBudget:8,
        overflow:8
    },

    "Legendario":{
        weight:4,
        statMin:11,
        statMax:20,
        minStats:2,
        maxStats:4,
        modifierBudget:16,
        overflow:16
    },

    "Mítico":{
        weight:2,
        statMin:21,
        statMax:25,
        minStats:3,
        maxStats:4,
        modifierBudget:32,
        overflow:32

    },

    "Supremo":{
        weight:1,
        statMin:26,
        statMax:30,
        minStats:4,
        maxStats:5,
        modifierBudget:64,
        overflow:64
    }

};
//---------------------------
//Modificadores
//---------------------------
const modifierTiers = {

    "Común": {
        cost: 1
    },

    "Poco Común": {
        cost: 2
    },

    "Raro": {
        cost: 4
    },

    "Épico": {
        cost: 8
    },

    "Legendario": {
        cost: 16
    },

    "Mítico": {
        cost: 32
    },

    "Supremo": {
        cost: 64
    }

};
const modifiers = {

    "Común":[

        {
            name:"Durabilidad Reforzada",
            description:"La durabilidad aumenta un 20%."
        },

        {
            name:"Ligero",
            description:"Reduce ligeramente el peso."
        },

        {
            name:"Valioso",
            description:"Incrementa el valor del objeto."
        },

        {
            name:"Equilibrado",
            description:"Mejora el manejo del objeto."
        }
,
        {
            name:"Bien Conservado",
            description:"El objeto tarda más en deteriorarse."
        },

{
    name:"Empuñadura Cómoda",
    description:"Reduce ligeramente la fatiga al utilizarlo."
},

{
    name:"Pulido",
    description:"Su acabado facilita el mantenimiento."
},

{
    name:"Reforzado",
    description:"Sus puntos débiles han sido fortalecidos."
},

{
    name:"Compacto",
    description:"Ocupa menos espacio al transportarlo."
},

{
    name:"Estable",
    description:"Se comporta de forma fiable en cualquier situación."
},

{
    name:"Artesanal",
    description:"Fabricado con notable dedicación."
},

{
    name:"Resistente al Clima",
    description:"La humedad y el calor afectan menos al objeto."
}
    ],

    "Poco Común":[

        {
            name:"Resistencia Menor",
            description:"Reduce un poco el daño recibido."
        },

        {
            name:"Concentración",
            description:"Regenera lentamente la mente."
        },

        {
            name:"Veloz",
            description:"Aumenta ligeramente la velocidad."
        },
{
    name:"Afortunado",
    description:"Incrementa ligeramente la fortuna del portador."
},

{
    name:"Claridad",
    description:"Mejora la concentración en situaciones difíciles."
},

{
    name:"Recuperación",
    description:"Reduce el tiempo necesario para recuperarse del esfuerzo."
},

{
    name:"Tenacidad",
    description:"Disminuye levemente los efectos de estados negativos."
},

{
    name:"Silencioso",
    description:"Reduce el ruido generado al utilizar el objeto."
},

{
    name:"Protección Arcana",
    description:"Reduce ligeramente el daño mágico recibido."
},

{
    name:"Protección Física",
    description:"Reduce ligeramente el daño físico recibido."
},

{
    name:"Precisión",
    description:"Mejora ligeramente la precisión de las acciones."
}
    ],

    "Raro":[

        {
            name:"Sangrado",
            description:"Los ataques pueden provocar sangrado."
        },

        {
            name:"Veneno",
            description:"Los ataques pueden envenenar."
        },

        {
            name:"Escarcha",
            description:"Puede ralentizar al enemigo."
        },
{
    name:"Ígneo",
    description:"Puede prender fuego al objetivo."
},

{
    name:"Electrificado",
    description:"Puede descargar electricidad sobre el enemigo."
},

{
    name:"Corrosivo",
    description:"Debilita gradualmente las defensas del objetivo."
},

{
    name:"Aturdidor",
    description:"Puede interrumpir momentáneamente al enemigo."
},

{
    name:"Quebrantador",
    description:"Reduce temporalmente la resistencia del objetivo."
},

{
    name:"Purificador",
    description:"Es especialmente eficaz contra seres corruptos."
},

{
    name:"Cazador",
    description:"Inflige mayor daño a criaturas salvajes."
},

{
    name:"Perseguidor",
    description:"Aumenta la eficacia contra enemigos que intentan huir."
}
    ],

    "Épico":[

        {
            name:"Llama Eterna",
            description:"Añade daño de fuego."
        },

        {
            name:"Rayo",
            description:"Añade daño eléctrico."
        },
{
    name:"Huracán",
    description:"Los ataques generan violentas ráfagas de viento."
},

{
    name:"Espinas",
    description:"Devuelve una parte del daño recibido."
},

{
    name:"Furia",
    description:"El poder aumenta cuando la vida disminuye."
},

{
    name:"Barrera Arcana",
    description:"Genera ocasionalmente un escudo mágico."
},

{
    name:"Eco",
    description:"Las acciones tienen una pequeña posibilidad de repetirse."
},

{
    name:"Bendecido",
    description:"Los efectos beneficiosos duran más tiempo."
},

{
    name:"Corrompido",
    description:"Obtiene poder a cambio de asumir ciertos riesgos."
},

{
    name:"Voraz",
    description:"Se fortalece tras derrotar enemigos."
}
    ],

    "Legendario":[

        {
            name:"Roba Vida",
            description:"Recupera vida al infligir daño."
        },

        {
            name:"Ignora Armadura",
            description:"Parte del daño ignora la defensa."
        },
{
    name:"Inquebrantable",
    description:"El objeto nunca pierde durabilidad."
},

{
    name:"Guardián",
    description:"Protege automáticamente al portador en situaciones críticas."
},

{
    name:"Ejecutor",
    description:"Es especialmente letal contra enemigos debilitados."
},

{
    name:"Conquistador",
    description:"Cada victoria fortalece temporalmente al portador."
},

{
    name:"Implacable",
    description:"Reduce el tiempo entre acciones consecutivas."
},

{
    name:"Renacimiento",
    description:"Una vez por combate evita un golpe letal."
},

{
    name:"Intocable",
    description:"Aumenta enormemente la probabilidad de evitar ataques."
},

{
    name:"Dominio",
    description:"Potencia considerablemente la afinidad principal del objeto."
}
    ],

    "Mítico":[

        {
            name:"Absorción Elemental",
            description:"Convierte parte del daño elemental en vida."
        },

        {
            name:"Eco Arcano",
            description:"Las habilidades tienen posibilidad de repetirse."
        },
{
    name:"Vacío",
    description:"Ignora parcialmente cualquier resistencia."
},

{
    name:"Distorsión Temporal",
    description:"El tiempo parece fluir más lentamente para el portador."
},

{
    name:"Avatar",
    description:"Potencia temporalmente todas las capacidades del usuario."
},

{
    name:"Milagro",
    description:"En raras ocasiones niega por completo un efecto negativo."
},

{
    name:"Inmortal",
    description:"Mientras quede un aliento de vida, el objeto continúa luchando."
},

{
    name:"Destino",
    description:"Los momentos decisivos siempre parecen favorecer al portador."
},

{
    name:"Eco de las Almas",
    description:"Los enemigos derrotados fortalecen lentamente el objeto."
},

{
    name:"Dominio Absoluto",
    description:"Incrementa el potencial de todas las afinidades."
}
    ],

    "Supremo":[

        {
            name:"Voluntad del Origen",
            description:"El objeto supera los límites mortales."
        },
{
    name:"Existencia Perfecta",
    description:"El objeto jamás puede ser destruido."
},

{
    name:"Fragmento del Creador",
    description:"Una parte del poder que dio origen al mundo habita en su interior."
},

{
    name:"Trascendencia",
    description:"El portador supera temporalmente sus límites naturales."
},

{
    name:"Infinito",
    description:"Las limitaciones del objeto parecen desaparecer."
},

{
    name:"Destino Absoluto",
    description:"La realidad favorece constantemente al portador."
},

{
    name:"Primer Latido",
    description:"El objeto conserva un eco del nacimiento del mundo."
},

{
    name:"Leyenda Viviente",
    description:"Su sola presencia inspira admiración y temor."
},

{
    name:"Autoridad Primordial",
    description:"Incluso los seres legendarios reconocen su poder."
}
    ]

};
//---------------------------
// Stats
//---------------------------
const stats = [

    "Vigor",
    "Mente",
    "Stamina",
    "Endurance",
    "Fuerza",
    "Destreza",
    "Inteligencia",
    "Fe",
    "Arcana"

];
//---------------------------
// especializaciones
//---------------------------
const specializations = {

    "Especializado": {
        weight: 25
    },

    "Balanceado": {
        weight: 50
    },

    "Versátil": {
        weight: 20
    },

    "Perfecto": {
        weight: 5
    }

};

//---------------------------
// Calidad
//---------------------------
const qualities = [

    "Deteriorado",
    "Usado",
    "Normal",
    "Bien Forjado",
    "Obra Maestra",
    "Perfecto"
    ]
//---------------------------
// Loot Tables
//---------------------------

;const lootTables = {

    "Común":{

        "Común":80,

        "Poco Común":20

    },

    "Poco Común":{

        "Común":30,

        "Poco Común":60,

        "Raro":10

    },

    "Raro":{

        "Poco Común":20,

        "Raro":60,

        "Épico":20

    },

    "Épico":{

        "Raro":20,

        "Épico":60,

        "Legendario":20

    },

    "Legendario":{

        "Épico":20,

        "Legendario":60,

        "Mítico":20

    },

    "Mítico":{

        "Legendario":20,

        "Mítico":60,

        "Supremo":20

    },

    "Supremo":{

        "Supremo":100

    }

};
//---------------------------
// AFINIDADES
//---------------------------

const affinities = [

    {
        name:"Guerrero",
        primary:["Fuerza","Vigor","Endurance"],
        secondary:["Stamina","Destreza"]
    },

    {
        name:"Caballero",
        primary:["Endurance","Vigor","Fuerza"],
        secondary:["Fe","Stamina"]
    },

    {
        name:"Berserker",
        primary:["Fuerza","Stamina","Vigor"],
        secondary:["Endurance","Arcana"]
    },

    {
        name:"Asesino",
        primary:["Destreza","Stamina","Arcana"],
        secondary:["Vigor","Fuerza"]
    },

    {
        name:"Arquero",
        primary:["Destreza","Stamina","Endurance"],
        secondary:["Vigor","Fuerza"]
    },

    {
        name:"Mago",
        primary:["Inteligencia","Mente","Arcana"],
        secondary:["Fe","Vigor"]
    },

    {
        name:"Hechicero",
        primary:["Arcana","Inteligencia","Mente"],
        secondary:["Destreza","Vigor"]
    },

    {
        name:"Clérigo",
        primary:["Fe","Mente","Vigor"],
        secondary:["Endurance","Inteligencia"]
    },

    {
        name:"Paladín",
        primary:["Fe","Endurance","Fuerza"],
        secondary:["Vigor","Mente"]
    },

    {
        name:"Druida",
        primary:["Fe","Arcana","Mente"],
        secondary:["Vigor","Inteligencia"]
    },

    {
        name:"Nigromante",
        primary:["Arcana","Fe","Inteligencia"],
        secondary:["Mente","Vigor"]
    },

    {
        name:"Monje",
        primary:["Destreza","Fe","Stamina"],
        secondary:["Mente","Endurance"]
    }

];
const materials = {

    "Común":[
        "Hierro",
        "Madera",
        "Cuero",
        "Bronce",
        "Lino"
    ],

    "Poco Común":[
        "Acero",
        "Plata",
        "Roble Negro",
        "Cuero Reforzado",
        "Hueso"
    ],

    "Raro":[
        "Acero Azul",
        "Cristal",
        "Ébano",
        "Acero Encantado",
        "Coral Negro"
    ],

    "Épico":[
        "Mithril",
        "Adamantita",
        "Cristal Arcano",
        "Acero Carmesí",
        "Marfil Antiguo"
    ],

    "Legendario":[
        "Acero Estelar",
        "Hueso de Dragón",
        "Oro Celestial",
        "Obsidiana Viviente",
        "Plata Lunar"
    ],

    "Mítico":[
        "Metal Primordial",
        "Corazón de Dragón",
        "Vacío Cristalizado",
        "Madera del Mundo",
        "Cristal del Vacío"
    ],

    "Supremo":[
        "Materia Astral",
        "Fragmento Divino",
        "Acero del Origen",
        "Esencia Primordial",
        "Piedra del Génesis"
    ]

};
//---------------------------
// LORE
//---------------------------

const lore = {

    "Común":{

        origins:[
            "Fue elaborado por un artesano local.",
            "Fue creado con materiales corrientes.",
            "Su origen es humilde.",
            "Fue forjado para cumplir una función sencilla.",
            "No destaca por su procedencia."
        ],

        owners:[
            "Perteneció a un viajero.",
            "Fue utilizado por un soldado común.",
            "Pasó por las manos de varios comerciantes.",
            "Sirvió durante años a su primer dueño.",
            "Su portador nunca alcanzó la fama."
        ],

        events:[
            "Permaneció olvidado durante años.",
            "Sobrevivió al paso del tiempo.",
            "Fue recuperado tras permanecer abandonado.",
            "Cambió de dueño numerosas veces.",
            "Su historia apenas fue registrada."
        ],

        legends:[
            "Pocos conocen su existencia.",
            "No posee una historia especialmente destacable.",
            "Su verdadero valor depende de quien lo empuñe.",
            "Algunos creen que aún puede sorprender.",
            "Todavía conserva parte de su historia."
        ]

    },

    "Poco Común":{

        origins:[
            "Fue creado utilizando técnicas poco habituales.",
            "Su elaboración requirió gran habilidad.",
            "Fue forjado por un artesano experimentado.",
            "Se utilizó un material poco frecuente en su creación.",
            "Su origen permanece parcialmente desconocido."
        ],

        owners:[
            "Fue portado por un aventurero experimentado.",
            "Acompañó a un mercenario durante muchos años.",
            "Su dueño sobrevivió a innumerables peligros.",
            "Fue heredado entre generaciones.",
            "Pocos consiguieron conservarlo durante mucho tiempo."
        ],

        events:[
            "Permaneció oculto durante generaciones.",
            "Fue encontrado entre antiguas pertenencias.",
            "Sobrevivió a una guerra de antaño.",
            "Fue recuperado de unas ruinas olvidadas.",
            "Desapareció sin dejar rastro durante décadas."
        ],

        legends:[
            "Se dice que trae buena fortuna.",
            "Muchos buscan un objeto similar.",
            "Su nombre comenzó a extenderse entre aventureros.",
            "Existen rumores sobre su verdadero potencial.",
            "Todavía guarda algunos secretos."
        ]

    },

    "Raro":{

        origins:[
            "Fue forjado por un maestro artesano de un reino antiguo.",
            "Su creación requirió conocimientos hoy perdidos.",
            "Fue terminado bajo circunstancias excepcionales.",
            "Su fabricación fue considerada una obra extraordinaria.",
            "Solo unos pocos conocían su método de creación."
        ],

        owners:[
            "Perteneció a un héroe olvidado.",
            "Fue utilizado por un campeón de otra época.",
            "Solo guerreros excepcionales lograron dominarlo.",
            "Pasó entre las manos de grandes combatientes.",
            "Su último dueño desapareció misteriosamente."
        ],

        events:[
            "Sobrevivió a una guerra de antaño.",
            "Fue ocultado para evitar que cayera en malas manos.",
            "Desapareció junto a una antigua fortaleza.",
            "Fue recuperado siglos después.",
            "Su rastro se perdió durante generaciones."
        ],

        legends:[
            "Se dice que nunca pierde su poder.",
            "Su historia continúa despertando curiosidad.",
            "Muchos dudan de que realmente exista.",
            "Solo unos pocos afirman haberlo visto.",
            "Su leyenda continúa creciendo."
        ]

    },

    "Épico":{

        origins:[
            "Su creación exigió materiales extremadamente escasos.",
            "Fue elaborado mediante un ritual olvidado.",
            "Su origen permanece envuelto en misterio.",
            "Fue forjado cuando el mundo era muy distinto.",
            "Su proceso de creación nunca pudo repetirse."
        ],

        owners:[
            "Solo los más dignos consiguieron utilizarlo.",
            "Fue empuñado por un campeón legendario.",
            "Su dueño jamás fue derrotado.",
            "Aparecía únicamente cuando era necesario.",
            "Cada portador dejó una marca en su historia."
        ],

        events:[
            "Permaneció sellado durante siglos.",
            "Fue recuperado de unas ruinas olvidadas.",
            "Su aparición cambió el destino de muchos.",
            "Fue escondido para proteger su poder.",
            "Su paradero fue desconocido durante incontables años."
        ],

        legends:[
            "Muchos aventureros perecieron buscándolo.",
            "Su existencia dio origen a innumerables historias.",
            "Solo quienes poseen una voluntad inquebrantable pueden dominarlo.",
            "Algunos aseguran haber escuchado su llamada.",
            "Su verdadero poder aún no ha despertado."
        ]

    },

    "Legendario":{

        origins:[
            "Fue creado en una era cuyos secretos se han perdido.",
            "Su origen desafía el paso del tiempo.",
            "Fue forjado con materiales casi imposibles de obtener.",
            "Nadie conoce el verdadero propósito de su creación.",
            "Su nacimiento marcó el comienzo de una nueva leyenda."
        ],

        owners:[
            "Los mayores héroes lucharon por poseerlo.",
            "Solo un reducido número de elegidos logró blandirlo.",
            "Su portador desapareció sin dejar rastro.",
            "Fue transmitido únicamente entre los más poderosos.",
            "Ningún dueño consiguió revelar todo su potencial."
        ],

        events:[
            "Desapareció junto a una civilización antigua.",
            "Fue ocultado durante incontables generaciones.",
            "Su regreso alteró el destino de muchos.",
            "Permaneció perdido durante siglos.",
            "Nadie sabe cómo volvió a aparecer."
        ],

        legends:[
            "Su existencia es considerada una leyenda.",
            "Su verdadero poder sigue siendo desconocido.",
            "Se dice que elige a su portador.",
            "Muchos lo consideran una reliquia irrepetible.",
            "Su historia continúa escribiéndose."
        ]

    },

    "Mítico":{

        origins:[
            "Su creador trascendió toda comprensión tras terminarlo.",
            "Fue concebido para desafiar los límites conocidos.",
            "Su origen pertenece a una época olvidada.",
            "Su creación cambió el curso de la historia.",
            "Nadie ha logrado reproducir una obra semejante."
        ],

        owners:[
            "Muy pocos sobrevivieron tras utilizarlo.",
            "Jamás permaneció mucho tiempo con un mismo dueño.",
            "Su portador desaparecía poco después de obtenerlo.",
            "Solo aquellos elegidos por el destino pudieron empuñarlo.",
            "Cada dueño alteró el mundo a su manera."
        ],

        events:[
            "Su aparición cambió el destino de una era.",
            "Fue ocultado para siempre... o eso se creyó.",
            "Su rastro desapareció durante incontables siglos.",
            "Nadie ha conseguido explicar todas sus apariciones.",
            "Siempre reaparece cuando el mundo más cambia."
        ],

        legends:[
            "Muy pocos creen que siga existiendo.",
            "Algunos aseguran que posee voluntad propia.",
            "Las leyendas no logran describir todo su poder.",
            "Su auténtica naturaleza sigue siendo desconocida.",
            "Muchos dudan de que sea una simple reliquia."
        ]

    },

    "Supremo":{

        origins:[
            "Su origen precede a casi toda memoria escrita.",
            "Nadie recuerda quién fue su creador.",
            "Existía antes de que la historia fuera registrada.",
            "Su creación permanece más allá de toda explicación.",
            "No pertenece realmente a ninguna época conocida."
        ],

        owners:[
            "Ningún registro conserva el nombre de sus portadores.",
            "Solo las mayores leyendas hablan de quienes lo empuñaron.",
            "Quienes lo poseyeron desaparecieron de la historia.",
            "Jamás permaneció demasiado tiempo en un mismo lugar.",
            "Su dueño nunca fue encontrado nuevamente."
        ],

        events:[
            "Su presencia alteró incontables generaciones.",
            "Ha reaparecido una y otra vez a lo largo de la historia.",
            "Su rastro nunca permanece mucho tiempo.",
            "Nadie sabe dónde descansó durante siglos.",
            "Siempre aparece cuando menos se espera."
        ],

        legends:[
            "Incluso las leyendas son incapaces de explicar su verdadero poder.",
            "Se cree que trasciende toda comprensión.",
            "Su mera existencia desafía toda lógica.",
            "Muchos piensan que nunca debió existir.",
            "Su historia jamás tendrá un final."
        ]

    }

};
//---------------------------
// Nombres de Objetos
//---------------------------
const prefixes = {

    "Común":[
        "",
        "",
        "",
        "Viejo",
        "Gastado",
        "Simple",
        "Robusto"
    ],

    "Poco Común":[
        "",
        "",
        "Refinado",
        "Resistente",
        "Pulido",
        "Selecto"
    ],

    "Raro":[
        "",
        "Encantado",
        "Místico",
        "Antiguo",
        "Olvidado",
        "Consagrado"
    ],

    "Épico":[
        "Legendario",
        "Sagrado",
        "Maldito",
        "Radiante",
        "Sombrío",
        "Glorioso"
    ],

    "Legendario":[
        "Celestial",
        "Abisal",
        "Imperial",
        "Eterno",
        "Divino"
    ],

    "Mítico":[
        "Primordial",
        "Astral",
        "Trascendente",
        "Inmortal",
        "Ancestral"
    ],

    "Supremo":[
        "Origen",
        "Perfecto",
        "Absoluto",
        "Infinito",
        "Omnisciente"
    ]

};
const titles = {

    "Común":[
        "Hierro",
        "Roble",
        "Cuero",
        "Piedra",
        "Bronce"
    ],

    "Poco Común":[
        "la Guardia",
        "la Colina",
        "la Fortaleza",
        "la Cacería",
        "la Luna"
    ],

    "Raro":[
        "las Cenizas",
        "la Tempestad",
        "las Sombras",
        "la Aurora",
        "la Escarcha",
        "la Sangre"
    ],

    "Épico":[
        "la Eternidad",
        "la Perdición",
        "la Esperanza",
        "los Mil Ecos",
        "la Tormenta"
    ],

    "Legendario":[
        "las Estrellas",
        "el Eclipse",
        "el Vacío",
        "el Juicio",
        "la Primera Llama"
    ],

    "Mítico":[
        "el Fin",
        "el Infinito",
        "el Destino",
        "el Origen",
        "la Última Luz"
    ],

    "Supremo":[
        "la Creación",
        "la Existencia",
        "el Todo",
        "el Principio",
        "el Final"
    ]

};
const suffixes = {

    "Común":[
        ""
    ],

    "Poco Común":[
        "",
        "",
        "Reforzado"
    ],

    "Raro":[
        "",
        "Encantado",
        "Olvidado"
    ],

    "Épico":[
        "",
        "de Antaño",
        "Imperecedero"
    ],

    "Legendario":[
        "",
        "del Abismo",
        "del Alba",
        "del Eclipse"
    ],

    "Mítico":[
        "del Vacío",
        "del Destino",
        "de los Antiguos"
    ],

    "Supremo":[
        "del Origen",
        "de la Creación",
        "de lo Infinito"
    ]

};
//---------------------------
// FUNCIONES
//---------------------------
function randomChoice(array){

    return array[Math.floor(Math.random()*array.length)];

}
function generateStats(rarity, specialization, affinity){

    let availableStats = [];

    switch(specialization.name){

        case "Especializado":

            availableStats = [...affinity.primary];
            break;

        case "Balanceado":

            availableStats = [
                ...affinity.primary,
                ...affinity.secondary
            ];
            break;

        case "Versátil":

            availableStats = [
                ...affinity.primary,
                ...affinity.secondary,
                ...stats.filter(s =>
                    !affinity.primary.includes(s) &&
                    !affinity.secondary.includes(s)
                )
            ];
            break;

        case "Perfecto":

            availableStats = [
                ...affinity.primary,
                ...affinity.secondary
            ];
            break;

    }

    const generated = [];

    let amount;

    switch(specialization.name){

        case "Especializado":
            amount = 1;
            break;

        case "Balanceado":
            amount = randomInt(2,3);
            break;

        case "Versátil":
            amount = rarity.maxStats;
            break;

        case "Perfecto":
            amount = Math.min(5, availableStats.length);
            break;

    }

    amount = Math.max(amount, rarity.minStats);
    amount = Math.min(amount, rarity.maxStats);
    amount = Math.min(amount, availableStats.length);

    for(let i = 0; i < amount; i++){

       let pool;

switch(specialization.name){

    case "Especializado":

        pool = affinity.primary;
        break;

    case "Balanceado":

        if(Math.random() < 0.7){

            pool = affinity.primary.filter(s => availableStats.includes(s));

        }else{

            pool = affinity.secondary.filter(s => availableStats.includes(s));

        }

        break;

    case "Versátil":

        const roll = Math.random();

        if(roll < 0.5){

            pool = affinity.primary.filter(s => availableStats.includes(s));

        }else if(roll < 0.8){

            pool = affinity.secondary.filter(s => availableStats.includes(s));

        }else{

            pool = availableStats.filter(s =>
                !affinity.primary.includes(s) &&
                !affinity.secondary.includes(s)
            );

        }

        break;

    case "Perfecto":

        pool = affinity.primary.filter(s => availableStats.includes(s));

        if(pool.length === 0){

            pool = affinity.secondary.filter(s => availableStats.includes(s));

        }

        break;

}
if(pool.length === 0){

    pool = availableStats;

}

const stat = randomChoice(pool);

availableStats.splice(
    availableStats.indexOf(stat),
    1
);

        let value;

        switch(specialization.name){

            case "Especializado":

                value = rarity.statMax;
                break;

            case "Perfecto":

                value = randomInt(
                    Math.max(rarity.statMin, rarity.statMax - 1),
                    rarity.statMax
                );
                break;

            case "Balanceado":

                value = randomInt(
                    Math.max(rarity.statMin, rarity.statMax - 2),
                    rarity.statMax
                );
                break;

            default:

                value = randomInt(
                    rarity.statMin,
                    rarity.statMax
                );

        }

        generated.push({

            stat,
            value

        });

    }

    return generated;

}
function weightedRandom(object){

    let totalWeight = 0;

    for(const key in object){
        totalWeight += object[key].weight;
    }

    let random = Math.random() * totalWeight;

    for(const key in object){

        random -= object[key].weight;

        if(random <= 0){

            return {

                name: key,
                ...object[key]

            };

        }

    }

}
function randomInt(min,max){

    return Math.floor(Math.random()*(max-min+1))+min;

}
function generateSpecialization(){

    return weightedRandom(specializations);

}
function generateType(){

    const categories = Object.keys(itemTypes);

    const category = randomChoice(categories);

    const type = randomChoice(itemTypes[category]);

    return {

        category,
        type

    };

}
function getModifierBudget(rarity, specialization){

    let budget = rarity.modifierBudget + randomInt(0, rarity.overflow);

    if(specialization.name === "Perfecto"){

        budget *= 2;

    }

    return budget;

}
function highestModifierTier(points){

    let highest = "Común";

    for(const tier in modifierTiers){

        if(points >= modifierTiers[tier].cost){

            highest = tier;

        }

    }

    return highest;

}
function generateModifiers(points){

    const generated = [];

    const pools = {};

    for(const tier in modifiers){

        pools[tier] = [...modifiers[tier]];

    }

    while(points > 0){

        let chosenTier = null;

        const tiers = Object.keys(modifierTiers).reverse();

        for(const tier of tiers){

            if(
                modifierTiers[tier].cost <= points &&
                pools[tier].length > 0
            ){

                chosenTier = tier;
                break;

            }

        }

        if(chosenTier === null){

            break;

        }

        const index = randomInt(0,pools[chosenTier].length-1);

        const modifier = pools[chosenTier].splice(index,1)[0];

        generated.push({

            ...modifier,

            tier: chosenTier

        });

        points -= modifierTiers[chosenTier].cost;

    }

    return generated;

}
function weightedRandomTable(table){

    let total = 0;

    for(const rarity in table){

        total += table[rarity];

    }

    let random = Math.random() * total;

    for(const rarity in table){

        random -= table[rarity];

        if(random <= 0){

            return rarity;

        }

    }

}

function generateMaterial(rarity){

    return randomChoice(materials[rarity.name]);

}
function generateLore(rarity){

    const pool = lore[rarity.name];

    return [

        randomChoice(pool.origins),
        randomChoice(pool.owners),
        randomChoice(pool.events),
        randomChoice(pool.legends)

    ].join("\n\n");

}
function generateName(type, rarity){

    const prefix = randomChoice(prefixes[rarity.name]);
    const title = randomChoice(titles[rarity.name]);
    const suffix = randomChoice(suffixes[rarity.name]);

    let name = "";

    if(prefix !== ""){
        name += prefix + " ";
    }

    name += type + " de " + title;

    if(suffix !== ""){
        name += " " + suffix;
    }

    return name;

}
//---------------------------
// TABLA DE LOOT ACTUAL
//---------------------------

//---------------------------
// GENERADOR
//---------------------------

function generateLoot(){
const currentLootTable = document.getElementById("lootTable").value;
    const item = generateType();
    const rarityName = weightedRandomTable(lootTables[currentLootTable]);

const rarity = {

    name: rarityName,

    ...rarities[rarityName]

};
    const affinity = randomChoice(affinities);
    const specialization = generateSpecialization();
    const generatedStats = generateStats(
    rarity,
    specialization,
    affinity
);
    const statText = generatedStats
    .map(s => `+${s.value} ${s.stat}`)
    .join("\n");
    const modifierPoints = getModifierBudget(rarity, specialization);
    const generatedModifiers = generateModifiers(modifierPoints);
    const modifierText = generatedModifiers
    .map(m => `[${m.tier}] ${m.name}\n${m.description}`)
    .join("\n\n");
    const material = generateMaterial(rarity);
    const generatedLore = generateLore(rarity);
    const name = generateName(item.type, rarity);
    return `

══════════════════════════════
Nombre:
${name}

Categoría:
${item.category}

Tipo:
${item.type}

Rareza:
${rarity.name}

Máximo de atributos:
${rarity.maxStats}

Especialización:
${specialization.name}

Estadísticas:
${statText}

Presupuesto de Modificadores:
${modifierPoints}

Modificadores:
${modifierText}

Material:
${material}

Afinidad:
${affinity.name}

Lore:
${generatedLore}

══════════════════════════════

`;

}

//---------------------------
// BOTÓN
//---------------------------

const button = document.getElementById("generateButton");

const output = document.getElementById("output");

button.addEventListener("click", () => {

    output.textContent = generateLoot();

});
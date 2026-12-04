// Fuente única de contenido. Añade recetas copiando un bloque de RECETAS.
const CATEGORIAS = [
  {
    "id": "otros",
    "nombre": "PARA PICAR",
    "descripcion": "Bocados, salsas y acompañamientos",
    "tituloSvg": "images/titles/otros.svg",
    "tituloAncho": 289.88,
    "tituloAlto": 132.52
  },
  {
    "id": "frios",
    "nombre": "FRÍOS",
    "descripcion": "Ensaladas y platos para el calor",
    "tituloSvg": "images/titles/frios.svg",
    "tituloAncho": 242.99,
    "tituloAlto": 135.43
  },
  {
    "id": "guisos",
    "nombre": "GUISOS",
    "descripcion": "Sopas, potajes y arroces",
    "tituloSvg": "images/titles/guisos.svg",
    "tituloAncho": 269.05,
    "tituloAlto": 135.77
  },
  {
    "id": "pasta",
    "nombre": "PASTA",
    "descripcion": "Espaguetis, lasañas y canelones",
    "tituloSvg": "images/titles/pasta.svg",
    "tituloAncho": 278.91,
    "tituloAlto": 131.53
  },
  {
    "id": "carnes",
    "nombre": "CARNES",
    "descripcion": "Carne, pollo y pavo",
    "tituloSvg": "images/titles/carnes.svg",
    "tituloAncho": 254.55,
    "tituloAlto": 118.99
  },
  {
    "id": "pescado",
    "nombre": "PESCADO",
    "descripcion": "Del mar al horno",
    "tituloSvg": "images/titles/pescado.svg",
    "tituloAncho": 365.6,
    "tituloAlto": 135.74
  },
  {
    "id": "huevos",
    "nombre": "HUEVOS",
    "descripcion": "Tortillas y huevos de mil formas",
    "tituloSvg": "images/titles/huevos.svg",
    "tituloAncho": 315.08,
    "tituloAlto": 129.51
  },
  {
    "id": "postres",
    "nombre": "POSTRES",
    "descripcion": "Dulces y repostería",
    "tituloSvg": "images/titles/postres.svg",
    "tituloAncho": 343.48,
    "tituloAlto": 132.42
  }
];

// Tiempo de preparación activa estimado; excluye esperas y cocción sin intervención. Ver tiempoNota.
const RECETAS = [
  {
    "id": "salsa-de-vino",
    "categoria": "otros",
    "titulo": "Salsa de Vino",
    "autor": "",
    "tiempo": "",
    "dificultad": "",
    "imagen": "",
    "ingredientes": [
      "½ vaso de vino",
      "Ajo picado (opción 1)",
      "Aceite suficiente para cubrir el fondo de la sartén (opción 1)",
      "Perejil, si hay (opción 1)"
    ],
    "pasos": [
      "Opción 1 · Con ajo y perejil. Se cubre el fondo de una sartén con aceite y se dora ligeramente el ajo picado, con cuidado de que no se queme. Se echa el vino y se deja reducir, mezclando hasta que se forme una emulsión. Si hay perejil, se añade al final.",
      "Opción 2 · Para acompañar filetes. Después de haber frito los filetes en la sartén, añadimos el vino y lo dejamos reducir un par de minutos. Añadir a la fuente de los filetes y servir."
    ]
  },
  {
    "id": "mayonesa",
    "categoria": "otros",
    "titulo": "Mayonesa",
    "autor": "",
    "tiempo": "10 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Uno o dos huevos",
      "Una cucharada de vinagre",
      "Sal",
      "Un vaso de aceite suave"
    ],
    "pasos": [
      "En el vaso de la batidora poner dos huevos o uno según la cantidad de mayonesa que queramos hacer, el vinagre, la sal y añadimos un poco de aceite.",
      "Batimos con la minipimer sin moverla y cuando haya emulsionado echar el resto del aceite poco a poco y mover la batidora de forma ascendente y descendente."
    ],
    "tiempoNota": "Preparación activa estimada: 10 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Reunir ingredientes y emulsionar con batidora."
  },
  {
    "id": "tomate-frito",
    "categoria": "otros",
    "titulo": "Tomate Frito",
    "autor": "",
    "tiempo": "15 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "1 cebolla",
      "Una lata pequeña de tomate triturado natural"
    ],
    "pasos": [
      "Se pica la cebolla y se dora en una sartén con el fondo cubierto de aceite.",
      "Cuando la cebolla esté dorada se añade el tomate un poco de sal y una cucharada pequeña de azúcar."
    ],
    "tiempoNota": "Preparación activa estimada: 15 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Picar cebolla, iniciar sofrito y ajustar la salsa; reducción desatendida excluida."
  },
  {
    "id": "bechamel",
    "categoria": "otros",
    "titulo": "Bechamel",
    "autor": "",
    "tiempo": "20 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "4 cucharadas grandes de harina",
      "750 ml de leche",
      "Un poquito de aceite o 1 cucharada de mantequilla",
      "Sal y pimienta al gusto",
      "Una pizca de nuez moscada"
    ],
    "pasos": [
      "Derrite la mantequilla en un cazo a fuego medio.",
      "Añade la harina y remueve constantemente durante 1-2 minutos para cocinarla sin que llegue a dorarse demasiado.",
      "Incorpora la leche poco a poco, sin dejar de batir para evitar grumos.",
      "Cocina la mezcla a fuego medio durante unos 8-10 minutos, removiendo continuamente hasta que espese.",
      "Salpimienta al gusto y añade una pizca de nuez moscada.",
      "Retira del fuego cuando tenga una textura cremosa y homogénea.",
      "Si aparecen grumos, bate la salsa con unas varillas o una batidora de mano.",
      "Para una bechamel más espesa (croquetas), reduce la leche a unos 350-400 ml. Para gratinados o lasañas, la proporción indicada suele ser ideal."
    ],
    "tiempoNota": "Preparación activa estimada: 20 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar roux, añadir leche y remover continuamente mientras espesa."
  },
  {
    "id": "salsa-cesar",
    "categoria": "otros",
    "titulo": "Salsa César",
    "autor": "",
    "tiempo": "10 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "1 yema de huevo (o 2 cucharadas de mayonesa)",
      "1 cucharadita de mostaza de Dijon",
      "1 cucharada de zumo de limón",
      "2 filetes de anchoa",
      "1 diente de ajo pequeño",
      "30 g de queso parmesano rallado",
      "60 ml de aceite de oliva suave",
      "Pimienta negra al gusto",
      "Sal (solo si es necesaria)"
    ],
    "pasos": [
      "Machaca el ajo y las anchoas hasta obtener una pasta.",
      "Mezcla la yema, la mostaza y el zumo de limón en un bol.",
      "Añade la pasta de ajo y anchoas y remueve bien.",
      "Incorpora el aceite poco a poco mientras bates para emulsionar la salsa.",
      "Agrega el parmesano rallado y mezcla hasta conseguir una textura cremosa.",
      "Ajusta de pimienta y sal al gusto."
    ]
  },
  {
    "id": "salmorejo-abuelo-mariano",
    "categoria": "frios",
    "titulo": "Salmorejo",
    "autor": "Abuelo Mariano",
    "tiempo": "30 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "6 - 8 tomates maduros",
      "1 pimiento verde",
      "1 diente de ajo",
      "Un trozo de pan mojado o media barra empapada y escurrida del agua",
      "Sal",
      "Aceite",
      "Vinagre (el abuelo no le echa vinagre)"
    ],
    "pasos": [
      "Se escaldan los tomates y se pelan.",
      "En el vaso de la batidora se echan los tomates troceados, el pimiento limpio y sin semillas, el diente de ajo y el trozo de pan mojado.",
      "Se bate todo bien y se va añadiendo poco a poco el aceite.",
      "Cuando está bien trabado se añade (el vinagre) y la sal y agua al gusto.",
      "Se cuela bien todo y se añade jamón picado, huevo duro."
    ],
    "tiempoNota": "Preparación activa estimada: 30 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Escaldar, pelar, triturar, colar y preparar guarnición."
  },
  {
    "id": "ajo-blanco",
    "categoria": "frios",
    "titulo": "Ajo Blanco",
    "autor": "",
    "tiempo": "15 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Un puñado de almendras blancas",
      "1 diente de ajo",
      "Un trozo de pan mojado",
      "Aceite, sal y vinagre"
    ],
    "pasos": [
      "En el vaso de la batidora se ponen todos los ingredientes y se baten bien. Se añade agua al gusto.",
      "Se sirve muy frío con trocitos de manzana y uvas."
    ],
    "tiempoNota": "Preparación activa estimada: 15 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Remojar y escurrir pan, preparar ingredientes y triturar."
  },
  {
    "id": "ensaladilla-rusa",
    "categoria": "frios",
    "titulo": "Ensaladilla Rusa",
    "autor": "",
    "tiempo": "30 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Un kilo de patatas",
      "Dos huevos cocidos",
      "dos latas de atún",
      "Una lata de pimientos rojos",
      "Aceitunas",
      "Mayonesa"
    ],
    "pasos": [
      "En la olla a presión se ponen a cocer las patatas con su piel en agua con sal durante 10 minutos.",
      "Una vez cocidas, se dejan enfriar, se pelan y se trocean o aplastan al gusto.",
      "Añadimos el atún en aceite de oliva con el aceite, un huevo picado, pimientos troceados con un poquito del aceite en el que están envasados y algunas aceitunas.",
      "Se mezcla todo con la mayonesa y se decora con algunos pimientos, aceitunas y huevo rallado.",
      "Enfriar en la nevera",
      "Para hacer la mayonesa"
    ],
    "tiempoNota": "Preparación activa estimada: 30 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Lavar patatas, poner olla, pelar, trocear, mezclar y decorar."
  },
  {
    "id": "mousse-de-esparragos",
    "categoria": "frios",
    "titulo": "Mousse de Espárragos",
    "autor": "",
    "tiempo": "15 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "8 huevos",
      "2 latas de leche ideal",
      "1 bote de espárragos blancos",
      "Queso rallado",
      "Sal y pimienta"
    ],
    "pasos": [
      "Poner los ingredientes en la batidora y batir.",
      "Cubrir un molde con mantequilla y verter la mezcla dentro.",
      "Poner al baño maría en una cacerola con agua hirviendo.",
      "Meter en el horno hasta que se cuaje todo bien.",
      "Servir frío y cubrir con mayonesa."
    ],
    "tiempoNota": "Preparación activa estimada: 15 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Batir, engrasar molde y montar baño maría; horno y enfriado excluidos."
  },
  {
    "id": "pudin-de-pescado",
    "categoria": "frios",
    "titulo": "Pudin de Pescado",
    "autor": "",
    "tiempo": "35 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "1 paquete de pescada congelada o una pescada entera",
      "3 huevos",
      "½ cebolla",
      "2 hojas de laurel",
      "Una lata pequeña de tomate natural triturado"
    ],
    "pasos": [
      "Cocer el pescado en un caldo corto: agua, media cebolla, 2 hojas de laurel y chorreón de vino durante unos 10 minutos.",
      "Cuando esté blando el pescado, se saca, se deja enfriar y se desmenuza.",
      "Se baten las claras a punto de nieve y se añaden las yemas.",
      "Se mezcla con el pescado, añadimos tomate frito (mejor si es casero) y batimos todo bien para que el pescado quede bien desmenuzado.",
      "Rectificamos de sal.",
      "Cogemos un molde, lo untamos con aceite y espolvoreamos pan rallado.",
      "Ponemos la mezcla en el molde y el molde al baño maría en el fuego mientras se calienta el horno hasta que hierva el agua.",
      "Meter en el horno unos 30 minutos.",
      "Para saber si está listo metemos una aguja o un cuchillo y si sale limpio es que ya está hecho.",
      "Dejamos enfriar en la nevera y servimos cubierto de mayonesa."
    ],
    "tiempoNota": "Preparación activa estimada: 35 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar caldo, limpiar y desmenuzar pescado, montar claras, mezclar y preparar molde."
  },
  {
    "id": "ensalada-mixta",
    "categoria": "frios",
    "titulo": "Ensalada Mixta",
    "autor": "",
    "tiempo": "15 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Lechuga",
      "Tomate",
      "¼ ó ½ cebolla",
      "Atún",
      "Sal, aceite y vinagre"
    ],
    "pasos": [
      "Se pica la lechuga y se lava bien.",
      "Se escurre bien el agua y se pone en una fuente.",
      "Se lava bien el tomate y se trocea.",
      "Se pela la cebolla y se trocea.",
      "Se abre la lata de atún, se escurre de su aceite y se añade a la ensalada.",
      "Se pone todo en la fuente y se aliña con sal, vinagre y aceite en este orden."
    ],
    "tiempoNota": "Preparación activa estimada: 15 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Lavar, escurrir, cortar y aliñar."
  },
  {
    "id": "ensalada-de-queso-jamon-tomate",
    "categoria": "frios",
    "titulo": "Ensalada de Queso, Jamón, Tomate",
    "autor": "",
    "tiempo": "15 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Lechuga",
      "Tomate",
      "Queso feta, fresco, en daditos",
      "Embutido: jamón york, pavo, mortadela, jamón serrano... troceado",
      "Sal, aceite y vinagre",
      "Y"
    ],
    "pasos": [
      "Se pica la lechuga y se lava bien.",
      "Se escurre bien del agua y se pone en una fuente.",
      "Se lava bien el tomate y se trocea.",
      "Se trocea el embutido.",
      "Se añade el queso.",
      "Se pone todo en la fuente y se aliña con sal, vinagre y aceite en este orden.",
      "* Lo mismo se puede hacer sustituyendo la lechuga por pasta."
    ],
    "tiempoNota": "Preparación activa estimada: 15 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Lavar, cortar verduras, queso y embutido, mezclar y aliñar."
  },
  {
    "id": "ensalada-de-tomate-atun-y-pina",
    "categoria": "frios",
    "titulo": "Ensalada de Tomate, Atún y Piña",
    "autor": "",
    "tiempo": "10 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Una bolsa de mezclum de lechugas",
      "Una lata de atún",
      "Un tomate o varios tomatitos cherry",
      "Una rodaja de piña natural troceada",
      "Sal, aceite y vinagre"
    ],
    "pasos": [
      "Se pone la lechuga en un bol y se añade el resto de los ingredientes.",
      "Se aliña con sal, aceite y vinagre."
    ],
    "tiempoNota": "Preparación activa estimada: 10 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Cortar tomate y piña, escurrir atún y aliñar."
  },
  {
    "id": "ensalada-de-pasta-y-rucula",
    "categoria": "frios",
    "titulo": "Ensalada de Pasta y Rúcula",
    "autor": "",
    "tiempo": "20 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Una bolsa de rúcula",
      "Pasta de ensalada",
      "2 latas de atún",
      "Tomate",
      "Queso fresco o quesito",
      "Salmón ahumado o pollo troceado",
      "Se puede añadir manzana troceada y piña",
      "Se puede añadir también algo de lechuga"
    ],
    "pasos": [
      "Se cuece la pasta y se deja enfriar",
      "Una vez fría se mezcla con la rúcula y el resto de los ingredientes.",
      "Se aliña con sal, vinagre y aceite"
    ],
    "tiempoNota": "Preparación activa estimada: 20 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar pasta y cortar acompañamientos, escurrir y mezclar."
  },
  {
    "id": "pimientos-rellenos-de-clara",
    "categoria": "frios",
    "titulo": "Pimientos Rellenos",
    "autor": "de Clara",
    "tiempo": "25 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Una tarrina de queso Philadelphia grande",
      "2 latas de atún",
      "5 o 6 palitos de surimi",
      "20 pimientos rojos de bote",
      "Una cebolleta"
    ],
    "pasos": [
      "Se mezcla el queso, el atún y el surimi en un bol. Si se queda muy espeso se añade un chorrito de leche. Se puede batir un poco.",
      "Se rellenan los pimientos y se van colocando sobre una cama de cebolleta y pimientos verdes previamente picados y aliñados.",
      "Se añade el caldo de los pimientos por encima.",
      "Se sirve frío pero no mucho."
    ],
    "tiempoNota": "Preparación activa estimada: 25 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar relleno y rellenar unos veinte pimientos; picar y aliñar la base."
  },
  {
    "id": "ensalada-campera",
    "categoria": "frios",
    "titulo": "Ensalada Campera",
    "autor": "",
    "tiempo": "30 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "4 ó 5 patatas medianas",
      "2 latas de atún",
      "1 pimiento rojo y uno verde medianos",
      "1 tomate",
      "Media cebolla o cebolleta",
      "1 huevo duro"
    ],
    "pasos": [
      "Se cuecen las patatas enteras y con piel en la olla a presión durante unos diez minutos en una cacerola unos veinte minutos.",
      "Se pican los pimientos, cebolla, tomate.",
      "Se añade el atún y se reserva el aceite para hacer la vinagreta.",
      "Cuando se hayan cocido las patatas se pelan y se trocean en cuadraditos.",
      "Se mezclan con la verdura y el atún.",
      "Con el aceite de las latas de atún, un chorreón de vinagre, sal y unos 50 ml más de aceite de oliva hacemos una vinagreta.",
      "Lo ponemos por encima de las patatas aún templadas y se mezcla todo bien.",
      "Se mete en la nevera un buen rato hasta que esté fría y está listo para comer."
    ],
    "tiempoNota": "Preparación activa estimada: 30 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Lavar y poner patatas, picar verduras, pelar y trocear patatas, mezclar vinagreta."
  },
  {
    "id": "pastel-de-salmon-de-clara",
    "categoria": "frios",
    "titulo": "Pastel de Salmón",
    "autor": "de Clara",
    "tiempo": "20 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Trucha, salmón y palometa ahumada.",
      "Rebanadas de pan de molde sin corteza."
    ],
    "pasos": [
      "En una fuente se pone una capa de ahumados, una capa de pan untada con mayonesa por los dos lados, otra capa de ahumados, pan.. así hasta un mínimo de tres capas, siendo la última una de pan.",
      "Se envuelve en papel albal y se mete en la nevera con algo que pese encima.",
      "Cuando esté prensado se unta con mayonesa por todos lados y se adorna."
    ],
    "tiempoNota": "Preparación activa estimada: 20 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Untar y montar capas, envolver y decorar después del prensado."
  },
  {
    "id": "ensalada-de-arroz",
    "categoria": "frios",
    "titulo": "Ensalada de Arroz",
    "autor": "",
    "tiempo": "20 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Arroz basmati",
      "Tortilla",
      "Jamón york",
      "(Guisantes, gambas...)"
    ],
    "pasos": [
      "Se hace un arroz blanco.",
      "Se hace una tortilla francesa y se trocea.",
      "En un bol se pone el arroz y se añade la tortilla troceada y el jamón cortado finito.",
      "Se remueve todo bien y se añade sal al gusto."
    ],
    "tiempoNota": "Preparación activa estimada: 20 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar arroz, hacer tortilla y trocear jamón, escurrir y mezclar."
  },
  {
    "id": "huevos-rellenos",
    "categoria": "frios",
    "titulo": "Huevos Rellenos",
    "autor": "",
    "tiempo": "25 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "1 huevo por persona",
      "Atún",
      "Mayonesa",
      "Tomate"
    ],
    "pasos": [
      "En un cazo ponemos agua a hervir con sal.",
      "Cuando hierva añadimos los huevos y los dejamos hervir durante unos 15 minutos.",
      "Pasado este tiempo los retiramos del fuego y los dejamos enfriar.",
      "Una vez fríos, los pelamos y abrimos por la mitad.",
      "Retiramos las yemas y las ponemos en un bol.",
      "Añadimos el atún, mayonesa y un poquito de tomate frito.",
      "Mezclamos y rellenamos los huevos con esta pasta.",
      "Preparamos un poco de mayonesa y cubrimos los huevos con ella.",
      "Adornamos con pimiento rojo y aceitunas.",
      "Metemos en la nevera y servimos frío."
    ],
    "tiempoNota": "Preparación activa estimada: 25 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Poner huevos a cocer, pelar, preparar relleno, rellenar y decorar."
  },
  {
    "id": "crema-de-calabacin",
    "categoria": "guisos",
    "titulo": "Crema de Calabacín",
    "autor": "",
    "tiempo": "25 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "3 calabacines",
      "1 cebolla",
      "1 puerro",
      "7 u 8 quesitos",
      "3 ó 4 patatas"
    ],
    "pasos": [
      "Pelar y trocear la verdura.",
      "Poner un poco de aceite en la olla y sofreír todo.",
      "Añadir agua, sal y avecrem.",
      "Cocer todo en la olla unos 15’.",
      "Pasado este tiempo abrir la olla, y triturar con la batidora y los quesitos."
    ],
    "tiempoNota": "Preparación activa estimada: 25 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Pelar y trocear verdura, sofreír, añadir agua y triturar al acabar la olla."
  },
  {
    "id": "gazpachuelo-o-sopa-de-mayonesa-de-la-abuela-carmen",
    "categoria": "guisos",
    "titulo": "Gazpachuelo o Sopa de Mayonesa",
    "tituloCorto": "Gazpachuelo",
    "autor": "de la Abuela Carmen",
    "tiempo": "20 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "Tres o cuatro patatas dependiendo de los comensales",
      "Agua",
      "Sal",
      "Una pastilla de avecrem",
      "Mayonesa"
    ],
    "pasos": [
      "Ponemos a hervir agua en una cacerola y añadimos sal y avecrem.",
      "Pelamos las patatas y las cortamos en rodajas gruesas.",
      "Cuando el agua esté hirviendo añadimos las patatas y las dejamos cocer hasta que estén blandas, unos 10-15 minutos. Sacamos las patatas aparte.",
      "Preparamos una mayonesa.",
      "En una sopera ponemos la mayonesa y poco a poco vamos echando el agua no muy caliente de las patatas y batimos con la minipimer.",
      "Añadimos las patatas y servimos."
    ],
    "tiempoNota": "Preparación activa estimada: 20 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Pelar y cortar patatas, preparar mayonesa y ligarla con el caldo."
  },
  {
    "id": "sopa-de-mayonesa-de-la-abuela-cheli",
    "categoria": "guisos",
    "titulo": "Sopa de Mayonesa",
    "autor": "de la Abuela Cheli",
    "tiempo": "25 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "Mayonesa",
      "½ kg de gambas arroceras",
      "Rape o pescada",
      "Una pastilla de avecrem"
    ],
    "pasos": [
      "Ponemos a hervir agua en una cacerola y añadimos sal.",
      "Cuando el agua esté hirviendo añadimos cocemos las gambas con el pescado y con la pastilla de avecrem de pescado unos 10-15 minutos.",
      "Cuando el pescado y las gambas estén frías las pelamos y reservamos.",
      "Preparamos una mayonesa.",
      "En una sopera ponemos la mayonesa y poco a poco vamos echando el agua no muy caliente de las gambas y el pescado y batimos con la minipimer.",
      "Añadimos las gambas y servimos. Se puede tomar caliente o fría."
    ],
    "tiempoNota": "Preparación activa estimada: 25 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar caldo, pelar gambas y limpiar pescado, hacer mayonesa y ligar."
  },
  {
    "id": "lentejas",
    "categoria": "guisos",
    "titulo": "Lentejas",
    "autor": "",
    "tiempo": "20 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "½ Kg de lentejas que se mantienen en remojo la noche anterior",
      "½ cebolla",
      "3 ó 4 dientes de ajo",
      "1 tomate",
      "1 zanahoria",
      "1 trozo de pimiento",
      "1 hoja de laurel",
      "½ vaso de aceite",
      "1 hueso de jamón",
      "1 pastilla de avecrem",
      "Chorizo",
      "1 cucharada de pimentón"
    ],
    "pasos": [
      "Se lavan las lentejas, siempre con agua fría y se ponen en una olla con agua.",
      "Le damos un hervor durante 5’.",
      "Añadimos todos los ingredientes y los tenemos en la olla a presión unos 20’. También se pueden cocinar en la cacerola una hora más o menos moviéndolas con frecuencia para que no se agarren."
    ],
    "tiempoNota": "Preparación activa estimada: 20 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Lavar legumbres, preparar verduras, dar hervor, reunir ingredientes y poner olla."
  },
  {
    "id": "lentejas-de-manolo",
    "categoria": "guisos",
    "titulo": "Lentejas",
    "autor": "Manolo",
    "tiempo": "",
    "dificultad": "",
    "imagen": "Recetas_IMG/Guisos_Lentejas_Manolo.png",
    "ingredientes": [
      "Lentejas",
      "Agua",
      "Ajos",
      "Cebolla (media para dos personas)",
      "Pimiento (medio para dos personas)",
      "Tomate (medio para dos personas)",
      "Berenjena y calabacín (opcionales)",
      "Menos de medio vaso de aceite",
      "Pimentón",
      "Laurel",
      "½ pastilla de Avecrem",
      "Chorizo, sepia, morcilla u otro acompañamiento al gusto",
      "Una punta de jamón, si las haces solo de verdura"
    ],
    "pasos": [
      "No hace falta remojo. Se echan las lentejas en la olla con agua y se calientan hasta que hierven.",
      "Se desespuman y se añaden los ajos, la cebolla, el pimiento y el tomate. Para dos personas, medio de cada. Si quieres, se añaden también berenjena y calabacín. Todo en crudo.",
      "Se añade menos de medio vaso de aceite, pimentón, laurel, media pastilla de Avecrem y lo que le vayas a poner de chicha: chorizo, sepia, morcilla, etc.",
      "Si las haces solo de verdura, ponles una punta de jamón.",
      "Se dejan cocer a fuego no muy fuerte para que no se peguen. En una hora o así están listas. Si las haces en la olla exprés, sigue el tiempo que marque la tuya; Manolo indica unos 4 o 5 minutos.",
      "Luego se saca toda la verdura menos los ajos, se tritura y se vuelve a echar a la olla. Y a comer."
    ]
  },
  {
    "id": "alubias",
    "categoria": "guisos",
    "titulo": "Alubias",
    "autor": "",
    "tiempo": "20 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "½ Kg de alubias que se mantienen en remojo la noche anterior",
      "½ cebolla",
      "3 ó 4 dientes de ajo",
      "1 tomate",
      "1 zanahoria",
      "1 trozo de pimiento",
      "1 hoja de laurel",
      "½ vaso de aceite",
      "1 hueso de jamón",
      "1 pastilla de avecrem",
      "Chorizo",
      "1 cucharada de pilar n y azafrán"
    ],
    "pasos": [
      "Se lavan las alubias, siempre con agua fría y se ponen en una olla con agua.",
      "Le damos un hervor durante 5’, tiramos el agua y volvemos a echar agua fría.",
      "Añadimos todos los ingredientes y los tenemos en la olla a presión unos 20’."
    ],
    "tiempoNota": "Preparación activa estimada: 20 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Lavar, preparar verduras, dar hervor y cambiar agua, reunir ingredientes y poner olla."
  },
  {
    "id": "alubias-de-miguel-angel",
    "categoria": "guisos",
    "titulo": "Alubias",
    "autor": "de Miguel Angel",
    "tiempo": "15 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "1 cabeza de ajo entera",
      "1 cebolla entera",
      "2 hojas de laurel",
      "Tocineta o punta de jamón ibérico",
      "Alubias en remojo 12 horas"
    ],
    "pasos": [
      "Se ponen en la olla todos los ingredientes con agua y sal y se cuecen durante unos 30’."
    ],
    "tiempoNota": "Preparación activa estimada: 15 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar ajo y cebolla, escurrir legumbres y montar olla."
  },
  {
    "id": "cocido",
    "categoria": "guisos",
    "titulo": "Cocido",
    "autor": "",
    "tiempo": "30 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "½ kg de garbanzos",
      "Un pedazo de tocino salado gordo (un par de trozos)",
      "1 hueso canilla y otro de vaca",
      "Una punta de jamón",
      "Dos trozos de chorizo y morcilla (opcional)",
      "½ kg de morcillo y cuarto trasero de pollo",
      "Sal"
    ],
    "pasos": [
      "Dejar los garbanzos en remojo la noche anterior.",
      "Se ponen los garbanzos en la olla con agua caliente hasta cubrirlos ligeramente.",
      "Se añade el tocino, los huesos y la carne y se tiene en la olla hirviendo durante unos 15’.",
      "Se le va quitando la espuma con la espumadera.",
      "Se saca el caldo que se ha formado y se cuela en otra cacerola.",
      "Se vuelve a echar agua en la olla con los huesos y carne y se cubre algo más que antes.",
      "Se cierra la olla y se tiene hirviendo unos 20’.",
      "Transcurrido este tiempo, se abre la olla. Se le añade el chorizo y la morcilla, se cierra y se tiene hirviendo unos 5’. (esto es opcional)",
      "Se mezclan los dos caldos dejando un poco con los garbanzos...",
      "Servir la sopa con fideos de primer plato y de segundo los garbanzos con la carne.",
      "Se pueden añadir patatas cocidas, judías verdes."
    ],
    "tiempoNota": "Preparación activa estimada: 30 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar carnes y garbanzos, desespumar, colar y cambiar caldos, incorporar embutidos y preparar fideos."
  },
  {
    "id": "potaje-de-garbanzos",
    "categoria": "guisos",
    "titulo": "Potaje de Garbanzos",
    "autor": "",
    "tiempo": "20 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "½ kg de garbanzos previamente remojados",
      "½ cebolla",
      "Siete dientes de ajos sin pelar",
      "2 tomates",
      "1 pimiento",
      "1 hoja de laurel",
      "1 cucharada de pimentón de la Vera",
      "1 trozo de tocino",
      "Chorizo",
      "Morcilla",
      "Avecrem",
      "Aceite",
      "Sal"
    ],
    "pasos": [
      "Ponemos todos los ingredientes en la olla menos la morcilla y el chorizo y cocemos durante unos 20’.",
      "Pasado este tiempo, abrir la olla y añadir un chorreón de tomate frito. Se le da un hervor, se añade el chorizo y la morcilla y se tiene unos 5 minutos para que suelten el sabor.",
      "Se sirve caliente."
    ],
    "tiempoNota": "Preparación activa estimada: 20 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar verduras y legumbres, montar olla y realizar incorporaciones finales."
  },
  {
    "id": "patatas-con-mejillones",
    "categoria": "guisos",
    "titulo": "Patatas con Mejillones",
    "autor": "",
    "tiempo": "30 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "1kg de patatas 3/4 de mejillones",
      "1 cebolla",
      "3 dientes de ajo",
      "2 hojas de laurel",
      "½ guindilla",
      "Vino blanco"
    ],
    "pasos": [
      "Se sofríe la cebolla con el ajo.",
      "Se marean las patatas en rodajas gordas.",
      "Se le echa el vino y el laurel y cuando las patatas estén casi tiernas se le echa el pimentón, perejil, guindilla y los mejillones (limpios).",
      "Se tapa y se deja cocer."
    ],
    "tiempoNota": "Preparación activa estimada: 30 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Limpiar mejillones, pelar y cortar patatas, picar verduras y preparar sofrito."
  },
  {
    "id": "sopa",
    "categoria": "guisos",
    "titulo": "Sopa",
    "autor": "",
    "tiempo": "15 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "1 cuarto trasero de pollo",
      "1 hueso de jamón",
      "4 ó 5 zanahorias",
      "1 ó 2 puerros",
      "Avecrem"
    ],
    "pasos": [
      "Se pone todo en la olla a presión con agua y se tiene una media hora o más.",
      "Pasado este tiempo abrir la olla y añadir fideos.",
      "Es mejor cocer los fideos en una cacerola aparte con un poco de la sopa."
    ],
    "tiempoNota": "Preparación activa estimada: 15 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Limpiar y cortar verduras, montar olla, colar y añadir fideos."
  },
  {
    "id": "paella",
    "categoria": "guisos",
    "titulo": "Paella",
    "autor": "",
    "tiempo": "40 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "2 Tomates",
      "5 pimientos pequeños",
      "Dos dientes de ajo",
      "½ cebolla",
      "Pollo troceado",
      "Laurel",
      "Pimentón",
      "Azafrán",
      "Arroz",
      "Un vaso de vino"
    ],
    "pasos": [
      "Sofreímos la verdura, ajo, cebolla, pimiento y tomate previamente troceado.",
      "Se apartan los ajos y se majan en el mortero con sal.",
      "Dorar el pollo con el sofrito y añadir vino y una hoja de laurel.",
      "Pasar todo a la olla junto con el ajo del mortero y agua.",
      "Se tiene unos 20’ en la olla.",
      "En una paellera se vierte el contenido de la olla y se añade el arroz, rectificando de sal, vino, pimentón, chorizo…",
      "Dejar reposar unos 5’ y servir."
    ],
    "tiempoNota": "Preparación activa estimada: 40 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Picar y sofreír verduras, majar ajo, dorar pollo y trasladar a olla y paellera; acabado."
  },
  {
    "id": "arroz-blanco",
    "categoria": "guisos",
    "titulo": "Arroz Blanco",
    "autor": "",
    "tiempo": "10 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Dos puñados de arroz por persona",
      "Dos o tres dientes de ajo",
      "Avecrem",
      "Sal",
      "Aceite",
      "Agua"
    ],
    "pasos": [
      "En una sartén dorar los dientes de ajo con un poco de aceite en el fondo.",
      "Añadir el arroz y sofreír unos segundos.",
      "Cubrir con agua y desmenuzar una pastilla de avecrem.",
      "Cuando el agua se consuma añadir más e ir rectificando de agua y sal hasta que el arroz esté al gusto.",
      "Servir sólo o con tomate frito. Se puede acompañar de un huevo frito, salchichas..."
    ],
    "tiempoNota": "Preparación activa estimada: 10 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Pelar y dorar ajos, rehogar arroz, añadir y ajustar agua, servir."
  },
  {
    "id": "pisto",
    "categoria": "guisos",
    "titulo": "Pisto",
    "autor": "",
    "tiempo": "40 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "2 calabacines",
      "2 berenjenas",
      "1 cebolla",
      "4 pimientos verdes",
      "4 ó 5 tomates",
      "Tomate frito",
      "Aceite",
      "Sal"
    ],
    "pasos": [
      "Pelar y trocear la verdura.",
      "Freír cada cosa por separado.",
      "En una sartén la cebolla, el pimiento y el tomate y en otra el calabacín y la berenjena.",
      "Se van poniendo en un escurridor para eliminar el aceite.",
      "Poner todo en una cacerola y añadir un buen chorreón de tomate Orlando y avecrem.",
      "Hervir un rato y servir con patatas fritas y un huevo frito."
    ],
    "tiempoNota": "Preparación activa estimada: 40 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Pelar y cortar abundante verdura, atender dos sartenes, escurrir y mezclar."
  },
  {
    "id": "sopa-bouillabaisse-abuela-carmen",
    "categoria": "guisos",
    "titulo": "Sopa Bouillabaisse",
    "autor": "Abuela Carmen",
    "tiempo": "35 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "Rape o pescada, ¼ almejas, ¼ gambas",
      "Un puñado de almendras crudas",
      "Cebolla, tomate, pimiento y ajo, una patata y zanahorias",
      "Una rama de perejil",
      "Dos pastillas de avecrem"
    ],
    "pasos": [
      "Cocemos el pescado y dos pastillas de avecrem, la cebolla cortada en cascos y la patata troceada, el pimiento, el tomate y la zanahoria con un chorreón de aceite.",
      "Cuando el pescado esté tierno se aparta y se saca el pescado a un plato para limpiarlo y desmenuzar.",
      "Se pasa toda la verdura y se cuela por un chino y el caldo que queda se cuela también.",
      "Se mezcla todo y se pone a hervir.",
      "Las almendras se cuecen solas hasta que estén tiernas se baten y se añaden a la sopa ya colada."
    ],
    "tiempoNota": "Preparación activa estimada: 35 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Limpiar y cortar pescado y verduras, desmenuzar pescado cocido, triturar, colar y mezclar."
  },
  {
    "id": "espaguetis-carbonara",
    "categoria": "pasta",
    "titulo": "Espaguetis Carbonara",
    "autor": "",
    "tiempo": "20 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "Medio paquete de espaguetis",
      "Bacon",
      "1 huevo por persona",
      "1 paquete de queso rallado",
      "Aceite y sal"
    ],
    "pasos": [
      "Se cuecen los espaguetis en abundante agua con sal durante unos 8-10 minutos.",
      "Pasado este tiempo, se cuela la pasta y se reserva.",
      "En una sartén se fríe el bacon troceado.",
      "Se mezcla con la pasta bien.",
      "En un bol se baten los huevos, se salan y se añade el queso rallado.",
      "Se mezcla todo bien y se añade a los espaguetis calientes pero fuera del fuego.",
      "Se puede añadir un poquito de pimienta."
    ],
    "tiempoNota": "Preparación activa estimada: 20 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Trocear y freír bacon, batir huevo y queso, escurrir pasta y ligar fuera del fuego."
  },
  {
    "id": "espaguetis-con-cebolla-y-jamon",
    "categoria": "pasta",
    "titulo": "Espaguetis con Cebolla y Jamón",
    "autor": "",
    "tiempo": "20 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Medio paquete de espaguetis",
      "1 cebolla",
      "Jamón serrano troceado",
      "Aceite y sal"
    ],
    "pasos": [
      "Se cuecen los espaguetis en abundante agua con sal durante unos 8-10 minutos.",
      "Pasado este tiempo, se cuela la pasta y se reserva.",
      "En una sartén se fríe la cebolla bien picada y una vez dorada se añade el jamón.",
      "Se dora todo junto unos minutos y luego añadimos la pasta a la sartén.",
      "Mantenemos en el fuego unos minutos y removemos bien."
    ],
    "tiempoNota": "Preparación activa estimada: 20 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Picar y atender cebolla y jamón, escurrir pasta y saltear."
  },
  {
    "id": "macarrones-con-tomate-y-chorizo",
    "categoria": "pasta",
    "titulo": "Macarrones con Tomate y Chorizo",
    "autor": "",
    "tiempo": "25 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Medio paquete de macarrones",
      "1 cebolla",
      "1 pimiento",
      "Chorizo",
      "Tomate frito",
      "Queso rallado",
      "Aceite y sal"
    ],
    "pasos": [
      "Se cuecen los macarrones en abundante agua con sal durante unos 8-10 minutos.",
      "Pasado este tiempo, se cuela la pasta y se reserva.",
      "Picamos la cebolla y el pimiento.",
      "En una sartén se fríe la cebolla y una vez dorada se añade el pimiento.",
      "Se dora todo junto unos minutos y luego añadimos el tomate frito.",
      "Mantenemos en el fuego, removemos bien y añadimos un chorrito de vino y el chorizo troceado unos 10 minutos.",
      "En una fuente de horno ponemos la pasta y el tomate y cubrimos con queso rallado.",
      "Precalentamos el horno y gratinamos la pasta."
    ],
    "tiempoNota": "Preparación activa estimada: 25 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Picar y sofreír verduras, trocear chorizo, preparar salsa, escurrir pasta y montar gratinado."
  },
  {
    "id": "espaguetis-con-ajo-y-aceite",
    "categoria": "pasta",
    "titulo": "Espaguetis con Ajo y Aceite",
    "autor": "",
    "tiempo": "15 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Medio paquete de espaguetis",
      "4 ó 5 dientes de ajo",
      "Aceite"
    ],
    "pasos": [
      "Se cuece la pasta en abundante agua con sal durante unos 8-10 minutos.",
      "Pasado este tiempo, se cuela la pasta y se reserva.",
      "Pelamos los dientes de ajos y picamos.",
      "En una sartén se fríen los dientes de ajo.",
      "Se mezcla la pasta con los ajos en la sartén.",
      "Mantenemos en el fuego unos cinco minutos."
    ],
    "tiempoNota": "Preparación activa estimada: 15 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Pelar y picar ajos, dorarlos, escurrir pasta y atender salteado final."
  },
  {
    "id": "espaguetis-bolognesa",
    "categoria": "pasta",
    "titulo": "Espaguetis Bolognesa",
    "autor": "",
    "tiempo": "25 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Medio paquete de espaguetis",
      "½ kg de carne picada",
      "½ cebolla",
      "1 pimiento",
      "1 diente de ajo",
      "Tomate frito",
      "Queso rallado",
      "Aceite y sal"
    ],
    "pasos": [
      "Se cuece la pasta en abundante agua con sal durante unos 8-10 minutos.",
      "Pasado este tiempo, se cuela la pasta y se reserva.",
      "Picamos la cebolla y el pimiento.",
      "En una sartén se fríe la cebolla y una vez dorada se añade el pimiento.",
      "En un bol ponemos la carne picada y la salamos.",
      "Una vez dorada la cebolla añadimos la carne picada y cuando deje de estar cruda añadimos un chorreón de vino.",
      "Se dora todo junto unos minutos y luego añadimos el tomate frito.",
      "Mantenemos en el fuego y removemos bien.",
      "En una fuente ponemos la pasta y el tomate y cubrimos con queso rallado."
    ],
    "tiempoNota": "Preparación activa estimada: 25 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Picar y sofreír verduras, desmenuzar y dorar carne, mezclar salsa y pasta."
  },
  {
    "id": "espaguetis-con-gambas-y-ajo",
    "categoria": "pasta",
    "titulo": "Espaguetis con Gambas y Ajo",
    "autor": "",
    "tiempo": "25 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Espaguetis",
      "300 grs de gambas frescas",
      "3 ó 4 dientes de ajo",
      "Aceite"
    ],
    "pasos": [
      "Se cuecen las gambas en agua con sal 10 minutos.",
      "Una vez cocidas se sacan y se cuela el agua.",
      "En ese agua se cuecen los espaguetis.",
      "Se sacan del agua cuando estén.",
      "En una sartén con un poco de aceite se doran los dientes de ajo.",
      "Se añaden las gambas a la sartén y se marean un poco.",
      "Se añaden los espaguetis y se marea todo junto un poco.",
      "Están listos para servir."
    ],
    "tiempoNota": "Preparación activa estimada: 25 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Limpiar y pelar gambas, colar caldo, preparar ajos, escurrir pasta y saltear."
  },
  {
    "id": "ensalada-de-pasta",
    "categoria": "pasta",
    "titulo": "Ensalada de Pasta",
    "autor": "",
    "tiempo": "15 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Pasta",
      "Tomate natural",
      "Queso feta o fresco, en daditos",
      "Embutido: jamón york, pavo, mortadela, jamón serrano… troceado",
      "Sal, aceite y vinagre",
      "Rúcula (opcional)"
    ],
    "pasos": [
      "Se cuece la pasta en agua hirviendo con sal y un chorreón de aceite durante unos 8 minutos.",
      "Se escurre bien del agua y se pone en una fuente.",
      "Se lava bien el tomate y se trocea.",
      "Se trocea el embutido.",
      "Se añade el queso.",
      "Se pone todo en la fuente y se aliña con sal, vinagre y aceite en este orden."
    ],
    "tiempoNota": "Preparación activa estimada: 15 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar y escurrir pasta, cortar tomate y embutido, mezclar y aliñar."
  },
  {
    "id": "ensalada-de-pasta-con-gambas",
    "categoria": "pasta",
    "titulo": "Ensalada de Pasta con Gambas",
    "autor": "",
    "tiempo": "15 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Pasta",
      "Mayonesa",
      "Gambas cocidas",
      "Media lata de maíz",
      "Aceite y Sal"
    ],
    "pasos": [
      "Se cuece la pasta en agua hirviendo con sal y un chorreón de aceite durante unos 8 minutos.",
      "Se escurre bien del agua y se pone en una fuente. Lo rociamos con un poco de aceite.",
      "Se añade el maíz, las gambas y la mayonesa y se revuelve bien.",
      "Se mete en la nevera y se deja enfriar."
    ],
    "tiempoNota": "Preparación activa estimada: 15 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar y escurrir pasta, reunir gambas ya cocidas, maíz y mayonesa, mezclar."
  },
  {
    "id": "fideos-amarillos",
    "categoria": "pasta",
    "titulo": "Fideos Amarillos",
    "autor": "",
    "tiempo": "45 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "¼ de chirlas",
      "¼ de calamares",
      "¼ de gambas arroceras",
      "2 dientes de ajo",
      "3 o 4 tomates",
      "1 pimiento verde",
      "½ cebolla",
      "Azafrán",
      "1 cucharada de Pimentón de la Vera",
      "Espaguetis",
      "Aceite y Sal"
    ],
    "pasos": [
      "Se cuecen las chirlas, gambas y calamares todo junto con sal durante unos 10’.",
      "Se hace un sofrito con el ajo, la cebolla, pimiento y tomates y se pasa por el chino.",
      "Se cuela el agua de cocer las gambas, chirlas y calamares y se reserva.",
      "Se pelan las gambas, chirlas y calamares y se reservan también. Algunas de las cabezas de gambas se sofríen un poco con aceite y se pasan por la minipimer con un poco de caldo y vino.",
      "Se añade el sofrito al agua previamente colada y se cuece todo junto con medio vaso de vino blanco, el laurel, pimentón y el avecrem. Se mete en la olla unos veinte minutos.",
      "Añadimos las gambas, chirlas y calamares y cocemos un rato.",
      "Cuando haya hervido un poco y justo antes de comer cocer los espaguetis en ese caldo."
    ],
    "tiempoNota": "Preparación activa estimada: 45 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Limpiar y pelar marisco, hacer y triturar sofrito y cabezas, colar caldo y terminar con pasta."
  },
  {
    "id": "lasagna",
    "categoria": "pasta",
    "titulo": "Lasagna",
    "autor": "",
    "tiempo": "40 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "6 Placas de lasaña El Pavo",
      "Carne picada ¾ o 1 kg",
      "Tomate triturado natural",
      "Tomate frito",
      "Bechamel",
      "Cebolla"
    ],
    "pasos": [
      "Se ponen las placas en remojo mientras se cocinan el resto de los ingredientes.",
      "Se pica la cebolla finita y se dora.",
      "Se salpimenta la carne y se añade al sofrito. Se sofríe un ratito hasta que la carne esté hecha. Se añade el tomate triturado y cuatro cucharadas de tomate frito.",
      "Se sofríe un poquito todo junto durante unos 10 minutos.",
      "Se sacan las placas del remojo y se secan.",
      "Se cubre el fondo de una fuente con una capa de pasta otra de carne, otra de pasta y otra de carne y se cubre con una capa final de pasta.",
      "Se cubre con bechamel (se puede hacer o comprar hecha).",
      "Se le pone queso rallado por encima y se mete en el horno hasta que se gratine."
    ],
    "tiempoNota": "Preparación activa estimada: 40 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar relleno y bechamel, secar placas y montar capas; horno excluido."
  },
  {
    "id": "canelones-abuela-carmen",
    "categoria": "pasta",
    "titulo": "Canelones",
    "autor": "Abuela Carmen",
    "tiempo": "45 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "1\\2 kg carne picada ternera",
      "1 bote de paté ibérico",
      "Ajo, sal y pimienta",
      "Tomate frito (opcional)"
    ],
    "pasos": [
      "Se dora la carne aliñada con sal ajo y pimienta, no mucho.",
      "Se añade fuera del fuego el paté y se remueve bien.",
      "Se cuecen los canelones y se rellenan con la mezcla. (se puede añadir un poquito de tomate para que quede más jugoso).",
      "Se cubre una fuente con un poquito de tomate (esto es opcional) y se van poniendo los canelones.",
      "Se hace una bechamel y se le echa por encima a los canelones con queso rallado y se gratina."
    ],
    "tiempoNota": "Preparación activa estimada: 45 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Dorar relleno, preparar y secar pasta, rellenar, hacer bechamel y montar gratinado."
  },
  {
    "id": "canelones-abuela-cheli",
    "categoria": "pasta",
    "titulo": "Canelones",
    "autor": "Abuela Cheli",
    "tiempo": "35 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "¼ de Carne picada",
      "½ Cebolla",
      "Tomate frito",
      "Canelones"
    ],
    "pasos": [
      "Se adereza la carne con un poco de sal.",
      "En una sartén con un poco de aceite se dora la cebolla.",
      "Se añade la carne picada y se le echa un poquito de tomate. Se marea durante unos minutos hasta que la carne esté hecha.",
      "En una cacerola se cuecen los canelones según las indicaciones del envase.",
      "Una vez cocidos y secos los canelones se extienden en un paño limpio y se van rellenando con la masa y enrollando."
    ],
    "tiempoNota": "Preparación activa estimada: 35 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Picar cebolla, atender relleno, preparar y secar pasta y rellenar manualmente."
  },
  {
    "id": "tortilla-francesa",
    "categoria": "huevos",
    "titulo": "Tortilla Francesa",
    "autor": "",
    "tiempo": "10 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "1 o 2 huevos",
      "aceite",
      "sal"
    ],
    "pasos": [
      "Cubrir el fondo de una sartén con un poquito de aceite.",
      "Batir un huevo con sal.",
      "Cuando el aceite esté caliente, verter el huevo batido y dejar que se cuaje un poquito.",
      "Con una espumadera doblar la tortilla y cuando el huevo esté cuajado servir en un plato.",
      "Al huevo se le puede añadir queso, jamón…"
    ],
    "tiempoNota": "Preparación activa estimada: 10 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Batir huevos, cuajar y plegar en sartén."
  },
  {
    "id": "tortilla-de-patatas",
    "categoria": "huevos",
    "titulo": "Tortilla de Patatas",
    "autor": "",
    "tiempo": "30 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "5 o 6 huevos",
      "5 o 6 patatas",
      "Cebolla (opcional)",
      "Aceite",
      "Sal"
    ],
    "pasos": [
      "Se pelan las patatas, se cortan en rodajas finitas o en cuadraditos.",
      "Se salan y se fríen en abundante aceite (se puede añadir la cebolla).",
      "Cuando estén doradas se sacan y se escurren bien del aceite.",
      "En un bol se baten bien los huevos y se echa un poquito de sal.",
      "Retiramos el aceite de freír las patatas de la sartén y dejamos un poquito que cubra el fondo.",
      "Añadimos la mezcla de las patatas con el huevo y dejamos que se cuaje la mezcla un poco.",
      "Con otro plato o con un vuelca tortillas le damos la vuelta y lo tenemos al fuego un poco más dependiendo de cómo nos guste la tortilla muy cuajada o poco cuajada.",
      "Servir en un plato y dividir entre el número de comensales."
    ],
    "tiempoNota": "Preparación activa estimada: 30 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Pelar y cortar patatas, atender fritura y escurrido, batir, mezclar y voltear tortilla."
  },
  {
    "id": "huevos-fritos",
    "categoria": "huevos",
    "titulo": "Huevos Fritos",
    "autor": "",
    "tiempo": "10 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Un huevo por persona",
      "Aceite",
      "Sal"
    ],
    "pasos": [
      "Se pone bastante aceite en una sartén y cuando esté caliente se casca un huevo y se fríe hasta que la clara esté blanca y la yema no esté muy cruda.",
      "Se escurre de aceite y se pone en un plato.",
      "Se sirve con patatas fritas, jamón o chorizo."
    ],
    "tiempoNota": "Preparación activa estimada: 10 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Calentar y atender una tanda doméstica de huevos fritos."
  },
  {
    "id": "huevos-con-bechamel",
    "categoria": "huevos",
    "titulo": "Huevos con Bechamel",
    "autor": "",
    "tiempo": "35 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "1 huevo duro por persona",
      "Jamón serrano picado",
      "Leche",
      "Cebolla",
      "Queso rallado"
    ],
    "pasos": [
      "Se cuecen los huevos duros durante 15 minutos y se dejan enfriar.",
      "Cuando estén fríos se pelan y se saca la yema.",
      "Se hace una masa con la yema, el jamón y un poquito de leche.",
      "Se cortan los huevos por la mitad por la parte más ancha y se van rellenando con la mezcla.",
      "Se hace una bechamel clarita con un poco de cebolla dorada.",
      "Se ponen los huevos en una fuente y se vierte por encima la bechamel. Se espolvorea con el queso rallado y se gratina en el horno."
    ],
    "tiempoNota": "Preparación activa estimada: 35 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar huevos, pelar, mezclar relleno y rellenar; hacer bechamel y montar gratinado."
  },
  {
    "id": "huevos-en-salsa-amarilla",
    "categoria": "huevos",
    "titulo": "Huevos en Salsa Amarilla",
    "autor": "",
    "tiempo": "40 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "1 huevo por persona",
      "Jamón picado",
      "Harina",
      "1 diente de ajo",
      "Azafrán (o colorante)",
      "Aceite"
    ],
    "pasos": [
      "Se cuecen los huevos durante 15 minutos y se dejan enfriar.",
      "Cuando estén fríos se pelan y se les saca la yema.",
      "Se hace una masa con la yema, el jamón y un poquito de leche.",
      "Se cortan los huevos por la mitad y se rellenan con la masa anterior.",
      "Se pasan los huevos por harina y se fríen en aceite.",
      "Una vez fritos se reservan.",
      "Se majan tres dientes de ajo en el mortero con sal y un poquito de agua.",
      "En una olla o fuente de barro se pone un poco de aceite y el diente de ajo machacado.",
      "Se añade agua como hasta la mitad de la cacerola, un trozo de jamón o tocino y cuando hierve se ponen los huevos con azafrán y se añade un poco del aceite de freírlos.",
      "Se tienen cociendo un ratito."
    ],
    "tiempoNota": "Preparación activa estimada: 40 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Pelar y rellenar huevos, enharinar y freír, preparar majado y montar salsa."
  },
  {
    "id": "huevos-al-plato",
    "categoria": "huevos",
    "titulo": "Huevos al Plato",
    "autor": "",
    "tiempo": "10 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "1 huevo por persona",
      "Tomate frito",
      "Chorizo picado, jamón, patatas fritas en cuadraditos, guisantes…"
    ],
    "pasos": [
      "En una cazuela de barro se pone un fondo de aceite, tomate frito y se casca un huevo por persona.",
      "Se añade a un lado la guarnición y se mete en el horno con el fuego solo por abajo hasta que se cuaje la yema."
    ],
    "tiempoNota": "Preparación activa estimada: 10 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Montar cazuelas con tomate y guarniciones ya cocinadas y cascar huevos."
  },
  {
    "id": "huevos-rellenos-2",
    "categoria": "huevos",
    "titulo": "Huevos Rellenos",
    "autor": "",
    "tiempo": "25 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "1 huevo por persona",
      "Una lata o dos de atún",
      "Mayonesa",
      "Leche",
      "Tomate frito"
    ],
    "pasos": [
      "Se cuecen los huevos duros en bastante agua durante unos 15 minutos desde que empieza a hervir el agua.",
      "Se apartan y se dejan enfriar.",
      "Una vez fríos se pelan y se abren por la mitad.",
      "Se sacan las yemas y se ponen en un bol junto con el bonito, un chorrito de leche y otro de tomate. Reservamos una para decorar.",
      "Se mezcla todo bien y se rellenan los huevos.",
      "Se van poniendo en una fuente.",
      "Se añade la mayonesa por encima de cada huevo. Se ralla la yema de huevo reservada por encima y se decoran con aceitunas pimiento rojo…",
      "Se mete en la nevera y se deja enfriar.",
      "Se puede cambiar el atún por salmón ahumado y paté de salmón."
    ],
    "tiempoNota": "Preparación activa estimada: 25 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Poner huevos, pelar, mezclar relleno, rellenar y decorar."
  },
  {
    "id": "rollo-de-carne",
    "categoria": "carnes",
    "titulo": "Rollo de Carne",
    "autor": "",
    "tiempo": "45 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "1 aleta de ternera 1kg",
      "Cebollas",
      "Vino",
      "Ajos",
      "Relleno",
      "Carne picada de cerdo con ajo y perejil",
      "Jamón serrano en tiras",
      "2 huevos duros cocidos"
    ],
    "pasos": [
      "Se extiende la carne y se pone la carne picada en medio en una tira y entre medias se añade el jamón en tiras y el huevo duro en rodajas.",
      "Se enrolla bien y se atan con un cordel y en los extremos se pone un palillo.",
      "Se marea el rollo solo.",
      "Se dora cebolla, vino y ajo y cuando esté dorado se añade el rollo que se marea.",
      "Se mete en la olla a presión tres cuartos de hora, se pasa la salsa y se deja que se enfríe la carne antes de cortarlo y se sirve."
    ],
    "tiempoNota": "Preparación activa estimada: 45 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar relleno, extender y atar aleta, sellar, hacer sofrito, triturar salsa y cortar."
  },
  {
    "id": "carne-con-tomate",
    "categoria": "carnes",
    "titulo": "Carne con Tomate",
    "autor": "",
    "tiempo": "30 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Carne de ternera troceada 1 kg y ½",
      "3 dientes de ajo",
      "2 Cebollas",
      "Vino blanco y vino tinto",
      "1 lata de tomate triturado",
      "Dos hojas de laurel",
      "Sal y pimienta"
    ],
    "pasos": [
      "Se salpimenta y se dora la carne. Se dora la cebolla y los dientes de ajo muy picados.",
      "Se rehoga con la carne en la sartén unos diez minutos y se añade el tomate, el laurel, el vino y medio vaso de agua.",
      "Se cuece a fuego lento 40 minutos, o se mete en la olla unos 20 minutos para asegurarnos de que la carne quede tierna.",
      "Se sirve acompañada de patatas fritas, puré de patatas o asadas."
    ],
    "tiempoNota": "Preparación activa estimada: 30 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Trocear verduras, salpimentar y dorar carne por tandas, rehogar y montar salsa."
  },
  {
    "id": "albondigas",
    "categoria": "carnes",
    "titulo": "Albóndigas",
    "autor": "",
    "tiempo": "45 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "½ Kg de carne picada (¼ de cerdo y ¼ de ternera o ¼ de cerdo y ¼ de pollo)",
      "1 cebolla grande",
      "2 dientes de ajo",
      "Vino blanco",
      "Perejil",
      "Pan rallado"
    ],
    "pasos": [
      "En un bol se pone la carne picada, se salpimenta y se le pica un diente de ajo pequeño, un huevo batido, un chorrito de vino y dos puñados de pan rallado.",
      "Se mezcla todo bien y se van haciendo bolas pequeñas.",
      "Se pasan por harina y se fríen en una cacerola con un poco de aceite.",
      "Cuando estén doradas se sacan y se apartan en un plato.",
      "Se pica la cebolla y se dora en la cacerola, cuando esté dorada se añade medio vaso de vino y se deja cocer un poco, añadimos agua y echamos las albóndigas.",
      "Añadimos una pastilla de avecrem desleída y colorante y dejamos hervir un rato hasta que las albóndigas estén tiernas y sin dejar que se consuma el líquido."
    ],
    "tiempoNota": "Preparación activa estimada: 45 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Mezclar y formar albóndigas, enharinar y freír por tandas, preparar sofrito y salsa."
  },
  {
    "id": "solomillo-de-cerdo-de-mama",
    "categoria": "carnes",
    "titulo": "Solomillo de Cerdo",
    "autor": "de Mamá",
    "tiempo": "15 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Dos solomillos de cerdo",
      "Limón",
      "Sal",
      "Aceite",
      "Ajo y Perejil",
      "Una pastilla de avecrem"
    ],
    "pasos": [
      "Se pican el ajo y el perejil.",
      "Se salpimenta la carne.",
      "En una fuente se pone la carne y se adereza con el ajo y el perejil, el zumo de limón, un chorro de aceite y el caldo de avecrem y se mete en el horno con el fuego arriba y abajo durante unos 20 minutos."
    ],
    "tiempoNota": "Preparación activa estimada: 15 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Picar ajo y perejil, salpimentar y aderezar carne, preparar fuente y cortar al servir."
  },
  {
    "id": "solomillo-de-ternera-de-navidad-de-mama",
    "categoria": "carnes",
    "titulo": "Solomillo de Ternera de Navidad",
    "autor": "de Mamá",
    "tiempo": "15 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "Un solomillo de ternera",
      "Ajo",
      "Aceite",
      "Una pastilla de avecrem",
      "Una copa de coñac u oporto"
    ],
    "pasos": [
      "Se sala el solomillo y se pone en una fuente en el horno previamente precalentado muy fuerte.",
      "Se añade un chorreón de aceite.",
      "Se pica ajo y se le echa por encima a la carne.",
      "Se añade un chorreón de coñac u oporto.",
      "Se disuelve una pastilla de avecrem en agua y se le echa a la carne cuando se haya evaporado el alcohol.",
      "Después de una media hora se saca del horno y se corta en rodajas."
    ],
    "tiempoNota": "Preparación activa estimada: 15 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Limpiar y sazonar pieza, picar ajo, montar fuente, incorporar líquidos y cortar."
  },
  {
    "id": "carne-en-salsa-de-la-abuela-carmen",
    "categoria": "carnes",
    "titulo": "Carne en Salsa",
    "autor": "de la Abuela Carmen",
    "tiempo": "30 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Uno o dos solomillos de cerdo según el tamaño",
      "Dos dientes de ajo",
      "Sal y Pimienta",
      "Un vaso de vino",
      "Dos o tres cebollas"
    ],
    "pasos": [
      "Se unta la carne con el ajo majado, sal y un vaso de vino.",
      "Se dora la carne en una sartén y se saca cuando esté.",
      "En ese mismo aceite se dora bastante cebolla previamente picada.",
      "Cuando esté dorada se añade un puñado de almendras, la carne, avecrem y agua y se cuece unos 15 minutos en la olla.",
      "Se pasa la salsa y se corta la carne.",
      "Se puede acompañar de una patatas fritas."
    ],
    "tiempoNota": "Preparación activa estimada: 30 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar adobo, dorar carne y cebollas, montar olla, triturar salsa y cortar."
  },
  {
    "id": "albondigon",
    "categoria": "carnes",
    "titulo": "Albondigón",
    "autor": "",
    "tiempo": "35 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "1Kg de carne picada (½ de cerdo y ½ de ternera)",
      "1 cebolla grande",
      "2 dientes de ajo",
      "Vino blanco",
      "Pan rallado",
      "Avecrem"
    ],
    "pasos": [
      "En un bol se pone la carne picada, se salpimenta y se le pica un diente de ajo pequeño, dos huevos batidos, un chorrito de vino y tres puñados de pan rallado.",
      "Se mezcla todo bien y se deja reposar un poco.",
      "Se hace una bola grande alargada y se pasa por harina.",
      "Se dora la cebolla en una cacerola con un poco de aceite y cuando esté dorada se añade la carne y se sofríe con la cebolla.",
      "Se añade un vaso de vino blanco y se deja evaporar.",
      "Pasamos a la olla con agua y una pastilla de avecrem y se cierra.",
      "Se tiene a fuego una vez que suba la pesa unos 15 minutos.",
      "Se saca la carne de la olla y se deja enfriar completamente. Una vez templada, se envuelve en papel de aluminio y se reserva en la nevera.",
      "Cuando esté bien fría, se corta en rodajas. Mientras tanto, se pasa la salsa por un chino o se tritura con la batidora hasta obtener una textura fina y homogénea.",
      "Se sirve la carne acompañada de puré de patatas y napada con la salsa caliente."
    ],
    "tiempoNota": "Preparación activa estimada: 35 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Mezclar y formar pieza, enharinar, dorar cebolla y carne y montar olla; solo pasos principales."
  },
  {
    "id": "codillo",
    "categoria": "carnes",
    "titulo": "Codillo",
    "autor": "",
    "tiempo": "10 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Un codillo",
      "½ vaso de vino blanco",
      "Una bandeja de verduras variada",
      "Una hoja de laurel"
    ],
    "pasos": [
      "En la olla se pone el codillo con todos los ingredientes y se cubre de agua. No añadir sal.",
      "Se cuece durante unos 90 minutos."
    ],
    "tiempoNota": "Preparación activa estimada: 10 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar verduras y codillo, reunir ingredientes y montar olla."
  },
  {
    "id": "cinta-de-lomo-a-la-sal",
    "categoria": "carnes",
    "titulo": "Cinta de Lomo a la Sal",
    "autor": "",
    "tiempo": "15 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "1Kg de cinta de lomo para 8 personas",
      "½ kg para 4",
      "Sal gorda: el doble de lo que pese la carne"
    ],
    "pasos": [
      "Se limpia la carne de la grasa más gorda.",
      "Se cubre una fuente con parte de la sal y se coloca la carne con el resto de la sal de manera que quede bien cubierta.",
      "Se mete en el horno hasta que la sal se vaya abriendo. Se pincha la carne, si sale sangre es que no está.",
      "Se saca la carne de la sal y se corta en rodajas.",
      "Se puede servir con puré de manzana, ensalada de pimientos..."
    ],
    "tiempoNota": "Preparación activa estimada: 15 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Limpiar lomo, cubrir con sal, extraer de costra y cortar."
  },
  {
    "id": "carne-estofada",
    "categoria": "carnes",
    "titulo": "Carne Estofada",
    "autor": "",
    "tiempo": "30 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "1 kg y ¼ de carne para estofar",
      "4 ó 5 dientes de ajo",
      "1 cebolla",
      "4 ó 5 zanahorias",
      "Dos tomates",
      "Una hoja de laurel",
      "2 cucharadas de pimentón dulce",
      "Cuatro patatas troceadas",
      "Vinagre y Vino"
    ],
    "pasos": [
      "Se marea el ajo, la cebolla, el tomate, el pimiento y las zanahorias previamente troceadas.",
      "Se añade un vaso de vino, un chorreón de vinagre y una hoja de laurel y se marea todo junto unos 10 minutos.",
      "Se pasa todo a la olla con las patatas troceadas y se añade una cucharadita muy pequeña de pimentón y se deja cocer unos 20 minutos."
    ],
    "tiempoNota": "Preparación activa estimada: 30 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Pelar y cortar verduras y patatas, preparar sofrito y montar olla; elaboración original incompleta."
  },
  {
    "id": "cordero-mama",
    "categoria": "carnes",
    "titulo": "Cordero",
    "autor": "Mamá",
    "tiempo": "20 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Una pierna de cordero o una paletilla",
      "Vinagre y sal",
      "Ajo y aceite",
      "Limón",
      "Aceite"
    ],
    "pasos": [
      "Se unta el cordero con el vinagre y la sal.",
      "Se maja bastante ajo (no una cabeza entera), limón y aceite.",
      "Se unta bien el cordero con ello.",
      "Se deja macerar unas cuantas horas.",
      "Se pone el cordero en una fuente de horno con un chorreón de aceite.",
      "Se mete en el horno bajo, menos de 200ºC.",
      "Aparte se disuelven dos pastillas de avecrem con agua.",
      "Se baña el cordero constantemente.",
      "Cuando esté hecho se pone ¼ de hora más con el horno fuerte arriba y abajo."
    ],
    "tiempoNota": "Preparación activa estimada: 20 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar majado, untar cordero, montar fuente y realizar riegos y acabado."
  },
  {
    "id": "cordero-adela",
    "categoria": "carnes",
    "titulo": "Cordero",
    "autor": "Adela",
    "tiempo": "25 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "Una pierna de cordero",
      "Sal y Aceite",
      "Cebolla",
      "Una cabeza de ajo sin pelar",
      "Una hoja de laurel",
      "Vinagre",
      "Una patata por persona"
    ],
    "pasos": [
      "Se pone el horno arriba y abajo muy fuerte.",
      "Se pone el cordero en una fuente de barro untado con sal y aceite.",
      "Se achicharra en el horno y se le da la vuelta.",
      "En un cazo se pone una cebolla cortada en cuatro, un cabeza de ajo sin pelar, una hoja de laurel, un chorreón de vinagre (medio vaso) con agua y se tiene hirviendo unos cinco minutos.",
      "Cuando el cordero esté chamuscado se pone el fuego solo por abajo al mínimo, se le echa el caldo del cazo y algo más de sal.",
      "Se añade una patata por persona y se va moviendo el cordero."
    ],
    "tiempoNota": "Preparación activa estimada: 25 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar pieza y patatas, cortar cebolla, preparar caldo y realizar vueltas y riegos."
  },
  {
    "id": "cordero-a-mi-manera",
    "categoria": "carnes",
    "titulo": "Cordero a Mi Manera",
    "autor": "",
    "tiempo": "20 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "Cordero",
      "vinagre",
      "sal, perejil y limón",
      "cebolla"
    ],
    "pasos": [
      "Untar el cordero con vinagre y sal y dejar macerar unas horas.",
      "Hacer un majado de ajo, aceite, perejil y limón.",
      "Batir y untar el cordero.",
      "Precalentar el horno a 200ºC y meter el cordero unos 20 minutos.",
      "En un cazo poner agua, vinagre (un poco menos de medio vaso) una cebolla cortada y ajo y hervir cinco minutos con el avecrem.",
      "Regar el cordero con la mezcla del cazo y poner más fuerte el horno durante unos 20 minutos más.",
      "Ir regando el cordero y darle la vuelta.",
      "Después de unos 10 minutos, apagar el horno y servir."
    ],
    "tiempoNota": "Preparación activa estimada: 20 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Untar y majar adobo, cortar cebolla, preparar caldo y realizar riegos y vueltas."
  },
  {
    "id": "carne-en-salsa",
    "categoria": "carnes",
    "titulo": "Carne en Salsa",
    "autor": "",
    "tiempo": "30 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Un rollo de 1kg y ½ de ternera.",
      "Una cebolla y media",
      "Casi una cabeza de ajo",
      "Aceite",
      "½ vaso de vino blanco"
    ],
    "pasos": [
      "En un perol se pone un chorro de aceite, una cebolla grande troceada y unos seis dientes de ajo enteros. Se dora todo bien.",
      "Se añade la carne y se marea hasta dorarse.",
      "Se añade el vaso de vino blanco y se deja al fuego unos 5 minutos para que se evapore el vino.",
      "Se pone todo en la olla a presión y se añade agua cubriendo un poquito la carne durante 30 minutos.",
      "Se pasa la salsa. Este mismo guiso sirve para el pollo y el albondigón."
    ],
    "tiempoNota": "Preparación activa estimada: 30 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar y dorar verduras y carne, incorporar vino, montar olla y triturar salsa."
  },
  {
    "id": "lomo-al-caramelo",
    "categoria": "carnes",
    "titulo": "Lomo al Caramelo",
    "autor": "",
    "tiempo": "30 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Un par de solomillos de cerdo",
      "Una cebolla y media",
      "Dos o tres dientes de ajo",
      "Aceite",
      "½ vaso de vino blanco",
      "Una cucharada de caramelo líquido",
      "Zumo de una naranja",
      "Un sobre de crema de champiñones"
    ],
    "pasos": [
      "Se salpimenta la carne y se dora en una sartén con un chorreón de aceite.",
      "Lo mareamos todo bien y se añade el vino.",
      "Después de unos 5 minutos añadimos la cucharada de caramelo líquido, el zumo de naranja y agua y se mete en la olla unos 15 minutos.",
      "Se prepara una crema de champiñón aparte y se añade a la olla cuando la carne ya esté blanda.",
      "Se corta la carne y se sirve con patatas fritas, puré…"
    ],
    "tiempoNota": "Preparación activa estimada: 30 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar y sellar carne, base y salsa, preparar crema y cortar."
  },
  {
    "id": "filetes-rusos",
    "categoria": "carnes",
    "titulo": "Filetes Rusos",
    "autor": "",
    "tiempo": "30 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "½ Kg de carne picada (¼ de cerdo y ¼ de ternera o ¼ de cerdo y ¼ de pollo)",
      "2 dientes de ajo",
      "Vino blanco",
      "Perejil",
      "Pan rallado",
      "Jamón (Una punta o un trozo de tocino)",
      "Media cebolla doradita",
      "Un chorreón de leche",
      "Una pastilla de avecrem desmenuzada (opcional)"
    ],
    "pasos": [
      "En un bol se bate un huevo y se añade la carne picada salpimentada y el diente de ajo picado.",
      "Añadimos la leche, pan rallado, la cebolla dorada y el avecrem.",
      "Se van haciendo bolitas, se pasan por pan rallado, se aplastan con la mano y se fríen."
    ],
    "tiempoNota": "Preparación activa estimada: 30 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Picar y dorar cebolla, mezclar carne, formar, empanar y freír por tandas."
  },
  {
    "id": "filetes-empanados",
    "categoria": "carnes",
    "titulo": "Filetes Empanados",
    "autor": "",
    "tiempo": "20 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Filete de vaca por persona",
      "Sal",
      "Pan rallado",
      "Huevo"
    ],
    "pasos": [
      "Se adereza la carne con sal y se pasa por el huevo y el pan rallado.",
      "Se fríe en abundante aceite."
    ],
    "tiempoNota": "Preparación activa estimada: 20 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Sazonar, pasar por huevo y pan y freír una tanda doméstica."
  },
  {
    "id": "flamenquines",
    "categoria": "carnes",
    "titulo": "Flamenquines",
    "autor": "",
    "tiempo": "35 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "Filetes de pollo o cerdo",
      "Jamón serrano",
      "Limón",
      "Pan rallado",
      "Huevo",
      "Aceite"
    ],
    "pasos": [
      "1Kg de filetes de pechuga muy finos.",
      "Se extienden bien, se salan y se rocían con un limón.",
      "Se pone una loncha de jamón serrano muy fino sobre cada filete.",
      "Se enrolla el filete (se sujeta con palillos si se quedase abierto).",
      "Se pasa por huevo y pan rallado.",
      "Se fríen."
    ],
    "tiempoNota": "Preparación activa estimada: 35 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Extender, rellenar, enrollar, empanar y freír por tandas."
  },
  {
    "id": "roast-beef",
    "categoria": "carnes",
    "titulo": "Roast Beef",
    "autor": "",
    "tiempo": "25 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "Una pieza de tapa de carne de 1 kg y 800 gramos",
      "1 cebolla",
      "Aceite",
      "Majado de aceite, ajo, perejil y coñac o vino y pimienta (opcional)"
    ],
    "pasos": [
      "Se unta la carne con el majado o se salpimenta solo. Si hemos elegido la opción del majado dejamos macerar un poco.",
      "Se pone la carne en el horno alto a tope por arriba y por abajo en la rejilla con un chorreón de aceite si no hemos añadido el majado.",
      "En la parte de abajo del horno en la bandeja se pone una cebolla troceada.",
      "Después de 15 minutos se da la vuelta a la carne y se le echa otro chorreón de aceite otros 15 minutos.",
      "Se apaga el horno y se baja la rejilla a la altura mínima dejando la carne dentro con el horno apagado unos 20 minutos.",
      "Se saca la cebolla y se hace una salsa con ella añadiendo agua y avecrem si hace falta. Se pasa la salsa.",
      "Pasados los 20 minutos se saca la carne y se deja enfriar. se sirve en rodajas con la salsa aparte."
    ],
    "tiempoNota": "Preparación activa estimada: 25 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar adobo y cebolla, montar asado, dar vuelta, preparar salsa y cortar."
  },
  {
    "id": "albondigas-amarillas",
    "categoria": "carnes",
    "titulo": "Albóndigas Amarillas",
    "autor": "",
    "tiempo": "35 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "½ Kg de carne picada (¼ de cerdo y ¼ de ternera o ¼ de cerdo y ¼ de pollo)",
      "2 dientes de ajo",
      "Vino blanco",
      "Perejil",
      "Pan rallado",
      "Jamón (una punta o un trozo de tocino)"
    ],
    "pasos": [
      "En un bol se pone la carne picada, se salpimenta y se le pica un diente de ajo pequeño, un huevo batido, un chorrito de vino y dos puñados de pan rallado.",
      "Se mezcla todo bien y se van haciendo bolas pequeñas y se pasan por harina.",
      "Se majan tres dientes de ajo en el mortero con sal y un poquito de agua.",
      "En una olla o fuente de barro se pone un poco de aceite y el diente de ajo machacado. Se añade agua como hasta la mitad de la cacerola, un trozo de jamón o tocino y vino blanco, cuando hierva se añaden las albóndigas.",
      "Añadimos una pastilla de avecrem desleída y colorante y dejamos hervir un rato hasta que las albóndigas estén tiernas y sin dejar que se consuma el líquido."
    ],
    "tiempoNota": "Preparación activa estimada: 35 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Mezclar y formar bolas, enharinar, preparar majado y montar caldo."
  },
  {
    "id": "carne-mechada",
    "categoria": "carnes",
    "titulo": "Carne Mechada",
    "autor": "",
    "tiempo": "40 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "Carne de babilla o de cadera",
      "Ajos",
      "Perejil",
      "Pimienta en grano",
      "Dos clavos",
      "Tocino de jamón o salado",
      "Salsa: 2 cebollas, pimiento, ajo, un tomate y ajo asado opcional",
      "Aceite"
    ],
    "pasos": [
      "Se pican 4 o 5 dientes de ajo picado, pimienta, perejil, los dos clavos y el tocino troceado y se mete dentro de la carne a puñaditos.",
      "Una vez rellena, untar sal por fuera y se sella.",
      "Se pasa a la olla y en ese aceite se hace el sofrito con la verdura a fuego lento.",
      "Se añade a la olla, agua medio cubierta y dos pastillas de avecrem, en la olla a presión media hora más o menos.",
      "Una vez hecha se pasa toda la salsa y se corta la carne en filetes."
    ],
    "tiempoNota": "Preparación activa estimada: 40 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar mechado, rellenar y sellar carne, hacer sofrito, montar olla, triturar y cortar; sin carrillada."
  },
  {
    "id": "carrillada",
    "categoria": "carnes",
    "titulo": "Carrillada",
    "autor": "",
    "tiempo": "",
    "dificultad": "",
    "imagen": "Recetas_IMG/Carnes_Carrillada_Casera_20261204.jpg",
    "ingredientes": [
      "Tres cebollas",
      "Cinco dientes de ajo",
      "1 kg de carrillada",
      "Vino blanco",
      "Sal y pimienta",
      "Laurel"
    ],
    "pasos": [
      "Se pelan los ajos y la cebolla y se doran en la sartén.",
      "Se salpimenta la carne.",
      "Una vez dorada la cebolla, se añade la carne y se sofríe todo.",
      "Se añade un vaso de vino blanco y se deja cocer hasta que se evapore el vino y una hojita de laurel.",
      "Se pasa todo a la olla express cubierto con agua y se tiene una media hora.",
      "Pasado este tiempo se deja enfriar la olla y se abre.",
      "Se puede servir con una guarnición de patatas fritas, arroz, puré de patatas…"
    ]
  },
  {
    "id": "cinta-de-lomo-con-ciruelas-orejones-e-higos",
    "categoria": "carnes",
    "titulo": "Cinta de Lomo con Ciruelas, Orejones e Higos",
    "autor": "",
    "tiempo": "25 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Cinta de lomo de cerdo",
      "Cebolla",
      "Ajos",
      "Ciruelas, orejones e higos",
      "Vino tinto y/u oporto"
    ],
    "pasos": [
      "Se sella la cinta salpimentada.",
      "Se aparta.",
      "Se fríen las cebollas, y dientes de ajo y a eso se le añade vino tinto y se dora con la carne.",
      "En una fuente de horno se pone la carne con la cebolla y los orejones por encima, unos tres cuartos de hora."
    ],
    "tiempoNota": "Preparación activa estimada: 25 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar y sellar lomo, cortar y dorar cebolla y ajos, añadir vino y montar fuente."
  },
  {
    "id": "cinta-de-lomo-al-horno",
    "categoria": "carnes",
    "titulo": "Cinta de Lomo al Horno",
    "autor": "",
    "tiempo": "30 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Una pieza de 1kg ¼ de cinta de lomo",
      "2 cebollas",
      "8 dientes de ajo",
      "Aceite",
      "Sal y laurel",
      "½ vaso de Vino tinto y otro de vino blanco"
    ],
    "pasos": [
      "Se doran los ajos y la cebolla con un poco de aceite, y una vez dorados se retiran y en ese aceite se sella la carne.",
      "Se añade vino tinto y vino blanco y el laurel y se dejan al fuego hasta que se evapore.",
      "Se mete en el horno con un poquito de agua una media hora.",
      "Se ponen alrededor unas patatas cocidas previamente doradas con sal, avecrem, ajo en polvo y perejil."
    ],
    "tiempoNota": "Preparación activa estimada: 30 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Picar y dorar verduras, sellar carne, preparar líquidos y atender dorado de patatas."
  },
  {
    "id": "pollo-en-pepitoria",
    "categoria": "carnes",
    "titulo": "Pollo en Pepitoria",
    "autor": "",
    "tiempo": "25 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "Un pollo troceado o pechugas de pollo",
      "1 cebolla",
      "Tres dientes de ajo",
      "Vino",
      "Colorante",
      "Zumo de un limón",
      "Laurel"
    ],
    "pasos": [
      "Se dora la cebolla y el ajo sin tostar.",
      "Se añade el pollo salpimentado, una hoja de laurel, el vino y el zumo del limón.",
      "Se marea todo y se mete en la olla con un poco de azafrán unos 20 minutos.",
      "Se añade una yema para trabar la salsa."
    ],
    "tiempoNota": "Preparación activa estimada: 25 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Picar y dorar verduras y pollo, montar olla y ligar salsa con yema."
  },
  {
    "id": "pollo-abuela-carmen",
    "categoria": "carnes",
    "titulo": "Pollo",
    "autor": "Abuela Carmen",
    "tiempo": "30 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Un pollo troceado o muslos de pollo.",
      "Ajo (2 ó 3 dientes)",
      "2 cebollas",
      "Un vaso de vino blanco",
      "Aceite",
      "Avecrem"
    ],
    "pasos": [
      "Se salpimenta el pollo y se sofríe con varios ajos picados en una sartén bien cubierta con aceite.",
      "Cuando estén dorados se apartan.",
      "En ese mismo aceite se dora la cebolla previamente picada.",
      "Cuando esté dorada se le añade el pollo y el vino blanco que se deja evaporar unos minutos.",
      "Añadimos luego agua hasta cubrirlo y avecrem. Se deja cocer un buen rato o se mete en la olla a presión."
    ],
    "tiempoNota": "Preparación activa estimada: 30 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar y dorar pollo por tandas, picar y dorar cebolla y montar salsa."
  },
  {
    "id": "pollo-al-horno-de-la-abuela-cheli",
    "categoria": "carnes",
    "titulo": "Pollo al Horno",
    "autor": "de la Abuela Cheli",
    "tiempo": "15 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Un pollo entero",
      "Un limón",
      "Una pastilla de avecrem",
      "Aceite",
      "Sal y perejil",
      "Un vaso de vino blanco"
    ],
    "pasos": [
      "Precalentamos el horno unos 10 minutos.",
      "Se salpimenta el pollo y se mete un limón y la pastilla de avecrem en su interior.",
      "Se pone en una fuente de horno y se embadurna bien con aceite y el vaso de vino.",
      "Metemos en el horno unos 90 minutos a horno fuerte al principio y luego un poco más suave."
    ],
    "tiempoNota": "Preparación activa estimada: 15 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar y sazonar pollo, introducir limón y montar fuente; trinchar al servir."
  },
  {
    "id": "pollo-a-la-sopa-de-cebolla",
    "categoria": "carnes",
    "titulo": "Pollo a la Sopa de Cebolla",
    "autor": "",
    "tiempo": "10 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Un pollo troceado",
      "Un sobre de sopa de cebolla",
      "Aceite",
      "Un vaso de vino blanco"
    ],
    "pasos": [
      "Precalentamos el horno unos 10 minutos.",
      "Se salpimenta el pollo y se pone en una fuente de horno y se embadurna bien con el sobre de sopa de cebolla, el aceite y el vaso de vino.",
      "Metemos en el horno unos 60 minutos a horno fuerte al principio y luego un poco más suave."
    ],
    "tiempoNota": "Preparación activa estimada: 10 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Sazonar pollo troceado y repartir sobre, aceite y vino en la fuente."
  },
  {
    "id": "pollo-al-horno",
    "categoria": "carnes",
    "titulo": "Pollo al Horno",
    "autor": "",
    "tiempo": "20 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Un pollo entero",
      "2 o 3 dientes de ajo",
      "Perejil",
      "Aceite",
      "Un vaso de vino blanco"
    ],
    "pasos": [
      "Precalentamos el horno unos 10 minutos.",
      "Hacemos un majado con el ajo, el perejil y aceite.",
      "Se salpimenta el pollo y con un pincel se unta con el majado anterior.",
      "Se pone en una fuente de horno, añadimos el vino y metemos en el horno unos 60 minutos a horno fuerte al principio y luego un poco más suave."
    ],
    "tiempoNota": "Preparación activa estimada: 20 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar majado, sazonar y pincelar pollo, montar fuente y trinchar."
  },
  {
    "id": "pollo-con-cerveza-y-yogur",
    "categoria": "carnes",
    "titulo": "Pollo con Cerveza y Yogur",
    "autor": "",
    "tiempo": "25 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Un pollo troceado",
      "Una cabeza de ajos",
      "Una cerveza",
      "Un yogur natural",
      "Aceite y sal"
    ],
    "pasos": [
      "Se limpia bien el pollo y se salpimenta.",
      "Se embadurna el pollo troceado con cuatro dientes de ajo y se tiene un rato.",
      "Una vez dorado se fríen tres o cuatro dientes de ajo.",
      "En el vaso de la batidora se añade un diente crudo, una cerveza y un yogur natural. Se bate todo.",
      "Se vierte la salsa en la cacerola y se añade el pollo.",
      "Se tiene cociendo un buen rato."
    ],
    "tiempoNota": "Preparación activa estimada: 25 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar adobo y pollo, dorar, atender ajos, batir y montar salsa."
  },
  {
    "id": "pollo-con-limon",
    "categoria": "carnes",
    "titulo": "Pollo con Limón",
    "autor": "",
    "tiempo": "15 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Un pollo",
      "Limón",
      "Aceite",
      "Sal y pimienta",
      "Avecrem"
    ],
    "pasos": [
      "Se limpia bien el pollo y se salpimenta.",
      "Se coloca en una fuente y se le añade el zumo de un limón y un poco de aceite y se deja macerar un rato.",
      "Cuando esté macerado se le añade vino blanco, agua y avecrem y se mete en el horno unos 80 minutos."
    ],
    "tiempoNota": "Preparación activa estimada: 15 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar y sazonar pollo, exprimir limón, aderezar, añadir líquidos y montar fuente."
  },
  {
    "id": "pavo-al-oporto",
    "categoria": "carnes",
    "titulo": "Pavo al Oporto",
    "autor": "",
    "tiempo": "30 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "2kg de pavo",
      "24 higos",
      "50cc de oporto",
      "Avecrem",
      "Aceite",
      "Mantequilla"
    ],
    "pasos": [
      "Se dejan los higos en maceración con el vino de oporto en un recipiente bien cerrado durante 36 horas.",
      "Se dora el pavo con aceite y mantequilla durante se riega con el vino y los higos hasta que el vino se vaya consumiendo.",
      "Se mezcla con un caldo hecho con ½ litro de agua y avecrem y se mete en el horno precalentado a 150 grados durante 45 minutos.",
      "Si la salsa queda clara se le añade un poco de maizena."
    ],
    "tiempoNota": "Preparación activa estimada: 30 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar maceración, dorar pavo, atender reducción, montar fuente, ligar salsa y cortar."
  },
  {
    "id": "salmon-a-la-naranja-de-mariano",
    "categoria": "pescado",
    "titulo": "Salmón a la Naranja",
    "autor": "de Mariano",
    "tiempo": "20 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Salmón fresco cortado en lonchas finas",
      "1 cebolla",
      "1 naranja",
      "Sal",
      "Aceite"
    ],
    "pasos": [
      "Se pocha/fríe la cebolla a fuego lento hasta que esté blandita pero no dorada.",
      "En esa sartén se añade el salmón y se mezcla todo bien.",
      "Se añade el zumo de una naranja y se tiene cociendo a fuego lento 15 minutos hasta que la naranja se consuma.",
      "Se sirve acompañado de unas patatitas cocidas."
    ],
    "tiempoNota": "Preparación activa estimada: 20 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Picar y atender cebolla, preparar salmón y zumo y atender incorporaciones."
  },
  {
    "id": "pescado-frito",
    "categoria": "pescado",
    "titulo": "Pescado Frito",
    "autor": "",
    "tiempo": "30 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "Cualquier pescado troceado o boquerones, bacaladillas, pijotas, calamares …",
      "Sal",
      "Harina preferiblemente de pescado",
      "Aceite"
    ],
    "pasos": [
      "Se lava bien el pescado y se sala",
      "Se pone el aceite a calentar",
      "Se enharina el pescado y cuando el aceite esté muy caliente se va echando el pescado en la sartén o freidora.",
      "Se puede servir con una ensalada."
    ],
    "tiempoNota": "Preparación activa estimada: 30 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Limpiar y preparar pescado, enharinar y freír por tandas."
  },
  {
    "id": "calamares-en-salsa-de-la-abuela-carmen",
    "categoria": "pescado",
    "titulo": "Calamares en Salsa",
    "autor": "de la Abuela Carmen",
    "tiempo": "35 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "2Kg de calamares",
      "Cebolla",
      "1 tomate (opcional)",
      "1 pimiento verde (opcional)",
      "Aceite",
      "Un vaso de vino blanco"
    ],
    "pasos": [
      "Se limpian bien los calamares quitando la piel y el interior. Se le da la vuelta y se lava bien bajo el grifo.",
      "Se trocean y se salan.",
      "Se hace un sofrito con la cebolla muy picada, (el tomate y el pimiento) y cuando esté dorada se echan los calamares y el vino y se tienen cociendo un ratito.",
      "Si está flojo de sabor, se puede añadir un chorreón de tomate frito.",
      "Se pueden servir con un arroz blanco o unas patatas fritas."
    ],
    "tiempoNota": "Preparación activa estimada: 35 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Limpiar y trocear 2 kg, picar verduras, atender sofrito y montar guiso."
  },
  {
    "id": "calamares-en-su-tinta",
    "categoria": "pescado",
    "titulo": "Calamares en su Tinta",
    "autor": "",
    "tiempo": "35 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "1kg de calamares",
      "1 cebolla grande",
      "3 dientes de ajo",
      "½ vaso de vino",
      "Una hoja de laurel",
      "Una bolsa de tinta (se pide en la pescadería)"
    ],
    "pasos": [
      "Se limpian bien los calamares (ver receta anterior) y se trocean.",
      "Se hace un sofrito con la cebolla muy picada y el ajo y cuando esté dorada se echan los calamares, una hoja de laurel y el vino y se tienen cociendo unos 10 minutos hasta que se consuma el vino.",
      "Se mete todo en la olla con dos tazas de agua durante 10 minutos.",
      "Se abre la olla y se añade un chorreón de tomate frito y la tinta.",
      "Si se queda muy clara la salsa se le añade un poco de harina y se deja cocer unos 5 minutos y se rectifica de sal.",
      "Se sirve con arroz blanco."
    ],
    "tiempoNota": "Preparación activa estimada: 35 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Limpiar y trocear 1 kg, picar y sofreír base, montar olla y terminar salsa con tinta."
  },
  {
    "id": "dorada-a-la-espalda",
    "categoria": "pescado",
    "titulo": "Dorada a la Espalda",
    "autor": "",
    "tiempo": "15 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "Una lubina o dorada para dos personas.",
      "Ajo",
      "Sal",
      "Vinagre",
      "Aceite"
    ],
    "pasos": [
      "Se sala el pescado.",
      "Se precalienta el horno.",
      "Se pone el pescado en una fuente y se añade aceite por encima.",
      "Se mete en el horno unos 15 minutos.",
      "Mientras se fríen varios dientes de ajo en la sartén con un par de cucharadas de aceite.",
      "Cuando estén dorados los ajos echamos un chorreón de vinagre con cuidado de que no nos salte el aceite y dejamos un par de minutos en el fuego cubiertos con una tapa.",
      "Sacar el pescado del horno y añadir por encima el contenido de la sartén."
    ],
    "tiempoNota": "Preparación activa estimada: 15 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar pescado y fuente, laminar y freír ajos, incorporar vinagre y terminar pescado."
  },
  {
    "id": "pescado-dominga",
    "categoria": "pescado",
    "titulo": "Pescado Dominga",
    "autor": "",
    "tiempo": "35 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "Una pescada",
      "3 ó 4 patatas",
      "La raspa y cabeza de la pescada",
      "1 cebolla",
      "Avecrem",
      "Perejil",
      "Aceite",
      "Vino blanco"
    ],
    "pasos": [
      "Se fríen las patatas con la cebolla cortada en tiras.",
      "Se cuece la raspa y la cabeza.",
      "Se pone en una fuente las patatas con la cebolla, la pescada, avecrem, perejil, el aceite de freír las patatas y el vino blanco.",
      "Justo antes de comer se le echa el caldo de cocer la raspa y se cuece un ratito."
    ],
    "tiempoNota": "Preparación activa estimada: 35 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar pescado y espinas, cortar y freír patatas y cebolla, colar caldo y montar fuente."
  },
  {
    "id": "merluza-al-horno",
    "categoria": "pescado",
    "titulo": "Merluza al Horno",
    "autor": "",
    "tiempo": "25 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Patatas",
      "Aceite",
      "Una merluza o cualquier otro pescado",
      "Limón",
      "Vino",
      "Avecrem"
    ],
    "pasos": [
      "Se limpia el pescado y se sala.",
      "Se unta la bandeja del horno con aceite.",
      "Se fríen un poco las patatas y una vez fritas se ponen en la fuente.",
      "Se pone el pescado en la fuente sobre las patatas y se echa el zumo de limón, aceite y vino además de ½ pastilla de avecrem.",
      "Se mete en el horno no más de 30 minutos."
    ],
    "tiempoNota": "Preparación activa estimada: 25 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar pescado, pelar, cortar y prefritar patatas, exprimir limón y montar fuente."
  },
  {
    "id": "pescado-al-horno",
    "categoria": "pescado",
    "titulo": "Pescado al Horno",
    "autor": "",
    "tiempo": "30 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Patatas",
      "Aceite",
      "Pescado",
      "Limón",
      "Vino",
      "Sal y ajo",
      "Avecrem"
    ],
    "pasos": [
      "Se limpia el pescado y se sala y se le mete dentro un trozo de tomate partido. Se hace un par de rajas en el lomo del pescado y se mete un gajo de limón en cada una de ellas.",
      "Se unta la bandeja del horno con aceite.",
      "Se fríen un poco las patatas con la cebolla cortada en gajos y una vez fritas se ponen en la fuente.",
      "Se pone el pescado en la fuente sobre las patatas y se echa el zumo de limón, tres dientes de ajo picados, aceite perejil.",
      "Se mete en el horno no más de 30 minutos."
    ],
    "tiempoNota": "Preparación activa estimada: 30 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Limpiar y hacer cortes al pescado, cortar y prefritar patatas y cebolla, preparar aderezo y fuente."
  },
  {
    "id": "pescado-al-horno-de-ana",
    "categoria": "pescado",
    "titulo": "Pescado al Horno",
    "autor": "de Ana",
    "tiempo": "20 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Pescado",
      "1 cebolla",
      "Una cucharada de tomate frito",
      "Vino blanco",
      "Pimienta",
      "Avecrem de pescado"
    ],
    "pasos": [
      "Se sofríe la cebolla y se pasa por la batidora.",
      "Se sala el pescado y se pone en la fuente.",
      "Echamos la salsa por encima, una cucharada de tomate frito sobre cada trozo de pescado.",
      "Se mete en el horno 20 minutos a 200 ºC."
    ],
    "tiempoNota": "Preparación activa estimada: 20 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Picar, sofreír y triturar cebolla, sazonar pescado y montar fuente."
  },
  {
    "id": "lubina-al-horno",
    "categoria": "pescado",
    "titulo": "Lubina al Horno",
    "autor": "",
    "tiempo": "20 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "3 Lubinas hermosas",
      "1 Patata",
      "1 Cebolla",
      "1 Pimiento verde",
      "1 Limón",
      "1 Tomate hermoso",
      "Sal",
      "Orégano",
      "Pimienta de molinillo (4 pimientas)",
      "1 vaso vino blanco",
      "1 vaso agua",
      "1/2 vaso de aceite",
      "Dos lomos de lubina sin raspas"
    ],
    "pasos": [
      "Precalentar el horno a 180º",
      "Partimos la cebolla en juliana y formamos una cama esparciéndola por la bandeja.",
      "Hacemos lo mismo con el pimiento la patata y el tomate, éstos últimos en rodajitas.",
      "En un frasco mezclamos y agitamos, el aceite, el agua, la sal (al gusto), el orégano y el vino. Lo vertemos por la bandeja regando las verduras.",
      "Ponemos la bandeja al horno unos 10 minutos.",
      "Una vez metida la bandeja de las verduras en el horno nos disponemos a \"arreglar\" las lubinas así que cuando las compremos le decimos al pescadero que nos las arregle para horno, esto es, escamarlas y quitarles el interior.",
      "Les hacemos dos hendiduras transversales (hasta la raspa) y en oblicuo (se ve mejor presentado el limón) y salpimentamos con el molinillo.",
      "Transcurridos los 10 minutos abrimos el horno y extraemos la bandeja hacia fuera colocando las lubinas en ella.",
      "Cerramos el horno y lo dejamos unos 20 minutos o hasta que está a nuestro gusto (hay gente que les gusta más tostada). Y a disfrutar con un buen vino blanco. Buen provecho."
    ],
    "tiempoNota": "Preparación activa estimada: 20 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Cortar verduras, preparar aderezo y lubinas y montar bandeja; sin la receta al champán."
  },
  {
    "id": "lubina-al-champan",
    "categoria": "pescado",
    "titulo": "Lubina al Champán",
    "autor": "",
    "tiempo": "",
    "dificultad": "",
    "imagen": "Recetas_IMG/Pescado_Lubina_Champan.png",
    "ingredientes": [
      "Dos lomos de lubina sin raspas",
      "1 huevo entero y 1 yema",
      "Medio limón",
      "Sal",
      "Champán",
      "Aceite"
    ],
    "pasos": [
      "Se cuece el pescado al vapor 5 minutos.",
      "Se prepara una salsa de textura de mayonesa con un huevo entero y una yema, medio limón, sal y champán poco a poco, alternando con un chorrito de aceite muy poco a poco mientras se bate con varilla.",
      "Se saca el pescado y se le quita la piel.",
      "Se pone el pescado en una fuente.",
      "Se pone por encima la salsa y se gratina fuerte hasta que tenga un ligero tono dorado."
    ]
  },
  {
    "id": "chirlas",
    "categoria": "pescado",
    "titulo": "Chirlas",
    "autor": "",
    "tiempo": "15 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "1Kg de chirlas (previamente puestas en remojo en agua con sal para que suelten la arena)",
      "4 o 5 dientes de ajo",
      "Un vaso de vino blanco",
      "Aceite"
    ],
    "pasos": [
      "Se ponen los ajos picados en el aceite caliente y justo antes de que se doren se añaden las chirla con sal.",
      "Cuando se han abierto un poco se añade el vino y se dejan cocer hasta que se abren del todo y el vino se ha evaporado.."
    ],
    "tiempoNota": "Preparación activa estimada: 15 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Lavar y escurrir chirlas, picar ajos y atender apertura y salsa de vino."
  },
  {
    "id": "empanadillas",
    "categoria": "otros",
    "titulo": "Empanadillas",
    "autor": "",
    "tiempo": "40 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "Un paquete de obleas “la cocinera” o similar, pueden ser grandes o pequeñas al gusto.",
      "Una o dos latas de atún",
      "Cebolla",
      "Tomate frito",
      "Pimiento morrón",
      "Aceitunas",
      "Huevo duro"
    ],
    "pasos": [
      "En una sartén se pone un poco de aceite, que la cubra.",
      "Se pica la cebolla y se pone blanda en ese aceite sin dejar que se dore.",
      "Se añade el tomate frito, unas tres o cuatro cucharadas y se sofríe todo un rato.",
      "Cuando esté listo (el aceite del tomate sube a la superficie), se aparta del fuego y se mezcla en un bol con el atún bien picadito.",
      "A esa mezcla le añadimos un huevo duro muy picado y pimiento rojo también muy troceado.",
      "En una superficie limpia y plana extendemos las obleas sin quitarles el papel que las protege aún para evitar que se resequen.",
      "Se pone una cucharada de la mezcla anterior en el centro de cada oblea y se doblan sobre sí mismas, cuidando que no se salga la masa.",
      "Con un tenedor vamos sellando cada oblea presionando los bordes con las púas del tenedor.",
      "Se pone bastante aceite a calentar en una sartén y se quita el papel protector y se van friendo.",
      "Se pueden cocinar también en el horno precalentado a 180 grados durante unos 10 minutos, pintándolas previamente con una yema de huevo batida."
    ],
    "tiempoNota": "Preparación activa estimada: 40 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Picar y atender sofrito, preparar y pelar huevo, mezclar, rellenar, sellar y freír por tandas."
  },
  {
    "id": "croquetas",
    "categoria": "otros",
    "titulo": "Croquetas",
    "autor": "",
    "tiempo": "60 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "750 grs de leche fría",
      "4 cucharadas de harina",
      "Media cebolla",
      "Jamón serrano, pollo sobrante de hacer una sopa…",
      "Aceite"
    ],
    "pasos": [
      "Se dora la cebolla y una vez dorada se echa el jamón. Se sofríe unos minutos.",
      "En una cacerola aparte se pone un poco de aceite y un trozo de mantequilla (esto es opcional).",
      "Se añade la harina y se sofríe un poco.",
      "Añadimos la leche poco a poco y vamos moviendo bien deshaciendo grumos. Si los grumos no se deshacen se bate la mezcla con la minipimer.",
      "Cuando esta mezcla esté trabada, se añaden la cebolla y el jamón y se remueve todo bien durante un buen rato.",
      "Cuando la masa se separe del fondo y de las paredes de la cacerola quiere decir que está lista.",
      "Se vierte todo en una fuente y se deja enfriar.",
      "Cuando la masa esté fría y sólida se van troceando y se pasan por huevo batido primero y luego por pan rallado.",
      "Se van friendo en aceite caliente."
    ],
    "tiempoNota": "Preparación activa estimada: 60 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar y remover bechamel, añadir relleno, formar, empanar y atender fritura por tandas."
  },
  {
    "id": "emparedados",
    "categoria": "otros",
    "titulo": "Emparedados",
    "autor": "",
    "tiempo": "25 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Pan de molde sin corteza",
      "Jamón york",
      "Tranchetes",
      "Huevo",
      "Leche"
    ],
    "pasos": [
      "Se cogen varias rodajas de pan y se rellenan con jamón york y un tranchete.",
      "Se cortan por la mitad.",
      "En un plato se pone un poco de leche y se empapan los sándwiches en la leche.",
      "Se escurren bien y luego se pasan por huevo previamente batido en un plato.",
      "Mientras tanto se ha puesto bastante aceite en una sartén. Cuando esté caliente el aceite se van friendo los sándwiches.",
      "Se ponen en una fuente sobre papel de cocina para que absorba el aceite y se sirve con patatas fritas o ensalada."
    ],
    "tiempoNota": "Preparación activa estimada: 25 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Montar sándwiches, cortar, bañar, escurrir y freír por tandas."
  },
  {
    "id": "empanada",
    "categoria": "otros",
    "titulo": "Empanada",
    "autor": "",
    "tiempo": "40 min",
    "dificultad": "Media",
    "imagen": "Recetas_IMG/Otros_Empanada_Atun_20261204.jpg",
    "ingredientes": [
      "2 láminas de hojaldre\n4 latas de atún de 80 gramos (de peso neto) (el peso escurrido es de 56 gramos)\n3 cebollas medianas\n1 pimiento rojo (de los gordos para asar)\n1 pimiento verde italiano (de los alargados para sofrito)\n2 tomates grandes maduros\n3 dientes de ajo\n1 cucharada pequeña de pimentón (del normal o dulce)\n1/2 vaso de aceite de girasol (unos 125 ml)\nSal y pimienta negra molida"
    ],
    "pasos": [
      "Pela la cebolla y trocéala. Limpia los pimientos y trocéalos. Pela los ajos y córtalos en rodajas. Pon en una sartén el aceite y añade toda la cebolla, los pimientos, el ajo y media cuchara pequeña con sal. Deja que se pochen todas las verduras a fuego medio",
      "Mientras se pochan las verduras pela los tomates, quítales las semillas y pícalos muy finos. Cuando las verduras estén en su punto añade el pimentón (opcional), remueve durante unos segundos y añade el tomate. Deja al fuego unos 5 minutos.",
      "Pon el atún a escurrir y cuando hayan pasado los 5 minutos lo añadimos al sofrito y removemos bien. Prueba de sal y si hace falta añade un poco más. Si te gusta puedes añadir una pizca de pimienta negra molida.",
      "Coloca un colador sobre un bol grande y vuelca sobre el colador el sofrito. Queremos separar el aceite (para pintar luego la empanada) y que el sofrito quede menos aceitoso.",
      "Deja que se enfríe el sofrito mientras escurre y luego espárcelo sobre una de las láminas de hojaldre dejando uno o dos centímetros libres por cada lado. Pon a calentar el horno a 200ºC (calor arriba y abajo).",
      "Luego coloca encima la otra lámina de hojaldre y cierra los bordes apretando bien. Pincela con el aceite del sofrito la superficie de la empanada y haz una chimenea (un agujero) en el centro de la empanada para que salga el vapor.",
      "Mete en el horno a 180ºC y deja durante 20 a 30 minutos o hasta que veas el hojaldre bien dorado (vigila de vez en cuando para evitar que se queme). Luego saca del horno, deja enfriar y tu empanada de atún está lista para comer."
    ],
    "tiempoNota": "Preparación activa estimada: 40 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Picar y atender sofrito, escurrir atún y relleno, extender, cerrar, pincelar y abrir chimenea."
  },
  {
    "id": "sandwich-club",
    "categoria": "otros",
    "titulo": "Sándwich Club",
    "autor": "",
    "tiempo": "25 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Pan de molde (tres rebanadas por unidad)",
      "Lechuga",
      "Tomate",
      "Bacon",
      "Filetes de pechuga",
      "Mayonesa",
      "Queso en lonchas"
    ],
    "pasos": [
      "Se tuestan un poco las rebanadas y se untan con un poquito de mayonesa.",
      "Sobre una de las rebanadas se pone un poco de lechuga, varias rodajas de tomate, una loncha de queso y una de jamón york.",
      "Se cubre con otra rebanada y encima ponemos otro poco de mayonesa un filete de pechuga previamente frito a la plancha y un par de lonchas de bacon también fritas.",
      "Cubrimos con la tercera loncha y cortamos en cuatro triángulos.",
      "Servir con patatas fritas."
    ],
    "tiempoNota": "Preparación activa estimada: 25 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Tostar pan, planchar pollo y bacon, cortar verduras y montar los pisos."
  },
  {
    "id": "paninis",
    "categoria": "otros",
    "titulo": "Paninis",
    "autor": "",
    "tiempo": "10 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Pan de barra cortado como para bocadillo",
      "Tomate orlando",
      "Tranchetes o quesitos",
      "Jamón york o atún, bacon, salchichas…",
      "Queso para gratinar"
    ],
    "pasos": [
      "Se pone el horno a precalentar durante unos 10 minutos a unos 200 grados.",
      "Mientras tanto cortamos una barra de pan o baguette en varios trozos como para bocadillo dependiendo del número de comensales.",
      "Se abre cada trozo en dos mitades y se extiende tomate frito, una loncha de queso suave y encima ponemos lo que queramos: jamón york picado, atún, salchichas... y se cubre con queso rallado.",
      "Se mete en la bandeja del horno y se tiene ahí unos 10-15 minutos hasta que veamos que el queso esté dorado.",
      "Podemos servir acompañados de una ensalada."
    ],
    "tiempoNota": "Preparación activa estimada: 10 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Cortar pan, preparar y repartir ingredientes, montar y llevar al horno."
  },
  {
    "id": "burritos",
    "categoria": "otros",
    "titulo": "Burritos",
    "autor": "",
    "tiempo": "30 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Un paquete de burritos o tortas de maíz o trigo Old El Paso",
      "Una pechuga de pollo troceada",
      "Cebolla",
      "Pimiento verde y rojo",
      "Aceite y Sal",
      "Sazonador (viene en el burrito kit) o si se compra aparte.",
      "Lechuga",
      "Tomate",
      "Guacamole (Mercadona tiene uno muy rico)"
    ],
    "pasos": [
      "Pelamos y cortamos la cebolla en juliana (en tiras finas).",
      "Cortamos el rabo y abrimos por la mitad cada pimiento eliminando las pepitas.",
      "Ponemos aceite cubriendo el fondo de una sartén y cuando esté un poco caliente el aceite ponemos a dorar la verdura.",
      "Mientras tanto cortamos la pechuga en tiras y le añadimos sal.",
      "Cuando la cebolla empiece a dorarse añadimos la pechuga y la sofreímos. Luego añadimos el sazonador. Poco a poco, vamos probando hasta que nos parezca.",
      "Lo tenemos unos minutos al fuego hasta que la carne esté hecha.",
      "Colocamos la mezcla en una fuente.",
      "Cortamos un poco de lechuga y ponemos en un bol, un tomate en troceado en otro platito o guacamole.",
      "Agujereamos un poco el plástico donde están los burritos y los metemos en el microondas un par de minutos siguiendo las instrucciones del envase.",
      "En cada burrito servimos un poco de la mezcla anterior, lechuga, tomate, guacamole… al gusto.",
      "Enrollamos bien y están listos para comer.",
      "Se puede cambiar el pollo por carne picada."
    ],
    "tiempoNota": "Preparación activa estimada: 30 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Cortar verduras y pollo, atender salteado, cortar guarniciones, calentar tortillas y montar."
  },
  {
    "id": "kebab",
    "categoria": "otros",
    "titulo": "Kebab",
    "autor": "",
    "tiempo": "25 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "Una pechuga de pollo",
      "Ras al hanut",
      "Pan de pita",
      "Salsa de yogurt de mercadona"
    ],
    "pasos": [
      "Se unta la pechuga con un par de cucharaditas de ras al hanut y aceite previamente mezclados.",
      "Se deja macerando un par de horas",
      "Se precalienta el horno unos 20 minutos y se mete la pechuga unos 15 minutos a 250 grados arriba y abajo.",
      "Opcional, según la receta original: una vez pasado ese tiempo, se apaga el horno y se deja dentro unas tres horas o toda la noche. Nota de conservación: para reposos largos, guardar el pollo en el frigorífico antes de que pasen dos horas desde la cocción; el horno apagado no mantiene una temperatura segura durante la noche.",
      "Se trincha en filetes muy finos y se trocea.",
      "Se pone en una sartén y se dora un poco. Añadimos el jugo que ha soltado el pollo en el horno.",
      "Se abre el pan de pita y se añade una base de salsa de yogur, lechuga, tomate, cebolla y el pollo. Se envuelve todo bien y a comer."
    ],
    "tiempoNota": "Preparación activa estimada: 25 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar adobo, trocear pollo cocinado, saltear, cortar guarniciones y montar pitas."
  },
  {
    "id": "quiche-de-jamon-y-queso",
    "categoria": "otros",
    "titulo": "Quiche de Jamón y Queso",
    "autor": "",
    "tiempo": "15 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "Pasta de hojaldre",
      "4 huevos",
      "Queso mozzarella 200 gramos",
      "Jamón York",
      "Leche ideal o nata"
    ],
    "pasos": [
      "Se precalienta el horno.",
      "Se cubre un molde redondo con el hojaldre y se cubre con una capa de queso, una de jamón york troceado y otra de queso.",
      "Se baten los huevos con medio bote de leche Ideal o nata y se vierte sobre la mezcla anterior.",
      "Se mete en el horno 200 grados arriba y abajo durante 40 minutos."
    ],
    "tiempoNota": "Preparación activa estimada: 15 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Forrar molde, cortar relleno, disponer capas, batir mezcla y rellenar."
  },
  {
    "id": "bizcocho-de-clara",
    "categoria": "postres",
    "titulo": "Bizcocho",
    "autor": "de Clara",
    "tiempo": "15 min",
    "dificultad": "Fácil",
    "imagen": "",
    "ingredientes": [
      "3 huevos",
      "2 vasos de harina",
      "1 vaso de azúcar",
      "½ vaso de leche relleno con aceite",
      "Un sobre de levadura",
      "Raspadura de un limón"
    ],
    "pasos": [
      "Se pone el horno a precalentar a 250 grados.",
      "Se hace una mezcla con todos los ingredientes anteriores.",
      "Se unta un molde con un poco de mantequilla y se vierte la mezcla anterior.",
      "Se mete en el horno y una vez que la mezcla ha subido se baja a 150 grados por arriba y por abajo unos 40 minutos controlando cada poco tiempo pinchando hasta comprobar que no está crudo.",
      "En último lugar se pone el grill un poco para que se dore un poquito."
    ],
    "tiempoNota": "Preparación activa estimada: 15 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Medir y mezclar, engrasar molde y verter; intervenciones breves para ajustar horno."
  },
  {
    "id": "flan-de-huevo",
    "categoria": "postres",
    "titulo": "Flan de Huevo",
    "autor": "",
    "tiempo": "20 min",
    "dificultad": "Media",
    "imagen": "",
    "ingredientes": [
      "3 huevos",
      "½ litro de leche",
      "12 cucharadas de azúcar",
      "Cáscara de limón",
      "Un palo de canela"
    ],
    "pasos": [
      "Se hierve la leche con la canela y el limón.",
      "Se mezclan todos los ingredientes en un molde caramelizado.",
      "Se pone al baño maría en la olla express 12 minutos.",
      "Es preferible que el molde esté tapado",
      "*caramelizar el molde",
      "Se echa un poco de azúcar en el molde y se pone en el fuego o en el microondas, hasta que se vaya poniendo color caramelo."
    ],
    "tiempoNota": "Preparación activa estimada: 20 minutos. Incluye las tareas que requieren intervención; no incluye remojo, maceración, enfriado, reposo ni cocción sin atención continua. Preparar caramelo, aromatizar leche, mezclar, llenar y cerrar molde y montar baño maría."
  }
];

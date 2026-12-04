/* Renderiza las categorías y recetas desde data/recetas.js. */
const FLECHA = '<svg class="CAT_Arrow" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>';
const dosDigitos = numero => String(numero).padStart(2, '0');
const urlCategoria = id => `./categoria.html?c=${encodeURIComponent(id)}&rev=mobile-photo-center-20261114`;
const IMAGENES_RECETA = {
	'salsa-de-vino': 'Recetas_IMG/Salsas_Vino_Blanco.jpg?rev=wine-20261120',
	'mayonesa': 'Recetas_IMG/Salsas_Mayonesa_Casera.jpg?rev=photos-20261120',
	'tomate-frito': 'Recetas_IMG/Salsas_Tomate_Frito.jpg?rev=photos-20261120',
	'bechamel': 'Recetas_IMG/Salsas_Bechamel_Casera.jpg?rev=photos-20261120',
	'salsa-cesar': 'Recetas_IMG/Salsas_Cesar_Casera.jpg?rev=photos-20261120',
	'salmorejo-abuelo-mariano': 'Recetas_IMG/Frios_Salmorejo_Mariano.jpg?rev=photos-20261120',
	'ajo-blanco': 'Recetas_IMG/Frios_Ajo_Blanco.jpg?rev=photos-20261120',
	'ensaladilla-rusa': 'Recetas_IMG/Frios_Ensaladilla_Rusa.jpg?rev=photos-20261120',
	'mousse-de-esparragos': 'Recetas_IMG/Frios_Mousse_Esparragos.jpg?rev=photos-20261120',
	'pudin-de-pescado': 'Recetas_IMG/Frios_Pudin_Pescado.jpg?rev=photos-20261120',
	'ensalada-mixta': 'Recetas_IMG/Frios_Ensalada_Mixta.jpg?rev=photos-20261120',
	'ensalada-de-queso-jamon-tomate': 'Recetas_IMG/Frios_Ensalada_Queso_Jamon.jpg?rev=photos-20261120',
	'ensalada-de-tomate-atun-y-pina': 'Recetas_IMG/Frios_Ensalada_Atun_Pina.jpg?rev=photos-20261120',
	'ensalada-de-pasta-y-rucula': 'Recetas_IMG/Frios_Pasta_Rucula.jpg?rev=photos-20261120',
	'pimientos-rellenos-de-clara': 'Recetas_IMG/Frios_Pimientos_Clara.jpg?rev=photos-20261120',
	'ensalada-campera': 'Recetas_IMG/Frios_Ensalada_Campera.jpg?rev=photos-20261120',
	'pastel-de-salmon-de-clara': 'Recetas_IMG/Frios_Pastel_Salmon.jpg?rev=photos-20261120',
	'ensalada-de-arroz': 'Recetas_IMG/Frios_Ensalada_Arroz.jpg?rev=photos-20261120',
	'huevos-rellenos': 'Recetas_IMG/Frios_Huevos_Rellenos.jpg?rev=photos-20261120',
	'empanadillas': 'Recetas_IMG/Otros_Empanadillas_Atun.jpg?rev=photos-20261120',
	'croquetas': 'Recetas_IMG/Otros_Croquetas_Jamon.jpg?rev=photos-20261120',
	'emparedados': 'Recetas_IMG/Otros_Emparedados_Jamon.jpg?rev=photos-20261120',
	'empanada': 'Recetas_IMG/Otros_Empanada_Atun.jpg?rev=photos-20261120',
	'sandwich-club': 'Recetas_IMG/Otros_Sandwich_Club.jpg?rev=photos-20261120',
	'paninis': 'Recetas_IMG/Otros_Paninis_Jamon.jpg?rev=photos-20261120',
	'burritos': 'Recetas_IMG/Otros_Burritos_Pollo_Metal.jpg?rev=photos-20261120',
	'kebab': 'Recetas_IMG/Otros_Kebab_Pollo.jpg?rev=photos-20261120',
	'quiche-de-jamon-y-queso': 'Recetas_IMG/Otros_Quiche_Jamon_Queso.jpg?rev=photos-20261120',
	'sopa-bouillabaisse-abuela-carmen': 'Recetas_IMG/Guisos_Sopa_Bouillabaisse.jpg?rev=photos-20261117',
	'pisto': 'Recetas_IMG/Guisos_Pisto_Casero.jpg?rev=photos-20261117',
	'arroz-blanco': 'Recetas_IMG/Guisos_Arroz_Blanco.jpg?rev=photos-20261117',
	'paella': 'Recetas_IMG/Guisos_Paella_Pollo.jpg?rev=photos-20261117',
	'sopa': 'Recetas_IMG/Guisos_Sopa_Pollo.jpg?rev=photos-20261117',
	'patatas-con-mejillones': 'Recetas_IMG/Guisos_Patatas_Mejillones.jpg?rev=photos-20261117',
	'potaje-de-garbanzos': 'Recetas_IMG/Guisos_Potaje_Garbanzos.jpg?rev=photos-20261117',
	'cocido': 'Recetas_IMG/Guisos_Cocido_Clasico.jpg?rev=photos-20261117',
	'alubias-de-miguel-angel': 'Recetas_IMG/Guisos_Alubias_Miguel.jpg?rev=photos-20261117',
	'alubias': 'Recetas_IMG/Guisos_Alubias_Caseras.jpg?rev=photos-20261117',
	'lentejas': 'Recetas_IMG/Guisos_Lentejas_Caseras.jpg?rev=photos-20261117',
	'sopa-de-mayonesa-de-la-abuela-cheli': 'Recetas_IMG/Guisos_Sopa_Mayonesa.jpg?rev=photos-20261117',
	'gazpachuelo-o-sopa-de-mayonesa-de-la-abuela-carmen': 'Recetas_IMG/Guisos_Gazpachuelo_Carmen.jpg?rev=photos-20261117',
	'crema-de-calabacin': 'Recetas_IMG/Guisos_Crema_Calabacin.jpg?rev=photos-20261117',
	'sopa-al-cuarto-de-hora': 'Recetas_IMG/Guisos_Sopa_Cuarto.jpg?rev=photos-20261117',
	'espaguetis-carbonara': 'Recetas_IMG/pasta-carbonara.svg?rev=20261111d',
	'espaguetis-con-cebolla-y-jamon': 'Recetas_IMG/pasta-jamon-cebolla.svg?rev=20261111d',
	'macarrones-con-tomate-y-chorizo': 'Recetas_IMG/pasta-macarrones-chorizo.svg?rev=20261111d',
	'espaguetis-con-ajo-y-aceite': 'Recetas_IMG/pasta-ajo-aceite.svg?rev=20261111d',
	'espaguetis-bolognesa': 'Recetas_IMG/pasta-bolognesa.svg?rev=20261111d',
	'espaguetis-con-gambas-y-ajo': 'Recetas_IMG/pasta-gambas-ajo.svg?rev=20261111d',
	'ensalada-de-pasta': 'Recetas_IMG/pasta-ensalada.svg?rev=20261111d',
	'ensalada-de-pasta-con-gambas': 'Recetas_IMG/pasta-ensalada-gambas.svg?rev=20261111d',
	'fideos-amarillos': 'Recetas_IMG/pasta-fideos-amarillos.svg?rev=20261111d',
	'lasagna': 'Recetas_IMG/pasta-lasagna.svg?rev=20261111d',
	'canelones-abuela-carmen': 'Recetas_IMG/pasta-canelones-carne.svg?rev=20261111d',
	'canelones-abuela-cheli': 'Recetas_IMG/pasta-canelones-pate.svg?rev=20261111d',
	'rollo-de-carne': 'Recetas_IMG/Carnes_Rollo_Carne.jpg?rev=carnes-20261111a',
	'carne-con-tomate': 'Recetas_IMG/Carnes_Carne_Tomate.jpg?rev=carnes-20261111a',
	'albondigas': 'Recetas_IMG/Carnes_Albondigas_Salsa.jpg?rev=carnes-20261111a',
	'solomillo-de-cerdo-de-mama': 'Recetas_IMG/Carnes_Solomillo_Cerdo.jpg?rev=carnes-20261111a',
	'solomillo-de-ternera-de-navidad-de-mama': 'Recetas_IMG/Carnes_Solomillo_Ternera.jpg?rev=carnes-20261111a',
	'carne-en-salsa-de-la-abuela-carmen': 'Recetas_IMG/Carnes_Carne_Salsa.jpg?rev=carnes-20261111a',
	'albondigon': 'Recetas_IMG/Carnes_Albondigon_Casero.jpg?rev=carnes-20261111a',
	'codillo': 'Recetas_IMG/Carnes_Codillo_Cocido.jpg?rev=carnes-20261111a',
	'cinta-de-lomo-a-la-sal': 'Recetas_IMG/Carnes_Lomo_Sal.jpg?rev=carnes-20261111a',
	'carne-estofada': 'Recetas_IMG/Carnes_Carne_Estofada.jpg?rev=carnes-20261111a',
	'cordero-mama': 'Recetas_IMG/Carnes_Cordero_Mama.jpg?rev=carnes-20261111a',
	'cordero-adela': 'Recetas_IMG/Carnes_Cordero_Adela.jpg?rev=carnes-20261111a',
	'cordero-a-mi-manera': 'Recetas_IMG/Carnes_Cordero_Casero.jpg?rev=carnes-20261111a',
	'carne-en-salsa': 'Recetas_IMG/Carnes_Ternera_Salsa.jpg?rev=carnes-20261111a',
	'lomo-al-caramelo': 'Recetas_IMG/Carnes_Lomo_Caramelo.jpg?rev=carnes-20261111a',
	'filetes-rusos': 'Recetas_IMG/Carnes_Filetes_Rusos.jpg?rev=carnes-20261111a',
	'filetes-empanados': 'Recetas_IMG/Carnes_Filetes_Empanados.jpg?rev=carnes-20261111a',
	'flamenquines': 'Recetas_IMG/Carnes_Flamenquines_Jamon.jpg?rev=carnes-20261111a',
	'roast-beef': 'Recetas_IMG/Carnes_Roast_Beef.jpg?rev=carnes-20261111a',
	'albondigas-amarillas': 'Recetas_IMG/Carnes_Albondigas_Amarillas.jpg?rev=carnes-20261111a',
	'carne-mechada': 'Recetas_IMG/Carnes_Carne_Mechada.jpg?rev=carnes-20261111a',
	'cinta-de-lomo-con-ciruelas-orejones-e-higos': 'Recetas_IMG/Carnes_Lomo_Frutas.jpg?rev=carnes-20261111a',
	'cinta-de-lomo-al-horno': 'Recetas_IMG/Carnes_Lomo_Horno.jpg?rev=carnes-20261111a',
	'pollo-en-pepitoria': 'Recetas_IMG/Carnes_Pollo_Pepitoria.jpg?rev=carnes-20261111a',
	'pollo-abuela-carmen': 'Recetas_IMG/Carnes_Pollo_Carmen.jpg?rev=carnes-20261111a',
	'pollo-al-horno-de-la-abuela-cheli': 'Recetas_IMG/Carnes_Pollo_Cheli.jpg?rev=carnes-20261111a',
	'pollo-a-la-sopa-de-cebolla': 'Recetas_IMG/Carnes_Pollo_Cebolla.jpg?rev=carnes-20261111a',
	'pollo-al-horno': 'Recetas_IMG/Carnes_Pollo_Horno.jpg?rev=carnes-20261111a',
	'pollo-con-cerveza-y-yogur': 'Recetas_IMG/Carnes_Pollo_Yogur.jpg?rev=carnes-20261111a',
	'pollo-con-limon': 'Recetas_IMG/Carnes_Pollo_Limon.jpg?rev=carnes-20261111a',
	'pavo-al-oporto': 'Recetas_IMG/Carnes_Pavo_Oporto.jpg?rev=carnes-20261111a',
	'tortilla-de-patatas': 'Recetas_IMG/Huevos_Tortilla_Patatas.jpg?rev=generated-20261114',
	'huevos-al-plato': 'Recetas_IMG/Huevos_Huevos_Plato.jpg?rev=photos-20261117',
	'huevos-en-salsa-amarilla': 'Recetas_IMG/Huevos_Salsa_Amarilla.jpg?rev=generated-20261114',
	'huevos-con-bechamel': 'Recetas_IMG/Huevos_Huevos_Bechamel.jpg?rev=generated-20261114',
	'huevos-fritos': 'Recetas_IMG/Huevos_Huevos_Fritos.jpg?rev=generated-20261114',
	'tortilla-francesa': 'Recetas_IMG/Huevos_Tortilla_Francesa.jpg?rev=generated-20261114',
	'huevos-rellenos-2': 'Recetas_IMG/Huevos_Huevos_Rellenos.jpg?rev=generated-20261114',
	'chirlas': 'Recetas_IMG/Pescado_Chirlas_Ajo.jpg?rev=generated-20261114',
	'dorada-a-la-espalda': 'Recetas_IMG/Pescado_Dorada_Espalda.jpg?rev=generated-20261114',
	'calamares-en-su-tinta': 'Recetas_IMG/Pescado_Calamares_Tinta.jpg?rev=generated-20261114',
	'lubina-al-horno': 'Recetas_IMG/Pescado_Lubina_Horno.jpg?rev=generated-20261114',
	'pescado-al-horno-de-ana': 'Recetas_IMG/Pescado_Horno_Ana.jpg?rev=generated-20261114',
	'pescado-al-horno': 'Recetas_IMG/Pescado_Horno_Casero.jpg?rev=generated-20261114',
	'merluza-al-horno': 'Recetas_IMG/Pescado_Merluza_Horno.jpg?rev=generated-20261114',
	'pescado-dominga': 'Recetas_IMG/Pescado_Dominga.jpg?rev=generated-20261114',
	'calamares-en-salsa-de-la-abuela-carmen': 'Recetas_IMG/Pescado_Calamares_Salsa.jpg?rev=generated-20261114',
	'pescado-frito': 'Recetas_IMG/Pescado_Frito.jpg?rev=generated-20261114',
	'salmon-a-la-naranja-de-mariano': 'Recetas_IMG/Pescado_Salmon_Naranja.jpg?rev=generated-20261114',
	'flan-de-huevo': 'Recetas_IMG/Postres_Flan_Huevo.jpg?rev=generated-20261114',
	'bizcocho-de-clara': 'Recetas_IMG/Postres_Bizcocho_Clara.jpg?rev=generated-20261114'
};
const rutaImagen = valor => {
	const ruta = String(valor ?? '').trim();
	return /^(?:\.\/)?(?:images|Recetas_IMG)\/[\w.-]+\.(?:avif|gif|jpe?g|png|svg|webp)(?:\?[\w=.-]+)?$/i.test(ruta) ? ruta : '';
};
const textoSeguro = valor => String(valor ?? '').replace(/[&<>"']/g, caracter => ({
	'&': '&amp;',
	'<': '&lt;',
	'>': '&gt;',
	'"': '&quot;',
	"'": '&#39;'
}[caracter]));

function renderizarCategorias() {
	const lista = document.getElementById('Categorias');
	if (!lista) return;

	lista.innerHTML = CATEGORIAS.map((categoria, indice) => `
		<a href="${urlCategoria(categoria.id)}" class="CAT_Box" style="--i:${indice + 1}">
			<span class="CAT_Number CAT_Index">${dosDigitos(indice + 1)}</span>
			<span class="CAT_Title"><span class="CAT_TitleInk">${textoSeguro(categoria.nombre)}</span></span>
			<span class="CAT_Number CAT_Description">${textoSeguro(categoria.descripcion)}</span>
			${FLECHA}
		</a>`).join('');
}

function esRutaInicio(url) {
	return url.pathname.endsWith('/') || /(?:^|\/)index\.html$/.test(url.pathname);
}

function navbarCuentaArtwork() { return `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 81.67 49.45" fill="#8b0000"><g data-reveal-word="" style="--word:0"><use href="./images/navbar/CTA_Navbar_shapes.svg?v=shapes-20261118#word-0"/></g><g data-reveal-word="" style="--word:1"><use href="./images/navbar/CTA_Navbar_shapes.svg?v=shapes-20261118#word-1"/></g><g data-reveal-word="" style="--word:2"><use href="./images/navbar/CTA_Navbar_shapes.svg?v=shapes-20261118#word-2"/></g><g data-reveal-word="" style="--word:3"><use href="./images/navbar/CTA_Navbar_shapes.svg?v=shapes-20261118#word-3"/></g></svg>`; }

function renderizarMenu(categoriaActiva) {
	const menuDesktop = document.querySelector('.MenuDesktop');
	const menuMobile = document.querySelector('.MenuMobile_Categorias');

	if (menuDesktop) {
		menuDesktop.innerHTML = CATEGORIAS.map(categoria => `
			<a href="${urlCategoria(categoria.id)}" data-categoria="${textoSeguro(categoria.id)}"${categoria.id === categoriaActiva ? ' class="activo" aria-current="page"' : ''}>${textoSeguro(categoria.nombre)}<span class="NavStroke" aria-hidden="true" style="--stroke:url('../images/navbar/stroke-${({frios:8,guisos:6,pasta:1,carnes:4,pescado:3,huevos:9,otros:2,postres:7})[categoria.id]??0}.svg?v=burgundy-20261118')"></span></a>`).join('');

		menuDesktop.insertAdjacentHTML('beforeend', `<a class="MenuCuenta" href="./participa.html" aria-label="La Cuenta">${navbarCuentaArtwork()}</a>`);
		const activo = menuDesktop.querySelector('.MenuDesktop a.activo');
		if (activo) {
			let idAnterior = null;
			try {
				idAnterior = sessionStorage.getItem('categoriaAnterior');
				sessionStorage.removeItem('categoriaAnterior');
			} catch {}

			const anterior = [...menuDesktop.querySelectorAll('a[data-categoria]')]
				.find(enlace => enlace.dataset.categoria === idAnterior) || activo;
			const indicador = document.createElement('span');
			indicador.className = 'MenuDesktop_Indicador';
			indicador.setAttribute('aria-hidden', 'true');
			menuDesktop.append(indicador);

			let anchoIndicador = 1;
			const medirIndicador = () => {
				anchoIndicador = Math.max(1, ...[...menuDesktop.querySelectorAll('a[data-categoria]')].map(enlace => enlace.offsetWidth));
				indicador.style.width = `${anchoIndicador}px`;
			};
			const posicionar = enlace => {
				const escala = enlace.offsetWidth / anchoIndicador;
				const arriba = enlace.offsetTop + enlace.offsetHeight + 5;
				indicador.style.transform = `translate(${enlace.offsetLeft}px, ${arriba}px) scaleX(${escala})`;
			};
			document.fonts.ready.then(() => {
				if (!indicador.isConnected) return;
				medirIndicador();
				posicionar(anterior);
				indicador.getBoundingClientRect();
				requestAnimationFrame(() => requestAnimationFrame(() => {
					indicador.classList.add('is-moving');
					posicionar(activo);
				}));
			});
			window.addEventListener('resize', () => {
				medirIndicador();
				posicionar(activo);
			}, { passive: true });

			menuDesktop.addEventListener('click', evento => {
				const enlace = evento.target.closest('a[data-categoria]');
				if (!enlace || enlace.dataset.categoria === categoriaActiva || evento.button !== 0 ||
					evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey ||
					enlace.target === '_blank'
				) return;

				posicionar(enlace);
				try { sessionStorage.setItem('categoriaAnterior', categoriaActiva); } catch {}
			});
		}
	}

	if (menuMobile) {
		menuMobile.innerHTML = CATEGORIAS.map((categoria, indice) => `
			<a href="${urlCategoria(categoria.id)}" style="--i:${indice + 1}">
				<span class="MenuMobile_Numero">${dosDigitos(indice + 1)}</span>
				<span class="MenuMobile_Nombre">${textoSeguro(categoria.nombre)}</span>
			</a>`).join('');
		menuMobile.insertAdjacentHTML('beforeend', `<a class="MenuCuenta" href="./participa.html">
			<span class="MenuCuenta_Boton">Añade una receta más</span>
			<span class="MenuCuenta_Descripcion">O reporta un error en alguna receta.</span>
		</a>`);
	}
}

function iniciarTransicionPaginas() {
	const marcarEntrada = (transicion, origen, destino) => {
		if (!transicion?.types || !origen || !destino) return;
		try {
			if (esRutaInicio(new URL(origen)) && new URL(destino).pathname.endsWith('/categoria.html')) transicion.types.add('home-category');
		} catch {}
	};
	window.addEventListener('pageswap', evento => marcarEntrada(evento.viewTransition, location.href, evento.activation?.entry?.url));
	window.addEventListener('pagereveal', evento => marcarEntrada(evento.viewTransition, window.navigation?.activation?.from?.url, location.href));

	// The home brand mark is already the current page: keep it from reloading itself.
	document.addEventListener('click', evento => {
		const enlace = evento.target.closest('a[data-home-logo]');
		if (!enlace || evento.defaultPrevented || evento.button !== 0 || evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey || enlace.target === '_blank') return;
		const destino = new URL(enlace.href, location.href);
		if (esRutaInicio(new URL(location.href)) && esRutaInicio(destino)) evento.preventDefault();
	});
}

function iniciarMenuMovil() {
	const boton = document.querySelector('.MenuToggle');
	const menu = document.querySelector('.MenuMobile');
	const cabecera = document.querySelector('.SiteHeader');
	if (!boton || !menu || !cabecera) return;
	const reducido = matchMedia('(prefers-reduced-motion: reduce)');
	const propiedades = ['position', 'top', 'left', 'right', 'width', 'paddingTop'];
 const entradas = [...menu.querySelectorAll('.MenuMobile_Titulo')];
 const observarEntradas = new IntersectionObserver(entries=>{
  if (!menu.classList.contains('is-open') || !menu.classList.contains('is-menu-settled')) return;
  for (const entry of entries) if(entry.isIntersecting){entry.target.classList.add('is-word-entered');observarEntradas.unobserve(entry.target);}
 },{root:menu,threshold:.35});
 const animarEntradas = () => {
  if(!menu.classList.contains('is-open'))return;
  menu.classList.add('is-menu-settled');
  entradas.forEach(el=>observarEntradas.observe(el));
 };


	let bloqueo = null, temporizador = 0, reabrirAlCerrar = false;
	const bloquear = () => {
		if (bloqueo) return;
		const altura = cabecera.getBoundingClientRect().height;
		const padding = parseFloat(getComputedStyle(document.body).paddingTop) || 0;
		bloqueo = {
			y:window.scrollY,
			estilos:Object.fromEntries(propiedades.map(p=>[p,document.body.style[p]])),
			inertes:[...document.body.children].filter(el=>el!==cabecera).map(el=>[el,el.inert])
		};
		bloqueo.inertes.forEach(([el])=>{el.inert=true;});
		Object.assign(document.body.style,{position:'fixed',top:`-${bloqueo.y}px`,left:'0',right:'0',width:'100%',paddingTop:`${padding+altura}px`});
	};
	const terminarCierre = () => {
		if (boton.getAttribute('aria-expanded') === 'true') return;
		clearTimeout(temporizador);
		menu.classList.remove('is-closing');
		if (reabrirAlCerrar) {
			reabrirAlCerrar = false;
			void menu.offsetHeight;
			abrir();
			return;
		}
		document.body.classList.remove('MenuMobile-open','MenuMobile-closing');
		cabecera.style.removeProperty('border-bottom-color');
		if (!bloqueo) return;
		const guardado = bloqueo; bloqueo = null;
		Object.assign(document.body.style,guardado.estilos);
		guardado.inertes.forEach(([el,inert])=>{el.inert=inert;});
		const behavior = document.documentElement.style.scrollBehavior;
		document.documentElement.style.scrollBehavior='auto';
		window.scrollTo(0,guardado.y);
		document.documentElement.style.scrollBehavior=behavior;
	};
	const cerrar = (devolverFoco=false,inmediato=false) => {
		if (!bloqueo) return;
		reabrirAlCerrar = false;
		boton.setAttribute('aria-expanded','false');
		boton.setAttribute('aria-label','Abrir menú');
		menu.setAttribute('aria-hidden','true'); menu.inert=true;
		menu.classList.add('is-closing'); menu.classList.remove('is-open','is-menu-settled');
 observarEntradas.disconnect();
		document.body.classList.remove('MenuMobile-open');
		document.body.classList.add('MenuMobile-closing');
		if (devolverFoco) boton.focus({preventScroll:true});
		clearTimeout(temporizador);
		if (inmediato || reducido.matches) terminarCierre();
		else temporizador=window.setTimeout(terminarCierre,650);
	};
	const abrir = () => {
		clearTimeout(temporizador);
		bloquear();
		menu.inert=false;
		boton.setAttribute('aria-expanded','true');boton.setAttribute('aria-label','Cerrar menú');
		menu.setAttribute('aria-hidden','false');cabecera.style.setProperty('border-bottom-color','transparent');
		document.body.classList.remove('MenuMobile-closing');document.body.classList.add('MenuMobile-open');
		menu.classList.remove('is-closing');menu.classList.add('is-open');
 observarEntradas.disconnect();menu.classList.remove('is-menu-settled');entradas.forEach(el=>el.classList.remove('is-word-entered'));
 if(reducido.matches)animarEntradas();
	};
	boton.addEventListener('click',()=>{
		if (boton.getAttribute('aria-expanded')==='true') {cerrar();return;}
		if (menu.classList.contains('is-closing')) {reabrirAlCerrar = !reabrirAlCerrar;return;}
		abrir();
	});
	menu.addEventListener('transitionend',e=>{if(e.target!==menu||e.propertyName!=='transform')return;if(menu.classList.contains('is-closing'))terminarCierre();else animarEntradas();});
	menu.addEventListener('click',e=>{if(e.target.closest('a[href]'))cerrar(false,true);});
	cabecera.querySelector(':scope > a')?.addEventListener('click',()=>cerrar(false,true));
	document.addEventListener('keydown',e=>{
		if(boton.getAttribute('aria-expanded')!=='true')return;
		if(e.key==='Escape'){e.preventDefault();cerrar(true);return;}
		if(e.key!=='Tab')return;
		const elementos=[...cabecera.querySelectorAll('a[href],button:not([disabled])')].filter(el=>el.getClientRects().length&&!el.closest('[inert]'));
		const primero=elementos[0],ultimo=elementos[elementos.length-1];
		if(e.shiftKey&&document.activeElement===primero){e.preventDefault();ultimo?.focus();}
		else if(!e.shiftKey&&document.activeElement===ultimo){e.preventDefault();primero?.focus();}
	});
	matchMedia('(min-width:701px) and (hover:hover) and (pointer:fine)').addEventListener('change',e=>{if(e.matches)cerrar(false,true);});
}

function crearElementoLista(elemento, textos, mensajeVacio) {
	elemento.replaceChildren();
	const contenido = (Array.isArray(textos) ? textos : [])
		.flatMap(texto => String(texto).split(/\r?\n/))
		.map(texto => texto.trim())
		.filter(Boolean);
	if (!contenido.length) contenido.push(mensajeVacio);
	contenido.forEach(texto => {
		const item = document.createElement('li');
		item.textContent = texto;
		if (contenido.length === 1 && texto === mensajeVacio) item.className = 'ModalReceta_Pendiente';
		elemento.append(item);
	});
}

function iniciarReveladoFilas(rejilla, claseRevelado = 'Recetas--revelado-listo') {
	if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
	const tarjetas = [...rejilla.querySelectorAll(':scope > a')];
	if (!tarjetas.length) return;
	rejilla.classList.add(claseRevelado);
	const observer = new IntersectionObserver(entradas => {
		entradas.forEach(entrada => {
			if (!entrada.isIntersecting) return;
			const tarjeta = entrada.target;
			const arriba = tarjeta.getBoundingClientRect().top;
			const fila = tarjetas
				.filter(item => Math.abs(item.getBoundingClientRect().top - arriba) < 3)
				.sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
			tarjeta.style.setProperty('--reveal-delay', `${fila.indexOf(tarjeta) * 45}ms`);
			tarjeta.classList.add('is-revealed');
			observer.unobserve(tarjeta);
		});
	}, { threshold: 0.14, rootMargin: '0px 0px -24px 0px' });
	tarjetas.forEach(tarjeta => observer.observe(tarjeta));
	rejilla.addEventListener('focusin', evento => {
		const tarjeta = evento.target.closest('a[data-id]');
		if (!tarjeta) return;
		tarjeta.style.setProperty('--reveal-delay','0ms');
		tarjeta.classList.add('is-revealed');
		observer.unobserve(tarjeta);
	});
}

function cargarFotosCercanas(rejilla) {
	const fotos = rejilla.querySelectorAll('[data-foto-receta]');
	const cargar = foto => {
		foto.style.backgroundImage = `url("${foto.dataset.fotoReceta}")`;
		delete foto.dataset.fotoReceta;
	};
	if (!('IntersectionObserver' in window)) {
		fotos.forEach(cargar);
		return;
	}
	const observer = new IntersectionObserver(entradas => {
		for (const {target, isIntersecting} of entradas) {
			if (!isIntersecting) continue;
			cargar(target);
			observer.unobserve(target);
		}
	}, {rootMargin:'640px 0px'});
	fotos.forEach(foto => observer.observe(foto));
}

function iniciarReveladoCategorias() {
	const lista = document.getElementById('Categorias');
	if (!lista || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
	const filas = [...lista.querySelectorAll(':scope > a')];
	lista.classList.add('Categorias--revelado-listo');
	let iniciado = false;
	const iniciar = () => {
		if (iniciado) return;
		iniciado = true;
		const observer = new IntersectionObserver(entradas => {
			entradas.filter(e => e.isIntersecting && !e.target.classList.contains('is-revealed'))
				.sort((a,b) => a.boundingClientRect.top - b.boundingClientRect.top)
				.forEach((entrada, i) => {
					entrada.target.style.setProperty('--reveal-delay', `${Math.min(i * 40, 160)}ms`);
					entrada.target.classList.add('is-revealed');
					observer.unobserve(entrada.target);
				});
		}, { threshold: .14, rootMargin: '0px 0px -24px 0px' });
		filas.forEach(fila => observer.observe(fila));
	};
	if (document.body.classList.contains('IntroPortada-activa')) {
		document.addEventListener('intro:home-reveal', iniciar, { once: true });
	} else {
		iniciar();
	}
	lista.addEventListener('focusin', evento => {
		const categoria = evento.target.closest('.CAT_Box');
		if (!categoria) return;
		categoria.style.setProperty('--reveal-delay', '0ms');
		categoria.classList.add('is-revealed');
	});
}

function iniciarIndicadorScroll() {
	const titulo = document.querySelector('.SEC_Titulo');
	if (!titulo || !document.getElementById('Recetas')) return;
	const movil = matchMedia('(max-width:700px)');
	const reducido = matchMedia('(prefers-reduced-motion:reduce)');
	if (!movil.matches || reducido.matches) return;
	const indicador = document.createElement('span');
	indicador.className = 'ScrollCueMouse';
	indicador.setAttribute('aria-hidden','true');
	// Same measured geometry and dot as the approved comparison; only the outline is thinner.
	indicador.innerHTML = '<svg viewBox="304 102 190 330" fill="none"><rect class="ScrollCueMouse_Contorno" x="316" y="114" width="166" height="306" rx="83" fill="#F5F5F0" stroke="currentColor" stroke-width="6"/><circle class="ScrollCueMouse_Punto" cx="399" cy="167.716" r="16.5" fill="currentColor"/></svg>';
	titulo.append(indicador);
	const contorno = indicador.querySelector('rect');
	const punto = indicador.querySelector('circle');
	let terminado = false, iniciado = false, activacionLista = false, datos = null;
	let temporizador = 0, frame = 0, inicio = 0;
	const ocultar = () => {
		if (terminado) return;
		terminado = true; clearTimeout(temporizador); cancelAnimationFrame(frame);
		indicador.classList.add('is-leaving');
		window.removeEventListener('scroll', alScroll);
		window.setTimeout(() => indicador.remove(), 300);
	};
	const alScroll = () => { if (window.scrollY > 32) ocultar(); };
	const pintar = fase => {
		const i = Math.floor(fase / datos.frameDuration) % datos.frames.length;
		const a = datos.frames[i], b = datos.frames[(i+1) % datos.frames.length];
		const t = (fase % datos.frameDuration) / datos.frameDuration;
		const mezcla = propiedad => a[propiedad] + (b[propiedad] - a[propiedad]) * t;
		for (const propiedad of ['x','y','width','height']) contorno.setAttribute(propiedad,mezcla(propiedad));
		contorno.setAttribute('rx',mezcla('width')/2);
		punto.setAttribute('cx',mezcla('cx')); punto.setAttribute('cy',mezcla('cy'));
		punto.setAttribute('opacity',mezcla('opacity'));
	};
	const actualizar = ahora => {
		if (terminado) return;
		const transcurrido = Math.max(0, ahora - inicio);
		if (transcurrido >= datos.duration * 2) { pintar(0); ocultar(); return; }
		pintar(transcurrido % datos.duration);
		frame = requestAnimationFrame(actualizar);
	};
	const comenzar = () => {
		if (terminado || iniciado || !activacionLista || !datos) return;
		if (!movil.matches || reducido.matches || document.hidden || window.scrollY > 32) { ocultar(); return; }
		iniciado = true; pintar(0); indicador.classList.add('is-active');
		inicio = performance.now(); frame = requestAnimationFrame(actualizar);
		temporizador = window.setTimeout(ocultar,datos.duration * 2 + 40);
	};
	fetch('./data/scroll-reference-motion.json?v=measured-menu-20261113')
		.then(respuesta => { if (!respuesta.ok) throw Error('scroll-motion'); return respuesta.json(); })
		.then(valor => { if (terminado) return; datos = valor; comenzar(); })
		.catch(ocultar);
	window.addEventListener('scroll', alScroll, {passive:true});
	document.addEventListener('visibilitychange', () => { if (document.hidden) ocultar(); }, {once:true});
	movil.addEventListener('change', () => { if (!movil.matches) ocultar(); });
	reducido.addEventListener('change', () => { if (reducido.matches) ocultar(); });
	const activar = () => { activacionLista = true; comenzar(); };
	if ('onpagereveal' in window) {
		window.addEventListener('pagereveal', evento => {
			if (evento.viewTransition) evento.viewTransition.finished.then(activar,activar);
			else activar();
		}, {once:true});
	} else activar();
}

function iniciarParallaxCuadricula() {
	const titulo = document.querySelector('.SEC_Titulo');
	if (!titulo || !('IntersectionObserver' in window)) return;
	const reducido = matchMedia('(prefers-reduced-motion: reduce)');
	const movil = matchMedia('(max-width:700px)');
	const capa = document.createElement('span');
	capa.className = 'TitleGridLayer';
	capa.setAttribute('aria-hidden', 'true');
	titulo.prepend(capa);
	titulo.classList.add('SEC_Titulo--parallax');
	let visible = true, frame = 0, anterior = 0;
	let scrollSuavizado = Math.max(0, window.scrollY);
	const actualizar = ahora => {
		frame = 0;
		if (!visible || reducido.matches || document.body.classList.contains('MenuMobile-open') || document.body.classList.contains('MenuMobile-closing') || document.body.style.position === 'fixed') { anterior = 0; return; }
		const destino = Math.max(0, window.scrollY);
		const dt = anterior ? Math.min(64, ahora - anterior) : 16.67;
		anterior = ahora;
		// A short, time-based damping follows the gesture without altering native scroll.
		scrollSuavizado += (destino - scrollSuavizado) * (1 - Math.exp(-dt / 110));
		const diferencia = Math.abs(destino - scrollSuavizado);
		if (diferencia < .06) scrollSuavizado = destino;
		const proporcion = movil.matches ? .09 : .18;
		// Wrap only the phase of the repeating grid, keeping motion continuous.
		const desplazamiento = (scrollSuavizado * proporcion) % 22;
		titulo.style.setProperty('--grid-offset', `${desplazamiento.toFixed(3)}px`);
		if (diferencia >= .06) frame = requestAnimationFrame(actualizar);
		else anterior = 0;
	};
	const solicitar = () => {
		if (!frame && visible && !reducido.matches) frame = requestAnimationFrame(actualizar);
	};
	const observer = new IntersectionObserver(entradas => {
		visible = entradas[0].isIntersecting;
		if (visible) solicitar();
	});
	observer.observe(titulo);
	window.addEventListener('scroll', solicitar, {passive:true});
	window.addEventListener('resize', solicitar, {passive:true});
	reducido.addEventListener('change', () => {
		if (reducido.matches) titulo.style.setProperty('--grid-offset', '0px');
		else solicitar();
	});
	solicitar();
}

function renderizarRecetas() {
	const rejilla = document.getElementById('Recetas');
	if (!rejilla) return;

	const params = new URLSearchParams(location.search);
	let idSolicitado = params.get('c');
	// Keep bookmarked sauce recipes reachable after merging the category.
	if(idSolicitado === 'salsas'){idSolicitado='otros';const destino=new URL(location.href);destino.searchParams.set('c','otros');history.replaceState(history.state,'',destino);}
	const categoria = idSolicitado
		? CATEGORIAS.find(item => item.id === idSolicitado)
		: CATEGORIAS.find(item => item.id === 'pasta');
	renderizarMenu(categoria?.id);

	if (!categoria) {
		document.title = 'Categoría no encontrada · Cuaderno de recetas';
		document.getElementById('CatTitulo').textContent = 'Categoría no encontrada';
		rejilla.innerHTML = '<p class="Recetas_Vacio">No encontramos esta categoría. <a href="./index.html">Volver al inicio</a>.</p>';
		return;
	}

	const titulo = document.getElementById('CatTitulo');
	document.title = `${categoria.nombre} · Cuaderno de recetas`;
	titulo.classList.add('Title--artwork');
	titulo.setAttribute('aria-label',categoria.nombre);
	titulo.innerHTML = `<img class="CategoryTitleArtwork" width="${categoria.tituloAncho}" height="${categoria.tituloAlto}" src="./${textoSeguro(categoria.tituloSvg)}?v=titles-20261119" alt="" aria-hidden="true" fetchpriority="high">`;
	const ordenRecetas = new Intl.Collator('es', { sensitivity: 'base', numeric: true });
	const salsas = new Set(['mayonesa', 'tomate-frito', 'bechamel', 'salsa-cesar', 'salsa-de-vino']);
	const recetas = RECETAS.filter(receta => receta.categoria === categoria.id)
		.sort((a, b) => (categoria.id === 'otros' ? Number(salsas.has(a.id)) - Number(salsas.has(b.id)) : 0)
			|| ordenRecetas.compare(a.titulo, b.titulo) || ordenRecetas.compare(a.autor || '', b.autor || ''));
	rejilla.dataset.categoria = categoria.id;
	rejilla.classList.toggle('Recetas--compactas', recetas.length < 8);
	if (!recetas.length) {
		rejilla.innerHTML = '<p class="Recetas_Vacio">Todavía no hay recetas en esta categoría.</p>';
		return;
	}

	rejilla.innerHTML = recetas.map((receta, indice) => {
		const foto = rutaImagen(receta.imagen || IMAGENES_RECETA[receta.id]);
		return `
		<a href="#${encodeURIComponent(receta.id)}" data-id="${textoSeguro(receta.id)}" aria-label="Ver receta: ${textoSeguro([receta.titulo, receta.autor].filter(Boolean).join(' '))}">
			<div class="Tarjeta">
				<div class="bck-image${foto ? '' : ' bck-image--placeholder'}"${foto ? ` data-foto-receta="${textoSeguro(foto)}"` : ''} aria-hidden="true"></div>
				<div class="Tarjeta_TXT"><div class="TarjetaTitle" style="--i:${(indice % 12) + 1}"><span class="TarjetaNombre${receta.tituloCorto ? ' TarjetaNombre--completo' : ''}">${textoSeguro(receta.titulo)}</span>${receta.tituloCorto ? `<span class="TarjetaNombre TarjetaNombre--corto">${textoSeguro(receta.tituloCorto)}</span>` : ''}${receta.autor ? ` <span class="TarjetaAutor">${textoSeguro(receta.autor)}</span>` : ''}</div></div>
				<div class="TarjetaDescripcion" title="${textoSeguro(receta.tiempoNota || '')}">${textoSeguro([receta.tiempo || 'Por estimar', receta.dificultad || 'Por valorar'].join(' · '))}</div>
			</div>
		</a>`;
	}).join('');

	cargarFotosCercanas(rejilla);
	iniciarReveladoFilas(rejilla);
	iniciarModal(recetas, categoria.id, rejilla);
}

function iniciarModal(recetas, categoriaId, rejilla) {
	const modal = document.getElementById('ModalReceta');
	if (!modal) return;

	const imagen = document.getElementById('ModalImg');
	const titulo = document.getElementById('ModalTitulo');
	const contenedor = modal.querySelector('.ModalReceta_Contenedor');
	const cabeceraReceta = titulo.closest('.ModalReceta_Titulo');
	const vistaMovil = window.matchMedia('(max-width:700px)');
	const encuadrarPortada = () => {
		if (!vistaMovil.matches || !modal.classList.contains('activo')) return;
		contenedor.style.setProperty('--recipe-title-height', `${cabeceraReceta.getBoundingClientRect().height}px`);
	};
	new ResizeObserver(encuadrarPortada).observe(cabeceraReceta);
	const datos = document.getElementById('ModalDatos');
	const listaIngredientes = document.getElementById('ModalIng');
	const listaPasos = document.getElementById('ModalPasos');
	const botonCerrar = modal.querySelector('.ModalReceta_Cerrar');
	let elementoDisparador = null;
	let temporizadorCierre;
	let scrollFondoGuardado = null;
	let estilosBloqueoFondo = null;
	const propiedadesBloqueo = ['position', 'top', 'left', 'right', 'width'];
	const bloquearScrollFondo = () => {
		if (!window.matchMedia('(max-width:700px)').matches || scrollFondoGuardado !== null) return;
		scrollFondoGuardado = window.scrollY;
		estilosBloqueoFondo = Object.fromEntries(propiedadesBloqueo.map(propiedad => [propiedad, document.body.style[propiedad]]));
		document.body.style.position = 'fixed';
		document.body.style.top = `-${scrollFondoGuardado}px`;
		document.body.style.left = '0';
		document.body.style.right = '0';
		document.body.style.width = '100%';
	};
	const restaurarScrollFondo = () => {
		if (scrollFondoGuardado === null) return;
		const posicion = scrollFondoGuardado;
		propiedadesBloqueo.forEach(propiedad => { document.body.style[propiedad] = estilosBloqueoFondo[propiedad]; });
		const scrollBehavior = document.documentElement.style.scrollBehavior;
		document.documentElement.style.scrollBehavior = 'auto';
		window.scrollTo(0, posicion);
		document.documentElement.style.scrollBehavior = scrollBehavior;
		scrollFondoGuardado = null;
		estilosBloqueoFondo = null;
	};

	const abrir = (id, disparador = null) => {
		const receta = recetas.find(item => item.id === id);
		if (!receta) return;
		window.clearTimeout(temporizadorCierre);
		contenedor.scrollTop = 0;
		const zonaDesplazable = modal.querySelector('.ModalReceta_Desplazable');
		if (zonaDesplazable) zonaDesplazable.scrollTop = 0;
		elementoDisparador = disparador;
		const imagenReceta = rutaImagen(receta.imagen || IMAGENES_RECETA[receta.id]);
		const marcoImagen = imagen.closest('.ModalReceta_Imagen');
		marcoImagen?.classList.toggle('is-placeholder', !imagenReceta);
		if (imagenReceta) imagen.src = imagenReceta;
		else imagen.removeAttribute('src');
		imagen.alt = imagenReceta ? `Imagen de ${receta.titulo}` : '';
		titulo.replaceChildren();
		const nombre = document.createElement('span');
		nombre.textContent = receta.titulo;
		titulo.append(nombre);
		if (receta.autor) {
			const autor = document.createElement('span');
			autor.className = 'TarjetaAutor';
			autor.textContent = ` · ${receta.autor}`;
			titulo.append(autor);
		}
		// Preparación activa estimada: excluye esperas y cocción sin intervención.
		const metadatos = [receta.tiempo || 'Por estimar', receta.dificultad || 'Por valorar'];
		datos.replaceChildren(...metadatos.map((valor, indice) => {
			const etiqueta = document.createElement('span');
			etiqueta.textContent = valor.toLocaleUpperCase('es');
			if (indice === 0 && receta.tiempoNota) {
				etiqueta.title = receta.tiempoNota;
				etiqueta.setAttribute('aria-label', receta.tiempoNota);
			}
			return etiqueta;
		}));
		const ingredientesReceta = receta.ingredientes || [];
		const pasosReceta = receta.pasos || [];
		crearElementoLista(listaIngredientes, ingredientesReceta, 'Información pendiente.');
		listaIngredientes.classList.toggle('ModalReceta_Ingredientes--compactos', ingredientesReceta.length >= 11);
		crearElementoLista(listaPasos, pasosReceta, 'Información pendiente.');
		modal.classList.remove('is-closing');
		modal.classList.add('activo');
		modal.setAttribute('aria-hidden', 'false');
		bloquearScrollFondo();
		document.body.classList.add('ModalReceta-open');
		encuadrarPortada();
		contenedor.scrollTop = 0;
		modal.focus({preventScroll:true});
	};

	const cerrar = ({limpiarEnlace = true} = {}) => {
		if (!modal.classList.contains('activo') || modal.classList.contains('is-closing')) return;
		modal.classList.add('is-closing');
		modal.setAttribute('aria-hidden', 'true');
		if (limpiarEnlace) history.replaceState(null, '', `${location.pathname}${location.search}`);
		const duracion = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0
			: window.matchMedia('(max-width:700px)').matches ? 640 : 400;
		temporizadorCierre = window.setTimeout(() => {
			modal.classList.remove('activo', 'is-closing');
			document.body.classList.remove('ModalReceta-open');
			restaurarScrollFondo();
			if (elementoDisparador?.isConnected) elementoDisparador.focus({preventScroll:true});
			else rejilla.focus({preventScroll:true});
		}, duracion);
	};

	rejilla.addEventListener('click', evento => {
		const enlace = evento.target.closest('a[data-id]');
		if (!enlace) return;
		evento.preventDefault();
		history.replaceState(null, '', `${urlCategoria(categoriaId)}#${encodeURIComponent(enlace.dataset.id)}`);
		abrir(enlace.dataset.id, enlace);
	});

	botonCerrar.addEventListener('click', cerrar);
	modal.querySelector('.ModalReceta_Volver').addEventListener('click', cerrar);
	modal.addEventListener('click', evento => { if (evento.target === modal) cerrar(); });

	modal.addEventListener('keydown', evento => {
		if (evento.key === 'Escape') {
			evento.preventDefault();
			cerrar();
			return;
		}
		if (evento.key !== 'Tab') return;

		const elementos = [...modal.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')]
			.filter(elemento => !elemento.hidden);
		const primero = elementos[0];
		const ultimo = elementos[elementos.length - 1];
		if (evento.shiftKey && (document.activeElement === primero || document.activeElement === modal)) {
			evento.preventDefault();
			ultimo.focus();
		} else if (!evento.shiftKey && document.activeElement === ultimo) {
			evento.preventDefault();
			primero.focus();
		}
	});

	const abrirDesdeEnlace = () => {
		let id;
		try { id = decodeURIComponent(location.hash.slice(1)); } catch { id = ''; }
		const enlace = id && rejilla.querySelector(`a[data-id="${CSS.escape(id)}"]`);
		if (enlace) abrir(id, enlace);
		else cerrar({limpiarEnlace:false});
	};
	window.addEventListener('hashchange', abrirDesdeEnlace);
	if (location.hash && vistaMovil.matches && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
		const hashInicial = location.hash;
		// Let the closed sheet render once before opening it on a fresh navigation.
		requestAnimationFrame(() => requestAnimationFrame(() => {
			if (location.hash === hashInicial && !modal.classList.contains('activo')) abrirDesdeEnlace();
		}));
	} else abrirDesdeEnlace();
}

function iniciarBuscador() {
	const input = document.getElementById('BuscadorInput');
	const resultados = document.getElementById('BuscadorResultados');
	const botonBorrar = document.querySelector('.Buscador_Borrar');
	if (!input || !resultados || !botonBorrar) return;

	const catalogo = RECETAS.map(receta => ({
		nombre: [receta.titulo, receta.autor].filter(Boolean).join(' '),
		id: receta.id,
		categoriaId: receta.categoria,
		categoria: CATEGORIAS.find(item => item.id === receta.categoria)?.nombre || 'PARA PICAR'
	}));
	const normalizar = valor => String(valor ?? '').toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
	const buscador = input.closest('.Buscador');
	const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
	let coincidencias = [];
	let animacionResultados = null;

	const mostrarResultados = () => {
		const yaVisible = resultados.classList.contains('is-visible') && input.getAttribute('aria-expanded') === 'true';
		if (yaVisible) return;
		animacionResultados?.cancel();
		resultados.classList.add('is-visible');
		buscador?.classList.add('Buscador--resultados-abiertos');
		input.setAttribute('aria-expanded', 'true');
		if (reduceMotion.matches || typeof resultados.animate !== 'function') return;
		animacionResultados = resultados.animate([
			{ opacity: 0, clipPath: 'inset(0 0 100% 0 round 0 0 18px 18px)', transform: 'translateY(-5px)' },
			{ opacity: 1, clipPath: 'inset(0 0 0 0 round 0 0 18px 18px)', transform: 'translateY(0)' }
		], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' });
	};

	const ocultarResultados = () => {
		input.setAttribute('aria-expanded', 'false');
		if (!resultados.classList.contains('is-visible')) {
			buscador?.classList.remove('Buscador--resultados-abiertos');
			return;
		}
		animacionResultados?.cancel();
		if (reduceMotion.matches || typeof resultados.animate !== 'function') {
			resultados.classList.remove('is-visible');
			buscador?.classList.remove('Buscador--resultados-abiertos');
			return;
		}
		animacionResultados = resultados.animate([
			{ opacity: 1, clipPath: 'inset(0 0 0 0 round 0 0 18px 18px)', transform: 'translateY(0)' },
			{ opacity: 0, clipPath: 'inset(0 0 100% 0 round 0 0 18px 18px)', transform: 'translateY(-5px)' }
		], { duration: 180, easing: 'cubic-bezier(.4,0,1,1)', fill: 'both' });
		animacionResultados.onfinish = () => {
			if (input.getAttribute('aria-expanded') !== 'true') {
				resultados.classList.remove('is-visible');
				buscador?.classList.remove('Buscador--resultados-abiertos');
				animacionResultados = null;
			}
		};
	};

	const actualizar = () => {
		const busqueda = normalizar(input.value.trim());
		resultados.replaceChildren();
		botonBorrar.hidden = !busqueda;
		coincidencias = busqueda
			? catalogo.filter(receta => normalizar(receta.nombre).includes(busqueda)).slice(0, 8)
			: [];

		if (!busqueda) {
			ocultarResultados();
			return;
		}

		if (!coincidencias.length) {
			const estado = document.createElement('p');
			estado.className = 'BuscadorSinResultados';
			estado.textContent = `No encontramos “${input.value.trim()}”. Prueba con otro nombre.`;
			resultados.append(estado);
		} else {
			const lista = document.createElement('div');
			lista.className = 'BuscadorLista';
			coincidencias.forEach(receta => {
				const enlace = document.createElement('a');
				enlace.className = 'BuscadorResultado';
				enlace.href = `${urlCategoria(receta.categoriaId)}#${encodeURIComponent(receta.id)}`;

				const nombre = document.createElement('span');
				nombre.className = 'BuscadorResultado_Nombre';
				nombre.textContent = receta.nombre;
				const categoria = document.createElement('span');
				categoria.className = 'BuscadorResultado_Categoria';
				categoria.textContent = receta.categoria;
				enlace.append(nombre, categoria);
				lista.append(enlace);
			});
			resultados.append(lista);
		}

		mostrarResultados();
	};

	input.addEventListener('input', actualizar);
	input.addEventListener('keydown', evento => {
		if (evento.key === 'ArrowDown') {
			const primerResultado = resultados.querySelector('a');
			if (primerResultado) {
				evento.preventDefault();
				primerResultado.focus();
			}
		} else if (evento.key === 'ArrowUp') {
			const enlaces = resultados.querySelectorAll('a');
			if (enlaces.length) {
				evento.preventDefault();
				enlaces[enlaces.length - 1].focus();
			}
		} else if (evento.key === 'Enter') {
			if (coincidencias.length) {
				const receta = coincidencias[0];
				window.location.href = `${urlCategoria(receta.categoriaId)}#${encodeURIComponent(receta.id)}`;
			}
		} else if (evento.key === 'Escape') {
			ocultarResultados();
		}
	});
	input.addEventListener('focus', () => { if (input.value.trim()) actualizar(); });
	botonBorrar.addEventListener('click', () => {
		input.value = '';
		actualizar();
		input.focus();
	});
	resultados.addEventListener('keydown', evento => {
		if (evento.key === 'Escape') {
			evento.preventDefault();
			ocultarResultados();
			input.focus();
			return;
		}
		if (evento.key !== 'ArrowDown' && evento.key !== 'ArrowUp') return;
		const enlaces = [...resultados.querySelectorAll('a')];
		const indice = enlaces.indexOf(document.activeElement);
		const siguiente = evento.key === 'ArrowDown' ? indice + 1 : indice - 1;
		if (siguiente < 0) input.focus();
		else if (siguiente < enlaces.length) enlaces[siguiente].focus();
		evento.preventDefault();
	});
	buscador?.addEventListener('focusout', evento => {
		// A tap on a link can blur the input without giving that link focus on iOS.
		if (evento.relatedTarget && !buscador.contains(evento.relatedTarget)) ocultarResultados();
	});
	document.addEventListener('click', evento => {
		if (!buscador?.contains(evento.target) && input.getAttribute('aria-expanded') === 'true') ocultarResultados();
	});
}

function iniciarIntroPortada() {
	if (!document.querySelector('.SEC_Titulo--home')) return;
	const intro = document.querySelector('.IntroPortada');
	const versionIntro = '29';
	const limpiarIntro = () => {
		intro?.remove();
		document.body.classList.remove('IntroPortada-activa', 'IntroPortada-saliente', 'IntroPortada-esperando-logo', 'IntroPortada-logo-entrando', 'IntroPortada-home-cargada');
		document.documentElement.classList.remove('intro-pending');
		document.dispatchEvent(new Event('intro:home-reveal'));
	};
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { limpiarIntro(); return; }
	try {
		if (sessionStorage.getItem('introPortadaVista') === versionIntro) { limpiarIntro(); return; }
		sessionStorage.setItem('introPortadaVista', versionIntro);
	} catch {}
	if (!intro) { document.documentElement.classList.remove('intro-pending'); return; }
	document.body.classList.add('IntroPortada-activa');
	document.documentElement.classList.remove('intro-pending');
	const duracionRelleno = 2050;
	const pausaTrasRelleno = 200;
	const pausaLogo = 0;
	const esperar = ms => new Promise(resolve => window.setTimeout(resolve, ms));
	const esperarTransicion = (elemento, propiedad, limite) => new Promise(resolve => {
		let resuelta = false;
		const terminar = evento => {
			if (evento && (evento.target !== elemento || evento.propertyName !== propiedad)) return;
			if (resuelta) return;
			resuelta = true;
			elemento.removeEventListener('transitionend', terminar);
			elemento.removeEventListener('transitioncancel', terminar);
			window.clearTimeout(respaldo);
			resolve();
		};
		elemento.addEventListener('transitionend', terminar);
		elemento.addEventListener('transitioncancel', terminar);
		const respaldo = window.setTimeout(() => terminar(), limite);
	});
	const ejecutarIntro = async () => {
		try {
			await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
			if (!intro.isConnected) { limpiarIntro(); return; }
			const curva = valor => {
				let bajo = 0, alto = 1, t = valor;
				for (let i = 0; i < 16; i++) {
					const x = 3 * (1-t)**2 * t * .65 + 3 * (1-t) * t*t * .35 + t**3;
					if (x < valor) bajo = t; else alto = t;
					t = (bajo + alto) / 2;
				}
				return 3 * (1-t) * t*t + t**3;
			};
			const mascara = intro.querySelector('#IntroLogoFillPath');
			const barra = intro.querySelector('.IntroPortada_Progreso span');
			const contador = intro.querySelector('.IntroPortada_Contador');
			intro.classList.add('is-filling');
			await new Promise(resolve => {
				const inicio = performance.now();
				const actualizar = ahora => {
					if (!intro.isConnected) { resolve(); return; }
					const t = Math.min(1, (ahora - inicio) / duracionRelleno);
					const p = t === 1 ? 1 : curva(t);
					const y = 614 - 799 * p;
					mascara.setAttribute('d', `M0 ${y} Q500 ${y+360} 1000 ${y} V609 H0 Z`);
					barra.style.transform = `scaleX(${p})`;
					contador.textContent = `${t === 1 ? 100 : Math.floor(p*100)}%`;
					if (t === 1) resolve(); else requestAnimationFrame(actualizar);
				};
				requestAnimationFrame(actualizar);
			});
			await esperar(pausaTrasRelleno);
			if (!intro.isConnected) { limpiarIntro(); return; }
			const fondo = intro.querySelector('.IntroPortada_Fondo');
			const finSalida = esperarTransicion(fondo, 'transform', 1400);
			intro.classList.add('is-revealing');
			document.body.classList.add('IntroPortada-saliente');
			document.dispatchEvent(new Event('intro:home-reveal'));
			await finSalida;
			if (!intro.isConnected) { limpiarIntro(); return; }
			document.body.classList.add('IntroPortada-esperando-logo');
			intro.remove();
			document.body.classList.remove('IntroPortada-activa', 'IntroPortada-saliente');
			document.documentElement.classList.remove('intro-pending');
			await esperar(pausaLogo);
			const logoCabecera = document.querySelector('header [data-home-logo] img');
			const finEntradaLogo = logoCabecera && esperarTransicion(logoCabecera, 'transform', 1200);
			document.body.classList.add('IntroPortada-logo-entrando');
			document.body.classList.remove('IntroPortada-esperando-logo');
			if (finEntradaLogo) await finEntradaLogo;
			document.body.classList.remove('IntroPortada-logo-entrando');
			document.body.classList.add('IntroPortada-home-cargada');
		} catch {
			limpiarIntro();
		}
	};
	void ejecutarIntro();
}

function cargarArteFooter() {
	// Compatibilidad con el HTML anterior guardado en caché; el nuevo ya contiene el arte.
	const arte = document.querySelector('[data-footer-artwork]');
	if (!arte) return;
	for (const pieza of arte.querySelectorAll('[data-part]')) {
		if (!pieza.hasAttribute('href')) pieza.setAttribute('href', `${arte.dataset.footerArtwork}#${pieza.dataset.part}`);
	}
}

function animarEnlaceFooter() {
	const enlace = document.querySelector('.FooterInvitation a');
	if (!enlace || !('IntersectionObserver' in window)) return;
	const reducido = matchMedia('(prefers-reduced-motion:reduce)');
	const piezas = [...enlace.querySelectorAll('[data-reveal-word]')];
	let visible = false, presentado = false, temporizador = 0, movimientos = [];
	const cancelar = () => {
		clearTimeout(temporizador);
		movimientos.forEach(movimiento => movimiento.cancel());
		movimientos = [];
	};
	const programar = (espera = 4000) => {
		clearTimeout(temporizador);
		if (!visible || document.hidden || reducido.matches) return;
		temporizador = window.setTimeout(() => {
			const interactuando = enlace.matches(':focus-within')
				|| matchMedia('(hover:hover)').matches && enlace.matches(':hover');
			if (!interactuando) {
				presentado = true;
				movimientos = piezas.map((pieza, indice) => pieza.animate([
					{transform:'scale(1)',offset:0},
					{transform:'scale(1.065)',offset:.55},
					{transform:'scale(1.02)',offset:1}
				], {duration:400,delay:indice*75,easing:'ease'}));
			}
			programar();
		}, espera);
	};
	new IntersectionObserver(entradas => {
		visible = entradas[0].isIntersecting;
		cancelar();
		programar(presentado ? 4000 : 1200);
	}, {threshold:.6}).observe(enlace);
	const actualizar = () => {cancelar();programar();};
	document.addEventListener('visibilitychange', actualizar);
	reducido.addEventListener('change', actualizar);
	enlace.addEventListener('pointerenter', actualizar);
	enlace.addEventListener('focusin', actualizar);
}

function iniciarReboteFooter() {
	const piezas = [...document.querySelectorAll('footer > .FooterBrand, footer > div:not(.FooterBrand)')];
	if (!piezas.length || typeof piezas[0].animate !== 'function') return;
	const reducido = matchMedia('(prefers-reduced-motion: reduce)');
	let yAnterior = Math.max(0, window.scrollY), tiempoAnterior = performance.now();
	let preparado = document.documentElement.scrollHeight - innerHeight - yAnterior > 80;
	let animaciones = [], frame = 0;
	const actualizar = ahora => {
		frame = 0;
		const y = Math.max(0, window.scrollY);
		const distancia = Math.max(0, document.documentElement.scrollHeight - innerHeight - y);
		const velocidad = (y - yAnterior) / Math.max(16, ahora - tiempoAnterior);
		if (distancia > 80) preparado = true;
		const bloqueado = document.body.style.position === 'fixed' || document.body.classList.contains('ModalReceta-open');
		if (preparado && distancia <= 3 && velocidad > .02 && !bloqueado && !reducido.matches) {
			preparado = false;
			const amplitud = Math.min(18, Math.max(8, velocidad * 12));
			animaciones.forEach(a => a.cancel());
			animaciones = piezas.map(pieza => pieza.animate([
				{transform:'translateY(0)',offset:0},
				{transform:`translateY(${-amplitud}px)`,offset:.32},
				{transform:`translateY(${amplitud * .12}px)`,offset:.73},
				{transform:'translateY(0)',offset:1}
			], {duration:720,easing:'cubic-bezier(.22,.61,.36,1)'}));
		}
		yAnterior = y; tiempoAnterior = ahora;
	};
	window.addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(actualizar); }, {passive:true});
	reducido.addEventListener('change', () => { if (reducido.matches) animaciones.forEach(a => a.cancel()); });
 window.addEventListener('resize',()=>{animaciones.forEach(a=>a.cancel());yAnterior=Math.max(0,scrollY);tiempoAnterior=performance.now();preparado=false;},{passive:true});
}

function completarImagenFooter(imagen, origen) {
	if (!imagen || !origen) return;
	const recurso = new Image();
	recurso.className = imagen.className;
	recurso.alt = imagen.alt;
	for (const atributo of ['width', 'height']) {
		if (imagen.hasAttribute(atributo)) recurso.setAttribute(atributo, imagen.getAttribute(atributo));
	}
	recurso.decoding = 'async';
	recurso.fetchPriority = 'low';
	recurso.addEventListener('load', async () => {
		// No quitar la imagen visible hasta que su sustituta esté lista para pintarse.
		if (typeof recurso.decode === 'function') {
			try { await recurso.decode(); } catch { return; }
		}
		if (imagen.isConnected) imagen.replaceWith(recurso);
	}, {once:true});
	recurso.src = origen;
}

function iniciarLogoAnimado() {
	const reducido = matchMedia('(prefers-reduced-motion: reduce)');
	const logo = document.querySelector('.FooterLogo[data-animated-src]');
	const casa = document.querySelector('[data-footer-highres]');
	if (casa) completarImagenFooter(casa, casa.dataset.footerHighres);
	if (!logo) return;
	const origen = () => reducido.matches ? logo.dataset.staticSrc : logo.dataset.animatedSrc;
	// El HTML antiguo se puede conservar en caché durante el despliegue.
	if (!logo.getAttribute('src')?.startsWith('data:')) {
		logo.src = origen();
		return;
	}
	const cargar = () => completarImagenFooter(logo, origen());
	// El primer fotograma ya está visible. La animación se carga cerca del footer,
	// sin competir con las imágenes de las recetas ni ocultar el logo mientras llega.
	if ('IntersectionObserver' in window && !reducido.matches) {
		const observador = new IntersectionObserver(entradas => {
			if (entradas.some(e => e.isIntersecting)) { observador.disconnect(); cargar(); }
		}, {rootMargin:'1600px 0px'});
		observador.observe(logo);
	} else cargar();
}

function iniciarCursorMorph() {
	if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
	const cursor = document.createElement('div');
	cursor.className = 'CursorMorph';
	cursor.setAttribute('aria-hidden', 'true');
	cursor.innerHTML = '<img class="CursorMorph_Flecha" src="./images/cursor-arrow.svg" alt=""><img class="CursorMorph_Mano" src="./images/cursor-hand.svg" alt="">';
	document.body.append(cursor);
 // Native dialogs live in the top layer. Keep the pointer in that same layer.
 if(typeof cursor.showPopover==='function'){
  cursor.setAttribute('popover','manual');
  const raiseCursor=()=>{if(cursor.matches(':popover-open'))cursor.hidePopover();cursor.showPopover();};
  raiseCursor();
  new MutationObserver(records=>{if(records.some(r=>r.target instanceof HTMLDialogElement&&r.target.open))raiseCursor();}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
 }else document.documentElement.classList.add('cursor-dialog-native');
	document.documentElement.classList.add('has-morph-cursor');
	window.addEventListener('pointermove', evento => {
		if (evento.pointerType === 'touch') return;
		cursor.style.transform = `translate3d(${evento.clientX}px,${evento.clientY}px,0)`;
		cursor.classList.add('is-visible');
		cursor.classList.toggle('is-hidden', Boolean(evento.target.closest('input,textarea,[contenteditable="true"]')));
		cursor.classList.toggle('is-interactive', Boolean(evento.target.closest('a,button,[role="button"]')));
	}, { passive: true });
	document.documentElement.addEventListener('pointerleave', () => cursor.classList.remove('is-visible'));
}

renderizarCategorias();
renderizarRecetas();
if (document.querySelector('.ParticipateScene')) renderizarMenu(null);
iniciarMenuMovil();
iniciarBuscador();
iniciarIntroPortada();
iniciarReveladoCategorias();
iniciarParallaxCuadricula();
iniciarIndicadorScroll();
iniciarTransicionPaginas();
iniciarLogoAnimado();
cargarArteFooter();
animarEnlaceFooter();
iniciarReboteFooter();
iniciarCursorMorph();

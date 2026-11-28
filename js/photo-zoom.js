/* A single-level recipe photo viewer. It leaves recipe layout and scroll untouched. */
(() => {
 const recipe = document.getElementById('ModalReceta');
 const photo = document.getElementById('ModalImg');
 const area = photo?.closest('.ModalReceta_Imagen');
 if (!recipe || !photo || !area) return;
 const userAgent = navigator.userAgent;
 const safariOnIOS = /iPhone|iPad|iPod/.test(userAgent) && /Version\/\S+.*Safari\//.test(userAgent);
 const standalone = navigator.standalone === true;
 if (safariOnIOS || standalone) area.classList.add('ModalReceta_Imagen--safari-ios');
 if (safariOnIOS && !standalone) area.classList.add('ModalReceta_Imagen--safari-tab');
 const reduced = matchMedia('(prefers-reduced-motion:reduce)');
 const trigger = document.createElement('button');
 trigger.type = 'button';
 trigger.className = 'RecipePhotoTrigger';
 trigger.setAttribute('aria-label','Ampliar imagen de la receta');
 trigger.setAttribute('aria-haspopup','dialog');
 trigger.setAttribute('aria-controls','RecipePhotoZoom');
 area.append(trigger);
 const viewer = document.createElement('dialog');
 viewer.id = 'RecipePhotoZoom';
 viewer.className = 'RecipePhotoZoom';
 viewer.setAttribute('aria-labelledby','RecipePhotoZoomTitle');
 viewer.innerHTML = '<div class="RecipePhotoZoom_Frame"><header class="RecipePhotoZoom_Header"><h2 id="RecipePhotoZoomTitle"></h2><button type="button" aria-label="Cerrar imagen ampliada">×</button></header></div>';
 document.body.append(viewer);
 const enlarged = document.createElement('img');
 enlarged.className = 'RecipePhotoZoom_Image';
 const frame = viewer.querySelector('.RecipePhotoZoom_Frame');
 const motionTarget = () => matchMedia('(max-width:700px)').matches ? frame : enlarged;
 const closeButton = viewer.querySelector('button');
 let opening = false, closing = false, motion = null;
 const close = async (animate = true) => {
  if (!viewer.open || closing) return;
  closing = true;
  motion?.cancel();
  if (animate && !reduced.matches) {
   viewer.classList.add('is-closing');
   motion = motionTarget().animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(6px) scale(.985)'}],{duration:190,easing:'cubic-bezier(.4,0,1,1)',fill:'forwards'});
   await motion.finished.catch(()=>{});
  }
  viewer.close();
  motion?.cancel();
  viewer.classList.remove('is-closing');
  closing = false;
  if (recipe.classList.contains('activo')) trigger.focus({preventScroll:true});
 };
 trigger.addEventListener('click', async () => {
  if (opening || viewer.open || area.classList.contains('is-placeholder') || !photo.getAttribute('src')) return;
  opening = true;
  enlarged.src = photo.currentSrc || photo.src;
  enlarged.alt = photo.alt;
  viewer.querySelector('h2').textContent = document.querySelector('#ModalTitulo > span')?.textContent || 'Imagen de la receta';
  try { await enlarged.decode(); } catch { opening = false; return; }
  opening = false;
  if (!recipe.classList.contains('activo')) return;
  const titleStyle = getComputedStyle(document.getElementById('ModalTitulo'));
  Object.assign(viewer.querySelector('h2').style, {font:titleStyle.font,letterSpacing:titleStyle.letterSpacing,textTransform:titleStyle.textTransform});
  const closeStyle = getComputedStyle(recipe.querySelector('.ModalReceta_Cerrar'));
  Object.assign(closeButton.style, {font:closeStyle.font,letterSpacing:closeStyle.letterSpacing});
  frame.append(enlarged);
  viewer.showModal();
  viewer.focus({preventScroll:true});
  if (!reduced.matches) motion = motionTarget().animate([{opacity:0,transform:'translateY(8px) scale(.985)'},{opacity:1,transform:'none'}],{duration:360,easing:'cubic-bezier(.22,1,.36,1)'});
 });
 closeButton.addEventListener('click',()=>close());
 viewer.addEventListener('click',event=>{if(event.target===viewer)close();});
 viewer.addEventListener('cancel',event=>{event.preventDefault();close();});
})();

/* Kapam · scripts de la page Boutique > Kits d’aménagement (22/12/2026).
   Repris tels quels du code de page Webflow, qui les portait en ligne ; seul ajout : l'attente des données. */
/** window.kapamBoutique est posé par boutique.js (Nathan) après lecture de la page /donnees-catalogue, donc plus tard
 *  que ce script depuis le 21/12 : on l'attend, 20 s au plus. Avant le 22/12, le bloc « Pas à pas » restait vide. */
const attendreBoutique = () => new Promise((ok) => {
  const debut = Date.now()
  const voir = () => {
    if (window.kapamBoutique?.catalogue) ok(window.kapamBoutique)
    else if (Date.now() - debut > 20000) ok(null)
    else setTimeout(voir, 60)
  }
  voir()
})

{
    //FAQ-------------------------------------------------
    document.addEventListener('DOMContentLoaded', () => {
      const dropdowns = document.querySelectorAll('.faq_dropdown');

      dropdowns.forEach((dropdown) => {
        dropdown.addEventListener('click', () => {
          const isOpen = dropdown.classList.contains('is-open');

          // Ferme tous les autres
          dropdowns.forEach((other) => {
            if (other !== dropdown) other.classList.remove('is-open');
          });

          // Ouvre / ferme celui cliqué
          dropdown.classList.toggle('is-open', !isOpen);
        });
      });
    });
}

{
    // Carrousels photos des cartes kit (même réglage que les pages formules)
    document.querySelectorAll('.swiper.is-fiche-kit').forEach((el) => {
      const slides = el.querySelectorAll('.swiper-slide').length;
      new Swiper(el, {
        loop: slides > 1,
        slidesPerView: 1,
        spaceBetween: 10,
        pagination: {
          el: el.parentElement.querySelector('.swiper-pagination'),
          clickable: true,
        },
      });
    });
}

attendreBoutique().then((pret) => {
  if (!pret) return
  {
    const c = window.kapamBoutique?.catalogue
    if (c) {
      const cle = (t) => (t ?? '').trim().toLowerCase()
      const parNom = new Map(c.marques.map((m) => [cle(m.nom), m.slug]))
      const vivant = (v) => v.statut !== 'retire' && v.statut !== 'a-creer'
      for (const el of document.querySelectorAll('.boutique_marque-collec [data-model="nombre"]')) {
        const item = el.closest('.w-dyn-item') ?? el.parentElement
        const slug = el.closest('[data-marque]')?.dataset.marque
          || parNom.get(cle(item.querySelector('.boutique_marque_title')?.textContent))
        if (!slug) continue
        const n = c.vehicules.filter((v) => v.marque === slug && vivant(v)).length
        el.textContent = n
        const libelle = el.nextElementSibling
        if (libelle) libelle.textContent = n > 1 ? 'modèles' : 'modèle'
        item.hidden = n === 0
      }
    }
  }
  {
    // « Pas à pas » : choix du véhicule (marque, modèle, kits) dans la section « 10 marques » de Boutique > Kits.
    // Données : window.kapamBoutique.catalogue (boutique.js). Les kits affichés sont les cartes du catalogue,
    // filtrées par boutique.js pour le véhicule choisi. Ajouté le 14/12/2026.
    const racine = document.querySelector('[data-pap]')
    const boutique = window.kapamBoutique
    if (racine && boutique?.catalogue && boutique.app) {
      const c = boutique.catalogue
      const NB = ' '
      const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[x])
      const vivant = (o) => o && o.statut !== 'retire' && o.statut !== 'a-creer'
      const kitVivant = (slug) => vivant(c.kits.find((k) => k.slug === slug))
      const vehicules = c.vehicules.filter(vivant)
        .sort((a, b) => (a.ordre ?? 999) - (b.ordre ?? 999) || String(a.modele).localeCompare(String(b.modele), 'fr'))
      const deLaMarque = (m) => vehicules.filter((v) => v.marque === m)
      const marques = c.marques.filter((m) => deLaMarque(m.slug).length).sort((a, b) => (a.ordre ?? 999) - (b.ordre ?? 999))
      const nomMarque = (s) => c.marques.find((m) => m.slug === s)?.nom ?? s
      const pl = (n, s, p) => n + NB + (n > 1 ? p : s)
      const nbKits = (v) => (v.kits || []).filter(kitVivant).length
      const annees = (v) => v.millesime || 'Tous millésimes'
      let st = { etape: 0, m: '', v: null }

      const fil = () => {
        const b = (n, label, actif, ok) => `<li><button type="button" data-etape="${n}"${actif ? ' aria-current="step"' : ''}${ok ? '' : ' disabled'}>${label}</button></li>`
        return `<ol class="pap-fil">${b(0, '1. Marque' + (st.m ? NB + ': ' + esc(nomMarque(st.m)) : ''), st.etape === 0 || st.etape === 3, true)}${b(1, '2. Modèle' + (st.v ? NB + ': ' + esc(st.v.modele) : ''), st.etape === 1, !!st.m)}${b(2, '3. Vos kits', st.etape === 2, !!st.v)}</ol>`
      }

      const vue = () => {
        if (st.etape === 0) {
          return `<p class="pap-q">Quelle est la marque de votre van${NB}?</p><div class="pap-tuiles">${marques.map((m) => `<button type="button" class="pap-tuile" data-m="${esc(m.slug)}"><span class="pap-logo">${m.logo ? `<img src="${esc(m.logo)}" alt="" loading="lazy">` : ''}</span><b>${esc(m.nom)}</b><small>${pl(deLaMarque(m.slug).length, 'modèle', 'modèles')}</small></button>`).join('')}<button type="button" class="pap-tuile" data-autre="1"><span class="pap-logo"></span><b>Autre marque</b><small>Sur devis</small></button></div>`
        }
        if (st.etape === 1) {
          return `<p class="pap-q">Lequel est le vôtre${NB}?</p><div class="pap-tuiles is-modeles">${deLaMarque(st.m).map((v) => `<button type="button" class="pap-tuile" data-v="${esc(v.slug)}">${v.photo ? `<img class="pap-photo" src="${esc(v.photo)}" alt="" loading="lazy">` : '<span class="pap-photo is-vide">Photo à venir</span>'}<b>${esc(v.modele)}</b><small>${esc(annees(v))} · ${pl(nbKits(v), 'kit', 'kits')}</small></button>`).join('')}</div>`
        }
        if (st.etape === 3) {
          return `<p class="pap-q">Votre marque n’est pas dans la liste</p><p class="pap-note">Chaque kit est de toute façon découpé aux gabarits d’un véhicule précis. Si le vôtre n’apparaît pas, il reste faisable sur mesure.</p><div class="pap-actions"><a class="button-primary w-variant-6cb2253b-e873-fa7d-feef-473a56951d8f w-inline-block" href="#" data-pap-devis><div>Demander un devis sur mesure</div></a></div>`
        }
        const v = st.v
        const n = nbKits(v)
        return `<div class="pap-vehicule">${v.photo ? `<img src="${esc(v.photo)}" alt="">` : ''}<div><h3>${esc(nomMarque(v.marque) + ' ' + v.modele)}${v.millesime ? ' · ' + esc(v.millesime) : ''}</h3><p>${pl(n, 'kit compatible', 'kits compatibles')}</p></div></div><div class="pap-kits" aria-live="polite"></div><div class="pap-actions"><a class="button-primary w-inline-block" href="/configurateur"><div>Configurer</div></a><a class="button-primary w-variant-6cb2253b-e873-fa7d-feef-473a56951d8f w-inline-block" href="#" data-pap-devis><div>Demander un devis</div></a></div>`
      }

      // Les kits : les cartes du catalogue, déjà filtrées par boutique.js pour ce véhicule (prix, pastille, logos).
      const visible = (el) => !el.hidden && !el.closest('[hidden]') && getComputedStyle(el).display !== 'none'
      const copier = (carte) => {
        const k = carte.cloneNode(true)
        for (const a of [...k.attributes]) if (a.name.startsWith('data-')) k.removeAttribute(a.name)
        k.querySelectorAll('[data-champ]').forEach((e) => e.removeAttribute('data-champ'))
        const photo = carte.querySelector('.swiper-slide-active img') || carte.querySelector('.swiper-slide img')
        const swiper = k.querySelector('.swiper')
        if (swiper) {
          const img = document.createElement('img')
          img.className = 'pap-kimg'
          img.src = photo?.currentSrc || photo?.src || ''
          img.alt = photo?.alt || ''
          img.loading = 'lazy'
          swiper.replaceWith(img)
        }
        k.querySelector('.fiche-kit_swiper-pagination-wr')?.remove()
        k.tabIndex = 0
        k.setAttribute('role', 'link')
        k.addEventListener('click', () => carte.click())
        k.addEventListener('keydown', (e) => { if (e.key === 'Enter') carte.click() })
        return k
      }
      const remplirKits = () => {
        const zone = racine.querySelector('.pap-kits')
        if (!zone) return
        const cartes = [...document.querySelectorAll('article.boutique_carte')].filter((a) => !racine.contains(a) && visible(a))
        zone.replaceChildren(...cartes.map(copier))
      }

      const dessiner = () => {
        racine.innerHTML = fil() + `<div class="pap-vue">${vue()}</div>`
        if (st.etape === 2) setTimeout(remplirKits, 60)
      }

      racine.addEventListener('click', (e) => {
        const devis = e.target.closest('[data-pap-devis]')
        if (devis) {
          e.preventDefault()
          document.querySelector('[data-devis-ouvrir]:not([data-pap] [data-devis-ouvrir])')?.click()
          return
        }
        const t = e.target.closest('button')
        if (!t) return
        if (t.dataset.etape) { st.etape = +t.dataset.etape; if (st.etape === 0) st.v = null; dessiner(); return }
        if (t.dataset.m) { st = { etape: 1, m: t.dataset.m, v: null }; dessiner(); return }
        if (t.dataset.autre) { st = { etape: 3, m: '', v: null }; dessiner(); return }
        if (t.dataset.v) {
          st.v = vehicules.find((v) => v.slug === t.dataset.v)
          st.etape = 2
          boutique.app.changer({ marque: st.m, vehicule: st.v.slug })
          dessiner()
        }
      })

      // Véhicule déjà choisi dans l'adresse ou les filtres : on ouvre directement ses kits.
      const f = boutique.app.filtres || {}
      const dejaChoisi = f.vehicule && vehicules.find((v) => v.slug === f.vehicule)
      if (dejaChoisi) st = { etape: 2, m: dejaChoisi.marque, v: dejaChoisi }
      dessiner()
    }
  }
})

/* Kapam · scripts de la page Boutique > Accessoires et Pièces & électricité (22/12/2026).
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

attendreBoutique().then((pret) => {
  if (!pret) return
  {
    // « Pas à pas » : choix du véhicule (marque, modèle, kits), section « 10 marques » d'Accessoires et de Pièces & électricité.
    // Même parcours que Boutique > Kits (validé par Thomas le 15/12/2026). Le dernier pas montre les kits compatibles :
    // les cartes de la page Kits, chargées une fois, avec le nom, le prix et la pastille du véhicule choisi,
    // calculés comme boutique.js. Le catalogue de la page n'est pas filtré.
    const racine = document.querySelector('[data-pap]')
    const boutique = window.kapamBoutique
    if (racine && boutique?.catalogue) {
      const c = boutique.catalogue
      const NB = '\u00a0'
      const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[x])
      const vivant = (o) => o && o.statut !== 'retire' && o.statut !== 'a-creer'
      const kitVivant = (slug) => vivant(c.kits.find((k) => k.slug === slug))
      const vehicules = c.vehicules.filter(vivant)
        .sort((a, b) => (a.ordre ?? 999) - (b.ordre ?? 999) || String(a.modele).localeCompare(String(b.modele), 'fr'))
      const deLaMarque = (m) => vehicules.filter((v) => v.marque === m)
      const marques = c.marques.filter((m) => deLaMarque(m.slug).length).sort((a, b) => (a.ordre ?? 999) - (b.ordre ?? 999))
      const nomMarque = (s) => c.marques.find((m) => m.slug === s)?.nom ?? s
      const pl = (n, s, p) => n + NB + (n > 1 ? p : s)
      const kitsDe = (v) => c.kits.filter((k) => (v.kits || []).includes(k.slug) && kitVivant(k.slug)).sort((a, b) => (a.ordre ?? 999) - (b.ordre ?? 999))
      const annees = (v) => v.millesime || 'Tous millésimes'
      let st = { etape: 0, m: '', v: null }

      // Prix « à partir de » du kit pour ce véhicule : le plus bas de la grille pour son groupe (même règle que boutique.js).
      const prixKit = (slug, v) => {
        const r = c.grille.filter((g) => g.kit === slug && g.statut !== 'retire' && Number.isFinite(g.prix) && g.groupe === v.groupe).map((g) => g.prix)
        return r.length ? Math.min(...r) : null
      }
      const euros = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, NB) + NB + '€'

      // Les cartes kit de Boutique > Kits, chargées au premier choix de marque.
      let cartes = null
      const chargerCartes = () => cartes ??= fetch('/boutique/kits-amenagement')
        .then((r) => r.text())
        .then((t) => new Map([...new DOMParser().parseFromString(t, 'text/html').querySelectorAll('article[data-carte="kit"]')].map((a) => [a.dataset.kit, a])))
        .catch(() => new Map())

      const carte = (modele, kit, v) => {
        const k = document.importNode(modele, true)
        for (const a of [...k.attributes]) if (a.name.startsWith('data-')) k.removeAttribute(a.name)
        const photo = k.querySelector('.swiper-slide img')
        const swiper = k.querySelector('.swiper')
        if (swiper) {
          const img = document.createElement('img')
          img.className = 'pap-kimg'
          img.src = photo?.getAttribute('src') || ''
          img.alt = photo?.getAttribute('alt') || ''
          img.loading = 'lazy'
          swiper.replaceWith(img)
        }
        k.querySelector('.fiche-kit_swiper-pagination-wr')?.remove()
        const suffixe = c.groupes.find((g) => g.slug === v.groupe)?.suffixeKit
        const nom = k.querySelector('[data-champ="nom"]')
        if (nom) nom.textContent = suffixe ? `${kit.nom} ${suffixe}` : kit.nom
        // Prix remisé (champs CMS « Remise ») calculé par boutique.js, ancien prix barré ; sinon le plus bas de la grille.
        const pv = boutique.prixKitVehicule ? boutique.prixKitVehicule(kit.slug, v) : { montant: prixKit(kit.slug, v), avant: null }
        const champPrix = k.querySelector('[data-champ="prix"]')
        if (champPrix && pv.montant != null) {
          champPrix.textContent = euros(pv.montant)
          if (pv.avant && boutique.barrer) boutique.barrer(champPrix, euros(pv.avant))
        }
        const chip = k.querySelector('[data-champ="chip"]')
        if (chip) { chip.textContent = v.modele; chip.hidden = false }
        const badge = k.querySelector('[data-champ="badge"]')
        if (badge) badge.hidden = !badge.textContent.trim()
        const logos = k.querySelector('[data-nb-marques]')
        if (logos) {
          const total = parseInt(logos.dataset.nbMarques, 10) || 0
          const liste = logos.querySelector('.w-dyn-items')
          const vus = liste ? liste.children.length : 0
          if (liste && total > vus) {
            const plus = document.createElement('span')
            plus.className = 'fiche-kit_logo-plus'
            plus.textContent = '+' + (total - vus)
            plus.title = (total - vus) + ' autres marques compatibles'
            liste.appendChild(plus)
          }
        }
        k.querySelectorAll('[data-champ], [data-nb-marques]').forEach((e) => { e.removeAttribute('data-champ'); e.removeAttribute('data-nb-marques') })
        const lien = '/config-kits/' + kit.slug
        k.tabIndex = 0
        k.setAttribute('role', 'link')
        k.style.cursor = 'pointer'
        k.addEventListener('click', () => { location.href = lien })
        k.addEventListener('keydown', (e) => { if (e.key === 'Enter') location.href = lien })
        return k
      }

      const fil = () => {
        const b = (n, label, actif, ok) => `<li><button type="button" data-etape="${n}"${actif ? ' aria-current="step"' : ''}${ok ? '' : ' disabled'}>${label}</button></li>`
        return `<ol class="pap-fil">${b(0, '1. Marque' + (st.m ? NB + ': ' + esc(nomMarque(st.m)) : ''), st.etape === 0 || st.etape === 3, true)}${b(1, '2. Modèle' + (st.v ? NB + ': ' + esc(st.v.modele) : ''), st.etape === 1, !!st.m)}${b(2, '3. Vos kits', st.etape === 2, !!st.v)}</ol>`
      }

      const vue = () => {
        if (st.etape === 0) {
          return `<p class="pap-q">Quelle est la marque de votre van${NB}?</p><div class="pap-tuiles">${marques.map((m) => `<button type="button" class="pap-tuile" data-m="${esc(m.slug)}"><span class="pap-logo">${m.logo ? `<img src="${esc(m.logo)}" alt="" loading="lazy">` : ''}</span><b>${esc(m.nom)}</b><small>${pl(deLaMarque(m.slug).length, 'modèle', 'modèles')}</small></button>`).join('')}<button type="button" class="pap-tuile" data-autre="1"><span class="pap-logo"></span><b>Autre marque</b><small>Sur devis</small></button></div>`
        }
        if (st.etape === 1) {
          return `<p class="pap-q">Lequel est le vôtre${NB}?</p><div class="pap-tuiles is-modeles">${deLaMarque(st.m).map((v) => `<button type="button" class="pap-tuile" data-v="${esc(v.slug)}">${v.photo ? `<img class="pap-photo" src="${esc(v.photo)}" alt="" loading="lazy">` : '<span class="pap-photo is-vide">Photo à venir</span>'}<b>${esc(v.modele)}</b><small>${esc(annees(v))} · ${pl(kitsDe(v).length, 'kit', 'kits')}</small></button>`).join('')}</div>`
        }
        if (st.etape === 3) {
          return `<p class="pap-q">Votre marque n’est pas dans la liste</p><p class="pap-note">Chaque kit est de toute façon découpé aux gabarits d’un véhicule précis. Si le vôtre n’apparaît pas, il reste faisable sur mesure.</p><div class="pap-actions"><a class="button-primary w-variant-6cb2253b-e873-fa7d-feef-473a56951d8f w-inline-block" href="#" data-pap-devis><div>Demander un devis sur mesure</div></a></div>`
        }
        const v = st.v
        const n = kitsDe(v).length
        return `<div class="pap-vehicule">${v.photo ? `<img src="${esc(v.photo)}" alt="">` : ''}<div><h3>${esc(nomMarque(v.marque) + ' ' + v.modele)}${v.millesime ? ' · ' + esc(v.millesime) : ''}</h3><p>${pl(n, 'kit compatible', 'kits compatibles')}</p></div></div><div class="pap-kits" aria-live="polite"></div><div class="pap-actions"><a class="button-primary w-inline-block" href="/configurateur"><div>Configurer</div></a><a class="button-primary w-variant-6cb2253b-e873-fa7d-feef-473a56951d8f w-inline-block" href="#" data-pap-devis><div>Demander un devis</div></a></div>`
      }

      const remplirKits = async () => {
        const v = st.v
        const modeles = await chargerCartes()
        const zone = racine.querySelector('.pap-kits')
        if (!zone || st.v !== v) return
        zone.replaceChildren(...kitsDe(v).filter((k) => modeles.has(k.slug)).map((k) => carte(modeles.get(k.slug), k, v)))
      }

      const dessiner = () => {
        racine.innerHTML = fil() + `<div class="pap-vue">${vue()}</div>`
        if (st.etape === 2) remplirKits()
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
        if (t.dataset.m) { st = { etape: 1, m: t.dataset.m, v: null }; chargerCartes(); dessiner(); return }
        if (t.dataset.autre) { st = { etape: 3, m: '', v: null }; dessiner(); return }
        if (t.dataset.v) {
          st.v = vehicules.find((v) => v.slug === t.dataset.v)
          st.etape = 2
          dessiner()
        }
      })

      dessiner()
    }
  }
})

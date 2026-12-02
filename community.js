function ensureCommunityState() {
  if (!state.profiles) {
    state.profiles = {
      "@Fundadora_Borahae": {
        username: "@Fundadora_Borahae",
        role: "admin",
        favorites: "OT7, Yoonmin, Taekook, historias nocturnas",
        bio: "Creadora y administradora de Borahae Archive. Espacio abierto para que autores y lectores compartan historias y se presenten libremente."
      },
      "@Valkiria_Hex": {
        username: "@Valkiria_Hex",
        role: "author",
        favorites: "Yoonmin, Taekook, slow burn, música, fotografía",
        bio: "Autora de Frecuencia 4B y Lente Nocturno. Me gusta escribir relatos con clima nocturno y banda sonora."
      },
      "@Lector_Astral": {
        username: "@Lector_Astral",
        role: "reader",
        favorites: "Angst con final feliz, cafeterías, universos alternativos",
        bio: "Lector/a constante del archivo. Siempre comentando y descubriendo AUs nuevos."
      }
    };
  }

  if (!Array.isArray(state.communityPosts)) {
    state.communityPosts = [
      {
        id: "post-welcome-1",
        author: "@Fundadora_Borahae",
        role: "admin",
        category: "Aviso",
        title: "Bienvenidos/as al muro de perfiles y publicaciones",
        content: "Acá cada autor y lector puede editar su perfil y publicar presentaciones, avisos de capítulos, recomendaciones o textos largos sin límite de extensión.",
        date: "Comunidad"
      }
    ];
  }
}

function getRoleLabel(role) {
  if (role === "admin") return "Administración";
  if (role === "author") return "Autor/a";
  return "Lector/a";
}

function getCurrentProfile() {
  ensureCommunityState();
  const uname = state.user?.username || "@Lector_Astral";
  if (!state.profiles[uname]) {
    state.profiles[uname] = {
      username: uname,
      role: state.user?.role || "reader",
      favorites: "",
      bio: ""
    };
  }
  return state.profiles[uname];
}

function openProfileEditor() {
  const p = getCurrentProfile();
  document.getElementById("profUsername").value = p.username;
  document.getElementById("profRole").value = p.role || "reader";
  document.getElementById("profFavorites").value = p.favorites || "";
  document.getElementById("profBio").value = p.bio || "";
  document.getElementById("profileModal").classList.add("open");
}

function saveUserProfile(e) {
  e.preventDefault();
  ensureCommunityState();
  let uname = document.getElementById("profUsername").value.trim();
  if (!uname.startsWith("@")) uname = "@" + uname;
  const role = document.getElementById("profRole").value;
  const favorites = document.getElementById("profFavorites").value.trim();
  const bio = document.getElementById("profBio").value.trim();

  state.profiles[uname] = { username: uname, role, favorites, bio };
  state.user = { username: uname, role };
  saveState();
  updateUserUI();
  renderAll();
  closeModal("profileModal");
  showToast("💜 Perfil guardado");
}
function handleCommunityPostSubmit(e) {
  e.preventDefault();
  const p = getCurrentProfile();
  const category = document.getElementById("postCategory").value;
  const title = document.getElementById("postTitle").value.trim();
  const content = document.getElementById("postContent").value.trim();
  if (!content) return;

  state.communityPosts.unshift({
    id: "post-" + Date.now(),
    author: p.username,
    role: p.role,
    category,
    title,
    content,
    date: new Date().toLocaleString()
  });

  saveState();
  document.getElementById("communityPostForm").reset();
  renderCommunityPosts();
  showToast("💜 Publicación compartida en Comunidad");
}

function deleteCommunityPost(postId) {
  ensureCommunityState();
  state.communityPosts = state.communityPosts.filter((post) => post.id !== postId);
  saveState();
  renderCommunityPosts();
  showToast("Publicación eliminada");
}

function renderActiveUserProfileCard() {
  const card = document.getElementById("activeUserProfileCard");
  if (!card) return;
  const p = getCurrentProfile();

  card.innerHTML = `
    <div class="badges-row" style="margin-bottom:0.35rem;">
      <span class="badge">${escapeHTML(getRoleLabel(p.role))}</span>
      <span class="badge">Perfil activo</span>
    </div>
    <h3 style="margin-bottom:0.2rem;">${escapeHTML(p.username)}</h3>
    ${p.favorites ? `<p class="profile-meta-line"><strong>Favoritos:</strong> ${escapeHTML(p.favorites)}</p>` : ""}
    <div class="post-body-full">${escapeHTML(p.bio || "Todavía no completaste tu biografía. Tocá 'Editar mi perfil' para presentarte.")}</div>
  `;
}

function renderCommunityPosts() {
  ensureCommunityState();
  const list = document.getElementById("communityPostsList");
  if (!list) return;

  const filterCat = document.getElementById("postFilterCategory")?.value || "";
  const posts = state.communityPosts.filter((post) => !filterCat || post.category === filterCat);

  if (!posts.length) {
    list.innerHTML = `<p class="muted">No hay publicaciones en esta categoría todavía.</p>`;
    return;
  }

  list.innerHTML = posts
    .map((post) => {
      const canDelete = state.user && (state.user.role === "admin" || state.user.username === post.author);
      return `
        <article class="soundtrack-box" style="margin:0;">
          <div class="panel-header" style="margin-bottom:0.35rem;">
            <div class="badges-row">
              <span class="badge">${escapeHTML(post.category)}</span>
              <span class="badge">${escapeHTML(getRoleLabel(post.role || "reader"))}</span>
            </div>
            ${canDelete ? `<button type="button" class="btn btn-ghost btn-sm" onclick="deleteCommunityPost('${post.id}')">Eliminar</button>` : ""}
          </div>
          <div><strong>${escapeHTML(post.author)}</strong> • <small class="muted">${escapeHTML(post.date)}</small></div>
          ${post.title ? `<h4 style="margin-top:0.35rem;">${escapeHTML(post.title)}</h4>` : ""}
          <div class="post-body-full">${escapeHTML(post.content)}</div>
        </article>
      `;
    })
    .join("");
}

function renderCommunity() {
  ensureCommunityState();
  renderActiveUserProfileCard();
  renderCommunityPosts();

  const el = document.getElementById("communityProfilesList");
  if (!el) return;

  const profiles = Object.values(state.profiles);
  el.innerHTML = profiles
    .map(
      (p) => `
      <div class="story-card">
        <div>
          <div class="badges-row" style="margin-bottom:0.4rem;">
            <span class="badge">${escapeHTML(getRoleLabel(p.role))}</span>
          </div>
          <h3>${escapeHTML(p.username)}</h3>
          ${p.favorites ? `<p class="profile-meta-line"><strong>Favoritos:</strong> ${escapeHTML(p.favorites)}</p>` : ""}
          <div class="post-body-full">${escapeHTML(p.bio || "Sin biografía todavía.")}</div>
        </div>
      </div>
    `
    )
    .join("");
    }
  function mountCommunityProfileUI() {
  const communitySec = document.getElementById("view-community");
  if (communitySec && !document.getElementById("editProfileBtn")) {
    const header = communitySec.querySelector(".panel-header") || communitySec.querySelector(".panel");
    if (header) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "editProfileBtn";
      btn.className = "btn btn-primary btn-sm";
      btn.textContent = "✏️ Editar perfil";
      btn.onclick = openProfileEditor;
      header.appendChild(btn);
    }
  }
      const modal = document.getElementById("profileModal");
  if (modal && !modal.innerHTML.trim()) {
    modal.innerHTML = `<div class="modal-card"><div class="modal-header"><div><h3>Editar perfil</h3><p class="muted">Personalizá tu presentación y gustos.</p></div><button type="button" class="icon-btn" onclick="closeModal('profileModal')">✕</button></div><form onsubmit="saveUserProfile(event)" class="form-stack"><label class="field"><span>Nombre o @usuario visible</span><input type="text" id="profUsername" class="input" required /></label><label class="field"><span>Rol / Etiqueta</span><select id="profRole" class="select"><option value="reader">Lector/a</option><option value="author">Autor/a</option><option value="admin">Administración</option></select></label><label class="field"><span>Ships / Temáticas favoritas</span><input type="text" id="profFavorites" class="input" /></label><label class="field"><span>Biografía / Presentación</span><textarea id="profBio" class="textarea" rows="5"></textarea></label><div class="modal-footer"><button type="button" class="btn btn-secondary" onclick="closeModal('profileModal')">Cancelar</button><button type="submit" class="btn btn-primary">Guardar perfil</button></div></form></div>`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  mountCommunityProfileUI();
  if (typeof renderCommunity === "function") renderCommunity();
});


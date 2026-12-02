function ensureCommunityState() {
  if (!state.profiles) {
    state.profiles = {
      "@Fundadora_Borahae": {
        username: "@Fundadora_Borahae",
        role: "admin",
        favorites: "OT7, Yoonmin, Taekook",
        bio: "Creadora y administradora de Borahae Archive. Espacio abierto para perfiles y publicaciones libres."
      },
      "@Valkiria_Hex": {
        username: "@Valkiria_Hex",
        role: "author",
        favorites: "Yoonmin, Taekook, slow burn, música",
        bio: "Autora de Frecuencia 4B y Lente Nocturno."
      },
      "@Lector_Astral": {
        username: "@Lector_Astral",
        role: "reader",
        favorites: "Angst con final feliz, cafeterías, AUs",
        bio: "Lector/a de la comunidad."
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
        title: "Bienvenidos/as al muro de la comunidad",
        content: "Acá podés editar tu perfil y publicar presentaciones, avisos o textos sin límite de extensión.",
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

function mountCommunityModule() {
  const root = document.getElementById("communityModuleRoot");
  if (!root) return;

  root.innerHTML = `
    <div class="panel">
      <div class="panel-header">
        <div>
          <h2>Autores, Lectores y Comunidad</h2>
          <p class="muted">Perfiles editables y publicaciones sin límite de extensión.</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" onclick="openProfileEditor()">✏️ Editar mi perfil</button>
      </div>
      <div id="activeUserProfileCard" class="soundtrack-box"></div>
    </div>

    <div class="panel">
      <h3>📝 Nueva publicación</h3>
      <form id="communityPostForm" class="form-stack" onsubmit="handleCommunityPostSubmit(event)">
        <div class="form-row">
          <label class="field">
            <span>Categoría</span>
            <select id="postCategory" class="select">
              <option value="Presentación">Presentación</option>
              <option value="Aviso">Aviso</option>
              <option value="Reflexión">Reflexión</option>
              <option value="Recomendación">Recomendación</option>
              <option value="Charla">Charla</option>
            </select>
          </label>
          <label class="field">
            <span>Título (opcional)</span>
            <input type="text" id="postTitle" class="input" />
          </label>
        </div>
        <label class="field">
          <span>Contenido (sin límite de largo) *</span>
          <textarea id="postContent" class="textarea" rows="6" required></textarea>
        </label>
        <div><button type="submit" class="btn btn-primary">Publicar</button></div>
      </form>
    </div>

    <div class="panel">
      <div class="panel-header">
        <h3>💬 Muro de la Comunidad</h3>
        <select id="postFilterCategory" class="select" style="max-width:210px;" onchange="renderCommunityPosts()">
          <option value="">Todas las categorías</option>
          <option value="Presentación">Presentación</option>
          <option value="Aviso">Aviso</option>
          <option value="Reflexión">Reflexión</option>
          <option value="Recomendación">Recomendación</option>
          <option value="Charla">Charla</option>
        </select>
      </div>
      <div id="communityPostsList" class="form-stack"></div>
    </div>

    <div class="panel">
      <h3>💜 Perfiles</h3>
      <div id="communityProfilesList" class="stories-grid" style="margin-top:0.75rem;"></div>
    </div>
  `;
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

function openProfileEditor() {
  const modal = document.getElementById("profileModal");
  if (!modal) return;
  const p = getCurrentProfile();

  modal.innerHTML = `
    <div class="modal-card">
      <div class="modal-header">
        <div>
          <h3>Editar perfil</h3>
          <p class="muted">Personalizá tu presentación, gustos y rol.</p>
        </div>
        <button class="icon-btn" onclick="closeModal('profileModal')">✕</button>
      </div>
      <form onsubmit="saveUserProfile(event)" class="form-stack">
        <label class="field">
          <span>Nombre o @usuario visible</span>
          <input type="text" id="profUsername" class="input" value="${escapeHTML(p.username)}" required />
        </label>
        <label class="field">
          <span>Rol / Etiqueta</span>
          <select id="profRole" class="select">
            <option value="reader" ${p.role === "reader" ? "selected" : ""}>Lector/a</option>
            <option value="author" ${p.role === "author" ? "selected" : ""}>Autor/a</option>
            <option value="admin" ${p.role === "admin" ? "selected" : ""}>Administración</option>
          </select>
        </label>
        <label class="field">
          <span>Ships / Temáticas favoritas</span>
          <input type="text" id="profFavorites" class="input" value="${escapeHTML(p.favorites || "")}" />
        </label>
        <label class="field">
          <span>Biografía / Presentación (sin límite de largo)</span>
          <textarea id="profBio" class="textarea" rows="5">${escapeHTML(p.bio || "")}</textarea>
        </label>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" onclick="closeModal('profileModal')">Cancelar</button>
          <button type="submit" class="btn btn-primary">Guardar perfil</button>
        </div>
      </form>
    </div>
  `;
  modal.classList.add("open");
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
  showToast("💜 Publicación compartida");
}

function deleteCommunityPost(postId) {
  ensureCommunityState();
  state.communityPosts = state.communityPosts.filter((post) => post.id !== postId);
  saveState();
  renderCommunityPosts();
  showToast("Publicación eliminada");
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

window.renderCommunity = function () {
  ensureCommunityState();
  mountCommunityModule();
  renderActiveUserProfileCard();
  renderCommunityPosts();

  const el = document.getElementById("communityProfilesList");
  if (!el) return;

  el.innerHTML = Object.values(state.profiles)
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
};

document.addEventListener("DOMContentLoaded", () => {
  ensureCommunityState();
  mountCommunityModule();
  window.renderCommunity();
});
    

const STORAGE_KEY = "borahae_archive_v1_state";

const I18N = {
  es: {
    "nav.account": "Cuenta",
    "nav.explore": "Explorar AUs",
    "nav.library": "Mi Biblioteca",
    "nav.publish": "Publicar AU",
    "nav.community": "Comunidad",
    "nav.rules": "Reglas",
    "nav.admin": "Administración",
    "hero.title": "Archivo Cósmico de Historias & AUs BTS",
    "hero.subtitle": "Leé, guardá y publicá universos alternativos con etiquetas detalladas, ambientación mundial, advertencias claras y banda sonora libre.",
    "explore.continueReading": "Seguir leyendo",
    "filters.title": "Buscar y Filtrar AUs",
    "filters.reset": "Limpiar filtros",
    "filters.searchPlaceholder": "Título, autor, sinopsis o palabra clave...",
    "filters.allPairings": "Todos los ships / parejas",
    "filters.allStatuses": "Todos los estados",
    "filters.allRatings": "Todas las clasificaciones",
    "filters.allLengths": "Cualquier extensión",
    "filters.allLangs": "Todos los idiomas",
    "filters.allOmegaverse": "Omegaverse: Todos",
    "filters.onlyOmegaverse": "Solo Omegaverse",
    "filters.excludeOmegaverse": "Excluir Omegaverse",
    "filters.includeTags": "Incluir etiquetas (ej. angst, café)...",
    "filters.excludeTags": "Excluir etiquetas (ej. muerte, drama)...",
    "status.ongoing": "En curso",
    "status.completed": "Terminado",
    "status.oneshot": "One-shot",
    "rating.G": "Todo público",
    "rating.T": "+13",
    "rating.M": "+16",
    "rating.E": "+18",
    "length.short": "Corta (< 3.000 pal.)",
    "length.medium": "Media (3.000 - 15.000 pal.)",
    "length.long": "Larga (> 15.000 pal.)",
    "visibility.published": "Publicado",
    "visibility.draft": "Borrador privado",
    "visibility.scheduled": "Programado",
    "reader.back": "← Volver al archivo",
    "reader.readBtn": "Leer AU",
    "reader.saveBtn": "Guardar",
    "reader.savedBtn": "Guardado ★",
    "reader.reportBtn": "Reportar",
    "reader.editBtn": "Editar",
    "reader.exportTxt": "Descargar .txt",
    "reader.noteStart": "Nota inicial del autor",
    "reader.noteEnd": "Nota final del autor",
    "reader.comments": "Comentarios",
    "reader.commentPlaceholder": "Dejá tu comentario para el autor...",
    "reader.sendComment": "Comentar",
    "soundtrack.title": "Soundtrack del AU",
    "soundtrack.openLink": "Abrir enlace musical ↗",
    "soundtrack.searchYt": "Buscar en YouTube ↗",
    "soundtrack.searchSpotify": "Buscar en Spotify ↗",
    "soundtrack.audioError": "El servidor externo bloqueó la reproducción directa. Abrilo en otra pestaña.",
    "library.title": "Mi Biblioteca e Historial",
    "library.subtitle": "Tus AUs guardados, favoritos y progreso reciente en este dispositivo.",
    "library.empty": "Todavía no guardaste historias en tu biblioteca.",
    "publish.title": "Estudio de Publicación",
    "publish.new": "Nuevo borrador",
    "publish.storyTitle": "Título del AU *",
    "publish.pairing": "Ship / Pareja principal *",
    "publish.language": "Idioma de la obra",
    "publish.status": "Estado",
    "publish.rating": "Clasificación",
    "publish.setting": "Ambientación / Región",
    "publish.visibility": "Visibilidad",
    "publish.omegaverse": "Este AU pertenece al universo Omegaverse",
    "publish.warnings": "Advertencias de contenido (CW)",
    "publish.tags": "Etiquetas (separadas por coma)",
    "publish.soundtrack": "Soundtrack libre (URL .mp3 directa, link de YouTube/Spotify o nombre de canción)",
    "publish.synopsis": "Sinopsis *",
    "publish.chapterTitle": "Título del Capítulo 1 *",
    "publish.authorNoteStart": "Nota inicial del autor (opcional)",
    "publish.chapterContent": "Contenido del capítulo *",
    "publish.authorNoteEnd": "Nota final del autor (opcional)",
    "publish.preview": "Vista previa",
    "publish.submit": "Guardar y Publicar",
    "community.title": "Autores y Comunidad",
    "community.subtitle": "Perfiles activos, avisos de la administración y cuentas de prueba.",
    "rules.title": "Reglas, Advertencias y Soporte",
    "rules.item1": "Toda obra es ficción creada por fans sin fines comerciales ni vínculo oficial con BTS o HYBE.",
    "rules.item2": "Etiquetá correctamente clasificaciones (+13, +16, +18), Omegaverse y advertencias de contenido sensible (CW).",
    "rules.item3": "Respetá a autores y lectores en comentarios; cualquier reporte confidencial es revisado por @Fundadora_Borahae.",
    "rules.contactAdmin": "Enviar consulta a Administración",
    "admin.title": "Panel Exclusivo de Administración",
    "admin.exportJson": "Exportar respaldo .json",
    "admin.importJson": "Importar .json",
    "admin.noReports": "No hay reportes pendientes en la bandeja.",
    "footer.rules": "Reglas y Advertencias",
    "footer.support": "Consulta / Soporte a Administración",
    "footer.resetDemo": "Restablecer demo",
    "preview.title": "Vista previa antes de publicar",
    "preview.subtitle": "Así verán los lectores tu historia y tu soundtrack.",
    "preview.keepEditing": "Seguir editando",
    "preview.publishNow": "Publicar ahora",
    "report.title": "Reportar a la Administración",
    "report.subtitle": "Envío confidencial revisado por @Fundadora_Borahae",
    "report.reasonLabel": "Motivo del reporte *",
    "report.reason1": "Falta de advertencias de contenido (CW)",
    "report.reason2": "Clasificación de edad incorrecta",
    "report.reason3": "Acoso o falta de respeto",
    "report.reason4": "Plagio o robo de obra",
    "report.reason5": "Consulta o sugerencia técnica",
    "report.detailsLabel": "Descripción adicional (opcional)",
    "report.detailsPlaceholder": "Describe brevemente qué ocurrió...",
    "report.send": "Enviar Reporte",
    "auth.title": "Cuenta en Borahae Archive",
    "auth.quickAccess": "Acceso rápido de prueba (1 clic):",
    "auth.adminDemo": "Admin Demo",
    "auth.authorDemo": "Autor Demo",
    "auth.readerDemo": "Lector Demo",
    "auth.usernameLabel": "Nombre de usuario",
    "auth.usernamePlaceholder": "Ej. Starlight_ARMY",
    "auth.roleLabel": "Rol en la comunidad",
    "auth.roleReader": "Lector/a",
    "auth.roleAuthor": "Autor/a",
    "auth.enter": "Entrar",
    "common.cancel": "Cancelar",
    "common.words": "palabras",
    "common.minRead": "min de lectura",
    "common.noResults": "No se encontraron AUs con esos filtros."
  },
  en: {
    "nav.account": "Account",
    "nav.explore": "Explore AUs",
    "nav.library": "My Library",
    "nav.publish": "Publish AU",
    "nav.community": "Community",
    "nav.rules": "Rules",
    "nav.admin": "Admin Panel",
    "hero.title": "Cosmic Archive of BTS Stories & AUs",
    "hero.subtitle": "Read, bookmark, and publish alternate universes with detailed tags, world settings, clear warnings, and custom soundtracks.",
    "explore.continueReading": "Continue Reading",
    "filters.title": "Search & Filter AUs",
    "filters.reset": "Clear filters",
    "filters.searchPlaceholder": "Title, author, synopsis, or keyword...",
    "filters.allPairings": "All ships / pairings",
    "filters.allStatuses": "All statuses",
    "filters.allRatings": "All ratings",
    "filters.allLengths": "Any length",
    "filters.allLangs": "All languages",
    "filters.allOmegaverse": "Omegaverse: All",
    "filters.onlyOmegaverse": "Omegaverse Only",
    "filters.excludeOmegaverse": "Exclude Omegaverse",
    "filters.includeTags": "Include tags (e.g. angst, coffee)...",
    "filters.excludeTags": "Exclude tags (e.g. death, drama)...",
    "status.ongoing": "Ongoing",
    "status.completed": "Completed",
    "status.oneshot": "One-shot",
    "rating.G": "General Audiences",
    "rating.T": "Teen (+13)",
    "rating.M": "Mature (+16)",
    "rating.E": "Explicit (+18)",
    "length.short": "Short (< 3,000 words)",
    "length.medium": "Medium (3,000 - 15,000 words)",
    "length.long": "Long (> 15,000 words)",
    "visibility.published": "Published",
    "visibility.draft": "Private Draft",
    "visibility.scheduled": "Scheduled",
    "reader.back": "← Back to archive",
    "reader.readBtn": "Read AU",
    "reader.saveBtn": "Bookmark",
    "reader.savedBtn": "Saved ★",
    "reader.reportBtn": "Report",
    "reader.editBtn": "Edit",
    "reader.exportTxt": "Download .txt",
    "reader.noteStart": "Author's Beginning Note",
    "reader.noteEnd": "Author's Ending Note",
    "reader.comments": "Comments",
    "reader.commentPlaceholder": "Leave a comment for the author...",
    "reader.sendComment": "Post Comment",
    "soundtrack.title": "AU Soundtrack",
    "soundtrack.openLink": "Open music link ↗",
    "soundtrack.searchYt": "Search on YouTube ↗",
    "soundtrack.searchSpotify": "Search on Spotify ↗",
    "soundtrack.audioError": "External server blocked direct playback. Open it in a new tab.",
    "library.title": "My Library & History",
    "library.subtitle": "Your saved AUs, bookmarks, and recent progress on this device.",
    "library.empty": "You haven't saved any stories to your library yet.",
    "publish.title": "Publishing Studio",
    "publish.new": "New draft",
    "publish.storyTitle": "AU Title *",
    "publish.pairing": "Main Ship / Pairing *",
    "publish.language": "Story Language",
    "publish.status": "Status",
    "publish.rating": "Rating",
    "publish.setting": "Setting / Region",
    "publish.visibility": "Visibility",
    "publish.omegaverse": "This AU belongs to the Omegaverse",
    "publish.warnings": "Content Warnings (CW)",
    "publish.tags": "Tags (comma separated)",
    "publish.soundtrack": "Soundtrack (direct .mp3 URL, YouTube/Spotify link, or song title)",
    "publish.synopsis": "Synopsis *",
    "publish.chapterTitle": "Chapter 1 Title *",
    "publish.authorNoteStart": "Author's Beginning Note (optional)",
    "publish.chapterContent": "Chapter Content *",
    "publish.authorNoteEnd": "Author's Ending Note (optional)",
    "publish.preview": "Preview",
    "publish.submit": "Save & Publish",
    "community.title": "Authors & Community",
    "community.subtitle": "Active profiles, admin notices, and demo accounts.",
    "rules.title": "Rules, Warnings & Support",
    "rules.item1": "All works are non-commercial fanfiction with no official affiliation with BTS or HYBE.",
    "rules.item2": "Tag age ratings (+13, +16, +18), Omegaverse, and sensitive content warnings (CW) accurately.",
    "rules.item3": "Respect authors and readers in comments; confidential reports are reviewed by @Fundadora_Borahae.",
    "rules.contactAdmin": "Send inquiry to Admin",
    "admin.title": "Exclusive Admin Dashboard",
    "admin.exportJson": "Export .json backup",
    "admin.importJson": "Import .json",
    "admin.noReports": "No pending reports in the inbox.",
    "footer.rules": "Rules & Warnings",
    "footer.support": "Admin Inquiry / Support",
    "footer.resetDemo": "Reset demo",
    "preview.title": "Preview Before Publishing",
    "preview.subtitle": "This is how readers will see your story and soundtrack.",
    "preview.keepEditing": "Keep editing",
    "preview.publishNow": "Publish now",
    "report.title": "Report to Administration",
    "report.subtitle": "Confidential submission reviewed by @Fundadora_Borahae",
    "report.reasonLabel": "Reason for report *",
    "report.reason1": "Missing content warnings (CW)",
    "report.reason2": "Incorrect age rating",
    "report.reason3": "Harassment or disrespect",
    "report.reason4": "Plagiarism or stolen work",
    "report.reason5": "Technical inquiry or suggestion",
    "report.detailsLabel": "Additional details (optional)",
    "report.detailsPlaceholder": "Briefly describe what happened...",
    "report.send": "Submit Report",
    "auth.title": "Borahae Archive Account",
    "auth.quickAccess": "1-Click Demo Access:",
    "auth.adminDemo": "Demo Admin",
    "auth.authorDemo": "Demo Author",
    "auth.readerDemo": "Demo Reader",
    "auth.usernameLabel": "Username",
    "auth.usernamePlaceholder": "e.g. Starlight_ARMY",
    "auth.roleLabel": "Community role",
    "auth.roleReader": "Reader",
    "auth.roleAuthor": "Author",
    "auth.enter": "Sign In",
    "common.cancel": "Cancel",
    "common.words": "words",
    "common.minRead": "min read",
    "common.noResults": "No AUs found matching those filters."
  },
  pt: {
    "nav.account": "Conta",
    "nav.explore": "Explorar AUs",
    "nav.library": "Minha Biblioteca",
    "nav.publish": "Publicar AU",
    "nav.community": "Comunidade",
    "nav.rules": "Regras",
    "nav.admin": "Administração",
    "hero.title": "Arquivo Cósmico de Histórias & AUs BTS",
    "hero.subtitle": "Leia, salve e publique universos alternativos com tags detalhadas, ambientação mundial, avisos claros e trilha sonora livre.",
    "explore.continueReading": "Continuar lendo",
    "filters.title": "Buscar e Filtrar AUs",
    "filters.reset": "Limpar filtros",
    "filters.searchPlaceholder": "Título, autor, sinopse ou palavra-chave...",
    "filters.allPairings": "Todos os ships / casais",
    "filters.allStatuses": "Todos os status",
    "filters.allRatings": "Todas as classificações",
    "filters.allLengths": "Qualquer extensão",
    "filters.allLangs": "Todos os idiomas",
    "filters.allOmegaverse": "Omegaverse: Todos",
    "filters.onlyOmegaverse": "Apenas Omegaverse",
    "filters.excludeOmegaverse": "Excluir Omegaverse",
    "filters.includeTags": "Incluir tags (ex. angst, café)...",
    "filters.excludeTags": "Excluir tags (ex. morte, drama)...",
    "status.ongoing": "Em andamento",
    "status.completed": "Concluído",
    "status.oneshot": "One-shot",
    "rating.G": "Livre",
    "rating.T": "+13",
    "rating.M": "+16",
    "rating.E": "+18",
    "length.short": "Curta (< 3.000 pal.)",
    "length.medium": "Média (3.000 - 15.000 pal.)",
    "length.long": "Longa (> 15.000 pal.)",
    "visibility.published": "Publicado",
    "visibility.draft": "Rascunho privado",
    "visibility.scheduled": "Agendado",
    "reader.back": "← Voltar ao arquivo",
    "reader.readBtn": "Ler AU",
    "reader.saveBtn": "Salvar",
    "reader.savedBtn": "Salvo ★",
    "reader.reportBtn": "Denunciar",
    "reader.editBtn": "Editar",
    "reader.exportTxt": "Baixar .txt",
    "reader.noteStart": "Nota inicial do autor",
    "reader.noteEnd": "Nota final do autor",
    "reader.comments": "Comentários",
    "reader.commentPlaceholder": "Deixe seu comentário para o autor...",
    "reader.sendComment": "Comentar",
    "soundtrack.title": "Trilha Sonora do AU",
    "soundtrack.openLink": "Abrir link musical ↗",
    "soundtrack.searchYt": "Buscar no YouTube ↗",
    "soundtrack.searchSpotify": "Buscar no Spotify ↗",
    "soundtrack.audioError": "O servidor externo bloqueou a reprodução direta. Abra em outra aba.",
    "library.title": "Minha Biblioteca e Histórico",
    "library.subtitle": "Seus AUs salvos, favoritos e progresso recente neste dispositivo.",
    "library.empty": "Você ainda não salvou histórias na sua biblioteca.",
    "publish.title": "Estúdio de Publicação",
    "publish.new": "Novo rascunho",
    "publish.storyTitle": "Título do AU *",
    "publish.pairing": "Ship / Casal principal *",
    "publish.language": "Idioma da obra",
    "publish.status": "Status",
    "publish.rating": "Classificação",
    "publish.setting": "Ambientação / Região",
    "publish.visibility": "Visibilidade",
    "publish.omegaverse": "Este AU pertence ao universo Omegaverse",
    "publish.warnings": "Avisos de conteúdo (CW)",
    "publish.tags": "Tags (separadas por vírgula)",
    "publish.soundtrack": "Trilha sonora (URL .mp3 direta, link YouTube/Spotify ou nome da música)",
    "publish.synopsis": "Sinopse *",
    "publish.chapterTitle": "Título do Capítulo 1 *",
    "publish.authorNoteStart": "Nota inicial do autor (opcional)",
    "publish.chapterContent": "Conteúdo do capítulo *",
    "publish.authorNoteEnd": "Nota final do autor (opcional)",
    "publish.preview": "Pré-visualizar",
    "publish.submit": "Salvar e Publicar",
    "community.title": "Autores e Comunidade",
    "community.subtitle": "Perfis ativos, avisos da administração e contas de teste.",
    "rules.title": "Regras, Avisos e Suporte",
    "rules.item1": "Toda obra é ficção criada por fãs sem fins comerciais ou vínculo oficial com BTS ou HYBE.",
    "rules.item2": "Marque corretamente classificações (+13, +16, +18), Omegaverse e avisos de conteúdo sensível (CW).",
    "rules.item3": "Respeite autores e leitores nos comentários; denúncias confidenciais são analisadas por @Fundadora_Borahae.",
    "rules.contactAdmin": "Enviar consulta à Administração",
    "admin.title": "Painel Exclusivo da Administração",
    "admin.exportJson": "Exportar backup .json",
    "admin.importJson": "Importar .json",
    "admin.noReports": "Nenhuma denúncia pendente na caixa de entrada.",
    "footer.rules": "Regras e Avisos",
    "footer.support": "Consulta / Suporte à Administração",
    "footer.resetDemo": "Restaurar demo",
    "preview.title": "Pré-visualização antes de publicar",
    "preview.subtitle": "É assim que os leitores verão sua história e trilha sonora.",
    "preview.keepEditing": "Continuar editando",
    "preview.publishNow": "Publicar agora",
    "report.title": "Denunciar à Administração",
    "report.subtitle": "Envio confidencial analisado por @Fundadora_Borahae",
    "report.reasonLabel": "Motivo da denúncia *",
    "report.reason1": "Falta de avisos de conteúdo (CW)",
    "report.reason2": "Classificação indicativa incorreta",
    "report.reason3": "Assédio ou falta de respeito",
    "report.reason4": "Plágio ou roubo de obra",
    "report.reason5": "Consulta ou sugestão técnica",
    "report.detailsLabel": "Descrição adicional (opcional)",
    "report.detailsPlaceholder": "Descreva brevemente o que aconteceu...",
    "report.send": "Enviar Denúncia",
    "auth.title": "Conta no Borahae Archive",
    "auth.quickAccess": "Acesso rápido de teste (1 clique):",
    "auth.adminDemo": "Admin Demo",
    "auth.authorDemo": "Autor Demo",
    "auth.readerDemo": "Leitor Demo",
    "auth.usernameLabel": "Nome de usuário",
    "auth.usernamePlaceholder": "Ex. Starlight_ARMY",
    "auth.roleLabel": "Papel na comunidade",
    "auth.roleReader": "Leitor(a)",
    "auth.roleAuthor": "Autor(a)",
    "auth.enter": "Entrar",
    "common.cancel": "Cancelar",
    "common.words": "palavras",
    "common.minRead": "min de leitura",
    "common.noResults": "Nenhum AU encontrado com esses filtros."
  },
  ko: {
    "nav.account": "계정",
    "nav.explore": "AU 탐색",
    "nav.library": "내 서재",
    "nav.publish": "AU 연재하기",
    "nav.community": "커뮤니티",
    "nav.rules": "이용 규칙",
    "nav.admin": "관리자 패널",
    "hero.title": "BTS AU & 팬픽션 코스믹 아카이브",
    "hero.subtitle": "상세한 태그, 세계관 배경, 명확한 주의사항, 자유로운 사운드트랙과 함께 다양한 AU를 읽고 연재해 보세요.",
    "explore.continueReading": "이어 읽기",
    "filters.title": "AU 검색 및 필터",
    "filters.reset": "필터 초기화",
    "filters.searchPlaceholder": "제목, 작가, 줄거리 또는 키워드...",
    "filters.allPairings": "모든 커플링 / 조합",
    "filters.allStatuses": "모든 연재 상태",
    "filters.allRatings": "모든 연령 등급",
    "filters.allLengths": "모든 분량",
    "filters.allLangs": "모든 언어",
    "filters.allOmegaverse": "오메가버스: 전체",
    "filters.onlyOmegaverse": "오메가버스만 보기",
    "filters.excludeOmegaverse": "오메가버스 제외",
    "filters.includeTags": "포함할 태그 (예: 앵스트, 카페)...",
    "filters.excludeTags": "제외할 태그 (예: 새드엔딩)...",
    "status.ongoing": "연재중",
    "status.completed": "완결",
    "status.oneshot": "단편",
    "rating.G": "전체 이용가",
    "rating.T": "13세 이상",
    "rating.M": "16세 이상",
    "rating.E": "18세 이상",
    "length.short": "단편 (< 3,000단어)",
    "length.medium": "중편 (3,000 - 15,000단어)",
    "length.long": "장편 (> 15,000단어)",
    "visibility.published": "공개됨",
    "visibility.draft": "비공개 초안",
    "visibility.scheduled": "예약됨",
    "reader.back": "← 아카이브로 돌아가기",
    "reader.readBtn": "AU 읽기",
    "reader.saveBtn": "보관하기",
    "reader.savedBtn": "보관됨 ★",
    "reader.reportBtn": "신고하기",
    "reader.editBtn": "수정",
    "reader.exportTxt": ".txt 다운로드",
    "reader.noteStart": "작가의 시작 노트",
    "reader.noteEnd": "작가의 후기",
    "readfunction resetFilters() {
  ["filterSearch", "filterPairing", "filterStatus", "filterRating", "filterLength", "filterLang", "filterOmegaverse", "filterIncludeTags", "filterExcludeTags"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
  renderExplore();
}

function openStory(id) {
  const story = state.stories.find((s) => s.id === id);
  if (!story) return;

  currentStoryId = id;
  state.history = [id, ...state.history.filter((x) => x !== id)].slice(0, 10);
  saveState();

  renderStoryDetail(story);
  navigateTo("story");
}

function renderStoryDetail(story) {
  const container = document.getElementById("storyDetailContainer");
  if (!container) return;

  const isSaved = state.bookmarks.includes(story.id);
  const words = countWords(story.chapterContent);
  const mins = Math.max(1, Math.round(words / 200));

  container.innerHTML = `
    <article class="panel">
      <div class="badges-row" style="margin-bottom:0.6rem;">
        <span class="badge">${escapeHTML(story.pairing)}</span>
        <span class="badge">${escapeHTML(t("status." + story.status))}</span>
        <span class="badge">${escapeHTML(t("rating." + story.rating))}</span>
        <span class="badge">${escapeHTML(story.language.toUpperCase())}</span>
        ${story.omegaverse ? `<span class="badge">Omegaverse</span>` : ""}
      </div>

      <h1>${escapeHTML(story.title)}</h1>
      <p class="muted" style="margin-bottom:0.6rem;">${escapeHTML(story.author)} • ${escapeHTML(story.setting || "")} • ${words} ${escapeHTML(t("common.words"))} (~${mins} ${escapeHTML(t("common.minRead"))})</p>

      ${story.warnings ? `<div class="badges-row" style="margin-bottom:0.75rem;"><span class="badge badge-warn">CW: ${escapeHTML(story.warnings)}</span></div>` : ""}

      ${renderSoundtrackHTML(story.soundtrack)}

      <hr class="divider" />

      <h2>${escapeHTML(story.chapterTitle)}</h2>

      ${story.noteStart ? `<div class="author-note"><strong>${escapeHTML(t("reader.noteStart"))}:</strong><p>${escapeHTML(story.noteStart)}</p></div>` : ""}

      <div id="chapterTextBody" class="chapter-body" style="font-size:${readerFontSize}px;">${escapeHTML(story.chapterContent)}</div>

      ${story.noteEnd ? `<div class="author-note"><strong>${escapeHTML(t("reader.noteEnd"))}:</strong><p>${escapeHTML(story.noteEnd)}</p></div>` : ""}

      <div class="btn-group" style="margin-top:1.25rem;">
        <button class="btn btn-primary btn-sm" onclick="likeStory('${story.id}')">❤️ ${story.likes || 0}</button>
        <button class="btn btn-secondary btn-sm" onclick="toggleBookmark('${story.id}')">${escapeHTML(isSaved ? t("reader.savedBtn") : t("reader.saveBtn"))}</button>
        <button class="btn btn-secondary btn-sm" onclick="exportStoryTxt('${story.id}')">${escapeHTML(t("reader.exportTxt"))}</button>
        <button class="btn btn-ghost btn-sm" onclick="openReportModal('${escapeHTML(story.title)}')">${escapeHTML(t("reader.reportBtn"))}</button>
      </div>
    </article>

    <section class="panel">
      <h3>${escapeHTML(t("reader.comments"))} (${(story.comments || []).length})</h3>
      <form onsubmit="addComment(event, '${story.id}')" class="form-stack" style="margin:0.75rem 0;">
        <textarea id="newCommentInput" class="textarea" rows="2" placeholder="${escapeHTML(t("reader.commentPlaceholder"))}" required></textarea>
        <button type="submit" class="btn btn-primary btn-sm" style="align-self:flex-start;">${escapeHTML(t("reader.sendComment"))}</button>
      </form>
      <div class="form-stack">
        ${(story.comments || [])
          .map(
            (c) => `
            <div class="soundtrack-box" style="margin:0;">
              <strong>${escapeHTML(c.user)}</strong>
              <p style="font-size:0.9rem; margin-top:0.2rem;">${escapeHTML(c.text)}</p>
            </div>
          `
          )
          .join("")}
      </div>
    </section>
  `;
}

function changeFontSize(delta) {
  readerFontSize = Math.min(24, Math.max(13, readerFontSize + delta));
  const body = document.getElementById("chapterTextBody");
  if (body) body.style.fontSize = `${readerFontSize}px`;
}

function likeStory(id) {
  const story = state.stories.find((s) => s.id === id);
  if (!story) return;
  story.likes = (story.likes || 0) + 1;
  saveState();
  renderStoryDetail(story);
  renderExplore();
}

function toggleBookmark(id) {
  if (state.bookmarks.includes(id)) {
    state.bookmarks = state.bookmarks.filter((x) => x !== id);
  } else {
    state.bookmarks.push(id);
  }
  saveState();
  renderExplore();
  renderLibrary();
  if (currentStoryId === id) {
    const story = state.stories.find((s) => s.id === id);
    if (story) renderStoryDetail(story);
  }
}

function addComment(e, storyId) {
  e.preventDefault();
  const input = document.getElementById("newCommentInput");
  const text = (input?.value || "").trim();
  if (!text) return;

  const story = state.stories.find((s) => s.id === storyId);
  if (!story) return;

  story.comments = story.comments || [];
  story.comments.push({
    user: state.user?.username || "@Invitado",
    text
  });
  saveState();
  renderStoryDetail(story);
}

function exportStoryTxt(id) {
  const story = state.stories.find((s) => s.id === id);
  if (!story) return;
  const content = `${story.title}\nAutor: ${story.author}\nShip: ${story.pairing}\n\n${story.chapterTitle}\n\n${story.chapterContent}`;
  downloadFile(`${story.id}.txt`, content, "text/plain;charset=utf-8");
}

function renderLibrary() {
  const el = document.getElementById("libraryList");
  if (!el) return;
  const saved = state.stories.filter((s) => state.bookmarks.includes(s.id));
  el.innerHTML = saved.length
    ? saved.map(renderStoryCard).join("")
    : `<div class="panel"><p class="muted">${escapeHTML(t("library.empty"))}</p></div>`;
}

function updateWordCounter() {
  const content = document.getElementById("pubChapterContent")?.value || "";
  const words = countWords(content);
  const mins = Math.max(0, Math.round(words / 200));
  const el = document.getElementById("liveWordCounter");
  if (el) el.textContent = `${words} ${t("common.words")} • ~${mins} ${t("common.minRead")}`;
}

function getPublishFormData() {
  return {
    id: document.getElementById("editStoryId").value || "au-" + Date.now(),
    title: document.getElementById("pubTitle").value.trim(),
    author: state.user?.username || "@Valkiria_Hex",
    pairing: document.getElementById("pubPairing").value,
    language: document.getElementById("pubLanguage").value,
    status: document.getElementById("pubStatus").value,
    rating: document.getElementById("pubRating").value,
    setting: document.getElementById("pubSetting").value.trim(),
    visibility: document.getElementById("pubVisibility").value,
    omegaverse: document.getElementById("pubOmegaverse").checked,
    warnings: document.getElementById("pubWarnings").value.trim(),
    tags: document.getElementById("pubTags").value.split(",").map((x) => x.trim()).filter(Boolean),
    soundtrack: document.getElementById("pubSoundtrack").value.trim(),
    synopsis: document.getElementById("pubSynopsis").value.trim(),
    chapterTitle: document.getElementById("pubChapterTitle").value.trim(),
    noteStart: document.getElementById("pubNoteStart").value.trim(),
    chapterContent: document.getElementById("pubChapterContent").value.trim(),
    noteEnd: document.getElementById("pubNoteEnd").value.trim()
  };
}

function handlePublishSubmit(e) {
  e.preventDefault();
  const data = getPublishFormData();
  const idx = state.stories.findIndex((s) => s.id === data.id);

  if (idx >= 0) {
    state.stories[idx] = { ...state.stories[idx], ...data };
  } else {
    state.stories.unshift({ ...data, likes: 0, comments: [] });
  }

  saveState();
  resetPublishForm();
  renderAll();
  navigateTo("explore");
  showToast("💜 AU guardado correctamente");
}

function editStory(id) {
  const s = state.stories.find((x) => x.id === id);
  if (!s) return;

  document.getElementById("editStoryId").value = s.id;
  document.getElementById("pubTitle").value = s.title;
  document.getElementById("pubPairing").value = s.pairing;
  document.getElementById("pubLanguage").value = s.language;
  document.getElementById("pubStatus").value = s.status;
  document.getElementById("pubRating").value = s.rating;
  document.getElementById("pubSetting").value = s.setting || "";
  document.getElementById("pubVisibility").value = s.visibility || "published";
  document.getElementById("pubOmegaverse").checked = Boolean(s.omegaverse);
  document.getElementById("pubWarnings").value = s.warnings || "";
  document.getElementById("pubTags").value = (s.tags || []).join(", ");
  document.getElementById("pubSoundtrack").value = s.soundtrack || "";
  document.getElementById("pubSynopsis").value = s.synopsis;
  document.getElementById("pubChapterTitle").value = s.chapterTitle;
  document.getElementById("pubNoteStart").value = s.noteStart || "";
  document.getElementById("pubChapterContent").value = s.chapterContent;
  document.getElementById("pubNoteEnd").value = s.noteEnd || "";
  updateWordCounter();
  navigateTo("publish");
}

function resetPublishForm() {
  document.getElementById("publishForm")?.reset();
  document.getElementById("editStoryId").value = "";
  updateWordCounter();
}

function openPreviewModal() {
  const d = getPublishFormData();
  const words = countWords(d.chapterContent);
  const mins = Math.max(1, Math.round(words / 200));

  document.getElementById("previewBody").innerHTML = `
    <div class="badges-row" style="margin-bottom:0.5rem;">
      <span class="badge">${escapeHTML(d.pairing)}</span>
      <span class="badge">${escapeHTML(t("status." + d.status))}</span>
      <span class="badge">${escapeHTML(t("rating." + d.rating))}</span>
      <span class="badge">${escapeHTML(t("visibility." + d.visibility))}</span>
    </div>
    <h3>${escapeHTML(d.title || "Sin título")}</h3>
    <p class="muted">${escapeHTML(d.author)} • ${words} ${escapeHTML(t("common.words"))} (~${mins} ${escapeHTML(t("common.minRead"))})</p>
    ${renderSoundtrackHTML(d.soundtrack)}
    <h4 style="margin-top:0.75rem;">${escapeHTML(d.chapterTitle || "Capítulo 1")}</h4>
    ${d.noteStart ? `<div class="author-note"><strong>${escapeHTML(t("reader.noteStart"))}:</strong><p>${escapeHTML(d.noteStart)}</p></div>` : ""}
    <div class="chapter-body">${escapeHTML(d.chapterContent || "")}</div>
    ${d.noteEnd ? `<div class="author-note"><strong>${escapeHTML(t("reader.noteEnd"))}:</strong><p>${escapeHTML(d.noteEnd)}</p></div>` : ""}
  `;
  document.getElementById("previewModal").classList.add("open");
}

function confirmPublishFromPreview() {
  closeModal("previewModal");
  document.getElementById("publishForm").requestSubmit();
}

function renderCommunity() {
  const el = document.getElementById("communityProfilesList");
  if (!el) return;

  const profiles = [
    { user: "@Fundadora_Borahae", role: "Administración & Moderación", bio: "Creadora y moderadora del archivo. Revisión confidencial de reportes." },
    { user: "@Valkiria_Hex", role: "Autora Destacada", bio: "Autora de Frecuencia 4B y Lente Nocturno. Yoonmin & Taekook." },
    { user: "@Lector_Astral", role: "Lector de la Comunidad", bio: "Explorando AUs nocturnos y playlists." }
  ];

  el.innerHTML = profiles
    .map(
      (p) => `
      <div class="story-card">
        <div>
          <h3>${escapeHTML(p.user)}</h3>
          <span class="badge">${escapeHTML(p.role)}</span>
          <p style="margin-top:0.6rem; font-size:0.9rem;">${escapeHTML(p.bio)}</p>
        </div>
      </div>
    `
    )
    .join("");
}

function renderAdmin() {
  const el = document.getElementById("adminReportsContainer");
  if (!el) return;

  if (!state.reports.length) {
    el.innerHTML = `<p class="muted">${escapeHTML(t("admin.noReports"))}</p>`;
    return;
  }

  el.innerHTML = state.reports
    .map(
      (r, idx) => `
      <div class="soundtrack-box">
        <strong>${escapeHTML(r.target)}</strong> • <span class="badge">${escapeHTML(r.reason)}</span>
        <p style="margin:0.4rem 0;">${escapeHTML(r.details || "-")}</p>
        <small class="muted">${escapeHTML(r.by)} • ${escapeHTML(r.date)}</small>
        <div style="margin-top:0.5rem;">
          <button class="btn btn-secondary btn-sm" onclick="dismissReport(${idx})">Resolver</button>
        </div>
      </div>
    `
    )
    .join("");
}

function openReportModal(target) {
  document.getElementById("reportTarget").value = target;
  document.getElementById("reportDetails").value = "";
  document.getElementById("reportModal").classList.add("open");
}

function submitReport(e) {
  e.preventDefault();
  state.reports.unshift({
    target: document.getElementById("reportTarget").value,
    reason: document.getElementById("reportReason").value,
    details: document.getElementById("reportDetails").value.trim(),
    by: state.user?.username || "@Invitado",
    date: new Date().toLocaleString()
  });
  saveState();
  closeModal("reportModal");
  renderAdmin();
  showToast("💜 Reporte enviado a @Fundadora_Borahae");
}

function dismissReport(idx) {
  state.reports.splice(idx, 1);
  saveState();
  renderAdmin();
}

function openAuthModal() {
  document.getElementById("authModal").classList.add("open");
}

function closeModal(id) {
  document.getElementById(id)?.classList.remove("open");
}

function loginAsDemo(type) {
  if (type === "admin") {
    state.user = { username: "@Fundadora_Borahae", role: "admin" };
  } else if (type === "author") {
    state.user = { username: "@Valkiria_Hex", role: "author" };
  } else {
    state.user = { username: "@Lector_Astral", role: "reader" };
  }
  saveState();
  updateUserUI();
  renderAll();
  closeModal("authModal");
  showToast(`💜 Sesión iniciada como ${state.user.username}`);
}

function handleCustomLogin(e) {
  e.preventDefault();
  let username = document.getElementById("loginUsername").value.trim();
  if (!username.startsWith("@")) username = "@" + username;
  const role = document.getElementById("loginRole").value;
  state.user = { username, role };
  saveState();
  updateUserUI();
  renderAll();
  closeModal("authModal");
  showToast(`💜 Bienvenido/a ${username}`);
}

function updateUserUI() {
  const chip = document.getElementById("userChipText");
  if (chip) chip.textContent = state.user ? state.user.username : t("nav.account");

  const adminBtn = document.getElementById("adminNavBtn");
  if (adminBtn) {
    if (state.user?.role === "admin") {
      adminBtn.classList.remove("hidden");
    } else {
      adminBtn.classList.add("hidden");
    }
  }
}

function navigateTo(view) {
  document.querySelectorAll(".view-section").forEach((sec) => sec.classList.remove("active"));
  document.getElementById(`view-${view}`)?.classList.add("active");

  document.querySelectorAll(".nav-link").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-view") === view);
  });

  document.getElementById("mainNav")?.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleMobileNav() {
  document.getElementById("mainNav")?.classList.toggle("open");
}

function exportBackupJSON() {
  downloadFile("borahae-archive-backup.json", JSON.stringify(state, null, 2), "application/json");
}

function importBackupJSON(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      if (imported && Array.isArray(imported.stories)) {
        state = { ...state, ...imported };
        saveState();
        applyTranslations();
        showToast("💜 Respaldo .json restaurado");
      }
    } catch {
      showToast("⚠️ Archivo .json inválido");
    }
  };
  reader.readAsText(file);
}

function resetDemoData() {
  localStorage.removeItem(STORAGE_KEY);
  state = loadState();
  saveState();
  applyTranslations();
  navigateTo("explore");
  showToast("💜 Datos demo restablecidos");
}

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 3000);
}

function renderAll() {
  renderExplore();
  renderLibrary();
  renderCommunity();
  renderAdmin();
}

document.addEventListener("DOMContentLoaded", () => {
  const langSelect = document.getElementById("langSelect");
  if (langSelect) {
    langSelect.addEventListener("change", (e) => {
      state.lang = e.target.value;
      saveState();
      applyTranslations();
    });
  }
  applyTranslations();
});
    

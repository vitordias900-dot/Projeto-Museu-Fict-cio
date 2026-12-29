const anoAtual = document.querySelector('#ano-atual')

if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear()
}

const campoData = document.querySelector('#data')

if (campoData) {
    campoData.min = new Date().toISOString().split('T')[0]
}

const formularioVisita = document.querySelector('#form-visita')

if (formularioVisita) {
    formularioVisita.addEventListener('submit', (evento) => {
        evento.preventDefault()

        const data = document.querySelector('#data').value
        const quantidade = document.querySelector('#qtd').value
        const feedback = document.querySelector('#visita-feedback')
        const dataFormatada = new Date(`${data}T12:00:00`).toLocaleDateString('pt-BR')

        feedback.textContent = `Consulta registrada para ${quantidade} pessoa(s) em ${dataFormatada}. Este é um projeto de estudos, então nenhum agendamento real foi feito.`
    })
}

const imagemAmpliada = document.querySelector('#imagem-ampliada')

document.querySelectorAll('.galeria-item').forEach((item) => {
    item.addEventListener('click', () => {
        imagemAmpliada.src = item.dataset.imagem
    })
})

// Navegação: somente um item fica marcado por vez.
// Pesquisa e Acervo levam a seções existentes, mas não entram no estado ativo
// para não acender dois botões ao mesmo tempo.
const linksMenu = document.querySelectorAll('.navbar .nav-link')
const linksComSecao = document.querySelectorAll('.navbar .nav-link[data-secao]')
const secoesMenu = ['home', 'exposicoes', 'video', 'galeria', 'visita']
const idsSecoes = {
    home: 'capa',
    exposicoes: 'exposicoes',
    video: 'video',
    galeria: 'galeria',
    visita: 'visita'
}

function marcarLinkAtivo(secaoAtual) {
    linksMenu.forEach((link) => {
        const ativo = link.dataset.secao === secaoAtual
        link.classList.toggle('active', ativo)

        if (ativo) {
            link.setAttribute('aria-current', 'page')
        } else {
            link.removeAttribute('aria-current')
        }
    })
}

function atualizarMenuAtivo() {
    let secaoAtual = 'home'

    secoesMenu.forEach((secao) => {
        const elemento = document.getElementById(idsSecoes[secao])

        if (elemento && elemento.getBoundingClientRect().top <= 150) {
            secaoAtual = secao
        }
    })

    marcarLinkAtivo(secaoAtual)
}

linksMenu.forEach((link) => {
    link.addEventListener('click', () => {
        if (link.dataset.secao) {
            marcarLinkAtivo(link.dataset.secao)
        } else {
            linksMenu.forEach((item) => {
                item.classList.remove('active')
                item.removeAttribute('aria-current')
            })
        }

        // Tira o foco do botão para ele não continuar com aparência de clicado.
        link.blur()

        // No celular, fecha o menu depois de escolher uma seção.
        const menu = document.querySelector('#menuPrincipal')
        const botaoMenu = document.querySelector('.navbar-toggler')

        if (menu && menu.classList.contains('show') && window.bootstrap) {
            window.bootstrap.Collapse.getOrCreateInstance(menu).hide()
        }

        if (botaoMenu) {
            botaoMenu.setAttribute('aria-expanded', 'false')
        }
    })
})

window.addEventListener('scroll', atualizarMenuAtivo, { passive: true })
atualizarMenuAtivo()

// Vídeo do YouTube: começa sozinho, sem som e clicável.
// Se o YouTube bloquear a incorporação na prévia, troca o erro por uma capa clicável.
const caixaVideo = document.querySelector('#youtube-player')
const fallbackVideo = document.querySelector('#youtube-fallback')
let playerPronto = false

function mostrarFallbackVideo() {
    if (playerPronto) return

    if (caixaVideo) {
        caixaVideo.hidden = true
    }

    if (fallbackVideo) {
        fallbackVideo.hidden = false
    }
}

window.onYouTubeIframeAPIReady = function () {
    if (!caixaVideo || !window.YT) {
        mostrarFallbackVideo()
        return
    }

    new window.YT.Player('youtube-player', {
        videoId: '5zwtSnZGfLI',
        playerVars: {
            autoplay: 1,
            mute: 1,
            playsinline: 1,
            rel: 0
        },
        events: {
            onReady: (evento) => {
                playerPronto = true
                evento.target.mute()
                evento.target.playVideo()
            },
            onError: mostrarFallbackVideo
        }
    })
}

if (caixaVideo) {
    const scriptYoutube = document.createElement('script')
    scriptYoutube.src = 'https://www.youtube.com/iframe_api'
    scriptYoutube.onerror = mostrarFallbackVideo
    document.head.appendChild(scriptYoutube)

    window.setTimeout(mostrarFallbackVideo, 6000)
}

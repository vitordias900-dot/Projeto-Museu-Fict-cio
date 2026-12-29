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

const secoes = ['exposicoes', 'historia', 'video', 'galeria', 'visita']
const linksMenu = document.querySelectorAll('.navbar .nav-link')

function atualizarMenuAtivo() {
    let secaoAtual = ''

    secoes.forEach((id) => {
        const secao = document.getElementById(id)

        if (secao && secao.getBoundingClientRect().top <= 140) {
            secaoAtual = id
        }
    })

    linksMenu.forEach((link) => {
        const ativo = link.getAttribute('href') === `#${secaoAtual}` ||
            (!secaoAtual && link.textContent.trim() === 'Home')

        link.classList.toggle('active', ativo)

        if (ativo) {
            link.setAttribute('aria-current', 'page')
        } else {
            link.removeAttribute('aria-current')
        }
    })
}

window.addEventListener('scroll', atualizarMenuAtivo, { passive: true })
atualizarMenuAtivo()

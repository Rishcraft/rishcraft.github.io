const toggle = document.querySelector('button')
const links = [...document.querySelectorAll('nav a')]
const closeMenu = () => toggle.setAttribute('aria-expanded', 'false')

toggle.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', toggle.getAttribute('aria-expanded') !== 'true')
})
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) closeMenu()
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    closeMenu()
    toggle.focus()
  }
})

function highlightSection() {
  const current = links.filter(link => document.querySelector(link.hash).getBoundingClientRect().top <= 120).pop()
  const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
  links.forEach(link => link.classList.toggle('active', link === current && !atEnd))
}
window.addEventListener('scroll', highlightSection, { passive: true })
highlightSection()

import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment'

/**
 * Click the goat in the top bar and it does a full counterclockwise flip.
 * The link still takes you home as usual; the flip plays on the logo while that happens.
 * (Animation styles: .goat-flip in src/styles/custom.css.)
 */
if (ExecutionEnvironment.canUseDOM) {
  document.addEventListener('click', (e) => {
    const img = e.target instanceof Element ? e.target.closest('.navbar__logo img') : null
    if (!img) return
    img.classList.remove('goat-flip')
    void img.offsetWidth // restart the animation if it's clicked again mid-flip
    img.classList.add('goat-flip')
  })
  document.addEventListener('animationend', (e) => {
    if (e.target instanceof Element && e.animationName.includes('goat-flip')) e.target.classList.remove('goat-flip')
  })
}

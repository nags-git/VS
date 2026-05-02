/* Marks the current top-nav link as the active page. */

export function markActiveNav(currentPage) {
  const links = document.querySelectorAll(".vs-nav__link");
  links.forEach((a) => {
    if (a.dataset.page === currentPage) {
      a.setAttribute("aria-current", "page");
    } else {
      a.removeAttribute("aria-current");
    }
  });
}

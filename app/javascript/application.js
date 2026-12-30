import "@hotwired/turbo-rails"
import "jquery"        // must come before Fomantic
import "fomantic-ui"
import "controllers"

document.addEventListener("turbo:load", () => {
  window.jQuery(".ui.dropdown").dropdown()
})
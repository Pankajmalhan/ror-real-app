import "@hotwired/turbo-rails"
import "jquery"        // must come before Fomantic
import "fomantic-ui"
import "controllers"

const initDropdowns = () => window.jQuery(".ui.dropdown").dropdown()

document.addEventListener("turbo:load", initDropdowns)
// A failed form submission re-renders the page without firing turbo:load
document.addEventListener("turbo:render", initDropdowns)

// Delegated, so it also covers flash messages added by later renders
window.jQuery(document).on("click", ".message .close", function () {
  window.jQuery(this).closest(".message").transition("fade")
})

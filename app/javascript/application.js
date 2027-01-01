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

const scrollBottom = () => {
  const messages = document.getElementById("messages")
  if (messages) messages.scrollTop = messages.scrollHeight
}
window.scrollBottom = scrollBottom // also used by the chatroom channel

document.addEventListener("turbo:load", scrollBottom)
document.addEventListener("turbo:render", scrollBottom)

// Enter already submits the message form, so only clear the input once it is sent
document.addEventListener("turbo:submit-end", (event) => {
  if (event.target.matches("form.reply") && event.detail.success) event.target.reset()
})

import "channels"

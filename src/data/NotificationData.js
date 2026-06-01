import staricon from "@/assets/images/star1.svg"
import sendicon from "@/assets/images/send.svg"
export const NotificationData = {
  "title": "Welcome back",
  "buttons": [
    { "class": "btn-magic",    "img": staricon, "label": "Get magic link via email" },
    { "class": "btn-telegram", "img": sendicon,  "label": "Sign in with Telegram" }
  ],
  "divider": "or",
  "form": {
    "fields": [
      { "type": "email",    "placeholder": "Email" },
      { "type": "password", "placeholder": "Password" }
    ],
    "submit": "Sign in with email"
  },
  "forgotPassword": {
    "href": "#",
    "label": "Forgot your password?"
  }
}
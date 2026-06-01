import logo from "@/assets/images/logo.svg"
import homeicon from "@/assets/images/home.svg"
import bellicon from "@/assets/images/bell.svg"
import mailicon from "@/assets/images/mail.svg"
import newsicon from "@/assets/images/newspaper.svg"
import verifiedicon from "@/assets/images/verified.svg"
import videoicon from "@/assets/images/video.svg"
import searchicon from "@/assets/images/search.svg"
import moreicon from "@/assets/images/more.svg"
import keyicon from "@/assets/images/key.svg"

export const MenuData = {
  "logo": {
    "href": "/",
    "img": logo
  },
  "nav": [
    { "href": "/", "img": homeicon, "alt": "Home" },
    { "href": "/notification", "img": bellicon, "alt": "Bell" },
    { "href": "/mail", "img": mailicon, "alt": "Mail" },
    { "href": "/newest", "img": newsicon, "alt": "News" },
    { "href": "/upgrade", "img": verifiedicon, "alt": "Verified" },
    { "href": "#", "img": videoicon, "alt": "Video" },
    { "href": "/search", "img": searchicon, "alt": "Search" },
    { "href": "#", "img": moreicon, "alt": "More" }
  ],
  "join": {
    "href": "/join",
    "label": "Join"
  },
  "key": {
    "href": "/key",
    "img": keyicon
  },
  "mobile_nav": [
    { "href": "/", "img": homeicon, "alt": "Home" },
    { "href": "/search", "img": searchicon, "alt": "Search" },
    { "href": "/notification", "img": mailicon, "alt": "Mail" },
    { "href": "/notification", "img": bellicon, "alt": "Notifications" },
    { "href": "#", "img": moreicon, "alt": "More" }
  ]
}
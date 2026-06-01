import emoi5 from "@/assets/images/emoi5.svg"
import an1 from "@/assets/images/an1.webp"
import an3 from "@/assets/images/an3.webp"
import avatar1 from "@/assets/images/avatar1.svg"
import avatar from "@/assets/images/avatar.svg"
import emo4 from "@/assets/images/emo4.svg"
import logo1 from "@/assets/images/logo1.svg"
import p1 from "@/assets/images/p1.webp"
import p2 from "@/assets/images/p2.png"
import p3 from "@/assets/images/p3.jpg"
import u1 from "@/assets/images/u1.webp"
import u2 from "@/assets/images/u2.webp"
import u3 from "@/assets/images/u3.webp"
import u4 from "@/assets/images/u4.webp"
import u5 from "@/assets/images/u5.webp"
import u6 from "@/assets/images/u6.webp"
import u7 from "@/assets/images/u7.webp"
import u9 from "@/assets/images/u9.webp"
import u10 from "@/assets/images/u10.webp"
import u13 from "@/assets/images/u13.webp"
import u14 from "@/assets/images/u14.webp"
import u15 from "@/assets/images/u15.webp"
import u16 from "@/assets/images/u16.webp"
import st1 from "@/assets/images/st1.webp"
import st2 from "@/assets/images/st2.webp"
import st3 from "@/assets/images/st3.webp"
import st4 from "@/assets/images/st4.webp"
import st5 from "@/assets/images/st5.webp"
import st6 from "@/assets/images/st6.webp"
import st7 from "@/assets/images/st7.webp"
import st8 from "@/assets/images/st8.webp"
import st9 from "@/assets/images/st9.webp"
import st10 from "@/assets/images/st10.webp"
import pop1 from "@/assets/images/pop1.webp"
import pj1 from "@/assets/images/pj-1.webp"
import s5 from "@/assets/images/s5.webp"
import n1 from "@/assets/images/n1.webp"

export const NewsData = {
  tabs: [
    { label: "Newest", target: "all" },
    { label: "Unanswered", target: "unanswered" },
    { label: "Popular", target: "popular" }
  ],

  posts: [
    {
      category: "popular",
      profile: emoi5,
      name: "Swizec Teller",
      handle: "LeCoupa",
      pro: true,
      popupprofiles: [
        { img: emoi5, name: "Brand.dev", tag: "#jobboardsearch", desc: "A meta directory of the best job boards." }
      ],
      badge: "red",
      title: "Looking to add value to your startup",
      text: "Almost two weeks have passed since I've released 1.1.0 version. I was planning to start building the paid version of the app but I've been lacking motivation. So, it's time to stop procrastinating. Currently the app is free to use. But this milestone is about developing",
      popup: { img: pj1, name: "Brand.dev", tag: "#jobboardsearch", desc: "A meta directory of the best job boards." },
      replies: [{ img: n1 }],
      replycount: "4 replies",
      replyTooltip: { img: n1, name: "Pero Ma", handle: "petar", pro: true }
    },

    {
      category: "unanswered",
      profile: an1,
      name: "Toch Kilin",
      handle: "LeCoupa",
      pro: true,
      popupprofiles: [
        { img: an1, name: "Brand.dev", tag: "#jobboardsearch", desc: "A meta directory of the best job boards." }
      ],
      badge: "red",
      title: "Looking to add value to your startup",
      text: "Almost two weeks have passed since I've released 1.1.0 version. I was planning to start building the paid version of the app but I've been lacking motivation. So, it's time to stop procrastinating. Currently the app is free to use. But this milestone is about developing1",
      popup: { img: pop1, name: "Brand.dev1", tag: "#jobboardsearch", desc: "A meta directory of the best job boards." },
      replies: [{ img: u5 }],
      replycount: "8 replies",
      replyTooltip: { img: u5, name: "Pero Ma", handle: "petar", pro: true }
    },

    {
      category: "unanswered",
      profile: u10,
      name: "Yon Rachit",
      handle: "LeCoupa",
      pro: true,
      popupprofiles: [
        { img: u10, name: "Brand.dev", tag: "#jobboardsearch", desc: "A meta directory of the best job boards." },
        { img: pop1, name: "Brand.dev", tag: "#jobboardsearch", desc: "A meta directory of the best job boards." }
      ],
      badge: "green",
      title: "Looking to add value to your startup or project!",
      text: "Almost two weeks have passed since I've released 1.1.0 version. I was planning to start building the paid version of the app but I've been lacking motivation. So, it's time to stop procrastinating. Currently the app is free to use. But this milestone is about developing",
      popup: { img: pop1, name: "Brand.dev", tag: "#jobboardsearch", desc: "A meta directory of the best job boards." },
      replies: [],
      replycount: null
    },
    {
      category: "unanswered",
      profile: u10,
      name: "Yon Rachit",
      handle: "LeCoupa",
      pro: true,
      popupprofiles: [
        { img: u10, name: "Brand.dev", tag: "#jobboardsearch", desc: "A meta directory of the best job boards." },
        { img: pop1, name: "Brand.dev", tag: "#jobboardsearch", desc: "A meta directory of the best job boards." }
      ],
      badge: "green",
      title: "Looking to add value to your startup or project!",
      text: "Almost two weeks have passed since I've released 1.1.0 version. I was planning to start building the paid version of the app but I've been lacking motivation. So, it's time to stop procrastinating. Currently the app is free to use. But this milestone is about developing",
      popup: { img: pop1, name: "Brand.dev", tag: "#jobboardsearch", desc: "A meta directory of the best job boards." },
      replies: [],
      replycount: null
    },

    {
      category: "unanswered",
      profile: an3,
      name: "Swizec Teller",
      handle: "LeCoupa",
      pro: true,
      popupprofiles: [
        { img: pop1, name: "Brand.dev", tag: "#jobboardsearch", desc: "A meta directory of the best job boards." },
        { img: st10, name: "Brand.dev", tag: "#jobboardsearch", desc: "A meta directory of the best job boards." }
      ],
      badge: "red",
      title: "Just launched firenation.tech",
      text: "Almost two weeks have passed...",
      popup: { img: s5, name: "Brand.dev", tag: "#jobboardsearch", desc: "A meta directory of the best job boards." },
      replies: [],
      replycount: null
    },

    {
      category: "popular",
      profile: avatar1,
      name: "Gsmire Watters",
      handle: "LeCoupa",
      pro: true,
      popupprofiles: [{ img: pop1, name: "Brand.dev", tag: "#jobboardsearch", desc: "A meta directory of the best job boards." }],
      badge: "green",
      title: "Release paid version",
      text: "Almost two weeks have passed...",
      popup: null,
      replies: [{ img: st1 }, { img: n1 }],
      replycount: "2 replies"
    },

    {
      category: "popular",
      profile: avatar,
      name: "Swizec Teller",
      handle: "LeCoupa",
      pro: true,
      popupprofiles: [{ img: pop1, name: "Brand.dev", tag: "#jobboardsearch", desc: "A meta directory of the best job boards." }],
      badge: "green",
      title: "Release paid version",
      text: "Almost two weeks have passed since I've released 1.1.0 version. I was planning to start building the paid version of the app but I've been lacking motivation. So, it's time to stop procrastinating. Currently the app is free to use. But this milestone is about developing",
      popup: { img: pop1, name: "Brand.dev", tag: "#jobboardsearch", desc: "A meta directory of the best job boards." },
      replies: [{ img: n1 }, { img: st3 }],
      replycount: "2 replies"
    },

    {
      category: "popular",
      profile: emo4,
      name: "Swizec Teller",
      handle: "LeCoupa",
      pro: true,
      popupprofiles: [
        { img: pop1, name: "Brand.dev", tag: "#jobboardsearch", desc: "A meta directory of the best job boards." },
        { img: pop1, name: "Brand.dev", tag: "#jobboardsearch", desc: "A meta directory of the best job boards." }
      ],
      badge: "green",
      title: "Release paid version",
      text: "Almost two weeks have passed since I've released 1.1.0 version. I was planning to start building the paid version of the app but I've been lacking motivation. So, it's time to stop procrastinating. Currently the app is free to use. But this milestone is about developing",
      popup: { img: pop1, name: "Brand.dev", tag: "#jobboardsearch", desc: "A meta directory of the best job boards." },
      replies: [{ img: st8 }, { img: n1 }],
      replycount: "2 replies"
    },

    {
      category: "all",
      profile: logo1,
      name: "Swizec Teller",
      handle: "LeCoupa",
      pro: true,
      popupprofiles: [
        { img: pop1, name: "Brand.dev", tag: "#jobboardsearch", desc: "A meta directory of the best job boards." }
      ],
      badge: "green",
      title: "Release paid version",
      text: "Almost two weeks have passed since I've released 1.1.0 version. I was planning to start building the paid version of the app but I've been lacking motivation. So, it's time to stop procrastinating. Currently the app is free to use. But this milestone is about developing",
      popup: { img: pop1, name: "Brand.dev", tag: "#jobboardsearch", desc: "A meta directory of the best job boards." },
      replies: [{ img: n1 }, { img: p3 }],
      replycount: "2 replies"
    }
  ]
}
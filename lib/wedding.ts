import { DEFAULT_ORDER } from "./sections";
import type { CustomFont, FontRole, Sizes } from "./theme";
// ─────────────────────────────────────────────────────────────
//  ALL INVITATION CONTENT LIVES HERE — edit this file per client.
// ─────────────────────────────────────────────────────────────

export const defaultWedding = {
  // The site shows the groom first: "Adolfo & Justine"
  groom: "Adolfo",
  bride: "Justine",
  groomFull: "Adolfo", // TODO: full names for the invitation card
  brideFull: "Justine",
  monogram: ["A", "J"] as [string, string],
  monogramImage: "/monogram/monogram-web.png", // transparent PNG mask (made from monogram.png), painted gold in CSS
  coupleNameImage: "/monogram/couplename-web.png", // "Adolfo and Justine" calligraphy mask (made from couplename.png), painted gold
  sealImage: "/monogram/seal.webp", // wax seal on the envelope (made from seal.png)
  hashtag: "#AdolfoAndJustine", // TODO: confirm the couple's hashtag

  // ISO date with Philippine timezone offset (+08:00) — ceremony start
  dateISO: "2026-12-16T15:00:00+08:00",
  dateLabel: "December 16, 2026",

  meta: {
    title: "Adolfo & Justine · December 16, 2026 · Wedding Invitation",
    description: "Together with their families, Adolfo & Justine invite you to celebrate their wedding on Wednesday, December 16, 2026 at 3:00 PM, Casa Terrazola, Silang, Cavite. Open the invitation for the details and kindly RSVP.",
    // link preview shown in Messenger, Viber, WhatsApp, iMessage… (1200×630, ~60 KB) — made from public/og/newLinkPreview.png
    image: "/og/link-preview-v3.jpg",
  },

  // Background music. TikTok links can't be played directly — save the song as an mp3
  // in /public/music and set e.g. "/music/song.mp3". Source: https://vt.tiktok.com/ZSpDoaxwU/
  music: "/audio/7%20Hills%20Worship%20-%20Found%20A%20Love%20(Lyrics).mp3", // "Found A Love" — 7 Hills Worship; loops after the envelope opens

  ceremony: {
    label: "Ceremony",
    note: "", // optional line under the address (filled in automatically when ceremony and reception share a venue)
    name: "Casa Terrazola",
    address: "Silang, Cavite, Philippines",
    time: "3:00 PM",
    image: "ceremony",
    // ceremony and reception share a venue → the site shows them as one "Ceremony & Reception" card with these photos
    images: ["/images/details/newimageforceremonyandreception.webp", "/images/details/venue-1.webp", "/images/details/venue-2.webp"] as string[],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Casa+Terrazola+Silang+Cavite",
  },
  reception: {
    label: "Reception",
    note: "",
    name: "Casa Terrazola",
    address: "Silang, Cavite, Philippines",
    time: "Immediately follows the ceremony",
    image: "reception",
    images: [] as string[],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Casa+Terrazola+Silang+Cavite",
  },

  // Save the Date film (YouTube), shown right after the calendar. Paste any YouTube link in the dashboard.
  // thumbnail: picture shown before playing (empty = YouTube's own thumbnail)
  video: {
    url: "https://youtu.be/nH8F-T9XVC4?si=H54xaErzBrUi-nN7",
    thumbnail: "/images/landscape/coupless%20(12).webp",
    eyebrow: "A little film for you",
    title: "Save the Date",
  },

  // Love story timeline (after the video). Each chapter: when, title, text and a photo. Edit in the dashboard.
  loveStory: {
    eyebrow: "How it all began",
    title: "Our Love Story",
    intro: "Every love story is beautiful, but ours is our favorite. Here are a few of the chapters that led us to forever.",
    chapters: [
      { when: "Once upon a time", title: "The Day We Met", image: "/images/portrait/coupless%20(62).webp",
        text: "It began on an ordinary day that turned out to be anything but. A simple hello, a shared laugh, and a conversation that neither of us wanted to end." },
      { when: "Not long after", title: "Our First Date", image: "/images/portrait/coupless%20(11).webp",
        text: "Nervous smiles, good food and hours that felt like minutes. By the end of the night we both knew this was the start of something special." },
      { when: "Through the years", title: "Growing Together", image: "/images/portrait/coupless%20(21).webp",
        text: "Adventures and quiet days, challenges and celebrations — through every season we learned that home is wherever we are together." },
      { when: "One unforgettable day", title: "The Question", image: "/images/portrait/coupless%20(2).webp",
        text: "With a full heart and a little trembling, one question was asked — and the answer was the easiest “yes” ever spoken." },
      { when: "December 16, 2026", title: "Forever Begins", image: "/images/portrait/coupless%20(70).webp",
        text: "Now we begin our greatest chapter yet, and we would love for you to be there as we say “I do.”" },
    ] as StoryChapter[],
  },

  // Order of the day (edit times in the dashboard)
  schedule: [
    { time: "3:00 PM", label: "Guest Arrival & Registration", note: "Please register upon arrival and make yourselves comfortable." },
    { time: "3:30 PM", label: "Entourage Line-Up", note: "Members of the wedding entourage are requested to gather and prepare for the processional." },
    { time: "3:45 PM", label: "Wedding Processional", note: "The grand entrance of the wedding entourage, followed by the groom and bride." },
    { time: "4:00 PM", label: "Ceremony Proper", note: "Join us as we exchange our vows and begin our forever, surrounded by the love and blessings of our cherished family and friends." },
    { time: "5:30 PM", label: "Cocktail Hour", note: "Enjoy light snacks and delightful treats from our grazing table while exploring the activities we've prepared for you!" },
    { time: "6:30 PM", label: "Wedding Reception", note: "Let the celebration begin! Join us for an evening filled with love, laughter, good food, and unforgettable memories." },
  ] as { time: string; label: string; note?: string }[],

  // "Little Moments, Lasting Memories": activities for guests while waiting for the reception (under the Order of the Day; no items = hidden)
  activities: {
    title: "Little Moments, Lasting Memories",
    intro: "While waiting for the reception, we'd love for you to take part in these little activities we've prepared especially for you!",
    items: [
      { title: "Love on Record", text: "Pick up the phone and leave us a sweet video message in the audio-video guestbook. We'd love to hear your wishes and advice!" },
      { title: "Leave Your Mark", text: "Leave your personal touch by writing \"I LOVE YOU\" on our canvas. Let's create a keepsake filled with love!" },
      { title: "Words We Will Keep", text: "Share a heartfelt message for us and complete the questions on your card. We'd love to read your thoughts!" },
      { title: "Snap & Keep", text: "Strike a pose when our roving photoman comes around! Get your very own Polaroid-style photo souvenir." },
      { title: "The Portrait Corner", text: "Have your professional portrait taken! Kindly wait for your assigned schedule before heading to the on-site studio." },
    ] as { title: string; text: string }[],
  },

  // Where to Stay: recommended hotels for out-of-town guests (the section hides itself when the list is empty)
  accommodation: {
    eyebrow: "For Our Out-of-Town Guests",
    title: "Where to Stay",
    intro:
      "Travelling from afar to celebrate with us? We are so grateful, and we want you to rest well. Casa Terrazola is just a short drive from Tagaytay, so here are a few places we love and would happily recommend.",
    note: "Rooms in Tagaytay fill up quickly in December, so we suggest booking early. If you need any help planning your stay, don’t hesitate to reach out to us.",
    hotels: [
      {
        name: "Taal Vista Hotel",
        address: "Tagaytay City, Cavite",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Taal+Vista+Hotel+Tagaytay",
        note: "A classic Tagaytay landmark with sweeping views of Taal Volcano. Perfect if you want to wake up to the cool breeze and a beautiful view.",
        images: [],
        hidden: false,
      },
      {
        name: "Anya Resort Tagaytay",
        address: "Tagaytay City, Cavite",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Anya+Resort+Tagaytay",
        note: "A quiet, elegant boutique resort, our pick if you'd like to make a little getaway out of the weekend.",
        images: [],
        hidden: false,
      },
      {
        name: "Escala Tagaytay",
        address: "Tagaytay City, Cavite",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Escala+Tagaytay",
        note: "A cozy, stylish stay with lovely views of Taal Lake. Great for couples and small groups of friends.",
        images: [],
        hidden: false,
      },
      {
        name: "Nurture Wellness Village",
        address: "Tagaytay City, Cavite",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Nurture+Wellness+Village+Tagaytay",
        note: "A peaceful garden retreat with a spa. Ideal for slowing down and recharging after a day of celebrating with us.",
        images: [],
        hidden: false,
      },
    ] as Hotel[],
    // "While you're here": places the couple recommends around Silang and Tagaytay (empty = hidden)
    placesTitle: "While You’re Here",
    placesIntro: "Staying a little longer? Here are a few of our favorite spots nearby, from sweeping views to warm bowls of bulalo.",
    places: [
      { name: "Sky Ranch Tagaytay", area: "Tagaytay City", kind: "Family fun", note: "Ride the giant Sky Eye for a view of Taal Lake, especially lovely at sunset.", mapUrl: "https://www.google.com/maps/search/?api=1&query=Sky+Ranch+Tagaytay" },
      { name: "Picnic Grove", area: "Tagaytay City", kind: "Nature", note: "Rolling lawns and fresh air. Bring a blanket and enjoy the ridge.", mapUrl: "https://www.google.com/maps/search/?api=1&query=Picnic+Grove+Tagaytay" },
      { name: "Mahogany Market", area: "Tagaytay City", kind: "Food", note: "Where the locals go for a steaming bowl of bulalo on a cool Tagaytay day.", mapUrl: "https://www.google.com/maps/search/?api=1&query=Mahogany+Market+Tagaytay" },
      { name: "Pink Sisters’ Adoration Chapel", area: "Tagaytay City", kind: "Faith", note: "A calm, prayerful chapel and a favorite stop for a quiet moment of thanks.", mapUrl: "https://www.google.com/maps/search/?api=1&query=Pink+Sisters+Adoration+Chapel+Tagaytay" },
      { name: "Sonya’s Garden", area: "Alfonso, Cavite", kind: "Food & gardens", note: "Garden-fresh salads, pasta and bread in a charming cottage garden.", mapUrl: "https://www.google.com/maps/search/?api=1&query=Sonyas+Garden+Alfonso+Cavite" },
      { name: "Bag of Beans", area: "Tagaytay City", kind: "Café", note: "Coffee, warm pies and a cozy garden. A perfect breakfast before heading home.", mapUrl: "https://www.google.com/maps/search/?api=1&query=Bag+of+Beans+Tagaytay" },
    ] as Place[],
  },

  motif: [
    { name: "Blush Pink", hex: "#E89AAA" },
    { name: "Pastel Pink", hex: "#FBB9CB" },
    { name: "Dusty Pink / Old Rose", hex: "#C76F7F" },
  ],

  dressCode: {
    subtitle: "For our guests", // under the title; "" = none
    guideImage: "/images/details/guestAttire.webp", // attire illustration under the banner; "" = none
    showGuide: true,
    kind: "Formal", // heading above the color circles; "" = none
    showMotif: true, // the color circles
    intro: "We request our guests to observe the suggested dress code and wear the colors from our chosen palette.", // "" = none
    showGroups: true, // the dropdowns below
    groups: [
      {
        title: "Guests",
        gentlemen: "Long-sleeved shirts in blush pink, pastel pink, or old rose, paired with light-colored pants",
        ladies: "Floor-length or long dresses in blush pink, pastel pink, or dusty pink",
        colors: ["#E89AAA", "#FBB9CB", "#C76F7F"],
        note: "Please do not wear white.",
        image: "",
        hidden: false,
      },
    ] as DressGroup[],
  },

  // Personal letter shown when the link has ?to=<slug> (slug = full name, lowercased, dashes).
  // See /invites for every guest's personal link. The Entourage section is built from the invites
  // (role → group) and shows only Approved people.
  letter: {
    lines: [
      "Yes, you read that right!",
      "As we count down the days to saying “I do,” we keep thinking about the people who have loved us, guided us and cheered us on — the ones we want closest to us when that moment comes.",
      "You are one of them.",
    ],
    // a short paragraph for each kind of role, shown just before the question ({nickname} works here too)
    notes: {
      sponsors: "Our day would not be complete without you walking down the aisle with us.",
      honor: "You have been there through every chapter of our story. There is no one we would rather have standing right beside us when we say “I do.”",
      squad: "You have filled our lives with laughter, support and so many memories. Our day would not be complete without you walking down the aisle with us.",
      little: "We have a very special job for you on our wedding day, and we can’t wait to see you walk down the aisle!",
      special: "You hold a special place in our hearts, and we would be honored to have you play a part in our ceremony.",
    },
    signoff: "With love,",
    // message the dashboard pre-fills when you share someone's link. {nickname} {name} {role} {couple} {link}
    shareMessage:
      "Hi {nickname}! 💌\n\n{couple} have a special question for you. Open your personal invitation here:\n{link}",
  },
  // Roles you add in the dashboard (Personal Invites → Roles), each with its own heading in the Entourage.
  // label = heading on the site, ask = the "Will you be …?" text. e.g. { label: "Candle Sponsors", ask: "our candle sponsor" }
  customRoles: [] as CustomRole[],
  // the line under "The Entourage" heading: the two families' surnames
  entourageFamilies: "", // TODO: the two families' surnames, e.g. "Rizal – Bonifacio"
  // a short paragraph under the heading, before the names ("" = none)
  entourageIntro: "Every love story is made more beautiful by the people who stand beside us. We are blessed to have these wonderful individuals witness and celebrate our union.",
  // No names in the code: every invite (and so the whole Entourage) comes from the "Invites" tab
  // of the Google Sheet, loaded through the Apps Script web app (see lib/content.ts).
  invites: [] as Invite[],

  invitation:
    "We invite you to join us as we receive the blessing of God on our marriage and share the joy of this beautiful beginning of our life together. We hope you'll be there to make our day even more special.",

  rsvp: {
    opens: "", // first day to reply ("From December 10 to December 14"); "" = just "Kindly reply by <deadline>"
    deadline: "December 14, 2026",
    // "A note on guests"
    message:
      "We can’t wait to celebrate with you! Please note that we are unable to extend invitations beyond those listed due to limited seating. Thank you for understanding!",
    maxGuests: 2,
    // "input": guests type their own name. "search": guests find their name in the guest list below
    // (encoded in the dashboard) and confirm pax, phone number and message. The list never reaches the browser.
    mode: "input" as RsvpMode,
    guestList: [] as GuestEntry[],
    // wishes wall below the RSVP: guests' messages, newest first
    showWishes: true,
    hiddenWishes: [] as string[], // submittedAt of messages hidden from the dashboard
  },

  // Reception seating, set in the dashboard (RSVP Responses). Guests look themselves up at /table
  // (the QR code at the venue door). Keyed by the guest's name, slugified, so a re-sent RSVP keeps its table.
  seating: {
    tables: {} as Record<string, string>,
    note: "Our ushers will be happy to help you find your seat.",
  },

  // "Gentle Reminders": a row of small photos, then short titled notes. Add, edit and reorder them in the dashboard (Reminders).
  reminders: {
    title: "A Little Note Before the Big Day",
    intro: "Just a few things to make our celebration extra special.",
    photos: [
      "/images/gallery/IMG_5869.webp", "/images/gallery/IMG_5823.webp", "/images/gallery/IMG_6013.webp", "/images/gallery/IMG_6006.webp",
    ] as string[],
    items: [
      { title: "Arrival", text: "We kindly encourage you to arrive on time so you can settle in comfortably before the ceremony begins. We wouldn't want you to miss a moment of our special day!" },
      { title: "Dress Code", text: "We would appreciate it if you could follow our prescribed dress code as indicated in the invitation. Your cooperation will help make our celebration even more beautiful and memorable." },
      { title: "Unplugged Ceremony", text: "As we exchange our vows, we invite you to be fully present with us. Kindly keep your phones and cameras away during the ceremony. Let our official photographers capture the moments while you enjoy them with us." },
      { title: "Seating", text: "Kindly be guided by the seating arrangements upon arrival. We have reserved seats for you, and we would appreciate it if you could occupy your designated seats." },
      { title: "Stay for the Celebration", text: "We hope you can stay and celebrate with us through the reception! We have prepared a special time filled with food, laughter, and wonderful memories, and your presence will make it even more meaningful." },
    ] as { title: string; text: string }[],
  },

  thanks: {
    title: ["Thank You", "From the bottom of our hearts!"],
    // a blank line starts a new paragraph
    body:
      "Thank you for being part of our journey and for sharing in our happiness. We are truly grateful for your love and support, and we cannot wait to celebrate this special day with you!\n\nSee you at the wedding!",
    signoff: "With so much love and gratitude,",
  },

  gifts: {
    intro:
      "The joy of having you with us on our special day is already a gift beyond measure. But if you desire to bless us more, a monetary gift would be sincerely appreciated.\n\nThank you for your kindness and generosity!",
    accounts: [
      { bank: "BPI", accountName: "Adolfo Salazar", accountNumber: "8939173839", qr: "/QR/BPI.png" },
    ],
  },

  // Wedding playlist: a few favourite songs (YouTube links). Playing one pauses the background song; pausing or
  // stopping the playlist lets the background song carry on. The section hides itself until a valid link is added.
  playlist: {
    intro: "We've put together a playlist of the songs that will accompany our special day. Scan the QR code below and take a little listen before we celebrate together!",
    songs: [] as { title: string; artist: string; url: string }[],
  },

  // Snap & Share: page QR, share buttons and guest photo uploads (saved privately to a "Guest Photos" Drive folder).
  // albumUrl (optional): a shared album link (Google Photos / Drive) shown as "Open the shared album".
  // Snap & Share section. Each part can be switched off in the dashboard (Photos & Video → Snap & Share).
  snap: {
    eyebrow: "Snap & Share",
    title: "Capture the Moments",
    intro: "Every moment is worth remembering! Capture the little moments, the big smiles, and everything in between. Share your captured memories with us using our official wedding hashtag.",
    albumUrl: "",
    scan: false, // QR code of the invitation + "Save QR"
    share: false, // share buttons, copy link, hashtag (the hashtag moves to the upload part when this is off)
    uploads: true, // guests send their photos
    uploadQr: "/QR/scan-and-share.png", // optional image shown in the upload part (e.g. "/QR/scan-and-share.png")
  },

  // "Shared Moments": photos guests sent from Snap & Share, shown on the site (dashboard → Snap & Share).
  // The section appears on its own as soon as there is a guest photo to show (and stays away while there is none).
  moments: {
    enabled: true, // false = never on the site
    approval: false, // true = only photos marked "Show" appear; false = every upload appears unless marked "Hide"
    eyebrow: "From our guests",
    title: "Shared Moments",
    intro: "Our day through your eyes — thank you for every photo you sent us.",
    count: "{n} photos shared", // the little badge under the intro ({n} = number of photos; empty = hidden)
    byLabel: "Shared by", // above the guest's name on each print (empty = just the name)
    cta: "Share your photos", // button under the wall, to Snap & Share's upload (empty = no button)
  },

  // Page layout: order of the sections between the opening envelope and the footer, and which are switched off.
  layout: {
    order: [...DEFAULT_ORDER] as string[],
    hidden: [] as string[],
    // sections left out on personal invite links (?to=…). RSVP by default: their Yes/No on the letter is their reply.
    inviteHidden: ["rsvp"] as string[],
  },

  // Fonts & colours (dashboard → Fonts & Colors). Empty = the original design. See lib/theme.ts.
  theme: {
    fonts: { display: "", body: "", script: "" } as Partial<Record<FontRole, string>>,
    customFonts: [] as CustomFont[],
    colors: {} as Record<string, string>,
    sizes: {} as Sizes, // text sizes per part of the site, in % (Fonts & Colors → Text sizes)
  },

  // Opening screen (the envelope). Dashboard → Opening. Names, date, time and venue come from the other tabs.
  opening: {
    eyebrow: "With hearts full of love and gratitude",
    hint: "Tap the seal to open",
    invited: "You are invited",
    to: "to the wedding of",
    showTime: true,
    showVenue: true,
    // lower part of the card (seen while it is drawn out, and when it pops up on "View Invitation")
    cardNote: "Reception to follow",
    showReception: true,
    cardClosing: "We can't wait to celebrate with you",
    showHashtag: true,
    button: "View Invitation",
    countdown: true,
    countText: "to go", // "48 days to go"
    todayText: "Today is the day",
    // handwritten captions on the 12 collage prints (only the polaroids — 1, 3, 5, 7, 8, 10, 12 — show one)
    captions: ["first chapter", "", "you & me", "", "forever", "", "us, always", "", "", "♡", "", "12.16.26"] as string[],
    bouquet: "", // transparent image over an envelope corner; "" = none (see BOUQUETS in lib/opening.ts)
    bouquetSide: "left" as "left" | "right",
    dust: true, // floating golden specks
    colors: {} as Record<string, string>, // envelope / liner / seal colours, see lib/opening.ts ({} = original)
  },

  // Every photo on the site. Local defaults live in /public/images; dashboard uploads become /api/photo/<driveId>.
  // m = portrait crop for phones, d = landscape crop for desktop (either may be missing).
  photos: {
    slots: {
      hero: { m: "/images/gallery/IMG_5590.webp", d: "/images/gallery/IMG_5590.webp" },
      savedate: { m: "/images/gallery/IMG_5395.webp", d: "/images/gallery/IMG_5395.webp" },
      ceremony: { d: "/images/ceremony-d.webp" },
      reception: { d: "/images/reception-d.webp" },
      stay: { m: "/images/portrait/coupless%20(92).webp", d: "/images/landscape/coupless%20(14).webp" },
      dresscode: { m: "/images/gallery/IMG_5420.webp", d: "/images/gallery/IMG_5420.webp" },
      entourage: { m: "/images/entourage-m.webp", d: "/images/entourage-d.webp" },
      rsvp: { m: "/images/gallery/IMG_5528.webp", d: "/images/gallery/IMG_5528.webp" },
      thanks: { m: "/images/gallery/IMG_5576.webp", d: "/images/gallery/IMG_5576.webp" },
      // section banners: the photo at the top of the section, fading into the paper (components/SectionBanner.tsx)
      venues: { m: "/images/gallery/IMG_5802.webp", d: "/images/gallery/IMG_5802.webp" },
      schedule: { m: "/images/gallery/IMG_5622.webp", d: "/images/gallery/IMG_5622.webp" },
      activities: { m: "/images/gallery/IMG_5611.webp", d: "/images/gallery/IMG_5611.webp" },
      gifts: { m: "/images/gallery/IMG_5383.webp", d: "/images/gallery/IMG_5383.webp" },
      gallery: { m: "/images/gallery/IMG_5864.webp", d: "/images/gallery/IMG_5864.webp" },
      playlist: { m: "/images/gallery/IMG_5570.webp", d: "/images/gallery/IMG_5570.webp" },
      snap: { m: "/images/gallery/IMG_5890.webp", d: "/images/gallery/IMG_5890.webp" },
      card: { d: "/images/landscape/IMG_5795.webp" },
      // photos fanned out of the envelope, either side of the card (opening screen)
      envLeft: { m: "/images/gallery/IMG_5362.webp" },
      envRight: { m: "/images/gallery/IMG_5498.webp" },
      envCenter: { m: "/images/gallery/IMG_5802.webp" },
    } as Record<PhotoSlotKey, PhotoSlot>,
    // Save the Date top photo on phones: crossfades through these portrait photos (empty = use the slot above)
    savedateSlides: ["/images/gallery/IMG_5395.webp", "/images/gallery/IMG_5403.webp", "/images/gallery/IMG_5408.webp", "/images/gallery/IMG_5409.webp"] as string[],
    gallery: [
      "/images/g1-m.webp", "/images/g2-d.webp", "/images/g3-m.webp", "/images/g4-d.webp",
      "/images/g5-m.webp", "/images/g6-d.webp", "/images/g7-m.webp", "/images/g8-d.webp",
      "/images/g9-m.webp", "/images/g10-d.webp", "/images/g11-m.webp", "/images/g12-d.webp",
    ] as string[],
    // hero background slideshow (crossfades in a loop); phone = portrait, computer = landscape.
    // Photos used in Save the Date are skipped automatically (components/Hero.tsx).
    heroSlides: [
      { m: "/images/gallery/IMG_5590.webp", d: "/images/gallery/IMG_5590.webp" },
      { m: "/images/gallery/IMG_5475.webp", d: "/images/gallery/IMG_5475.webp" },
      { m: "/images/gallery/IMG_5485.webp", d: "/images/gallery/IMG_5485.webp" },
      { m: "/images/gallery/IMG_5496.webp", d: "/images/gallery/IMG_5496.webp" },
      { m: "/images/gallery/IMG_5506.webp", d: "/images/gallery/IMG_5506.webp" },
      { m: "/images/gallery/IMG_5529.webp", d: "/images/gallery/IMG_5529.webp" },
      { m: "/images/gallery/IMG_5556.webp", d: "/images/gallery/IMG_5556.webp" },
      { m: "/images/gallery/IMG_5606.webp", d: "/images/gallery/IMG_5606.webp" },
      { m: "/images/gallery/IMG_5620.webp", d: "/images/gallery/IMG_5620.webp" },
      { m: "/images/gallery/IMG_5628.webp", d: "/images/gallery/IMG_5628.webp" },
    ] as { m?: string; d?: string }[],
    // opening-screen collage: exactly 12 prints (positions are fixed in CSS .c1 … .c12)
    collage: Array.from({ length: 12 }, (_, i) => `/images/c${i + 1}.webp`) as string[],
  },
};

export type PhotoSlot = { m?: string; d?: string };
/** A recommended place to stay (Where to Stay section). */
export type Hotel = { name: string; address: string; mapUrl: string; note?: string; images: string[]; hidden?: boolean };
/** A nearby spot the couple recommends (Where to Stay → While You're Here). */
export type Place = { name: string; area?: string; kind?: string; note?: string; mapUrl?: string; hidden?: boolean };
/** One dropdown in the Dress Code section (Principal Sponsors, Guests, …). */
export type DressGroup = { title: string; gentlemen: string; ladies: string; colors: string[]; note?: string; image?: string; hidden?: boolean };
export type StoryChapter = { when: string; title: string; text: string; image: string; side?: "auto" | "left" | "right" };
/** Which side a chapter's photo sits on: alternating, unless the chapter sets it. */
export const photoSide = (c: StoryChapter, i: number): "left" | "right" =>
  c.side === "left" || c.side === "right" ? c.side : i % 2 ? "right" : "left";
export type RsvpMode = "input" | "search";
/** A name the couple encoded for the RSVP search, with the number of seats reserved for them. */
export type GuestEntry = { name: string; pax: number };
export type InviteStatus = "pending" | "approved" | "declined";
export type CustomRole = { label: string; ask: string };
export type Invite = { name: string; nickname: string; role: string; status?: InviteStatus; respondedAt?: string };
export const photoSlotInfo = {
  hero: "Hero (top of the page)",
  savedate: "Save the Date background",
  ceremony: "Ceremony venue",
  reception: "Reception venue",
  stay: "Where to Stay banner",
  dresscode: "Dress Code banner",
  entourage: "Entourage banner",
  rsvp: "RSVP background",
  thanks: "Thank You background",
  venues: "Ceremony and Reception banner",
  schedule: "Order of the Day banner",
  activities: "While You Wait (activities) banner",
  gifts: "Gifts banner",
  gallery: "Gallery banner",
  playlist: "Playlist banner",
  snap: "Snap & Share banner",
  card: "Invitation card (inside the envelope)",
  envLeft: "Envelope photo — left of the card",
  envRight: "Envelope photo — right of the card",
  envCenter: "Envelope photo — center, in front",
} as const;
export type PhotoSlotKey = keyof typeof photoSlotInfo;

export type Wedding = typeof defaultWedding;

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function findInvite(w: Wedding, slug: string | null) {
  if (!slug) return undefined;
  return w.invites.find((i) => slugify(i.name) === slugify(slug));
}

/** Content for the browser: the RSVP guest list stays on the server (guests search it through /api/rsvp). */
export const forClient = <T extends Wedding>(w: T): T => ({ ...w, rsvp: { ...w.rsvp, guestList: [] } });

// Saved content wins; objects merge key by key so fields added later still get their defaults.
export function mergeContent<T>(base: T, saved: unknown): T {
  if (Array.isArray(base)) return (Array.isArray(saved) ? saved : base) as T;
  if (base && typeof base === "object") {
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return base;
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(saved as Record<string, unknown>)) {
      out[k] = k in out ? mergeContent(out[k], v) : v;
    }
    return out as T;
  }
  return (saved === undefined || saved === null ? base : saved) as T;
}

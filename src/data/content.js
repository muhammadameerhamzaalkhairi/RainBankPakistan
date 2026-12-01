/*
  Rain Bank Pakistan — ALL site content lives here.

  HOW TO EDIT
  - Change any text below and the website updates.
  - Anything marked [ADD: ...] is a placeholder waiting for real information.
    Search this file for "[ADD" to find every one of them.
  - Numbers in `impact.stats`: set `value` to a real number (e.g. 120) to turn on the
    count-up animation. While it is null, the card shows the placeholder text instead.
  - Photos: put image files in /public/images/ and set `src: "/images/your-file.jpg"`.
  - Videos: set `youtubeId` to the ID from the YouTube link (the part after "v=").

  Icons are names from lucide-react (https://lucide.dev/icons).
*/

// ---------- Photos (free Pexels images, see README "Image credits") ----------
// These are REPRESENTATIVE images, not photos of the actual IIUI Kitchen Garden or team.
// To use your own: put the file in src/assets/images/ and change the import path below.
import imgGardenBefore from '../assets/images/garden-before.jpg'
import imgGardenAfter from '../assets/images/garden-after.jpg'
import imgRainGutter from '../assets/images/rain-gutter.jpg'
import imgWateringCan from '../assets/images/watering-can.jpg'
import imgWateringCrops from '../assets/images/watering-crops.jpg'
import imgClassroom from '../assets/images/campaign-classroom.jpg'
import imgPlanting from '../assets/images/campaign-planting.jpg'
import imgLeavesRain from '../assets/images/leaves-raindrops.jpg'
import imgGardenRain from '../assets/images/garden-rainy-day.jpg'
import imgRainPark from '../assets/images/rain-pond.jpg'
import imgHandsPlant from '../assets/images/hands-plant.jpg'

// Turn a section off (false) to hide it AND its navbar link until its content is ready.
export const sections = {
  campaigns: true,
  impact: true,
  media: true,
}

export const site = {
  name: "Rain Bank Pakistan",
  shortName: "Rain Bank",
  tagline: "Every Drop Counts. Every Action Matters.",
  parentOrg: "Ideas Lab",
  initiativeLine: "An initiative of Ideas Lab",
  coreMessage: "Rainwater is not waste; it is a valuable resource.",
  coreMessageBody:
    "By harvesting, storing, and utilizing it responsibly, we can conserve water, reduce pressure on existing water resources, and contribute to a more sustainable future.",
  nonDrinkingNote:
    "Harvested rainwater is used for non-drinking purposes only — cleaning, washing and gardening.",
}

export const nav = [
  { id: "about", label: "About" },
  { id: "vision", label: "Vision & Mission" },
  { id: "how-it-works", label: "How It Works" },
  { id: "practical-work", label: "Our Work" },
  { id: "campaigns", label: "Campaigns" },
  { id: "media", label: "Media" },
  { id: "future-goals", label: "Future Goals" },
  { id: "team", label: "Ideas Lab" },
  { id: "contact", label: "Get Involved" },
].filter((l) => sections[l.id] !== false) // hidden sections drop out of the menus too

export const hero = {
  headline: "Every Drop Counts. Every Action Matters.",
  subline:
    "Promoting rainwater harvesting, water conservation, and the sustainable use of rainwater across Pakistan.",
  primaryCta: { label: "Join the Movement", href: "#contact" },
  secondaryCta: { label: "Learn How It Works", href: "#how-it-works" },
}

export const about = {
  title: "About Rain Bank Pakistan",
  eyebrow: "Who we are",
  paragraphs: [
    "Rain Bank Pakistan is an initiative dedicated to promoting rainwater harvesting, water conservation, and the sustainable utilization of rainwater.",
    "Our main purpose is to encourage individuals, households, educational institutions, and communities to collect, store, and make effective use of rainwater instead of allowing this valuable resource to go to waste.",
  ],
  usesTitle: "How harvested rainwater is used",
  usesIntro: "The collected rainwater will be used for non-drinking purposes, including:",
  uses: [
    { label: "Household cleaning", icon: "House" },
    { label: "Washroom cleaning", icon: "Bath" },
    { label: "Kitchen cleaning", icon: "CookingPot" },
    { label: "Outdoor washing", icon: "SprayCan" },
    { label: "Gardening", icon: "Shovel" },
    { label: "Watering plants", icon: "Sprout" },
  ],
}

export const vision = {
  title: "Our Vision",
  text:
    "To create a water-conscious society where rainwater is recognized as a valuable resource and every household and institution is encouraged to adopt rainwater harvesting practices.",
}

export const mission = {
  title: "Our Mission",
  points: [
    { text: "Promote rainwater harvesting at household and institutional levels.", icon: "Building2" },
    { text: "Encourage the proper collection and storage of rainwater.", icon: "Container" },
    { text: "Promote the use of harvested rainwater for cleaning and gardening.", icon: "Leaf" },
    { text: "Create public awareness through educational campaigns and community engagement.", icon: "Megaphone" },
    { text: "Mobilize communities to become active participants in water conservation.", icon: "Users" },
    { text: "Support sustainable development through responsible water management.", icon: "Recycle" },
  ],
}

// General, non-numeric educational steps for the interactive diagram
export const howItWorks = {
  title: "How Rainwater Harvesting Works",
  eyebrow: "From sky to garden",
  intro: "A simple system turns every rain shower into a useful supply of water for cleaning and gardening.",
  steps: [
    {
      id: "rain",
      label: "Rain",
      icon: "CloudRain",
      detail: "Rain falls on our homes, schools and buildings. Without harvesting, most of it simply runs off into drains and is lost.",
    },
    {
      id: "roof",
      label: "Roof",
      icon: "House",
      detail: "The roof acts as a catchment area. A clean roof surface collects rainwater and directs it towards the gutters.",
    },
    {
      id: "pipe",
      label: "Pipe & Filter",
      icon: "Filter",
      detail: "Gutters and pipes carry the water down. A simple mesh or filter keeps leaves, dust and debris out of the tank.",
    },
    {
      id: "tank",
      label: "Storage Tank",
      icon: "Container",
      detail: "The water is stored in a covered tank, protected from sunlight, insects and dirt until it is needed.",
    },
    {
      id: "use",
      label: "Use",
      icon: "Sprout",
      detail: "Stored rainwater is used for cleaning, outdoor washing, gardening and watering plants — never for drinking.",
    },
  ],
}

export const practicalWork = {
  title: "Our Practical Work",
  eyebrow: "Case study",
  location: "International Islamic University Islamabad (IIUI)",
  project: "Kitchen Garden",
  summary:
    "At the International Islamic University Islamabad (IIUI), Rain Bank Pakistan has demonstrated the practical use of harvested rainwater through the establishment of a Kitchen Garden. The stored rainwater was successfully utilized for gardening, demonstrating how rainwater can be converted into a useful resource.",
  story: [
    { label: "Collect", text: "Rainwater was harvested and collected on campus.", icon: "CloudRain" },
    { label: "Store", text: "The rainwater was stored for later use.", icon: "Container" },
    { label: "Grow", text: "The stored rainwater was used to water the Kitchen Garden.", icon: "Sprout" },
  ],
  // Representative images. Replace with real IIUI Kitchen Garden photos when available.
  images: [
    { src: imgGardenBefore, alt: "Gloved hands planting lettuce seedlings in freshly dug soil", caption: "Planting the beds (representative image)" },
    { src: imgGardenAfter, alt: "Healthy green and red lettuce growing in a wooden raised bed", caption: "A growing garden (representative image)" },
    { src: imgRainGutter, alt: "Rainwater pouring from a roof gutter", caption: "Rainwater from rooftops can be collected instead of wasted (representative image)" },
  ],
}

export const campaigns = {
  title: "Awareness Campaigns",
  eyebrow: "In the community",
  intro: "We create public awareness through educational campaigns and community engagement.",
  // Sample campaign cards for the presentation (status words, no invented dates).
  // Replace with real campaigns: title, date, place, text, image.
  items: [
    {
      title: "Kitchen Garden demonstration",
      date: "Completed",
      place: "IIUI, Islamabad",
      text: "Showing students and staff how stored rainwater can water a Kitchen Garden instead of going to waste.",
      image: imgWateringCrops,
      alt: "A watering can pouring water over vegetable plants",
      icon: "Sprout",
    },
    {
      title: "Rainwater awareness sessions",
      date: "Planned",
      place: "Schools and colleges, Islamabad",
      text: "Simple talks on why rainwater matters and how to use it for cleaning and gardening — never for drinking.",
      image: imgClassroom,
      alt: "Students working at their desks in a bright classroom",
      icon: "School",
    },
    {
      title: "Community outreach",
      date: "Upcoming",
      place: "Islamabad",
      text: "Working with households and communities to start rainwater harvesting at home.",
      image: imgPlanting,
      alt: "A group of volunteers planting a young tree together",
      icon: "Users",
    },
  ],
}

export const impact = {
  title: "Impact & Achievements",
  eyebrow: "Our progress",
  // value: null -> shows placeholder; value: number -> animated count-up
  // These numbers all come from the project facts (no invented statistics).
  // Add real figures later, e.g. litres harvested or people reached.
  stats: [
    { label: "Kitchen Garden watered with harvested rainwater at IIUI", value: 1, suffix: "", icon: "Sprout" },
    { label: "Everyday non-drinking uses for rainwater", value: 6, suffix: "", icon: "Droplets" },
    { label: "Mission goals guiding our work", value: 6, suffix: "", icon: "Megaphone" },
    { label: "Mentor and team members at Ideas Lab", value: 10, suffix: "", icon: "Users" },
  ],
  achievements: [
    "Demonstrated rainwater use for gardening through the Kitchen Garden at IIUI.",
    "Built a dedicated team of nine members under the mentorship of Prof. Dr. Noreen Saher.",
  ],
}

export const media = {
  title: "Documentaries & Media",
  eyebrow: "Watch & see",
  // Add documentaries here: { title, youtubeId, description }. While empty, the video row is hidden.
  videos: [],
  gallery: [
    { src: imgLeavesRain, alt: "Raindrops resting on a large green leaf" },
    { src: imgRainPark, alt: "Heavy rain falling on a park path, water running off the ground" },
    { src: imgRainGutter, alt: "Rainwater pouring from a roof gutter" },
    { src: imgWateringCan, alt: "A watering can sprinkling water over garden plants" },
    { src: imgGardenRain, alt: "A green garden shrub during a rain shower" },
    { src: imgHandsPlant, alt: "Several hands together holding a young potted plant" },
  ],
}

export const futureGoals = {
  title: "Future Goals",
  eyebrow: "Where we are heading",
  intro:
    "We aim to expand Rain Bank Pakistan beyond the university and promote rainwater harvesting across Islamabad.",
  steps: [
    { title: "Expand across Islamabad", text: "Take Rain Bank Pakistan beyond the university and promote rainwater harvesting across Islamabad.", icon: "MapPin" },
    { title: "Collaborate with institutions", text: "Collaborate with relevant institutions, including the Capital Development Authority (CDA).", icon: "Handshake" },
    { title: "Household & institutional harvesting", text: "Encourage household-level and institutional rainwater harvesting.", icon: "House" },
    { title: "Build public awareness", text: "Build public awareness so every household values rainwater as a resource.", icon: "Megaphone" },
  ],
}

export const ideasLab = {
  title: "Meet Ideas Lab",
  eyebrow: "The team behind Rain Bank",
  intro:
    "Ideas Lab is an organization dedicated to innovation, leadership, and meaningful initiatives for a sustainable future. As the organizational platform behind Rain Bank Pakistan, Ideas Lab brings together dedicated individuals working towards water conservation, community awareness, and positive environmental change.",
  mentor: { name: "Prof. Dr. Noreen Saher", role: "Mentor", photo: null },
  // Order and spelling exactly as provided. First two are shown as featured leadership.
  members: [
    { name: "Ayesha Saleem", role: "Managing Director", photo: null },
    { name: "Wajeeha Farhat", role: "Co-Managing Director", photo: null },
    { name: "Saba Shah", role: "Director Administration", photo: null },
    { name: "Aiza Afzaal", role: "Director Marketing", photo: null },
    { name: "Saliha Sabbih", role: "Director Coordination", photo: null },
    { name: "Rukha", role: "Director of Production", photo: null },
    { name: "Irsa Saman", role: "HR Director", photo: null },
    { name: "Suniya Iqbal", role: "Additional Director HR", photo: null },
    { name: "Hajra Malik", role: "Additional Director Marketing", photo: null },
  ],
}

export const contact = {
  title: "Get Involved",
  eyebrow: "Join the movement",
  intro:
    "Volunteer with us, bring rainwater harvesting to your home or institution, or collaborate on awareness campaigns.",
  ways: [
    { title: "Volunteer", text: "Help with campaigns and community engagement.", icon: "HeartHandshake" },
    { title: "Collaborate", text: "Partner with us as an institution or organization.", icon: "Handshake" },
    { title: "Start at home", text: "Begin harvesting rainwater for cleaning and gardening.", icon: "House" },
  ],
  // DEMO contact details for the presentation. Replace with real ones before going live,
  // then set `demo: false` so the email/phone become clickable links.
  demo: true,
  email: "info@rainbankpakistan.org",
  phone: "+92 51 1234567",
  address: "International Islamic University Islamabad, H-10, Islamabad, Pakistan",
  formInterests: ["Volunteer", "Collaborate", "Household harvesting", "Other"],
  // [ADD: form endpoint] The form only sends messages once this is set.
  // Free option: create a form at https://formspree.io and paste its URL here,
  // e.g. "https://formspree.io/f/abcdwxyz". While null, the form says it is not connected yet.
  formEndpoint: null,
  successMessage: "Thank you! Your message has been received. We will get back to you soon.",
  errorMessage: "Your message was not sent. Check your internet connection and try again.",
  notConnectedMessage: "This form is not connected yet, so your message was not sent. [ADD: form endpoint in content.js]",
  // Shown instead of the error while `demo: true` and no formEndpoint is set (honest: says nothing was sent)
  demoSuccessMessage: "Thank you for your interest! This is a demo of the website, so the message was not actually sent.",
  // href: null -> link is shown as a placeholder until filled.
  // (Brand logos are drawn as small inline SVGs — lucide no longer ships brand icons.)
  socials: [
    { name: "Facebook", href: null },
    { name: "Instagram", href: null },
    { name: "LinkedIn", href: null },
    { name: "YouTube", href: null },
  ],
}

export const footer = {
  copyright: `© ${new Date().getFullYear()} Rain Bank Pakistan. All rights reserved.`,
}

// Maps icon names used in content.js to lucide-react components.
// Add a new import + entry here if you use a new icon name in content.js.
import {
  Bath, Building2, CloudRain, Container, CookingPot, Droplets, Filter, Handshake,
  HeartHandshake, House, Leaf, MapPin, Megaphone, Recycle, School, Shovel, SprayCan,
  Sprout, Users,
} from 'lucide-react'

const icons = {
  Bath, Building2, CloudRain, Container, CookingPot, Droplets, Filter, Handshake,
  HeartHandshake, House, Leaf, MapPin, Megaphone, Recycle, School, Shovel, SprayCan,
  Sprout, Users,
}

export default function Icon({ name, ...props }) {
  const Cmp = icons[name] || Droplets
  return <Cmp aria-hidden="true" focusable="false" {...props} />
}

import DetailSlide from "../components/deck/DetailSlide"
import DetailImage from "../components/deck/DetailImage"
import RoleFilters from "../components/deck/controls/RoleFilters"
import { getSlide } from "../data/slides"

export default function Slide07Trend2Detail() {
  const slide = getSlide("07-trend-2-detail")
  return (
    <DetailSlide
      slide={slide}
      body={<RoleFilters roles={slide.roles ?? []} />}
      media={slide.image && <DetailImage image={slide.image} />}
    />
  )
}

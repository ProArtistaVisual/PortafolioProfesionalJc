import DetailSlide from "../components/deck/DetailSlide"
import BeforeAfter from "../components/deck/controls/BeforeAfter"
import { getSlide } from "../data/slides"

export default function Slide05Trend1Detail() {
  const slide = getSlide("05-trend-1-detail")
  return <DetailSlide slide={slide} media={slide.image && <BeforeAfter image={slide.image} before={slide.before} />} />
}

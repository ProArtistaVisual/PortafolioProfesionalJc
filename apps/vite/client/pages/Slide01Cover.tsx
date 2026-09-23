import CoverSlide from "../components/deck/CoverSlide"
import { getSlide } from "../data/slides"

export default function Slide01Cover() {
  return <CoverSlide slide={getSlide("01-cover")} />
}

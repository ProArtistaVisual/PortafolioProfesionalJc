import IndexSlide from "../components/deck/IndexSlide"
import { getSlide } from "../data/slides"

export default function Slide02Contents() {
  return <IndexSlide slide={getSlide("02-contents")} />
}

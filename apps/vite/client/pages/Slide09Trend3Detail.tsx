import { useState } from "react";
import DetailSlide from "../components/deck/DetailSlide";
import Retype from "../components/deck/Retype";
import Timeline from "../components/deck/controls/Timeline";
import { getSlide } from "../data/slides";

export default function Slide09Trend3Detail() {
  const slide = getSlide("09-trend-3-detail");
  const items = slide.timeline ?? [];
  const [month, setMonth] = useState(0);
  return (
    <DetailSlide
      slide={slide}
      headline={
      <>
          <Retype text={items[month]?.month ?? slide.headline[0]} />
          <span className="block" data-oid="9b68e7b6cc">{slide.headline[1]}</span>
        </>
      }
      media={<Timeline items={items} value={month} onChange={setMonth} />} />);


}
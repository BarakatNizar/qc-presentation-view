import type { ComponentType } from "react";
import { slideMeta } from "../data/presentation";
import Slide01Cover from "./Slide01Cover";
import Slide02Overview from "./Slide02Overview";
import Slide03Problem from "./Slide03Problem";
import Slide04Objectives from "./Slide04Objectives";
import Slide05ReferenceStudy from "./Slide05ReferenceStudy";
import Slide06Kanban from "./Slide06Kanban";
import Slide07Workflow from "./Slide07Workflow";
import Slide08UseCases from "./Slide08UseCases";
import Slide09Architecture from "./Slide09Architecture";
import Slide10Identity from "./Slide10Identity";
import Slide11Technology from "./Slide11Technology";
import Slide12Services from "./Slide12Services";
import Slide13Future from "./Slide13Future";
import Slide14Demo from "./Slide14Demo";
import Slide15Closing from "./Slide15Closing";

const components: ComponentType[] = [
  Slide01Cover,
  Slide02Overview,
  Slide03Problem,
  Slide04Objectives,
  Slide05ReferenceStudy,
  Slide06Kanban,
  Slide07Workflow,
  Slide08UseCases,
  Slide09Architecture,
  Slide10Identity,
  Slide11Technology,
  Slide12Services,
  Slide13Future,
  Slide14Demo,
  Slide15Closing,
];

export const slideDeck = slideMeta.map((meta, index) => ({
  ...meta,
  Component: components[index],
}));

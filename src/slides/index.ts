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
import Slide09ActivityUpload from "./Slide09ActivityUpload";
import Slide10ActivitySuggestions from "./Slide10ActivitySuggestions";
import Slide11ActivityTranslation from "./Slide11ActivityTranslation";
import Slide12ClassDiagram from "./Slide12ClassDiagram";
import Slide13Architecture from "./Slide13Architecture";
import Slide14Identity from "./Slide14Identity";
import Slide15Technology from "./Slide15Technology";
import Slide16Services from "./Slide16Services";
import Slide17Future from "./Slide17Future";
import Slide18Demo from "./Slide18Demo";
import Slide19Videos from "./Slide19Videos";
import Slide19Closing from "./Slide19Closing";
const components: ComponentType[] = [
  Slide01Cover,Slide02Overview,Slide03Problem,Slide04Objectives,Slide05ReferenceStudy,
  Slide06Kanban,Slide07Workflow,Slide08UseCases,Slide09ActivityUpload,Slide10ActivitySuggestions,
  Slide11ActivityTranslation,Slide12ClassDiagram,Slide13Architecture,Slide14Identity,
  Slide15Technology,Slide16Services,Slide17Future,Slide18Demo,Slide19Videos,Slide19Closing,
];
export const slideDeck = slideMeta.map((meta,index)=>({...meta,Component:components[index]}));

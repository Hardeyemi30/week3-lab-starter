import { Delivery } from "./common";

// TODO: Create a type for course ids, which should be strings

// TODO: Create an interface for courses
// The interface should include the following properties:
// an id (hint: use the CourseId type created above)
// a code (ex "CPRG 303")
// a title
// a description
// an optional number of credits (if missing, we will assume 3)
// an optional term number
// an optional delivery method (hint: use the Delivery type from common.ts)
// an optional array of pre-requisite course ids (hint: use the CourseId type created above)
// an optional note

// once all group members have completed their sections, add the following field:
// an optional array of program ids that this course is part of

export type CourseId = "000000" | "111111" | "222222" | "333333" | "444444";

export interface Course {
  id: CourseId;
  code: "CPRG101";
  title: "Intro to Computer Science";
  description: "This course works as an introduction for anyone interested in computers, it goes over fundamentals and should gives students enough understanding to jump off into programming";
  numOfCredits: 3;
  termNum: 0;
  deliveryMethod: Delivery;
  preReqs: [];
  note: "This is where a note would be.";
}

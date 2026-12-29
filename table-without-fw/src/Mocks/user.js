// import { faker } from "@faker-js/faker";
import faker from "faker";
// import { faker } from '@faker-js/faker/locale/de';

export const requestsNew = [...Array(100)].map((_, index) => ({
  // id: faker.datatype.uuid(),
  name: faker.name.findName(),
  age: faker.datatype.number(100)
}));

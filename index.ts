import * as random from "@pulumi/random";

const username0 = new random.RandomPet("username0", {});
const username1 = new random.RandomPet("username1", {});
const username2 = new random.RandomPet("username2", {});
const username3 = new random.RandomPet("username3", {});

export const name0 = username0.id;
export const name1 = username1.id;
export const name2 = username2.id;
export const name3 = username3.id

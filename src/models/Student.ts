import { Gender } from "./Gender";
import { Hobby } from "./Hobby";
import { Subject } from "./Subject";
import { Location } from "./Location";

export interface Student {

    firstName: string;

    lastName: string;

    email: string;

    gender: Gender;

    mobile: string;

    dateOfBirth: Date;

    subjects: Subject[];

    hobbies: Hobby[];

    picture: string;

    currentAddress: string;

    location: Location;

}
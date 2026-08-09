import { Student } from "../models/Student";
import { Gender } from "../models/Gender";
import { Hobby } from "../models/Hobby";
import { Subject } from "../models/Subject";
import { State } from "../models/State";
import { Location } from "../models/Location";

export class StudentBuilder {

    private student: Student;

    constructor() {

        this.student = {
            firstName: "David",
            lastName: "Nguyen",
            email: "david@gmail.com",
            gender: Gender.MALE,
            mobile: "0912345678",
            dateOfBirth: new Date(1993, 3, 19),

            subjects: [
                Subject.MATHS
            ],

            hobbies: [
                Hobby.SPORTS
            ],

            picture: "resources/images/avatar.png",

            currentAddress: "Ho Chi Minh City",

            location: {
                state: State.NCR,
                city: "Delhi"
            }
        };
    }

    /**
     * Create a builder with default valid data.
     */
    static default(): StudentBuilder {
        return new StudentBuilder();
    }

    withFirstName(firstName: string): StudentBuilder {
        this.student.firstName = firstName;
        return this;
    }

    withLastName(lastName: string): StudentBuilder {
        this.student.lastName = lastName;
        return this;
    }

    withEmail(email: string): StudentBuilder {
        this.student.email = email;
        return this;
    }

    withGender(gender: Gender): StudentBuilder {
        this.student.gender = gender;
        return this;
    }

    withMobile(mobile: string): StudentBuilder {
        this.student.mobile = mobile;
        return this;
    }

    withDateOfBirth(dateOfBirth: Date): StudentBuilder {
        this.student.dateOfBirth = dateOfBirth;
        return this;
    }

    withSubjects(subjects: Subject[]): StudentBuilder {
        this.student.subjects = [...subjects];
        return this;
    }

    withHobbies(hobbies: Hobby[]): StudentBuilder {
        this.student.hobbies = [...hobbies];
        return this;
    }

    withPicture(picture: string): StudentBuilder {
        this.student.picture = picture;
        return this;
    }

    withCurrentAddress(address: string): StudentBuilder {
        this.student.currentAddress = address;
        return this;
    }

    withLocation(location: Location): StudentBuilder {

        this.student.location = {
            ...location
        };

        return this;
    }

    /**
     * Return immutable Student object.
     */
    build(): Student {

        return {

            ...this.student,

            subjects: [...this.student.subjects],

            hobbies: [...this.student.hobbies],

            location: {
                ...this.student.location
            }

        };
    }

}
import { expect, Locator } from "@playwright/test";

import { BasePage } from "./BasePage";

import { Student } from "../models/Student";
import { Gender } from "../models/Gender";
import { Hobby } from "../models/Hobby";
import { Subject } from "../models/Subject";
import { State } from "../models/State";
import { Location } from "../models/Location";

export class PracticeFormPage extends BasePage {

    // ======================================================
    // URL
    // ======================================================

    private static readonly URL =
        "https://demoqa.com/automation-practice-form";

    // ======================================================
    // Static Locators
    // ======================================================

    private readonly firstNameInput = this.page.locator("#firstName");

    private readonly lastNameInput = this.page.locator("#lastName");

    private readonly emailInput = this.page.locator("#userEmail");

    private readonly mobileInput = this.page.locator("#userNumber");

    private readonly dateOfBirthInput = this.page.locator("#dateOfBirthInput");

    private readonly subjectInput = this.page.locator("#subjectsInput");

    private readonly pictureInput = this.page.locator("#uploadPicture");

    private readonly currentAddressInput =
        this.page.locator("#currentAddress");

    private readonly stateDropdown =
        this.page.locator("#state");

    private readonly cityDropdown =
        this.page.locator("#city");

    private readonly submitButton =
        this.page.getByRole("button", { name: "Submit" });

    private readonly submissionModal =
        this.page.locator(".modal-content");

    // ======================================================
    // Dynamic Locators
    // ======================================================

    private genderRadio = (gender: Gender) =>
        this.page.getByLabel(gender, { exact: true });

    private hobbyCheckbox = (hobby: Hobby) =>
        this.page.getByLabel(hobby);

    private option = (name: string): Locator =>
        this.page.getByRole("option", { name });

    // ======================================================
    // Navigation
    // ======================================================

    async goto(): Promise<void> {

        await super.goto(PracticeFormPage.URL);

    }

    // ======================================================
    // Business Actions
    // ======================================================

    async enterFirstName(firstName: string): Promise<void> {

        await this.firstNameInput.fill(firstName);

    }

    async enterLastName(lastName: string): Promise<void> {

        await this.lastNameInput.fill(lastName);

    }

    async enterEmail(email: string): Promise<void> {

        await this.emailInput.fill(email);

    }

    async selectGender(gender: Gender): Promise<void> {

        await this.genderRadio(gender).check();

    }

    async enterMobile(mobile: string): Promise<void> {

        await this.mobileInput.fill(mobile);

    }

    async enterDateOfBirth(date: string): Promise<void> {

        await this.dateOfBirthInput.fill(date);

    }

    async selectSubject(subject: Subject): Promise<void> {

        await this.subjectInput.fill(subject);

        await this.page.keyboard.press("Enter");

    }

    async selectHobby(hobby: Hobby): Promise<void> {

        await this.hobbyCheckbox(hobby).check();

    }

    async uploadPicture(path: string): Promise<void> {

        await this.pictureInput.setInputFiles(path);

    }

    async enterCurrentAddress(address: string): Promise<void> {

        await this.currentAddressInput.fill(address);

    }

    async selectLocation(location: Location): Promise<void> {

        await this.selectState(location.state);

        await this.selectCity(location.city);

    }

    async submit(): Promise<void> {

        await this.submitButton.click();

    }

    async fillStudentInformation(student: Student): Promise<void> {

        await this.enterFirstName(student.firstName);

        await this.enterLastName(student.lastName);

        await this.enterEmail(student.email);

        await this.selectGender(student.gender);

        await this.enterMobile(student.mobile);

        // TODO
        // await this.enterDateOfBirth(...);

        // TODO
        // await this.selectSubject(...);

        // TODO
        // await this.selectHobby(...);

        // TODO
        // await this.uploadPicture(...);

        await this.enterCurrentAddress(student.currentAddress);

        await this.selectLocation(student.location);

    }

    // ======================================================
    // Private Helpers
    // ======================================================

    private async selectState(state: State): Promise<void> {

        await this.stateDropdown.click();

        await this.option(state).click();

    }

    private async selectCity(city: string): Promise<void> {

        await this.cityDropdown.click();

        await this.option(city).click();

    }

    // ======================================================
    // Verification
    // ======================================================

    async verifySubmissionSuccessful(): Promise<void> {

        await expect(this.submissionModal).toBeVisible();

        await expect(
            this.page.getByText("Thanks for submitting the form")
        ).toBeVisible();

    }

    async verifyStudentInformation(student: Student): Promise<void> {

        await expect(
            this.page.getByText(`${student.firstName} ${student.lastName}`)
        ).toBeVisible();

        await expect(
            this.page.getByText(student.email)
        ).toBeVisible();

        await expect(
            this.page.getByText(student.gender)
        ).toBeVisible();

        await expect(
            this.page.getByText(student.mobile)
        ).toBeVisible();

    }

    async verifyMandatoryFieldValidation(): Promise<void> {

        await expect(this.firstNameInput).toHaveClass(/field-error/);

        await expect(this.lastNameInput).toHaveClass(/field-error/);

        await expect(this.mobileInput).toHaveClass(/field-error/);

    }

}
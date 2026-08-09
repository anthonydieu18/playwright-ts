import { test } from "@playwright/test";

import { PracticeFormPage } from "../../src/pages/PracticeFormPage";

import { StudentBuilder } from "../../src/builders/StudentBuilder";

test.describe("Practice Form", () => {

    // test("Should submit student registration successfully", async ({ page }) => {

    //     // Arrange

    //     const student = StudentBuilder
    //         .default()
    //         .build();

    //     const practiceForm = new PracticeFormPage(page);

    //     // Act

    //     await practiceForm.goto();

    //     await practiceForm.fillStudentInformation(student);

    //     await practiceForm.submit();

    //     // Assert

    //     await practiceForm.verifySubmissionSuccessful();

    //     await practiceForm.verifyStudentInformation(student);

    // });

    test("Should submit student registration successfully", async ({ page }) => {

        const student = StudentBuilder.default().build();
    
        const form = new PracticeFormPage(page);
    
        await form.goto();
    
        await form.enterFirstName(student.firstName);
    
        await form.enterLastName(student.lastName);
    
        await form.enterEmail(student.email);
    
        await form.selectGender(student.gender);
    
        await form.enterMobile(student.mobile);
    
        // TODO
        // await form.enterDateOfBirth(...);
    
        // TODO
        // await form.selectSubject(...);
    
        // TODO
        // await form.selectHobby(...);
    
        // TODO
        // await form.uploadPicture(...);
    
        await form.enterCurrentAddress(student.currentAddress);
    
        await form.selectLocation(student.location);
    
        await form.submit();
    
        await form.verifySubmissionSuccessful();
    
    });
});
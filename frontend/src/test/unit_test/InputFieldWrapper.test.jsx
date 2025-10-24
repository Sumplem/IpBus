import InputFieldWrapper from "@/components/mini_components/InputFieldWrapper";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

describe("InputFieldWrapper component", () => {
    it("should render label with required indicator", () => {
        // Arrange
        const labelText = "Test Label";

        // Act
        render(
            <InputFieldWrapper
                id="test"
                labelText={labelText}
                required={true}
            />
        );

        // Assert
        expect(screen.getByText(labelText)).toBeInTheDocument();
        expect(screen.getByText("*")).toBeInTheDocument();
    });

    it("should render children inside the wrapper", () => {
        // Arrange
        const childText = "Child Content";

        // Act
        render(
            <InputFieldWrapper id="test" labelText="Test">
                <p>{childText}</p>
            </InputFieldWrapper>
        );

        // Assert
        expect(screen.getByText(childText)).toBeInTheDocument();
    });
});

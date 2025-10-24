import LoadingAndErrorPageHandler from "@/components/mini_components/LoadingAndErrorPageHandler";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

describe("LoadingAndErrorPageHandler component", () => {
    it("should display loading icon when isLoading is true", () => {
        // Arrange
        const iconSize = 50;

        // Act
        render(
            <LoadingAndErrorPageHandler isLoading={true} iconSize={iconSize} />
        );

        // Assert
        expect(screen.getByTestId("loading-icon")).toBeInTheDocument(); // Updated test
    });

    it("should display error message when isError is true", () => {
        // Arrange
        const errorMessage = "Test Error";

        // Act
        render(
            <LoadingAndErrorPageHandler
                isError={true}
                errorMessage={errorMessage}
            />
        );

        // Assert
        expect(screen.getByText(errorMessage)).toBeInTheDocument();
    });

    it("should render children when neither isLoading nor isError is true", () => {
        // Arrange
        const childText = "Child Content";

        // Act
        render(
            <LoadingAndErrorPageHandler>
                <p>{childText}</p>
            </LoadingAndErrorPageHandler>
        );

        // Assert
        expect(screen.getByText(childText)).toBeInTheDocument();
    });
});

import RadioCheckBox from "@/components/mini_components/RadioCheckBox";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";

describe("RadioCheckBox component", () => {
    it("should render with the correct label", () => {
        // Arrange
        const label = "Test Label";

        // Act
        render(<RadioCheckBox id="test" label={label} />);

        // Assert
        expect(screen.getByText(label)).toBeInTheDocument();
    });

    it("should call onChange when clicked", () => {
        // Arrange
        const handleChange = vi.fn();

        // Act
        render(
            <RadioCheckBox id="test" label="Test" onChange={handleChange} />
        );
        fireEvent.click(screen.getByLabelText("Test"));

        // Assert
        expect(handleChange).toHaveBeenCalledWith(true);
    });
});

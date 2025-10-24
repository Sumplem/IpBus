import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Dropdown from "@/components/mini_components/Dropdown";

describe("Dropdown component", () => {
    it("hiển thị placeholder nếu chưa chọn", () => {
        render(
            <Dropdown placeholder="Chọn giá trị">
                <Dropdown.Button placeholder="Chọn giá trị" />
                <Dropdown.List>
                    <Dropdown.Item value="1" discribeValue="Giá trị 1">
                        Giá trị 1
                    </Dropdown.Item>
                </Dropdown.List>
            </Dropdown>
        );
        expect(screen.getByText("Chọn giá trị")).toBeInTheDocument();
    });

    it("mở dropdown khi click vào button", () => {
        render(
            <Dropdown placeholder="Chọn giá trị">
                <Dropdown.Button placeholder="Chọn giá trị" />
                <Dropdown.List>
                    <Dropdown.Item value="1" discribeValue="Giá trị 1">
                        Giá trị 1
                    </Dropdown.Item>
                </Dropdown.List>
            </Dropdown>
        );
        const button = screen.getByText("Chọn giá trị");
        fireEvent.click(button);
        expect(screen.getByText("Giá trị 1")).toBeVisible();
    });

    it("chọn item sẽ hiển thị đúng nội dung", () => {
        render(
            <Dropdown placeholder="Chọn giá trị">
                <Dropdown.Button placeholder="Chọn giá trị" />
                <Dropdown.List>
                    <Dropdown.Item value="1" discribeValue="Giá trị 1">
                        Giá trị 1
                    </Dropdown.Item>
                    <Dropdown.Item value="2" discribeValue="Giá trị 2">
                        Giá trị 2
                    </Dropdown.Item>
                </Dropdown.List>
            </Dropdown>
        );

        fireEvent.click(screen.getByText("Chọn giá trị"));
        fireEvent.click(screen.getByText("Giá trị 2"));

        expect(screen.getByTestId("dropdown-display")).toHaveTextContent(
            "Giá trị 2"
        );
    });

    it("gọi onValueChange khi chọn", () => {
        const onValueChange = vi.fn();
        render(
            <Dropdown onValueChange={onValueChange}>
                <Dropdown.Button placeholder="Chọn" />
                <Dropdown.List>
                    <Dropdown.Item value="abc" discribeValue="ABC">
                        ABC
                    </Dropdown.Item>
                </Dropdown.List>
            </Dropdown>
        );

        fireEvent.click(screen.getByText("Chọn"));
        fireEvent.click(screen.getByText("ABC"));

        expect(onValueChange).toHaveBeenCalledWith("abc");
    });
});

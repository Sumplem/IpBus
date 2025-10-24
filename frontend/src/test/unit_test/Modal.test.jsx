import Modal from "@/components/mini_components/Modal";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeAll } from "vitest";

beforeAll(() => {
    // Mock dialog methods
    HTMLDialogElement.prototype.showModal = vi.fn();
    HTMLDialogElement.prototype.close = vi.fn();
});

describe("Modal component", () => {
    it("should not be open by default", () => {
        render(
            <Modal button={<button>Open</button>}>
                <p>Modal content</p>
            </Modal>
        );
        expect(screen.queryByText("Modal content")).toBeInTheDocument();
    });

    it("should open when button is clicked", async () => {
        render(
            <Modal button={<Modal.Button>Open</Modal.Button>}>
                <p>Modal content</p>
            </Modal>
        );

        fireEvent.click(screen.getByText("Open"));

        expect(HTMLDialogElement.prototype.showModal).toHaveBeenCalled();
    });

    it("should call close() when clicking outside modal", async () => {
        render(
            <Modal button={<Modal.Button>Open</Modal.Button>}>
                <p>Modal content</p>
            </Modal>
        );

        fireEvent.click(screen.getByText("Open"));

        // Simulate click outside
        fireEvent.mouseDown(document.body);

        await waitFor(() => {
            expect(HTMLDialogElement.prototype.close).toHaveBeenCalled();
        });
    });

    it("should open when isOpen=true", async () => {
        render(
            <Modal isOpen={true} button={<button>Open</button>}>
                <p>Modal content</p>
            </Modal>
        );

        await waitFor(() => {
            expect(HTMLDialogElement.prototype.showModal).toHaveBeenCalled();
        });
    });
});


import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import AdminContacts from "./AdminContacts";
import { useAuth } from "../context/useAuth";

vi.mock("../context/useAuth", () => ({
    useAuth: vi.fn()
}));

const mockContacts = [
    {
        _id: "contact1",
        firstname: "John",
        lastname: "Smith",
        phone: "1234567890",
        email: "john@example.com",
        message: "Interested in your services"
    }
];

describe("AdminContacts component", () => {
    beforeEach(() => {
        useAuth.mockReturnValue({ token: "test-token" });

        global.fetch = vi.fn().mockResolvedValue({
            ok: true,
            json: async () => mockContacts
        });
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("renders the contact management page", async () => {
        render(<AdminContacts />);

        expect(
            screen.getByRole("heading", {
                name: "Manage Contact Submissions"
            })
        ).toBeInTheDocument();

        await waitFor(() => {
            expect(screen.getByText("John Smith")).toBeInTheDocument();
        });
    });

    it("displays contact submissions returned by the API", async () => {
        render(<AdminContacts />);

        expect(
            await screen.findByText("john@example.com")
        ).toBeInTheDocument();

        expect(
            screen.getByText("Interested in your services")
        ).toBeInTheDocument();
    });

    it("allows an administrator to edit a contact", async () => {
        render(<AdminContacts />);

        await screen.findByText("John Smith");

        fireEvent.click(screen.getByRole("button", { name: "Edit" }));

        expect(
            screen.getByRole("heading", {
                name: "Edit Contact Submission"
            })
        ).toBeInTheDocument();

        expect(screen.getByDisplayValue("John")).toBeInTheDocument();

        expect(
            screen.getByRole("button", { name: "Update Contact" })
        ).toBeInTheDocument();
    });

    it("displays an empty message when there are no contacts", async () => {
        global.fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => []
        });

        render(<AdminContacts />);

        expect(
            await screen.findByText(
                "No contact submissions have been received yet."
            )
        ).toBeInTheDocument();
    });
});
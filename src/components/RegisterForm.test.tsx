import { render, screen, waitFor } from "@testing-library/react";
import userEvent, { type UserEvent } from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import RegisterForm from "./RegisterForm";

// We only replace what is outside the form: the network and changing page
const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
const fetchMock = vi.fn();
beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
});

const registerButton = () => screen.getByRole("button", { name: /register team/i });

// Fills in the form like a person would
async function fillIn(user: UserEvent) {
  await user.type(screen.getByLabelText("Team name"), "Tiki Taka FC");
  await user.type(screen.getByLabelText("Captain"), "Ana López");
  await user.type(screen.getByLabelText("Captain's email"), "ana@example.com");
  await user.selectOptions(screen.getByLabelText("Shirt colour"), "green");
  await user.click(screen.getByRole("checkbox", { name: "friday" }));
  await user.click(screen.getByRole("checkbox", { name: /league rules/i }));
}

describe("register form", () => {
  it("shows the errors when it is sent empty, and sends nothing", async () => {
    const user = userEvent.setup();
    render(<RegisterForm />);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument(); // no errors at first

    await user.click(registerButton());

    expect(await screen.findByText("Choose a shirt colour")).toBeInTheDocument();
    expect(screen.getByText("You must accept the league rules")).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("takes away the error when the field is corrected", async () => {
    const user = userEvent.setup();
    render(<RegisterForm />);
    await user.click(registerButton());
    expect(await screen.findByText("Tell us the captain's name")).toBeInTheDocument();

    await user.type(screen.getByLabelText("Captain"), "Ana");

    await waitFor(() => expect(screen.queryByText("Tell us the captain's name")).not.toBeInTheDocument());
  });

  it("sends a correct team to the API and opens its page", async () => {
    fetchMock.mockResolvedValue(Response.json({ slug: "tiki-taka-fc" }, { status: 201 }));
    const user = userEvent.setup();
    render(<RegisterForm />);
    await fillIn(user);
    await user.click(registerButton());

    await waitFor(() => expect(push).toHaveBeenCalledWith("/teams/tiki-taka-fc"));
    const [address, options] = fetchMock.mock.calls[0];
    expect(address).toBe("/api/teams");
    expect(options.method).toBe("POST");
    expect(JSON.parse(options.body)).toMatchObject({ teamName: "Tiki Taka FC", matchDays: ["friday"] });
  });

  it("explains that the league is full and stays on the page", async () => {
    fetchMock.mockResolvedValue(Response.json({ error: "The league is full (8 teams)" }, { status: 409 }));
    const user = userEvent.setup();
    render(<RegisterForm />);
    await fillIn(user);
    await user.click(registerButton());

    expect(await screen.findByRole("alert")).toHaveTextContent("The league is full (8 teams)");
    expect(push).not.toHaveBeenCalled();
  });

  it("keeps what was typed if the server doesn't answer", async () => {
    fetchMock.mockRejectedValue(new Error("no connection"));
    const user = userEvent.setup();
    render(<RegisterForm />);
    await fillIn(user);
    await user.click(registerButton());

    expect(await screen.findByRole("alert")).toHaveTextContent(/couldn't reach the server/i);
    expect(screen.getByLabelText("Team name")).toHaveValue("Tiki Taka FC");
    expect(registerButton()).toBeEnabled(); // you can try again
  });
});

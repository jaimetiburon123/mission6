import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import TeamActions from "./TeamActions";

const push = vi.fn();
const refresh = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push, refresh }) }));
const fetchMock = vi.fn();
beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
});

describe("delete button", () => {
  it("asks first, and deletes nothing if you say no", async () => {
    const user = userEvent.setup();
    render(<TeamActions slug="los-cracks" teamName="Los Cracks" paid={false} />);
    await user.click(screen.getByRole("button", { name: "Delete team" }));
    expect(screen.getByText(/are you sure/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "No, keep it" }));

    expect(screen.queryByText(/are you sure/i)).not.toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("deletes the team and goes back to the list if you say yes", async () => {
    fetchMock.mockResolvedValue(Response.json({ deleted: "los-cracks" }));
    const user = userEvent.setup();
    render(<TeamActions slug="los-cracks" teamName="Los Cracks" paid={false} />);
    await user.click(screen.getByRole("button", { name: "Delete team" }));
    await user.click(screen.getByRole("button", { name: "Yes, delete it" }));

    await waitFor(() => expect(push).toHaveBeenCalledWith("/teams"));
    expect(fetchMock).toHaveBeenCalledWith("/api/teams/los-cracks", { method: "DELETE" });
  });
});

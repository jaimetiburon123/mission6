import { beforeEach, describe, expect, it, vi } from "vitest";
import { fetchTeam, fetchTeams } from "./api";

const fetchMock = vi.fn();
beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
});

describe("pages asking the API", () => {
  it("gives null if the team doesn't exist, so the page can show its 404", async () => {
    fetchMock.mockResolvedValue(Response.json({ error: "That team doesn't exist" }, { status: 404 }));
    expect(await fetchTeam("real-madrid")).toBeNull();
  });

  it("fails if the API breaks, instead of saying the team doesn't exist", async () => {
    fetchMock.mockImplementation(async () => Response.json({}, { status: 500 }));
    await expect(fetchTeam("los-cracks")).rejects.toThrow("500");
    await expect(fetchTeams()).rejects.toThrow("500");
  });
});

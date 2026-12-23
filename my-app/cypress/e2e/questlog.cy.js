const API = "https://questlog-api.vercel.app/api/crested";

describe("Questlog E2E", () => {
  beforeEach(() => {
    // Stubbar spellistan så att testerna inte beror på vad som finns i API:t
    cy.intercept("GET", `${API}/games`, { fixture: "games.json" }).as("getGames");
  });

  it("visar spellistan med spelkort", () => {
    cy.visit("/games");
    cy.wait("@getGames");

    cy.contains("h1", "My Game Collection").should("be.visible");
    cy.get(".game-card").should("have.length", 2);
    cy.get(".game-card").first().should("contain", "Hollow Knight");
  });

  it("filtrerar spel på status", () => {
    cy.intercept("GET", `${API}/games?status=completed`, [
      {
        id: "1",
        title: "Hollow Knight",
        platform: "PC",
        status: "completed",
        rating: 5,
        coverUrl: null,
        notes: null,
      },
    ]).as("getCompleted");

    cy.visit("/games");
    cy.wait("@getGames");

    cy.contains("button", "Completed").click().should("be.disabled");
    cy.wait("@getCompleted");

    cy.get(".game-card").should("have.length", 1);
    cy.get(".game-card").should("contain", "Status: completed");
  });

  it("lägger till ett nytt spel och går tillbaka till listan", () => {
    cy.intercept("POST", `${API}/games`, { statusCode: 201, body: {} }).as(
      "addGame"
    );

    cy.visit("/games");
    cy.contains("a", "+ Add Game").click();
    cy.url().should("include", "/add-game");

    cy.get('input[name="title"]').type("Celeste");
    cy.get('input[name="platform"]').type("Switch");
    cy.get('select[name="status"]').select("playing");
    cy.get('input[name="rating"]').type("5");
    cy.contains("button", "Add Game").click();

    cy.wait("@addGame").its("request.body").should("deep.include", {
      title: "Celeste",
      platform: "Switch",
      status: "playing",
      rating: 5,
    });
    cy.location("pathname").should("eq", "/games");
  });

  it("negativt fall: skickar inte formuläret när obligatoriska fält saknas", () => {
    cy.intercept("POST", `${API}/games`, cy.spy().as("postSpy"));

    cy.visit("/add-game");
    cy.contains("button", "Add Game").click();

    cy.location("pathname").should("eq", "/add-game");
    cy.get('input[name="title"]:invalid').should("exist");
    cy.get('input[name="platform"]:invalid').should("exist");
    cy.get("@postSpy").should("not.have.been.called");
  });

  it("negativt fall: visar 404-sida för okänd adress", () => {
    cy.visit("/finns-inte");

    cy.contains("h1", "404 - Page Not Found").should("be.visible");
    cy.contains("a", "Back to Questlog").click();
    cy.location("pathname").should("eq", "/");
  });

  it("negativt fall: visar felmeddelande när API:t inte svarar", () => {
    cy.intercept("GET", `${API}/games`, { statusCode: 500 }).as("getGamesError");

    cy.visit("/games");
    cy.wait("@getGamesError");

    cy.contains("Failed to fetch games").should("be.visible");
    cy.get(".game-card").should("not.exist");
  });

  // BUGG: när POST misslyckas loggas felet bara i konsolen,
  // användaren får ingen feedback alls.
  it("negativt fall: visar felmeddelande när spelet inte kan sparas", () => {
    cy.intercept("POST", `${API}/games`, { statusCode: 500 }).as(
      "addGameError"
    );

    cy.visit("/add-game");
    cy.get('input[name="title"]').type("Celeste");
    cy.get('input[name="platform"]').type("Switch");
    cy.contains("button", "Add Game").click();
    cy.wait("@addGameError");

    cy.location("pathname").should("eq", "/add-game");
    cy.contains("Failed to add game").should("be.visible");
  });
});

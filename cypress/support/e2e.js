// Loaded automatically before every spec file.
import "./commands";

// Third-party ads on automationexercise.com open overlays and iframes that
// cover the page and break the tests, so their requests are blocked.
const AD_HOSTS = [
  "**googlesyndication.com/**",
  "**doubleclick.net/**",
  "**googleadservices.com/**",
  "**adtrafficquality.google/**",
  "**fundingchoicesmessages.google.com/**",
];

beforeEach(() => {
  AD_HOSTS.forEach((host) => {
    cy.intercept(host, { statusCode: 204, body: "" });
  });
});

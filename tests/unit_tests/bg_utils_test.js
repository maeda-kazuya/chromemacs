import "./test_helper.js";
import "../../lib/url_utils.js";
import "../../background_scripts/tab_recency.js";
import * as bgUtils from "../../background_scripts/bg_utils.js";

context("isFirefox", () => {
  should("return false when browser.runtime.getURL is unavailable", async () => {
    stub(globalThis, "browser", {
      runtime: {},
    });

    assert.isFalse(bgUtils.isFirefox());
  });

  should("return false in Chromium-based browsers which expose browser.runtime", async () => {
    stub(globalThis, "browser", {
      runtime: {
        getURL() {
          return "chrome-extension://test/";
        },
      },
    });

    assert.isFalse(bgUtils.isFirefox());
  });

  should("return true in Firefox", async () => {
    stub(globalThis, "browser", {
      runtime: {
        getURL() {
          return "moz-extension://test/";
        },
      },
    });

    assert.isTrue(bgUtils.isFirefox());
  });
});

context("getFirefoxVersion", () => {
  should("return null when browser.runtime.getBrowserInfo is unavailable", async () => {
    stub(globalThis, "browser", {
      runtime: {
        getURL() {
          return "chrome-extension://test/";
        },
      },
    });

    assert.equal(null, await bgUtils.getFirefoxVersion());
  });

  should("return null when browser.runtime.getBrowserInfo is not a function", async () => {
    stub(globalThis, "browser", {
      runtime: {
        getBrowserInfo: {},
        getURL() {
          return "chrome-extension://test/";
        },
      },
    });

    assert.equal(null, await bgUtils.getFirefoxVersion());
  });

  should(
    "return the Firefox version when browser.runtime.getBrowserInfo is available",
    async () => {
      stub(globalThis, "browser", {
        runtime: {
          getBrowserInfo() {
            return { version: "123.4" };
          },
          getURL() {
            return "moz-extension://test/";
          },
        },
      });

      assert.equal("123.4", await bgUtils.getFirefoxVersion());
    },
  );
});

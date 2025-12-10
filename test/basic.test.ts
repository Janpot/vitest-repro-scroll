import { expect, test } from "vitest";

// Edit an assertion and save to see HMR in action

test("dkjh", async () => {
  let container;

  container = document.createElement("div");
  container.style.cssText = [
    "height: 100px",
    "width: 100px",
    "overflow: scroll",
    "border: 1px solid #000",
  ].join(";");
  const box = document.createElement("div");
  box.style.cssText = ["height: 100px", "width: 1000px"].join(";");
  container.appendChild(box);
  document.body.appendChild(container);

  container.scrollLeft = 200;
  expect(container.scrollLeft).to.equal(200);
});

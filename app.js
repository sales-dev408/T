/**
 * @template {HTMLElement} T
 * @param {string} id
 * @param {new () => T} type
 * @returns {T}
 */
function requiredElement(id, type) {
  const element = document.getElementById(id);

  if (!(element instanceof type)) {
    throw new Error(`Missing required element #${id}`);
  }

  return element;
}

const giftOverlay = requiredElement("giftOverlay", HTMLElement);
const giftButton = requiredElement("giftButton", HTMLButtonElement);
const appShell = requiredElement("appShell", HTMLElement);
const messages = requiredElement("messages", HTMLElement);
const composer = requiredElement("composer", HTMLFormElement);
const promptInput = requiredElement("promptInput", HTMLInputElement);
const quickPrompts = Array.from(document.querySelectorAll("button")).filter((button) => button.hasAttribute("data-prompt"));
/** @type {{ generateThomasResponse(input: string, random?: () => number): string }} */
const brain = /** @type {any} */ (window).ThomasGPTBrain;

let opened = false;

function openGift() {
  if (opened) {
    return;
  }

  opened = true;
  giftButton.disabled = true;
  giftOverlay.classList.add("opening");
  burstConfetti();

  window.setTimeout(() => {
    document.body.classList.add("gift-open");
    appShell.removeAttribute("inert");
    giftOverlay.classList.add("opened");
    promptInput.focus({ preventScroll: true });
  }, 950);
}

function burstConfetti() {
  const colors = ["#f7c948", "#ef3f52", "#9fe8ff", "#fff7df", "#49e58c"];

  for (let index = 0; index < 90; index += 1) {
    const piece = document.createElement("span");
    const angle = Math.random() * Math.PI * 2;
    const distance = 110 + Math.random() * 360;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance + 120;

    piece.className = "confetti-piece";
    piece.style.background = colors[index % colors.length];
    piece.style.setProperty("--x", `${x.toFixed(1)}px`);
    piece.style.setProperty("--y", `${y.toFixed(1)}px`);
    piece.style.setProperty("--spin", `${Math.floor(Math.random() * 900 - 450)}deg`);
    piece.style.animationDelay = `${Math.random() * 0.16}s`;
    piece.addEventListener("animationend", () => piece.remove());
    document.body.append(piece);
  }
}

/**
 * @param {string} text
 * @param {"user" | "thomas"} author
 */
function addMessage(text, author) {
  const article = document.createElement("article");
  const avatar = document.createElement("div");
  const bubble = document.createElement("div");

  article.className = `message ${author}`;
  avatar.className = "avatar";
  avatar.textContent = author === "user" ? "You" : "T";
  bubble.className = "bubble";
  bubble.textContent = text;

  article.append(avatar, bubble);
  messages.append(article);

  if (bubble.offsetHeight > messages.clientHeight - 80) {
    messages.scrollTop = Math.max(0, article.offsetTop - 8);
  } else {
    messages.scrollTop = messages.scrollHeight;
  }

  return bubble;
}

function addTypingIndicator() {
  const article = document.createElement("article");
  const avatar = document.createElement("div");
  const bubble = document.createElement("div");

  article.className = "message thomas typing-message";
  avatar.className = "avatar";
  avatar.textContent = "T";
  bubble.className = "bubble typing";
  bubble.setAttribute("aria-label", "ThomasGPT is typing");
  bubble.append(document.createElement("span"), document.createElement("span"), document.createElement("span"));
  article.append(avatar, bubble);
  messages.append(article);
  messages.scrollTop = messages.scrollHeight;
  return article;
}

/**
 * @param {string} prompt
 * @param {boolean} clearComposer
 */
function askThomas(prompt, clearComposer = true) {
  const cleanPrompt = prompt.trim();

  if (!cleanPrompt) {
    return;
  }

  addMessage(cleanPrompt, "user");
  if (clearComposer) {
    promptInput.value = "";
  }
  promptInput.focus();

  const typing = addTypingIndicator();
  const response = brain.generateThomasResponse(cleanPrompt);
  const delay = Math.min(1700, 500 + response.length * 3);

  window.setTimeout(() => {
    typing.remove();
    addMessage(response, "thomas");
  }, delay);
}

giftButton.addEventListener("click", openGift);

composer.addEventListener("submit", (event) => {
  event.preventDefault();
  askThomas(promptInput.value);
});

quickPrompts.forEach((button) => {
  button.addEventListener("click", () => askThomas(button.dataset.prompt || "", false));
});

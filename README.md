# Precast Champion Quiz

A responsive browser quiz and Rust terminal game styled to match the supplied Busan Precast logo. The welcome card features the supplied precast toilet block, boundary wall, and home project photos. The question bank has six sets of seven questions. Every set contains five easy, one medium, and one hard question. Each play randomly assigns one complete set, then shuffles its question order and answer choices; the difficulty label stays attached to its question.

## Run the Rust version

Open a terminal in this folder and run:

```sh
cargo run
```

## Open the browser version

Open `web/index.html` in a browser. No server or package installation is needed.

## Deploy to Vercel

The root `vercel.json` publishes the `web` folder as a static site and skips a build step. Import the repository into Vercel, or run `npx vercel` from the repository root and follow the prompts. Use `npx vercel --prod` for a production deployment.

The browser celebrates scores of 5/7 or higher with animated confetti and party poppers. Qualifying names and scores are saved in that browser on that device. The score uses faces from 😭 through 🥳.

On a laptop, press Fn + F11 to toggle the browser's native full-screen mode. On iPhone or iPad, use Safari Share > Add to Home Screen for an app-like full-screen launch.

Each question has a 50-second timer. If time runs out, the answer is marked incorrect, the correct choice is revealed, and the player can continue.

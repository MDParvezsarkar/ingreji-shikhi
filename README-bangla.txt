ইংরেজি শিখি – GitHub-এ আপলোডের নিয়ম
=====================================
এই zip এর মধ্যে:
1) রুট ফাইলগুলো (index.html, manifest.webmanifest, sw.js, icon-192.png, icon-512.png, icon-maskable-512.png)
   -> এগুলোই GitHub Pages-এ চলবে। এই ৬টি ফাইল রিপোজিটরির একদম উপরে (root-এ) আপলোড করুন।
2) source/ ফোল্ডার -> পুরো কোড ও কনটেন্ট (পরে বদলাতে চাইলে লাগবে)। আপলোড করা ঐচ্ছিক, রাখতে চাইলে রাখুন।

ধাপ:
১. GitHub-এ নতুন Public repository খুলুন (যেমন: english-app)।
২. Add file > Upload files -> zip খুলে ৬টি ফাইল (আর চাইলে source ফোল্ডার) টেনে দিন -> Commit।
৩. Settings > Pages > Source: "Deploy from a branch" > Branch: main, folder: /(root) > Save।
৪. ১-২ মিনিট পর লিংক হবে: https://আপনার-ইউজারনেম.github.io/english-app/
৫. লিংকটি Android Chrome-এ খুলুন -> মেনু (⋮) > "Install app" / "Add to Home screen"।
   লিংক শেয়ার করলেই সবাই একই ভাবে ইন্সটল করতে পারবে।

আপডেট দিলে: ফাইল আবার আপলোড করুন। sw.js এর ভেতরে "ingreji-shikhi-v18" এর সংখ্যা বাড়িয়ে দিন, তাহলে সবার ফোনে নতুন ভার্সন আসবে।

সীমাবদ্ধতা: AI ফ্রি-টক ও AI স্কোরিং শুধু Claude-এর ভেতরে চলে। GitHub অ্যাপে মাইক (Chrome) ও ভয়েস কাজ করে, কিন্তু ব্রাউজার অনুযায়ী মান ভিন্ন হতে পারে।
শিক্ষার্থীর অগ্রগতি তার নিজের ফোনেই থাকে; "ব্যাকআপ কোড" দিয়ে ফোন বদল করা যায়।

ফিডব্যাক ফর্ম: config.js ফাইলে window.FEEDBACK_URL="" এর ভেতরে আপনার Google Form এর লিংক বসান। অ্যাপের "অগ্রগতি" ট্যাবের "মতামত দিন" বাটন তখন ওই ফর্ম খুলবে। ফাঁকা রাখলে লার্নারের লেখা কপি হবে, সে আপনাকে WhatsApp/Messenger-এ পাঠাবে।

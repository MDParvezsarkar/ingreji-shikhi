const BC3=[
{id:"bad-connection",t:"ভিডিও কলে খারাপ কানেকশন",ic:"📶",lv:"B1",sit:"তুমি অফিসের ভিডিও মিটিংয়ে আছ, কিন্তু নেটওয়ার্ক খারাপ হওয়ায় তুমি স্পষ্ট শুনতে পাচ্ছ না। ভদ্রভাবে আবার বলতে বলো।",npc:"Sara",turns:[
{n:"Hi everyone, thanks for joining. Today we will review the project plan for next month.",o:[
["Sorry, you are breaking up. Could you please repeat that?","দুঃখিত, আপনার কথা কেটে যাচ্ছে। দয়া করে আবার বলবেন?",2,"ভদ্র ও স্বাভাবিক। Sorry দিয়ে শুরু এবং Could you please দিয়ে অনুরোধ করা হয়েছে।"],
["Say again. I cannot hear you at all now.","আবার বলো। আমি এখন একদমই শুনতে পারছি না।",0,"অনুরোধ রূঢ় শোনায়। Please ও Could you ব্যবহার করতে হবে, শুধু Say again বলা অভদ্রতা।"],
["I am not hearing well. Can you say it again?","আমি ভালো শুনতে পাচ্ছি না। আবার বলতে পারবেন?",1,"ঠিক আছে, তবে I cannot hear you well বলাই বেশি স্বাভাবিক। Please যোগ করলে আরও ভদ্র হতো।"]]},
{n:"Okay, let me try again. Can you hear me better now?",o:[
["Yes, I am hearing you now.","হ্যাঁ, আমি এখন আপনাকে শুনছি।",0,"I am hearing ভুল। শোনা বোঝাতে I can hear you বলতে হয়, hear সাধারণত continuous হয় না।"],
["It is a bit better, but the audio is still choppy.","একটু ভালো, কিন্তু অডিও এখনও কেটে কেটে আসছে।",2,"সৎ ও পরিষ্কার উত্তর। choppy মানে কেটে কেটে আসা, কানেকশনের সমস্যা বোঝাতে ভালো শব্দ।"],
["Yes, okay. Please continue with the meeting.","হ্যাঁ, ঠিক আছে। মিটিং চালিয়ে যান।",1,"ভদ্র, কিন্তু সমস্যা এখনও থাকলে সেটা জানানো উচিত।"]]},
{n:"Hmm, maybe my internet is slow. Should I turn off my camera?",o:[
["Yes, please. That might help with the connection.","হ্যাঁ, দয়া করে। এতে কানেকশনের সুবিধা হতে পারে।",2,"সহায়ক ও ভদ্র পরামর্শ। Please ও might help নরম সুরে বলা হয়েছে।"],
["Yes, off your camera. It is not necessary.","হ্যাঁ, আপনার ক্যামেরা বন্ধ করুন। এটা দরকার নেই।",0,"off your camera ভুল গঠন। Turn off your camera বলতে হবে, আর কথাটি আদেশের মতো শোনায়।"],
["I do not mind. It is up to you, honestly.","আমার আপত্তি নেই। সত্যি বলতে, আপনার ইচ্ছা।",1,"ভদ্র, কিন্তু কোনো সহায়ক পরামর্শ নেই। হ্যাঁ বলে সাহায্য করা ভালো।"]]},
{n:"Okay, camera is off. I will speak now. Is this speed fine for you?",o:[
["Could you speak a little more slowly, please? I missed some words.","আপনি কি একটু ধীরে বলবেন? আমি কিছু শব্দ ধরতে পারিনি।",2,"ধীরে বলতে বলার ভদ্র ও স্বাভাবিক উপায়। কারণও বলা হয়েছে।"],
["Please speak slow. I am not understanding.","দয়া করে ধীরে বলুন। আমি বুঝতে পারছি না।",0,"slow নয়, slowly হবে (adverb)। আবার I am not understanding না বলে I do not understand বলতে হয়।"],
["It is fine, thank you. Please go ahead.","ঠিক আছে, ধন্যবাদ। বলে যান।",1,"ভদ্র, কিন্তু আসলে বুঝতে সমস্যা হলে এটি সত্য উত্তর নয়।"]]},
{n:"Sure. So the main deadline is the fifteenth. Did you get that?",o:[
["Yes, the fifteenth. Could you also send it in the chat to be safe?","হ্যাঁ, পনেরো তারিখ। নিশ্চিত হতে চ্যাটে পাঠিয়ে দেবেন কি?",2,"নিশ্চিত করা ও লিখিত চাওয়া, দুটোই পেশাদার আচরণ।"],
["Yes, I got. Thank you for telling me.","হ্যাঁ, বুঝেছি। জানানোর জন্য ধন্যবাদ।",0,"I got নয়, I got it বলতে হবে। Object বাদ দেওয়া বাংলাভাষীদের সাধারণ ভুল।"],
["Fifteenth, yes. Okay, that is clear now.","পনেরো তারিখ, হ্যাঁ। ঠিক আছে, এখন পরিষ্কার।",1,"বোঝা যায়, কিন্তু খুব সংক্ষিপ্ত। পূর্ণ বাক্য ও ধন্যবাদ যোগ করা ভালো।"]]}
]},
{id:"status-update",t:"ম্যানেজারকে স্ট্যাটাস আপডেট",ic:"📋",lv:"B1",sit:"তুমি তোমার ম্যানেজারকে চলমান কাজের সংক্ষিপ্ত আপডেট দিচ্ছ। কী শেষ হয়েছে, কী বাকি, কোনো সমস্যা আছে কি না জানাও।",npc:"Rahim",turns:[
{n:"Hi, thanks for the time. Can you give me a quick update on your project?",o:[
["Sure. I finished the first draft, and I am now working on testing.","অবশ্যই। আমি প্রথম খসড়া শেষ করেছি, এখন টেস্টিংয়ের কাজ করছি।",2,"পরিষ্কার ও গুছানো। কী শেষ আর এখন কী চলছে, দুটোই বলা হয়েছে।"],
["I have finished the draft yesterday and now testing.","আমি গতকাল খসড়া শেষ করেছি এবং এখন টেস্টিং করছি।",0,"yesterday-এর সঙ্গে Present Perfect নয়, I finished বলতে হবে। আর now testing-এ am লাগবে।"],
["It is going okay. Many things are done.","মোটামুটি চলছে। অনেক কাজ হয়েছে।",1,"অস্পষ্ট। কোন কাজ শেষ হয়েছে নির্দিষ্ট করে বলা উচিত।"]]},
{n:"Good. Is everything on track with the timeline?",o:[
["Yes, we are on track. I expect to finish everything by Thursday.","হ্যাঁ, সময়মতো আছি। আমি আশা করি বৃহস্পতিবারের মধ্যে সব শেষ হবে।",2,"পরিষ্কার উত্তর ও নির্দিষ্ট সময় দেওয়া হয়েছে।"],
["Yes, no problem at all. Everything is fine.","হ্যাঁ, কোনো সমস্যা নেই। সব ঠিক আছে।",1,"আশ্বাস দেওয়া হয়েছে, কিন্তু কোনো নির্দিষ্ট তথ্য নেই।"],
["Yes, we are in track. I will finish within Thursday.","হ্যাঁ, আমরা ঠিক পথে আছি। আমি বৃহস্পতিবারের ভেতরে শেষ করব।",0,"in track নয়, on track হবে। আর within Thursday নয়, by Thursday বলতে হয়।"]]},
{n:"Great. Have you run into any problems or blockers?",o:[
["One small issue. I am waiting for data from the finance team.","একটি ছোট সমস্যা আছে। আমি ফাইন্যান্স টিমের ডেটার জন্য অপেক্ষা করছি।",2,"সমস্যাটি পরিষ্কার ও শান্তভাবে বলা হয়েছে। waiting for সঠিক ব্যবহার।"],
["Yes, finance team is very slow. It is their fault.","হ্যাঁ, ফাইন্যান্স টিম খুব ধীর। এটা তাদের দোষ।",0,"অন্যকে দোষ দেওয়া অপেশাদার শোনায়। সমস্যা বলুন, দোষ নয়, আর the finance team বলুন।"],
["Yes, there is some problem with data.","হ্যাঁ, ডেটার সঙ্গে কিছু সমস্যা আছে।",1,"সমস্যা জানানো হয়েছে, কিন্তু অস্পষ্ট। কী সমস্যা বা কার কাছ থেকে দরকার তা বলা ভালো।"]]},
{n:"I see. Do you need any help from me to move that forward?",o:[
["Yes, could you please follow up with them? It would really help.","হ্যাঁ, আপনি কি তাদের সঙ্গে ফলো-আপ করতে পারবেন? সত্যিই কাজে লাগবে।",2,"ভদ্রভাবে নির্দিষ্ট সাহায্য চাওয়া হয়েছে।"],
["No, I will manage by myself. Thank you.","না, আমি নিজেই সামলে নেব। ধন্যবাদ।",1,"ভদ্র, কিন্তু আগে সমস্যা বলে এখন সাহায্য না চাওয়া কিছুটা অসংগত।"],
["You should talk to them. It is your job.","আপনার তাদের সঙ্গে কথা বলা উচিত। এটা আপনার কাজ।",0,"ম্যানেজারকে আদেশ দেওয়ার সুরে বলা রূঢ়। Could you please দিয়ে অনুরোধ করতে হবে।"]]},
{n:"Okay, I will talk to them today. Anything else you want to share?",o:[
["That is all for now. I will send you a short written update tomorrow.","আপাতত এটুকুই। কাল আমি আপনাকে একটি ছোট লিখিত আপডেট পাঠাব।",2,"সুন্দর সমাপ্তি, পরবর্তী ধাপও বলা হয়েছে।"],
["No other things. Thanks for your time, sir.","আর কিছু নেই। সময় দেওয়ার জন্য ধন্যবাদ, স্যার।",1,"ঠিক আছে, তবে No other things-এর চেয়ে Nothing else বেশি স্বাভাবিক।"],
["I have no any more update. Bye.","আমার আর কোনো আপডেট নেই। বিদায়।",0,"no any ভুল, no more update বা not any হবে। আর Bye হঠাৎ ও রূঢ় শোনায়।"]]}
]},
{id:"deadline-extension",t:"ম্যানেজারের কাছে সময় বাড়ানো চাওয়া",ic:"⏰",lv:"B1",sit:"তুমি একটি রিপোর্ট জমা দিতে দেরি করে ফেলছ। ম্যানেজারের কাছে ভদ্রভাবে ডেডলাইন বাড়ানোর অনুরোধ করছ।",npc:"Rahim",turns:[
{n:"Hi, you wanted to talk to me? What is it about?",o:[
["Yes. I am worried I cannot finish the report by Friday. May I explain?","হ্যাঁ। আমার চিন্তা হচ্ছে শুক্রবারের মধ্যে রিপোর্ট শেষ করতে পারব না। বলতে পারি?",2,"সরাসরি, ভদ্র এবং অনুমতি চেয়ে শুরু করা হয়েছে।"],
["I need more time. Give me one more week.","আমার আরও সময় দরকার। আমাকে আরও এক সপ্তাহ দিন।",0,"আদেশের সুরে বলা রূঢ়। Could I have... বা Would it be possible... বলতে হবে।"],
["Yes, sir. I have a small problem with my work.","হ্যাঁ, স্যার। আমার কাজে একটু সমস্যা আছে।",1,"ভদ্র, কিন্তু অস্পষ্ট। কী সমস্যা তা শুরুতেই বলা ভালো।"]]},
{n:"Okay, go ahead. What is going on?",o:[
["The data took longer than expected, so I am behind schedule.","ডেটা আশার চেয়ে বেশি সময় নিয়েছে, তাই আমি সময়সূচির পিছনে আছি।",2,"নির্দিষ্ট কারণ, দোষ না দিয়ে সৎভাবে বলা হয়েছে।"],
["Because of I was sick, I could not do the work.","কারণ আমি অসুস্থ ছিলাম, তাই কাজ করতে পারিনি।",0,"Because of-এর পর noun লাগে। Because I was sick অথবা Because of my sickness হবে।"],
["I had many other tasks. I was very busy.","আমার আরও অনেক কাজ ছিল। আমি খুব ব্যস্ত ছিলাম।",1,"কারণ বোঝা যায়, কিন্তু অজুহাতের মতো শোনায়। নির্দিষ্ট কারণ দিলে ভালো।"]]},
{n:"I understand. How much more time do you need?",o:[
["Could I have until next Wednesday? That would give me enough time to check everything.","আমি কি আগামী বুধবার পর্যন্ত সময় পেতে পারি? এতে সব ভালোভাবে যাচাই করার সময় পাব।",2,"নির্দিষ্ট সময় চেয়ে কারণও দেওয়া হয়েছে। Could I have ভদ্র।"],
["Maybe three days, or maybe more. I am not sure.","হয়তো তিন দিন, বা আরও বেশি। আমি নিশ্চিত নই।",1,"সৎ, কিন্তু অনিশ্চিত শোনায়। একটি নির্দিষ্ট তারিখ বললে ম্যানেজার পরিকল্পনা করতে পারেন।"],
["I need extension of deadline for three days.","আমার তিন দিনের ডেডলাইন এক্সটেনশন দরকার।",0,"an extension হবে (article বাদ), আর need ... for না বলে Could I have... বলা ভদ্র।"]]},
{n:"Hmm, the client is expecting this on Friday. Is there any way to deliver part of it on time?",o:[
["Yes, I can send the main findings on Friday and the full report on Wednesday.","হ্যাঁ, আমি শুক্রবার মূল ফলাফল পাঠাতে পারি আর বুধবার পুরো রিপোর্ট।",2,"আপসের সমাধান দেওয়া হয়েছে, যা ম্যানেজার চান।"],
["No, it is not possible. Everything must be together.","না, এটা সম্ভব নয়। সবকিছু একসঙ্গে হতে হবে।",1,"অসহযোগী শোনায়। বিকল্প প্রস্তাব না দিয়ে শুধু না বলা ঠিক নয়।"],
["I cannot do that. You must tell the client to wait.","আমি তা পারব না। আপনাকে ক্লায়েন্টকে অপেক্ষা করতে বলতে হবে।",0,"ম্যানেজারকে আদেশ দেওয়া অভদ্রতা। You must ব্যবহার করা উচিত নয়।"]]},
{n:"Alright, that sounds reasonable. I will approve the extension this time.",o:[
["Thank you so much for understanding. I will make sure it is ready on time.","বোঝার জন্য অনেক ধন্যবাদ। আমি নিশ্চিত করব যেন এটি সময়মতো তৈরি থাকে।",2,"কৃতজ্ঞতা ও প্রতিশ্রুতি, দুটোই আছে। পেশাদার সমাপ্তি।"],
["Thanks. I will try my best but I cannot promise.","ধন্যবাদ। আমি চেষ্টা করব, কিন্তু প্রতিশ্রুতি দিতে পারি না।",1,"সৎ, কিন্তু সময় পাওয়ার পর এমন কথা আত্মবিশ্বাসের অভাব দেখায়।"],
["Okay, good. I was knowing you will agree.","ঠিক আছে, ভালো। আমি জানতাম আপনি রাজি হবেন।",0,"I was knowing ভুল, know সাধারণত continuous হয় না। I knew বলতে হবে, আর কথাটি অহংকারী শোনায়।"]]}
]},
{id:"salary-offer",t:"জব অফারে বেতন ও সুবিধা নিয়ে আলোচনা",ic:"💰",lv:"B2",sit:"একটি কোম্পানি তোমাকে চাকরির অফার দিয়েছে। তুমি এইচআর ম্যানেজারের সঙ্গে বেতন ও অন্যান্য সুবিধা নিয়ে ভদ্রভাবে আলোচনা করছ।",npc:"Sara",turns:[
{n:"Congratulations! We would like to offer you the position. The monthly salary would be sixty thousand taka.",o:[
["Thank you, I am very pleased. May I ask a few questions about the package?","ধন্যবাদ, আমি খুবই খুশি। প্যাকেজ নিয়ে কয়েকটি প্রশ্ন করতে পারি?",2,"কৃতজ্ঞতা দিয়ে শুরু ও ভদ্রভাবে আলোচনার অনুমতি চাওয়া হয়েছে।"],
["Sixty thousand is too low. I want more.","ষাট হাজার খুব কম। আমি আরও চাই।",0,"সরাসরি ও রূঢ়। দরকষাকষি করতে হলে ভদ্র ভাষা ও যুক্তি দিতে হয়।"],
["Okay, thank you. I will accept it.","ঠিক আছে, ধন্যবাদ। আমি গ্রহণ করব।",1,"ভদ্র, কিন্তু আলোচনা না করেই তাড়াতাড়ি রাজি হয়ে গেলেন।"]]},
{n:"Of course. What would you like to know?",o:[
["Is the salary negotiable? Based on my experience, I was hoping for around seventy thousand.","বেতন কি আলোচনাসাপেক্ষ? আমার অভিজ্ঞতা অনুযায়ী আমি সত্তর হাজারের কাছাকাছি আশা করছিলাম।",2,"যুক্তিসহ ও বিনয়ী দরকষাকষি। negotiable ও hoping for নরম সুরের শব্দ।"],
["My expectation is seventy thousand, not less than that.","আমার প্রত্যাশা সত্তর হাজার, এর কম নয়।",1,"স্পষ্ট, কিন্তু কঠোর শোনায়। আলোচনার সুযোগ রাখলে ভালো হতো।"],
["I am having a family, so I need more salary.","আমার পরিবার আছে, তাই আমার বেশি বেতন দরকার।",0,"I am having ভুল, I have a family হবে। আর পারিবারিক প্রয়োজন চাকরির বেতনের যুক্তি নয়।"]]},
{n:"I see. We can go up to sixty-five thousand. Would that work for you?",o:[
["That is closer. Could you tell me more about the benefits as well?","এটা কাছাকাছি। সুবিধাগুলো সম্পর্কেও আরও বলবেন কি?",2,"আপস মেনে নিয়ে অন্য বিষয়ে এগোনো হয়েছে। স্বাভাবিক কৌশল।"],
["Okay, sixty-five is fine if you add a bonus.","ঠিক আছে, ষাট-পাঁচ চলবে যদি বোনাস যোগ করেন।",1,"ধারণাটি ভালো, কিন্তু sixty-five thousand বলতে হবে, আর শর্ত দেওয়ার সুর একটু কঠিন।"],
["No. I will not work for this salary.","না। আমি এই বেতনে কাজ করব না।",0,"হঠাৎ ও কঠোর প্রত্যাখ্যান। সুযোগ নষ্ট করে ফেলতে পারে।"]]},
{n:"Sure. We offer health insurance, two festival bonuses a year, and twenty days of paid leave.",o:[
["That sounds good. Is there a performance review where the salary could be reviewed?","ভালো মনে হচ্ছে। কোনো পারফরম্যান্স রিভিউ আছে কি যেখানে বেতন পর্যালোচনা হতে পারে?",2,"ভবিষ্যৎ বেতন বৃদ্ধির বিষয়ে পেশাদার প্রশ্ন।"],
["Only twenty days leave? My last company gave more.","মাত্র বিশ দিন ছুটি? আমার আগের কোম্পানি বেশি দিত।",0,"তুলনা করা অভদ্র শোনায়। twenty days of leave বলা উচিত। কঠোর অভিযোগ এড়ান।"],
["Okay. And what about working hours?","ঠিক আছে। আর কাজের সময় কেমন?",1,"প্রাসঙ্গিক প্রশ্ন, কিন্তু প্রস্তাবিত সুবিধা নিয়ে কোনো মন্তব্য করা হয়নি।"]]},
{n:"Yes, we review salaries every year. Do you have any other questions, or are you ready to accept?",o:[
["No more questions. I would like to accept. When can I expect the written offer?","আর প্রশ্ন নেই। আমি গ্রহণ করতে চাই। লিখিত অফার কবে পাব?",2,"পরিষ্কার সিদ্ধান্ত ও পরবর্তী ধাপ চাওয়া হয়েছে। পেশাদার।"],
["Can I think about it for a few days and reply by email?","আমি কি কয়েক দিন ভেবে ইমেইলে উত্তর দিতে পারি?",1,"যুক্তিসঙ্গত, কিন্তু আগে ইতিবাচক সুর দেখিয়ে এখন সময় চাইলে দ্বিধা মনে হয়।"],
["I will tell you later. Do not ask me again.","আমি পরে বলব। আবার জিজ্ঞেস করবেন না।",0,"আদেশ ও রূঢ় সুর। এইচআরের সঙ্গে এভাবে কথা বলা অভদ্রতা।"]]}
]},
{id:"dont-know-answer",t:"মিটিংয়ে এমন প্রশ্ন যার উত্তর জানো না",ic:"🤔",lv:"B2",sit:"তুমি একটি মিটিংয়ে আছ এবং একজন সহকর্মী তোমাকে এমন একটি প্রশ্ন করেছেন যার উত্তর তুমি জানো না। সততার সঙ্গে ও পেশাদারভাবে সামলাও।",npc:"Busrah",turns:[
{n:"Before we move on, what was the customer return rate last quarter?",o:[
["I do not have that figure in front of me. Let me check and get back to you.","সংখ্যাটা এখন আমার সামনে নেই। আমি দেখে আপনাকে জানাচ্ছি।",2,"সৎ ও পেশাদার। get back to you পরে জানানোর স্বাভাবিক বাক্য।"],
["I think it was about five percent, but I am not completely sure.","আমার মনে হয় প্রায় পাঁচ শতাংশ, কিন্তু আমি পুরোপুরি নিশ্চিত নই।",1,"অনুমান বলা হয়েছে, তবে ভুল তথ্য মিটিংয়ে ছড়াতে পারে। যাচাই করা ভালো।"],
["I do not know. It is not my work.","আমি জানি না। এটা আমার কাজ নয়।",0,"রূঢ় ও দায়িত্ব এড়ানোর সুর। Not my work না বলে সহযোগিতার ভঙ্গি দেখান।"]]},
{n:"Okay. Do you know who might have it?",o:[
["The finance team should have it. I will ask them right after this meeting.","ফাইন্যান্স টিমের কাছে থাকার কথা। এই মিটিংয়ের পরই আমি তাদের জিজ্ঞেস করব।",2,"নির্দিষ্ট ব্যক্তি ও পদক্ষেপ, দুটোই আছে।"],
["Maybe somebody knows it, I do not know exactly.","হয়তো কেউ জানে, আমি ঠিক জানি না।",1,"অস্পষ্ট। কোন টিম বা ব্যক্তি জানতে পারে তা বলা ভালো।"],
["Why you are asking me? Ask someone else.","আমাকে কেন জিজ্ঞেস করছেন? অন্য কাউকে জিজ্ঞেস করুন।",0,"Why are you asking me হবে (প্রশ্নে helping verb আগে)। আর কথাটি অত্যন্ত রূঢ়।"]]},
{n:"That would be helpful. Do you think the rate is going up or down compared to last year?",o:[
["I would rather not guess without the data. I will confirm it in my follow-up.","তথ্য ছাড়া আমি অনুমান করতে চাই না। ফলো-আপে নিশ্চিত করব।",2,"সততার সঙ্গে অনুমান এড়ানো। would rather not ভদ্র ও পেশাদার।"],
["It is going up, I am sure.","এটা বাড়ছে, আমি নিশ্চিত।",0,"তথ্য ছাড়া নিশ্চিত বলা ঝুঁকিপূর্ণ ও অসততা। আগে জানেন না বলেছিলেন, তাই অসংগত।"],
["Maybe up, maybe down. Hard to say.","হয়তো বাড়ছে, হয়তো কমছে। বলা কঠিন।",1,"ঠিক আছে, তবে খুব অস্পষ্ট। তথ্য দেখে জানাব বলা ভালো।"]]},
{n:"Fair enough. Can you send the numbers to the whole team by tomorrow?",o:[
["Yes, I will send them by tomorrow afternoon. Is that okay?","হ্যাঁ, আমি কাল দুপুরের মধ্যে পাঠাব। চলবে?",2,"নির্দিষ্ট সময় ও নিশ্চিত করার প্রশ্ন। পরিষ্কার প্রতিশ্রুতি।"],
["I will try. If I get the data, I send it.","আমি চেষ্টা করব। ডেটা পেলে আমি পাঠাই।",0,"If-এর পর will দিয়ে I will send হবে। I send ভুল কাল। আর প্রতিশ্রুতিও দুর্বল।"],
["Yes, I will try to send it tomorrow.","হ্যাঁ, আমি কাল পাঠানোর চেষ্টা করব।",1,"ঠিক আছে, তবে try শব্দে নিশ্চয়তা কম। নির্দিষ্ট সময় বললে ভালো।"]]},
{n:"Great, thank you. Let us move on to the next topic then.",o:[
["Thanks for your patience. Sorry I did not have the answer today.","ধৈর্যের জন্য ধন্যবাদ। আজ উত্তর দিতে না পারার জন্য দুঃখিত।",2,"ভদ্র সমাপ্তি। ক্ষমা ও কৃতজ্ঞতা দুটোই আছে।"],
["Okay, sure. Let us continue with the next topic.","ঠিক আছে, অবশ্যই। চলুন পরের বিষয়ে যাই।",1,"ভদ্র, কিন্তু আর কিছু যোগ করলে ভালো হতো।"],
["Yes, because the question was not clear to me.","হ্যাঁ, কারণ প্রশ্নটা আমার কাছে পরিষ্কার ছিল না।",0,"প্রশ্নের দোষ দেওয়া অসংগত ও অসৎ। আগে বলেছেন তথ্য নেই, এখন অজুহাত দেওয়া ঠিক নয়।"]]}
]},
{id:"landlord-pump",t:"বাড়িওয়ালাকে পানির পাম্প ও গ্যাসের সমস্যা জানানো",ic:"🔧",lv:"A2",sit:"তোমার ফ্ল্যাটে পানির পাম্প নষ্ট এবং গ্যাসের সমস্যা আছে। তুমি বাড়িওয়ালার সঙ্গে ফোনে কথা বলে সমস্যা জানাচ্ছ ও মেরামত চাইছ।",npc:"Rahim",turns:[
{n:"Hello, this is Rahim. How can I help you?",o:[
["Hello, this is Kabir from flat 3B. I have a problem with the water pump.","হ্যালো, আমি ৩বি ফ্ল্যাটের কবির। পানির পাম্পে সমস্যা আছে।",2,"নিজের পরিচয় ও সমস্যা পরিষ্কারভাবে বলা হয়েছে।"],
["Hello. My flat water pump is broken.","হ্যালো। আমার ফ্ল্যাটের পানির পাম্প নষ্ট।",1,"বোঝা যায়, কিন্তু নিজের পরিচয় ও ফ্ল্যাট নম্বর বলা উচিত।"],
["Hello. I am calling for water problem. Please come.","হ্যালো। আমি পানির সমস্যার জন্য ফোন করেছি। দয়া করে আসুন।",0,"the water problem বা a problem with the water বলতে হবে (article ভুল)। আর কী সমস্যা তা স্পষ্ট নয়।"]]},
{n:"Oh, I see. What is wrong with it exactly?",o:[
["The pump does not start. There is no water in the kitchen or bathroom.","পাম্প চালু হচ্ছে না। রান্নাঘরে বা বাথরুমে পানি নেই।",2,"সহজ, পরিষ্কার ও সঠিক বাক্য।"],
["The pump is not work. No water coming.","পাম্প কাজ করছে না। পানি আসছে না।",0,"is not work ভুল, does not work বা is not working হবে। No water is coming বলতে হবে।"],
["It is not good. Water is a problem.","এটা ভালো নয়। পানি একটা সমস্যা।",1,"ভাবটা বোঝা যায়, কিন্তু অস্পষ্ট। কী ঘটছে তা নির্দিষ্টভাবে বলুন।"]]},
{n:"When did it stop working?",o:[
["It stopped yesterday evening. We have no water since then.","এটা গতকাল সন্ধ্যায় বন্ধ হয়েছে। তখন থেকে আমাদের পানি নেই।",1,"প্রায় ঠিক, তবে since then-এর সঙ্গে We have had no water হবে।"],
["It stopped yesterday evening. We have had no water since then.","এটা গতকাল সন্ধ্যায় বন্ধ হয়েছে। তখন থেকে আমাদের পানি নেই।",2,"সময় ও ফলাফল ঠিক grammar-এ বলা হয়েছে। since-এর সঙ্গে have had সঠিক।"],
["I do not remember. Maybe long time.","আমার মনে নেই। হয়তো অনেক সময়।",0,"অস্পষ্ট ও সাহায্যকারী নয়। a long time হবে, আর সময় আন্দাজ করে বলুন।"]]},
{n:"That is a problem. Is there anything else wrong in the flat?",o:[
["Yes, there is also a gas problem. The stove flame is very weak.","হ্যাঁ, গ্যাসেরও সমস্যা আছে। চুলার আগুন খুব দুর্বল।",2,"দ্বিতীয় সমস্যা পরিষ্কারভাবে ও সঠিক বাক্যে বলা হয়েছে।"],
["Yes, gas is also problem. Stove is not burning.","হ্যাঁ, গ্যাসও সমস্যা। চুলা জ্বলছে না।",0,"gas is also a problem হবে (article বাদ)। আর weak flame বা not lighting বলা স্বাভাবিক।"],
["Yes, the gas is not good too.","হ্যাঁ, গ্যাসও ভালো নয়।",1,"বোঝা যায়, কিন্তু too বাক্যের শেষে নয়, also-এর সঙ্গে ব্যবহার ভালো। আর অস্পষ্ট।"]]},
{n:"Okay, I understand. I will send a mechanic. Is tomorrow morning fine for you?",o:[
["Yes, tomorrow morning is fine. Thank you very much for your help.","হ্যাঁ, কাল সকাল ঠিক আছে। সাহায্যের জন্য অনেক ধন্যবাদ।",2,"নিশ্চিত করা ও ধন্যবাদ, ভদ্র উত্তর।"],
["Tomorrow is late. Please send today.","কাল দেরি হবে। দয়া করে আজ পাঠান।",1,"জরুরি অবস্থা বোঝানো যায়, কিন্তু Could you send someone today if possible? বললে ভদ্র হতো।"],
["Yes, okay. But you must fix it fast or I will go.","হ্যাঁ, ঠিক আছে। কিন্তু দ্রুত ঠিক করতে হবে, নইলে আমি চলে যাব।",0,"হুমকির সুর রূঢ়। বাড়িওয়ালার সঙ্গে ভদ্রভাবে কথা বলা উচিত।"]]}
]}
];

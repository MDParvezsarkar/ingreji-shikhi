const BC1=[
{id:"job-interview",t:"ঢাকার কোম্পানিতে জব ইন্টারভিউ",ic:"💼",lv:"B1",sit:"তুমি ঢাকার একটি কোম্পানিতে চাকরির ইন্টারভিউ দিচ্ছ। ইন্টারভিউয়ার তোমাকে কিছু প্রশ্ন করছেন।",npc:"Sara",turns:[
{n:"Good morning. Please have a seat. Can you tell me a little about yourself?",o:[
["Myself Rahim. I have completed my graduation from Dhaka University.","আমি রহিম। আমি ঢাকা বিশ্ববিদ্যালয় থেকে গ্রাজুয়েশন শেষ করেছি।",0,"Myself Rahim নয়, I am Rahim বলতে হবে। Myself দিয়ে নিজের পরিচয় দেওয়া ভুল।"],
["Good morning. I am a recent graduate in business, and I enjoy working with people.","শুভ সকাল। আমি সদ্য ব্যবসায় গ্রাজুয়েট, আর মানুষের সঙ্গে কাজ করতে ভালোবাসি।",2,"ভদ্র শুভেচ্ছা দিয়ে শুরু এবং পরিষ্কার, প্রাসঙ্গিক পরিচয়। ইন্টারভিউয়ের জন্য উপযুক্ত।"],
["I am a student. I want this job.","আমি একজন ছাত্র। আমি এই চাকরিটা চাই।",1,"উত্তর খুব ছোট ও রূঢ় শোনায়। শুভেচ্ছা ও আরও তথ্য যোগ করা ভালো।"]]},
{n:"Why do you want to work at our company?",o:[
["I think it is a good company and I want to work here.","আমার মনে হয় এটি ভালো কোম্পানি এবং আমি এখানে কাজ করতে চাই।",1,"ঠিক আছে, কিন্তু অস্পষ্ট। নির্দিষ্ট কারণ বললে ভালো হতো।"],
["Because your company give good salary and I need money.","কারণ আপনার কোম্পানি ভালো বেতন দেয় এবং আমার টাকা দরকার।",0,"company give নয়, company gives হবে। তাছাড়া শুধু টাকার কথা বলা ইন্টারভিউতে ভালো নয়।"],
["I admire your company's growth, and I think my skills match this role well.","আমি আপনার কোম্পানির প্রবৃদ্ধির প্রশংসা করি, আর মনে করি আমার দক্ষতা এই পদের সঙ্গে মানানসই।",2,"নির্দিষ্ট ও পেশাদার কারণ। admire ও match this role ভালো শব্দচয়ন।"]]},
{n:"What would you say is your biggest strength?",o:[
["I am very strong person. Everybody say I am best.","আমি খুব শক্তিশালী মানুষ। সবাই বলে আমি সেরা।",0,"a very strong person হবে (a বাদ গেছে) এবং Everybody says হবে। কথাও অহংকারী শোনায়।"],
["I am hardworking.","আমি পরিশ্রমী।",1,"সঠিক, কিন্তু একটি শব্দে শেষ। উদাহরণ বা কারণ যোগ করলে ভালো হয়।"],
["My biggest strength is that I learn fast and I always meet my deadlines.","আমার সবচেয়ে বড় শক্তি হলো আমি দ্রুত শিখি এবং সবসময় সময়মতো কাজ শেষ করি।",2,"স্পষ্ট বাক্য, সঠিক গঠন এবং কাজের সঙ্গে সম্পর্কিত শক্তি।"]]},
{n:"Can you describe a difficult situation you handled at university or work?",o:[
["Yes, there was a hard project, but we finished it.","হ্যাঁ, একটা কঠিন প্রজেক্ট ছিল, কিন্তু আমরা শেষ করেছি।",1,"ঠিক আছে, কিন্তু কীভাবে সামলালে তা বলা হয়নি। বিস্তারিত দরকার।"],
["Yes, I have face many difficult situations in my life.","হ্যাঁ, আমি জীবনে অনেক কঠিন পরিস্থিতির মুখোমুখি হয়েছি।",0,"have face নয়, have faced হবে। তাছাড়া নির্দিষ্ট উদাহরণ দেওয়া হয়নি।"],
["Once, our group project was late. I organized the team, and we finished on time.","একবার আমাদের গ্রুপ প্রজেক্ট পিছিয়ে পড়েছিল। আমি দল গুছিয়েছিলাম এবং আমরা সময়মতো শেষ করেছি।",2,"ছোট গল্প আকারে নির্দিষ্ট উদাহরণ ও ফলাফল। খুব ভালো।"]]},
{n:"Thank you. Do you have any questions for us?",o:[
["Yes, what is the salary will be and when I can join?","হ্যাঁ, বেতন কত হবে আর আমি কবে যোগ দিতে পারব?",0,"শব্দক্রম ভুল। what will the salary be এবং when can I join হবে।"],
["No question. Just tell me when I will get the result.","কোনো প্রশ্ন নেই। শুধু বলুন আমি কবে ফলাফল পাব।",1,"আগ্রহ দেখায় না এবং আদেশের সুরে শোনায়। Could you tell me... বললে ভদ্র হতো।"],
["Yes, what would a typical day look like in this role?","হ্যাঁ, এই পদে একটি সাধারণ দিন কেমন হবে?",2,"আগ্রহ ও পেশাদারিত্ব দেখায়। would ব্যবহার সুন্দর।"]]}
]},
{id:"team-disagree",t:"টিম মিটিংয়ে ভদ্রভাবে দ্বিমত",ic:"🗣️",lv:"B1",sit:"তুমি অফিসের টিম মিটিংয়ে আছ। সহকর্মী একটি পরিকল্পনা দিয়েছে, কিন্তু তুমি একমত নও। ভদ্রভাবে তোমার মত জানাতে হবে।",npc:"Rahim",turns:[
{n:"So, I suggest we launch the new app next week. What do you all think?",o:[
["No, you are wrong. We cannot launch next week.","না, আপনি ভুল। আমরা আগামী সপ্তাহে লঞ্চ করতে পারব না।",1,"বক্তব্য পরিষ্কার, কিন্তু সরাসরি You are wrong বলা রূঢ়। I see your point, but... বললে নরম হয়।"],
["I am not agree with you. It is too early.","আমি আপনার সঙ্গে একমত নই। এটা খুব তাড়াতাড়ি।",0,"am not agree নয়, I do not agree বা I am not sure I agree হবে। Agree ক্রিয়া, বিশেষণ নয়।"],
["I see your point, but I am not sure we are ready yet.","আমি আপনার কথা বুঝছি, কিন্তু আমরা প্রস্তুত কিনা নিশ্চিত নই।",2,"প্রথমে সম্মান দেখিয়ে তারপর নরমভাবে দ্বিমত। আদর্শ পদ্ধতি।"]]},
{n:"Why do you think we are not ready? We have tested it already.",o:[
["Because there is many bugs, I think.","কারণ অনেক বাগ আছে, আমার মনে হয়।",0,"there is many নয়, there are many bugs হবে। many এর সঙ্গে বহুবচন ক্রিয়া।"],
["The testing was good, but we haven't checked it on older phones yet.","টেস্টিং ভালো ছিল, কিন্তু আমরা পুরনো ফোনে এখনো পরীক্ষা করিনি।",2,"ইতিবাচক কথা দিয়ে শুরু, তারপর নির্দিষ্ট কারণ। বিশ্বাসযোগ্য।"],
["I just feel it is not ready.","আমার শুধু মনে হচ্ছে এটা প্রস্তুত নয়।",1,"কোনো প্রমাণ বা কারণ নেই। যুক্তি দিলে দ্বিমত শক্তিশালী হয়।"]]},
{n:"Okay, but waiting will cost us money. What do you suggest?",o:[
["We should to wait two weeks and fix.","আমাদের দুই সপ্তাহ অপেক্ষা করে ঠিক করা উচিত।",0,"should to নয়, should wait হবে। should এর পরে to বসে না, আর fix এর কর্ম দরকার।"],
["We can wait. It is up to you.","আমরা অপেক্ষা করতে পারি। সিদ্ধান্ত আপনার।",1,"নিজের পরামর্শ দেওয়া হয়নি। উদাসীন শোনায়।"],
["How about we wait two weeks? That gives us time to fix the problems.","দুই সপ্তাহ অপেক্ষা করলে কেমন হয়? তাতে সমস্যাগুলো ঠিক করার সময় পাব।",2,"How about দিয়ে সুন্দর প্রস্তাব এবং কারণসহ। সহযোগিতার সুর আছে।"]]},
{n:"Two weeks is too long for the manager. Can we compromise?",o:[
["Yes, we can make compromise in ten days.","হ্যাঁ, আমরা দশ দিনে আপস করতে পারি।",0,"make compromise নয়, reach a compromise বা compromise on ten days হবে। collocation ভুল।"],
["Sure. Maybe ten days, and we test only the main features first?","অবশ্যই। হয়তো দশ দিন, আর আমরা আগে শুধু প্রধান ফিচারগুলো পরীক্ষা করব?",2,"আপসে রাজি এবং বাস্তব সমাধান দিয়েছে। প্রশ্নের সুরে নম্র।"],
["No compromise. My idea is final.","কোনো আপস নয়। আমার মতই চূড়ান্ত।",1,"নমনীয়তা নেই, টিম মিটিংয়ে এটা রূঢ় শোনায়।"]]},
{n:"Alright, ten days then. Shall I tell the manager?",o:[
["Yes, tell. I already said everything.","হ্যাঁ, বলুন। আমি সব বলেছি।",1,"আদেশের মতো ও বিরক্ত শোনায়। Please যোগ করলে ভালো।"],
["Yes, please tell to the manager that we need more time.","হ্যাঁ, ম্যানেজারকে বলুন আমাদের আরও সময় দরকার।",0,"tell to নয়, tell the manager হবে। tell এর পরে সরাসরি ব্যক্তি আসে।"],
["Yes, please. Thanks for listening to my concerns.","হ্যাঁ, দয়া করে। আমার উদ্বেগগুলো শোনার জন্য ধন্যবাদ।",2,"ধন্যবাদ জানিয়ে ভদ্রভাবে শেষ। সম্পর্ক ভালো থাকে।"]]}
]},
{id:"late-delivery",t:"ফোনে দেরিতে ডেলিভারির অভিযোগ",ic:"📞",lv:"B1",sit:"তুমি একটি অনলাইন শপের কাস্টমার সার্ভিস স্টাফ। একজন কাস্টমার ফোন করে দেরিতে ডেলিভারির জন্য অভিযোগ করছেন।",npc:"Busrah",turns:[
{n:"Hello, I ordered a package three days ago and it still has not arrived. This is unacceptable!",o:[
["Sorry for the inconvenience. Please tell me your order number, I will checking.","অসুবিধার জন্য দুঃখিত। আপনার অর্ডার নম্বর বলুন, আমি দেখছি।",0,"I will checking নয়, I will check বা I am checking হবে। will এর পরে ক্রিয়ার মূল রূপ।"],
["Wait. Give me your order number.","অপেক্ষা করুন। আপনার অর্ডার নম্বর দিন।",1,"রূঢ় ও আদেশের সুর। ক্ষমা চেয়ে Could I have... বলা উচিত।"],
["I am very sorry for the delay. Could I have your order number, please?","দেরির জন্য আমি খুবই দুঃখিত। আপনার অর্ডার নম্বরটা পেতে পারি কি?",2,"ক্ষমা চেয়ে ভদ্রভাবে তথ্য চেয়েছে। কাস্টমার সার্ভিসের আদর্শ উত্তর।"]]},
{n:"It is 4582. I paid extra for fast delivery!",o:[
["Okay, hold.","ঠিক আছে, ধরুন।",1,"খুব সংক্ষিপ্ত ও অভদ্র শোনায়। কারণ ও ভদ্রতা যোগ করুন।"],
["Thank you. Let me check the system. Please hold for a moment.","ধন্যবাদ। আমি সিস্টেম দেখছি। দয়া করে এক মুহূর্ত অপেক্ষা করুন।",2,"ধন্যবাদ, কাজের ব্যাখ্যা ও ভদ্র অনুরোধ। পেশাদার।"],
["Yes, I am checking now. Please wait, I look the system.","হ্যাঁ, আমি এখন দেখছি। অপেক্ষা করুন, আমি সিস্টেম দেখি।",0,"I look the system নয়, I am looking at the system বা I will check the system হবে। look এর পরে at লাগে।"]]},
{n:"Well? What does it say?",o:[
["The parcel is delay. Maybe it will come tomorrow.","পার্সেল দেরি। হয়তো কাল আসবে।",0,"is delay নয়, is delayed হবে। delay ক্রিয়া, তাই কর্মবাচ্যে delayed।"],
["It says the parcel is at our Dhaka hub. It was delayed by heavy rain.","এখানে লেখা পার্সেলটি আমাদের ঢাকা হাবে আছে। ভারী বৃষ্টির কারণে দেরি হয়েছে।",2,"স্পষ্ট তথ্য ও কারণ। সৎ এবং সহায়ক।"],
["I do not know exactly. Maybe tomorrow.","আমি ঠিক জানি না। হয়তো কাল।",1,"অস্পষ্ট। কাস্টমারকে আরও নির্দিষ্ট তথ্য দেওয়া উচিত।"]]},
{n:"That is not good enough. What are you going to do about it?",o:[
["It is not my fault, madam. You must wait.","এটা আমার দোষ নয়, ম্যাডাম। আপনাকে অপেক্ষা করতেই হবে।",1,"দোষ এড়ানো ও আদেশের সুর। কাস্টমারকে রাগিয়ে দিতে পারে।"],
["I will tell to delivery team and they will call back you.","আমি ডেলিভারি টিমকে বলব এবং তারা আপনাকে ফোন করবে।",0,"tell to নয়, tell the delivery team হবে; call back you নয়, call you back হবে।"],
["I understand. I will contact the delivery team and call you back within an hour.","আমি বুঝতে পারছি। আমি ডেলিভারি টিমের সঙ্গে যোগাযোগ করে এক ঘণ্টার মধ্যে আপনাকে ফোন করব।",2,"সহানুভূতি ও নির্দিষ্ট সময়সহ সমাধান। কাস্টমার আশ্বস্ত হবে।"]]},
{n:"Fine. And will I get my delivery charge back?",o:[
["Maybe. I must ask my manager first.","হয়তো। আমাকে আগে ম্যানেজারকে জিজ্ঞেস করতে হবে।",1,"সৎ, কিন্তু অস্পষ্ট ও কম সাহায্যকারী। কখন জানাবেন তা বলা উচিত।"],
["Yes, we will give refund the delivery charge for you.","হ্যাঁ, আমরা আপনার জন্য ডেলিভারি চার্জ ফেরত দেব।",0,"give refund the charge নয়, refund the delivery charge বা give you a refund হবে।"],
["Yes, we will refund the extra delivery fee to your account today.","হ্যাঁ, আমরা আজই অতিরিক্ত ডেলিভারি ফি আপনার অ্যাকাউন্টে ফেরত দেব।",2,"পরিষ্কার প্রতিশ্রুতি ও সঠিক ক্রিয়া refund। ভদ্র ও পেশাদার।"]]}
]},
{id:"restaurant-order",t:"রেস্টুরেন্টে খাবার অর্ডার",ic:"🍽️",lv:"A2",sit:"তুমি বন্ধুর সঙ্গে একটি রেস্টুরেন্টে গেছ। ওয়েটারের সঙ্গে কথা বলে খাবার অর্ডার করবে।",npc:"Sara",turns:[
{n:"Welcome! Table for how many people?",o:[
["We are two person. Give us a table.","আমরা দুই জন। আমাদের একটা টেবিল দিন।",0,"two person নয়, two people হবে। Give us a table আদেশের মতো, Could we have... ভদ্র।"],
["Two.","দুইজন।",1,"বোঝা যায়, কিন্তু খুব সংক্ষিপ্ত। Table for two, please বলা ভালো।"],
["Table for two, please. Near the window, if possible.","দুজনের টেবিল, প্লিজ। সম্ভব হলে জানালার কাছে।",2,"ভদ্র, পরিষ্কার এবং if possible দিয়ে নরম অনুরোধ।"]]},
{n:"Here is the menu. Are you ready to order?",o:[
["I want chicken biryani.","আমি চিকেন বিরিয়ানি চাই।",1,"বোঝা যায়, কিন্তু I would like... বললে বেশি ভদ্র শোনায়।"],
["Yes, I will having one chicken biryani.","হ্যাঁ, আমি একটা চিকেন বিরিয়ানি নেব।",0,"will having নয়, I will have বা I would like হবে। will এর পরে ক্রিয়ার মূল রূপ।"],
["Yes, I would like the chicken biryani, please.","হ্যাঁ, আমি চিকেন বিরিয়ানি নিতে চাই, প্লিজ।",2,"I would like অর্ডারের জন্য সবচেয়ে ভদ্র ও স্বাভাবিক।"]]},
{n:"Would you like something to drink with that?",o:[
["Water.","পানি।",1,"বোঝা যায়, কিন্তু রূঢ়। please ও পূর্ণ বাক্য ভালো।"],
["Yes, I like a cold drink and water.","হ্যাঁ, আমি ঠান্ডা পানীয় আর পানি পছন্দ করি।",0,"I like মানে সাধারণ পছন্দ। অর্ডারে I would like বলতে হয়।"],
["Yes, a glass of water and a mango lassi, please.","হ্যাঁ, এক গ্লাস পানি আর একটা আমের লাচ্ছি, প্লিজ।",2,"নির্দিষ্ট অর্ডার ও please। স্বাভাবিক ও ভদ্র।"]]},
{n:"Of course. Do you want it spicy, or would you like it mild?",o:[
["Please make it less spicy, I am not tolerate hot.","একটু কম ঝাল করুন, আমি ঝাল সহ্য করতে পারি না।",0,"am not tolerate নয়, I cannot tolerate বা I cannot eat hot food হবে।"],
["Not too spicy, please. I cannot eat very hot food.","বেশি ঝাল না, প্লিজ। আমি খুব ঝাল খাবার খেতে পারি না।",2,"পরিষ্কার চাহিদা ও কারণ, সঠিক ব্যাকরণ।"],
["Spicy is okay.","ঝাল ঠিক আছে।",1,"অস্পষ্ট। কতটা ঝাল তা পরিষ্কার নয়।"]]},
{n:"Here is your bill. Would you like to pay by cash or card?",o:[
["Card. Quick please.","কার্ড। তাড়াতাড়ি প্লিজ।",1,"বোঝা যায়, কিন্তু তাড়া দেওয়া অভদ্র শোনায়।"],
["I will pay by card, please. Thank you for the nice meal.","আমি কার্ডে দেব, প্লিজ। সুন্দর খাবারের জন্য ধন্যবাদ।",2,"ভদ্র ও পূর্ণ বাক্য, শেষে ধন্যবাদ।"],
["I will pay with cash. How much it is?","আমি নগদে দেব। কত হয়েছে?",0,"How much it is নয়, How much is it? হবে। প্রশ্নে ক্রিয়া আগে আসে।"]]}
]},
{id:"taxi-directions",t:"পথ জিজ্ঞাসা ও সিএনজি ভাড়া",ic:"🛺",lv:"A2",sit:"তুমি ঢাকায় পথ হারিয়েছ এবং ধানমন্ডি লেকে যেতে চাও। একজন পথচারীর কাছে পথ জেনে সিএনজিতে যাবে।",npc:"Rahim",turns:[
{n:"Hello, you look lost. Can I help you?",o:[
["Yes, I am lost. Dhanmondi Lake is where?","হ্যাঁ, আমি পথ হারিয়েছি। ধানমন্ডি লেক কোথায়?",0,"Dhanmondi Lake is where নয়, Where is Dhanmondi Lake? হবে। প্রশ্নে where আগে বসে।"],
["Where is Dhanmondi Lake? Tell me quickly.","ধানমন্ডি লেক কোথায়? তাড়াতাড়ি বলুন।",1,"প্রশ্ন ঠিক, কিন্তু তাড়া দেওয়া রূঢ় শোনায়।"],
["Yes, please. Excuse me, how can I get to Dhanmondi Lake?","হ্যাঁ, প্লিজ। মাফ করবেন, ধানমন্ডি লেকে কীভাবে যাব?",2,"Excuse me ও please দিয়ে ভদ্র এবং How can I get to... নিখুঁত প্রশ্ন।"]]},
{n:"It is a bit far from here. You can take a CNG or a rickshaw.",o:[
["Okay.","ঠিক আছে।",1,"বোঝা যায়, কিন্তু কথোপকথন এগোয় না। পছন্দ জানানো ভালো।"],
["I will go by walking.","আমি হেঁটে যাব।",0,"by walking নয়, on foot বা I will walk হবে।"],
["A CNG is better. Where can I find one?","সিএনজি ভালো হবে। কোথায় পাব?",2,"পছন্দ জানিয়ে পরের প্রশ্ন করেছে। স্বাভাবিক ও সহজ।"]]},
{n:"There is a CNG stand near that bus stop. Just walk straight.",o:[
["Thank you. How many minute it will take to walk?","ধন্যবাদ। হেঁটে যেতে কত মিনিট লাগবে?",0,"How many minute নয়, How many minutes will it take? হবে।"],
["Thank you very much. Is it far from here?","অনেক ধন্যবাদ। এটা কি এখান থেকে দূরে?",2,"ধন্যবাদ জানিয়ে সঠিক প্রশ্ন। সরল ও শুদ্ধ।"],
["Okay, thanks.","ঠিক আছে, ধন্যবাদ।",1,"ভদ্র, কিন্তু আরও জানতে চাওয়া যেত।"]]},
{n:"Where are you going?",o:[
["Dhanmondi. Go.","ধানমন্ডি। চলো।",1,"আদেশের মতো ও রূঢ়। To Dhanmondi Lake, please বলুন।"],
["Please take me Dhanmondi Lake. How much you will take?","আমাকে ধানমন্ডি লেকে নিন। কত নেবেন?",0,"take me to Dhanmondi Lake (to বাদ গেছে) এবং How much will you charge? হবে।"],
["To Dhanmondi Lake, please. How much will it cost?","ধানমন্ডি লেকে, প্লিজ। কত ভাড়া হবে?",2,"গন্তব্য ও ভাড়া একসঙ্গে ভদ্রভাবে জিজ্ঞেস করেছে।"]]},
{n:"It will be 250 taka. Is that okay?",o:[
["Please make cheap the fare, 150 taka is enough for me.","ভাড়া সস্তা করুন, আমার জন্য ১৫০ টাকা যথেষ্ট।",0,"make cheap নয়, lower the fare বা Can you reduce it? হবে।"],
["That is a little high. Can you do 200 taka, please?","এটা একটু বেশি। ২০০ টাকায় হবে কি?",2,"নম্রভাবে দরদাম। Can you... please ভদ্র ও স্বাভাবিক।"],
["No. Too much.","না। অনেক বেশি।",1,"বোঝা যায়, কিন্তু রূঢ়। বিকল্প দাম প্রস্তাব করা ভালো।"]]}
]},
{id:"open-account",t:"ব্যাংক অ্যাকাউন্ট খোলা",ic:"🏦",lv:"B1",sit:"তুমি একটি ব্যাংকের শাখায় গেছ নতুন সেভিংস অ্যাকাউন্ট খুলতে। ব্যাংক কর্মকর্তা তোমাকে সাহায্য করছেন।",npc:"Busrah",turns:[
{n:"Good afternoon. How can I help you today?",o:[
["I am wanting to open a savings account.","আমি একটি সেভিংস অ্যাকাউন্ট খুলতে চাইছি।",0,"I am wanting নয়, I want বা I would like হবে। want সাধারণত continuous রূপে ব্যবহার হয় না।"],
["Good afternoon. I would like to open a savings account, please.","শুভ অপরাহ্ন। আমি একটি সেভিংস অ্যাকাউন্ট খুলতে চাই, প্লিজ।",2,"শুভেচ্ছা ও I would like to দিয়ে ভদ্র, পরিষ্কার অনুরোধ।"],
["I want an account.","আমি একটা অ্যাকাউন্ট চাই।",1,"বোঝা যায়, কিন্তু রূঢ় ও অস্পষ্ট। কোন ধরনের অ্যাকাউন্ট তাও বলা হয়নি।"]]},
{n:"Certainly. Do you want a savings account or a current account?",o:[
["Savings.","সেভিংস।",1,"সঠিক, কিন্তু একটি শব্দে। পূর্ণ বাক্যে ভদ্রতা দেখানো ভালো।"],
["I need savings account because I am save money.","আমার সেভিংস অ্যাকাউন্ট দরকার কারণ আমি টাকা জমাই।",0,"I am save নয়, I want to save বা I save হবে; এবং a savings account (a বাদ গেছে)।"],
["A savings account, please. I would like to save money every month.","একটি সেভিংস অ্যাকাউন্ট, প্লিজ। আমি প্রতি মাসে টাকা জমাতে চাই।",2,"পছন্দ ও কারণ দুটোই পরিষ্কার। সঠিক ব্যাকরণ।"]]},
{n:"Sure. Do you have your national ID card and a passport-size photo with you?",o:[
["Yes.","হ্যাঁ।",1,"সঠিক, কিন্তু খুব ছোট। কাগজ দেখানো বা ধন্যবাদ বলা ভালো।"],
["Yes, I have brought my NID, but photo I did not bring.","হ্যাঁ, আমি এনআইডি এনেছি, কিন্তু ছবি আনিনি।",0,"শব্দক্রম ভুল। but I did not bring a photo হবে।"],
["Yes, I have both of them. Here you are.","হ্যাঁ, আমার কাছে দুটোই আছে। এই নিন।",2,"স্বাভাবিক ও ভদ্র। Here you are কাগজ দেওয়ার সময় ব্যবহৃত বাক্য।"]]},
{n:"Thank you. Please fill in this form. Do you need any help?",o:[
["Yes, what is mean this part?","হ্যাঁ, এই অংশের মানে কী?",0,"what is mean নয়, What does this part mean? হবে।"],
["Yes, could you please explain this part about the nominee?","হ্যাঁ, নমিনি সম্পর্কিত এই অংশটা কি দয়া করে বুঝিয়ে দেবেন?",2,"Could you please দিয়ে ভদ্র অনুরোধ এবং নির্দিষ্ট প্রশ্ন।"],
["No, I do not need help.","না, আমার সাহায্য লাগবে না।",1,"ভদ্র, কিন্তু একটু শুষ্ক। No, thank you, I can manage বললে নরম শোনায়।"]]},
{n:"All done. The minimum opening deposit is 500 taka. Would you like a debit card too?",o:[
["Yes, please. How long will it take to receive the card?","হ্যাঁ, প্লিজ। কার্ড পেতে কতদিন লাগবে?",2,"সম্মতি ও প্রাসঙ্গিক প্রশ্ন। সঠিক ও ভদ্র।"],
["Yes, I want card. When it will come to my hand?","হ্যাঁ, আমি কার্ড চাই। কখন এটা আমার হাতে আসবে?",0,"When it will come নয়, When will it come? হবে; এবং a debit card (a বাদ গেছে)।"],
["Okay, give card.","ঠিক আছে, কার্ড দিন।",1,"বোঝা যায়, কিন্তু আদেশের মতো। Yes, please বলা ভালো।"]]}
]}
];

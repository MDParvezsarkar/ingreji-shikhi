const BC2=[
{id:"doctor",t:"ডাক্তারের কাছে লক্ষণ বলা",ic:"🩺",lv:"A2",sit:"আপনার তিন দিন ধরে জ্বর ও গলাব্যথা। আপনি ডাক্তারের চেম্বারে গিয়ে নিজের সমস্যা বলছেন।",npc:"Sara",turns:[
{n:"Hello, please sit down. What seems to be the problem today?",o:[
["I have a fever and a sore throat since three days.","আমার তিন দিন ধরে জ্বর ও গলাব্যথা।",0,"ভুল: since three days। সময়ের পরিমাণের আগে for বসে: for three days।"],
["Hello, doctor. I've had a fever and a sore throat for three days.","নমস্কার ডাক্তার। আমার তিন দিন ধরে জ্বর ও গলাব্যথা।",2,"চমৎকার! সঠিক tense (have had) ও for ব্যবহার হয়েছে, বিনয়ীও।"],
["I am sick. Fever.","আমি অসুস্থ। জ্বর।",1,"বোঝা যায়, কিন্তু খুব ছোট ও অসম্পূর্ণ। পুরো বাক্যে বলুন।"]]},
{n:"I see. Do you have any other symptoms, like a cough or a headache?",o:[
["Yes, I also have a headache, and my body aches a lot.","হ্যাঁ, মাথাব্যথাও আছে, আর শরীর খুব ব্যথা করছে।",2,"ভালো উত্তর। প্রশ্নের উত্তর দিয়ে বাড়তি তথ্যও দিয়েছেন।"],
["Yes, I have headache and my body is paining much.","হ্যাঁ, মাথাব্যথা আছে আর শরীর অনেক ব্যথা করছে।",0,"ভুল: a headache (article লাগে) এবং is paining নয়, body aches বলুন।"],
["Yes.","হ্যাঁ।",1,"উত্তর ঠিক, কিন্তু ডাক্তারকে বিস্তারিত বলা দরকার।"]]},
{n:"Okay. Have you taken any medicine for it so far?",o:[
["I took some paracetamol yesterday, but it didn't help much.","গতকাল প্যারাসিটামল খেয়েছি, কিন্তু তেমন কাজ হয়নি।",2,"স্পষ্ট ও স্বাভাবিক। past simple ঠিকভাবে ব্যবহার হয়েছে।"],
["I eat paracetamol yesterday.","আমি গতকাল প্যারাসিটামল খাই।",0,"ভুল: ওষুধের জন্য take বলুন এবং yesterday-র সাথে past tense (took) হবে।"],
["Yes, medicine.","হ্যাঁ, ওষুধ।",1,"কোন ওষুধ ও ফল কী হলো, তা বলা হয়নি। আরও পরিষ্কার বলুন।"]]},
{n:"Let me check your throat. Please open your mouth and say ahh.",o:[
["Sure. Is it serious, doctor?","অবশ্যই। এটা কি গুরুতর, ডাক্তার?",2,"ভদ্র ও স্বাভাবিক, উদ্বেগও প্রকাশ পেয়েছে।"],
["No. I don't want.","না। আমি চাই না।",0,"অভদ্র ও অসম্পূর্ণ। ডাক্তারের নির্দেশে সহযোগিতা করা উচিত।"],
["Okay.","ঠিক আছে।",1,"গ্রহণযোগ্য, কিন্তু একটু শুকনো। আর কিছু যোগ করতে পারতেন।"]]},
{n:"It looks like a throat infection. I will give you some medicine. Do you have any questions?",o:[
["Thank you. How many times a day should I take it?","ধন্যবাদ। দিনে কতবার খেতে হবে?",2,"চমৎকার! ধন্যবাদ জানিয়ে দরকারি প্রশ্ন করেছেন।"],
["Please tell me, when I will be well?","বলুন, আমি কখন সুস্থ হব?",0,"ভুল: প্রশ্নে word order হবে when will I get better?"],
["No questions. Thanks.","কোনো প্রশ্ন নেই। ধন্যবাদ।",1,"ভদ্র, কিন্তু ওষুধের নিয়ম জিজ্ঞেস করা ভালো হতো।"]]}]},
{id:"hotel",t:"হোটেল চেক-ইনে সমস্যা",ic:"🏨",lv:"B1",sit:"আপনি রাতে হোটেলে পৌঁছেছেন। আপনি রুম বুক করেছিলেন, কিন্তু রিসেপশনিস্ট বলছে রুম পাওয়া যাচ্ছে না।",npc:"Rahim",turns:[
{n:"Good evening. Welcome to our hotel. Do you have a reservation?",o:[
["Good evening. Yes, I booked a double room for two nights under the name Karim.","শুভ সন্ধ্যা। হ্যাঁ, করিম নামে দুই রাতের জন্য একটি ডাবল রুম বুক করেছি।",2,"চমৎকার! নাম, রুমের ধরন ও সময় সব বলেছেন।"],
["Yes, I have booked a room, see my booking.","হ্যাঁ, রুম বুক করেছি, আমার বুকিং দেখুন।",1,"বোঝা যায়, কিন্তু বিস্তারিত নেই এবং একটু আদেশের সুর।"],
["I have a reservation in your hotel since last week.","আমি গত সপ্তাহ থেকে আপনার হোটেলে রিজার্ভেশন রেখেছি।",0,"ভুল: since last week নয়, বলুন I made a reservation last week।"]]},
{n:"Let me check. I'm sorry, but I can't find your booking in our system.",o:[
["That's strange. I have the confirmation email here. Could you check again, please?","এটা অদ্ভুত। আমার কাছে কনফার্মেশন ইমেইল আছে। আবার দেখবেন কি?",2,"শান্ত ও ভদ্র। প্রমাণ দেখিয়ে আবার চেক করতে বলেছেন।"],
["You are wrong! Find my booking now!","আপনি ভুল! এখনই আমার বুকিং খুঁজুন!",0,"রূঢ় ও অভদ্র। অভিযোগ করলেও ভদ্রভাবে বলুন।"],
["Please check again.","আবার দেখুন।",1,"ঠিক আছে, কিন্তু কারণ বা ইমেইলের কথা বললে আরও ভালো হতো।"]]},
{n:"I found it. There was a mistake, and the double rooms are full tonight. I can offer you a single room.",o:[
["I would prefer the room I booked. Do you have anything similar, or can you move me to another hotel?","আমি বুক করা রুমটাই চাই। অনুরূপ কিছু আছে, নাকি অন্য হোটেলে পাঠাবেন?",2,"দৃঢ় অথচ ভদ্র। সমাধানের বিকল্পও চেয়েছেন।"],
["Single room is okay but I am not happy.","সিঙ্গেল রুম ঠিক আছে কিন্তু আমি খুশি না।",1,"অসন্তোষ বলেছেন, কিন্তু সমাধান চাননি। এবং a single room বলা উচিত।"],
["I am not take single room. Give me double.","আমি সিঙ্গেল রুম নেব না। ডাবল দিন।",0,"ভুল: I am not take নয়, I won't take বা I don't want। আদেশের সুরও রূঢ়।"]]},
{n:"I apologize for the inconvenience. I can upgrade you to a deluxe room at the same price. Would that be acceptable?",o:[
["Yes, that sounds good. Thank you for sorting this out.","হ্যাঁ, ভালো লাগছে। সমস্যাটা মিটিয়ে দেওয়ার জন্য ধন্যবাদ।",2,"স্বাভাবিক ও ভদ্র সম্মতি, ধন্যবাদসহ।"],
["Okay, fine.","ঠিক আছে, চলবে।",1,"সম্মতি আছে, কিন্তু রুক্ষ শোনায়। ধন্যবাদ যোগ করুন।"],
["Yes, I am agree with this.","হ্যাঁ, আমি এতে রাজি আছি।",0,"ভুল: I am agree নয়, I agree বলুন।"]]},
{n:"Wonderful. Here is your key. Breakfast is from seven to ten. Is there anything else you need?",o:[
["Yes, could you send some water to my room, and what time is checkout?","হ্যাঁ, রুমে একটু পানি পাঠাবেন? আর চেকআউট কখন?",2,"ভদ্র অনুরোধ ও দরকারি প্রশ্ন, দুটোই আছে।"],
["No. Where is my room?","না। আমার রুম কোথায়?",1,"দরকারি প্রশ্ন, কিন্তু একটু রুক্ষ। Excuse me বা please যোগ করুন।"],
["Yes, send water to my room, what is the checkout time of the hotel?","হ্যাঁ, রুমে পানি পাঠান, হোটেলের চেকআউট সময় কী?",0,"আদেশের সুর, please নেই, এবং এক বাক্যে কমা জুড়ে দুই প্রশ্ন গুলিয়ে গেছে।"]]}]},
{id:"reschedule",t:"ক্লায়েন্টের মিটিং পেছানো",ic:"📞",lv:"B1",sit:"আপনি ক্লায়েন্টকে ফোন করে আগামীকালের মিটিং অন্য সময়ে নিতে চাইছেন, কারণ আপনার জরুরি কাজ পড়েছে।",npc:"Busrah",turns:[
{n:"Hello, this is Busrah speaking. How can I help you?",o:[
["Hello, Busrah. This is Rahim from Apex Solutions. I'm calling about our meeting tomorrow.","হ্যালো বুসরাহ। আমি এপেক্স সলিউশনস থেকে রহিম। আগামীকালের মিটিং নিয়ে ফোন করেছি।",2,"নিজের পরিচয় ও ফোনের উদ্দেশ্য পরিষ্কার বলেছেন।"],
["I am Rahim. I want to cancel meeting.","আমি রহিম। মিটিং বাতিল করতে চাই।",0,"ভুল: the meeting দরকার ও to cancel the meeting। এছাড়া বাতিল বলা খুব কড়া, reschedule বলুন।"],
["Hello. It's about tomorrow.","হ্যালো। আগামীকাল নিয়ে।",1,"অস্পষ্ট। নাম, কোম্পানি ও কী বিষয় তা বলা হয়নি।"]]},
{n:"Oh yes, of course. Is there a problem?",o:[
["I'm afraid something urgent has come up, so I need to ask if we can reschedule.","দুঃখিত, জরুরি কিছু এসে পড়েছে, তাই মিটিং পেছানো যাবে কি না জিজ্ঞেস করছি।",2,"ভদ্র ও পেশাদার ভঙ্গি। I'm afraid ও come up স্বাভাবিক বাক্যাংশ।"],
["Yes, tomorrow I am busy, so I cannot come.","হ্যাঁ, আগামীকাল ব্যস্ত, তাই আসতে পারব না।",1,"কারণ বোঝা যায়, কিন্তু ক্ষমা ও বিকল্প প্রস্তাব নেই, তাই একটু রূঢ়।"],
["Yes, I have an urgent work, so postpone the meeting.","হ্যাঁ, জরুরি কাজ আছে, তাই মিটিং পিছিয়ে দিন।",0,"ভুল: an urgent work নয়, some urgent work বা an urgent matter। আদেশের সুরও অভদ্র।"]]},
{n:"I understand. When would be a good time for you?",o:[
["Would Thursday morning work for you? I'm free after ten.","বৃহস্পতিবার সকাল আপনার জন্য কি চলবে? আমি দশটার পর ফ্রি।",2,"নির্দিষ্ট সময়ের প্রস্তাব, সঙ্গে নিজের সুবিধা জানিয়েছেন।"],
["Any time is okay for me.","আমার যেকোনো সময় চলবে।",1,"নমনীয়, কিন্তু নির্দিষ্ট প্রস্তাব না দিলে সিদ্ধান্ত আটকে থাকে।"],
["Thursday morning is good for me, you come at ten.","বৃহস্পতিবার সকাল ভালো, আপনি দশটায় আসুন।",0,"আদেশের সুর। ক্লায়েন্টকে বলুন: Would ten o'clock suit you?"]]},
{n:"Thursday morning is a bit difficult for me. How about Thursday afternoon at two?",o:[
["Two o'clock on Thursday works perfectly for me. Shall I send a calendar invite?","বৃহস্পতিবার দুইটা আমার জন্য ঠিক আছে। ক্যালেন্ডার ইনভাইট পাঠাব কি?",2,"সম্মতি দিয়ে পরবর্তী ধাপের প্রস্তাব দিয়েছেন, পেশাদার।"],
["Okay, Thursday at two.","ঠিক আছে, বৃহস্পতিবার দুইটায়।",1,"ঠিক আছে, কিন্তু একটু ছোট। নিশ্চিত করার বাক্য যোগ করা ভালো।"],
["Thursday afternoon at two is fine, I will came.","বৃহস্পতিবার বিকেল দুইটা ঠিক আছে, আমি আসব।",0,"ভুল: will came নয়, will come। will-এর পরে verb-এর মূল রূপ বসে।"]]},
{n:"Great. I'll put it in my diary. Thanks for letting me know in advance.",o:[
["Thank you for being so flexible, and I'm sorry for the inconvenience. See you on Thursday.","এত নমনীয় হওয়ার জন্য ধন্যবাদ, অসুবিধার জন্য দুঃখিত। বৃহস্পতিবার দেখা হবে।",2,"ধন্যবাদ ও ক্ষমা, দুটোই আছে। সুন্দর পেশাদার সমাপ্তি।"],
["Thanks. Bye.","ধন্যবাদ। বিদায়।",1,"ভদ্র, কিন্তু ক্লায়েন্টের জন্য একটু বেশি সংক্ষিপ্ত।"],
["Okay, I will see you in Thursday, thank you very much.","ঠিক আছে, বৃহস্পতিবারে দেখা হবে, অনেক ধন্যবাদ।",0,"ভুল: in Thursday নয়, on Thursday। বারের আগে on বসে।"]]}]},
{id:"qanda",t:"প্রেজেন্টেশনের পর প্রশ্নোত্তর",ic:"🎤",lv:"B2",sit:"আপনি অফিসে নতুন মার্কেটিং পরিকল্পনা নিয়ে প্রেজেন্টেশন শেষ করেছেন। এখন সহকর্মী প্রশ্ন করছেন।",npc:"Sara",turns:[
{n:"Thank you for the presentation. I'd like to ask about the budget. How did you arrive at that figure?",o:[
["Good question. We based it on last year's spending, plus a ten percent increase for online ads.","ভালো প্রশ্ন। গত বছরের খরচের ভিত্তিতে, অনলাইন বিজ্ঞাপনের জন্য দশ শতাংশ বাড়িয়ে ধরেছি।",2,"প্রশ্নের প্রশংসা করে স্পষ্ট ব্যাখ্যা দিয়েছেন।"],
["It is just our estimation.","এটা শুধু আমাদের আন্দাজ।",1,"সত্য হতে পারে, কিন্তু কোনো ব্যাখ্যা নেই, তাই দুর্বল শোনায়।"],
["I already explained it in my slide. You did not see?","আমি স্লাইডে বলেছি। আপনি দেখেননি?",0,"অভদ্র। এছাড়া ব্যাকরণও ভুল: Did you not see it? বা Didn't you see it?"]]},
{n:"I see. And what are the main risks in your plan?",o:[
["The biggest risk is timing. If the launch is delayed, we could miss the festival season.","সবচেয়ে বড় ঝুঁকি সময়। লঞ্চ দেরি হলে উৎসবের মৌসুম হাতছাড়া হতে পারে।",2,"নির্দিষ্ট ঝুঁকি ও তার ফল বলেছেন, if-conditional সঠিক।"],
["There is no any risk in my plan.","আমার পরিকল্পনায় কোনো ঝুঁকি নেই।",0,"ভুল: no any নয়, no risk বা not any risk। আর ঝুঁকি নেই বলা অবিশ্বাস্য শোনায়।"],
["Maybe some risks are there.","হয়তো কিছু ঝুঁকি আছে।",1,"অস্পষ্ট। কোন ঝুঁকি, তা বলা উচিত।"]]},
{n:"That makes sense. Do you think the team can finish everything in three months?",o:[
["I believe so, but we would need two more designers. Otherwise it might take four months.","আমার মনে হয় পারব, তবে আরও দুজন ডিজাইনার লাগবে। নইলে চার মাস লাগতে পারে।",2,"সৎ, শর্তসহ ও বাস্তবসম্মত উত্তর।"],
["Yes, definitely, no problem at all.","হ্যাঁ, অবশ্যই, কোনো সমস্যা নেই।",1,"আত্মবিশ্বাসী, কিন্তু অতি-প্রতিশ্রুতি। শর্ত বললে বিশ্বাসযোগ্য হতো।"],
["I am not knowing, maybe we can, maybe not.","আমি জানি না, হয়তো পারব, হয়তো না।",0,"ভুল: I am not knowing নয়, I'm not sure বা I don't know। know সাধারণত continuous হয় না।"]]},
{n:"Sorry, I didn't quite catch the last point about the launch date. Could you repeat that?",o:[
["Of course. What I meant was that we plan to launch on the first of March, subject to approval.","অবশ্যই। আমি বলতে চেয়েছিলাম, অনুমোদন সাপেক্ষে ১লা মার্চে লঞ্চ করার পরিকল্পনা।",2,"ভদ্রভাবে অন্য ভাষায় পুনরায় বলেছেন, যা শ্রোতার জন্য সহজ।"],
["I said it already.","আমি তো আগেই বলেছি।",0,"রূঢ় ও অভদ্র। প্রশ্নকারীকে সাহায্য করা উচিত।"],
["The launch is on March first.","লঞ্চ মার্চের ১ তারিখে।",1,"তথ্য ঠিক, কিন্তু ভদ্রতার শব্দ নেই।"]]},
{n:"Thanks, that's clear. One last question: what do you need from our department to get started?",o:[
["We need your approval on the budget by Friday and a contact person for the design team. Thank you all for listening.","শুক্রবারের মধ্যে বাজেটের অনুমোদন আর ডিজাইন টিমের একজন যোগাযোগ-ব্যক্তি লাগবে। সবাইকে ধন্যবাদ।",2,"নির্দিষ্ট চাহিদা ও শ্রোতাদের ধন্যবাদ, ভালো সমাপ্তি।"],
["Just your support, I think.","শুধু আপনাদের সমর্থন, আমার মনে হয়।",1,"ভদ্র, কিন্তু অস্পষ্ট। নির্দিষ্ট কিছু চাইলে কাজ এগোয়।"],
["You should be approving the budget fast, that is all we are needing.","আপনাদের দ্রুত বাজেট অনুমোদন করা উচিত, এটাই আমাদের দরকার।",0,"ভুল: are needing নয়, need। আদেশের সুরও কড়া। We need your approval বলুন।"]]}]},
{id:"shop",t:"দোকানে ভদ্রভাবে দরদাম",ic:"🛍️",lv:"A2",sit:"আপনি একটি দোকানে একটি জ্যাকেট কিনতে চান। দাম একটু বেশি মনে হচ্ছে, তাই ভদ্রভাবে দরদাম করবেন।",npc:"Rahim",turns:[
{n:"Welcome! Can I help you find something?",o:[
["Hello. I'm looking for a warm jacket. Can you show me some?","হ্যালো। আমি একটি গরম জ্যাকেট খুঁজছি। কয়েকটা দেখাবেন?",2,"ভদ্র ও স্পষ্ট। I'm looking for সঠিক ব্যবহার।"],
["Show me jacket.","আমাকে জ্যাকেট দেখান।",1,"বোঝা যায়, কিন্তু আদেশের সুর। Please ও Can you যোগ করুন।"],
["I am finding a jacket for me.","আমি আমার জন্য একটা জ্যাকেট খুঁজছি।",0,"ভুল: I am finding নয়, I'm looking for। বাংলা থেকে সরাসরি অনুবাদ।"]]},
{n:"This black one is very popular. It's only 3,000 taka.",o:[
["It's nice, but 3,000 is a bit too much for me. What is your best price?","সুন্দর, কিন্তু ৩০০০ আমার জন্য একটু বেশি। সর্বনিম্ন দাম কত?",2,"প্রশংসা করে ভদ্রভাবে দাম নিয়ে কথা তুলেছেন।"],
["Too expensive! You are cheating.","খুব দামি! আপনি ঠকাচ্ছেন।",0,"অভদ্র অভিযোগ। দরদামে ভদ্র থাকলে ভালো দাম মেলে।"],
["Please reduce the price.","দাম কমান।",1,"ঠিক আছে, কিন্তু কত কমাবেন তা বলা হয়নি এবং একটু শুকনো।"]]},
{n:"Okay, for you I can make it 2,700 taka. This is a good quality jacket.",o:[
["Thank you. Could you make it 2,300? I'll buy it right now.","ধন্যবাদ। ২৩০০ করা যাবে? আমি এখনই কিনব।",2,"নির্দিষ্ট দাম প্রস্তাব করেছেন ও কেনার ইচ্ছাও জানিয়েছেন।"],
["I give you 1,500 only.","আমি আপনাকে শুধু ১৫০০ দেব।",0,"ভুল: I give you নয়, I can offer you। অসম্ভব কম দাম ও কড়া সুর।"],
["No, still expensive.","না, তবুও দামি।",1,"আপত্তি স্পষ্ট, কিন্তু কোনো প্রস্তাব নেই, তাই আলোচনা থেমে যায়।"]]},
{n:"2,300 is too low. My final price is 2,500. I can't go lower.",o:[
["Hmm, can you do 2,400? That is all I can pay.","হুম, ২৪০০ হবে? এর বেশি আমি দিতে পারব না।",2,"স্বাভাবিক দরদাম, নম্র ও শেষ সীমা জানিয়েছেন।"],
["Okay, 2,500 is fine. I will take it.","ঠিক আছে, ২৫০০ চলবে। আমি নেব।",1,"গ্রহণযোগ্য, কিন্তু আর একবার দরদাম করার সুযোগ ছিল।"],
["Then I am not buying from your shop ever.","তাহলে আমি আপনার দোকান থেকে কখনো কিনব না।",0,"রূঢ় ও অপ্রয়োজনীয়। ভদ্রভাবে না বলাই ভালো।"]]},
{n:"Alright, 2,400 for you. Would you like me to wrap it?",o:[
["Yes, please. Can I pay by card, or only cash?","হ্যাঁ, দয়া করে। কার্ডে দেওয়া যাবে, নাকি শুধু নগদ?",2,"ভদ্র উত্তর ও পরের ধাপের প্রশ্ন।"],
["Yes. Take the money.","হ্যাঁ। টাকা নিন।",1,"কাজ চলে, কিন্তু রূঢ়। Please ও thank you বলুন।"],
["Yes, wrap it. I will pay in cash, how much you want?","হ্যাঁ, মুড়ে দিন। নগদে দেব, কত চান?",0,"ভুল: how much you want নয়, how much do you want, বা আরও ভালো: how much is it? ২৪০০ তো আগেই ঠিক হয়েছে।"]]}]},
{id:"colleague",t:"নতুন সহকর্মীর সাথে পরিচয়",ic:"🤝",lv:"A2",sit:"আজ আপনার নতুন অফিসের প্রথম দিন। এক সহকর্মী আপনার সাথে কথা বলতে এসেছে।",npc:"Sara",turns:[
{n:"Hi! You must be the new person. I'm Sara. Welcome to the team!",o:[
["Hi, Sara! Nice to meet you. I'm Rahim. It's my first day today.","হাই সারা! আপনার সাথে দেখা হয়ে ভালো লাগল। আমি রহিম। আজ আমার প্রথম দিন।",2,"উষ্ণ, নিজের পরিচয়সহ। চমৎকার শুরু।"],
["Yes. I am Rahim.","হ্যাঁ। আমি রহিম।",1,"ঠিক, কিন্তু শুকনো। শুভেচ্ছা জানালে আরও ভালো।"],
["Nice to meet you, I am very pleasure to know you.","আপনার সাথে দেখা হয়ে ভালো লাগল, আপনাকে চিনতে পেরে আমি খুব আনন্দ।",0,"ভুল: I am very pleasure নয়, I'm very pleased। pleasure বিশেষ্য, pleased বিশেষণ।"]]},
{n:"How are you finding the office so far? Did you find the place easily this morning?",o:[
["It's great so far. The traffic was bad, but I left early, so I got here on time.","এখন পর্যন্ত দারুণ। জ্যাম ছিল, কিন্তু আগে বেরিয়েছি, তাই সময়মতো এসেছি।",2,"কারণসহ স্বাভাবিক উত্তর, small talk-এর জন্য উপযুক্ত।"],
["Yes, it is good.","হ্যাঁ, ভালো।",1,"ঠিক, কিন্তু কথা এগোনোর মতো কিছু নেই।"],
["I came here by bus, it take two hours.","আমি বাসে এসেছি, দুই ঘণ্টা লাগে।",0,"ভুল: it take নয়, it took। অতীত ঘটনায় past tense। take তৃতীয় পুরুষে takes হয়।"]]},
{n:"That's good. Where are you from originally?",o:[
["I'm from Dhaka, but I grew up in Sylhet. What about you?","আমি ঢাকার, তবে বড় হয়েছি সিলেটে। আপনি?",2,"তথ্য দিয়ে ফিরতি প্রশ্ন করেছেন, কথোপকথন চলতে থাকে।"],
["My home is in Bangladesh.","আমার বাড়ি বাংলাদেশে।",1,"ঠিক, কিন্তু খুব সাধারণ। শহরের নাম বলুন ও ফিরতি প্রশ্ন করুন।"],
["I am coming from Dhaka since my childhood.","আমি ছোটবেলা থেকে ঢাকা থেকে আসছি।",0,"ভুল: I am coming from ... since। বলুন I'm from Dhaka বা I have lived in Dhaka since childhood।"]]},
{n:"Nice! By the way, we usually have lunch together at one. Would you like to join us?",o:[
["I'd love to, thank you! Is there a good place nearby?","খুব ভালো লাগবে, ধন্যবাদ! কাছে ভালো কোনো জায়গা আছে?",2,"আগ্রহ দেখিয়ে ধন্যবাদ জানিয়েছেন ও প্রশ্ন করেছেন।"],
["Yes, I come.","হ্যাঁ, আমি আসি।",1,"সম্মতি বোঝা যায়, কিন্তু ধন্যবাদ নেই। I'd love to বলা ভালো।"],
["No, I don't like to eat with persons I don't know.","না, অচেনা মানুষের সাথে খেতে ভালো লাগে না।",0,"অভদ্র ও অসামাজিক। আমন্ত্রণ নিতে না পারলেও ভদ্রভাবে বলুন।"]]},
{n:"Great! I'll come and get you at one. If you need anything, just ask me.",o:[
["Thanks a lot, Sara. That's very kind of you. See you at one!","অনেক ধন্যবাদ সারা। আপনি খুব দয়ালু। একটায় দেখা হবে!",2,"কৃতজ্ঞতা ও উষ্ণতা। দিনের জন্য সুন্দর সমাপ্তি।"],
["Thanks. Bye.","ধন্যবাদ। বিদায়।",1,"ভদ্র, কিন্তু অনেক ছোট ও একটু রূঢ়।"],
["Thank you, you are very kindly to me.","ধন্যবাদ, আপনি আমার প্রতি অনেক দয়ালুভাবে।",0,"ভুল: kindly ক্রিয়াবিশেষণ। বিশেষণ kind বসবে: you are very kind।"]]}]}
];

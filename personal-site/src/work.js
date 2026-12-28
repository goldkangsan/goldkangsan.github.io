import conference from "./conference.json" with {type:"json"};
import links from "./links.json" with {type:"json"};

const { study: repos, brand: b, demo, labName, labs, ride }=links;

export const sopoong = {
  id: "robotics-cup",
  url: links.sopoongUrl,
  company: "Sopoong Connect",
  team: "ValueUP Team",
  role: "Project Manager Intern",
  dates: "Mar 2026 – Jun 2026",
  program: "KAIST’s 2026 K-Robotics Startup Cup",
};
const cupCall = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=176723";

export const foDrive = {
  id: "fodrive",
  shortTitle: "FoDrive",
  title: "Recommending in-car feature bundles by driver preference",
  korean: "사용자 특성을 반영한 최적 FoD 구독 번들 추천 시스템",
  venue: "Seoul National University · BK21 Creative Day",
  date: "2026", period: "Nov 6, 2026", type: "Research",
  role: "Research planning and poster design · Team FoDrive",
  intro: "Our team proposed a way to recommend bundles of on-demand features based on how long drivers expect to use them, what they would pay and what their car supports.",
  question: "Which features would drivers subscribe to, buy outright or skip?",
  figures: [
    ["fodrive", "FoDrive poster showing how driver interviews, a choice experiment and vehicle constraints inform feature bundles.", "Team FoDrive · BK21 Creative Day, Seoul National University · Nov 6, 2026"]
  ],
  body: [
    "In one example from our poster, a driver can pay ₩10,000 a month, pay ₩300,000 once or skip a feature. The two prices break even after 30 paid months. For a driver who uses heated seats three months a year, that would take ten winters.",
    "We designed a survey with 12 choices per driver. By varying the features, prices and trial periods, we could estimate what drivers would pay. We proposed comparing only bundles the vehicle supports, then checking how each option affects driver benefit and manufacturer profit.",
    "I helped frame the research question and designed the poster with my teammates. My part was to show how the survey choices, vehicle hardware and costs would shape the final recommendations."
  ],
  action: "View proposal",
  links: [["Poster (PDF, Korean)", "/work/fodrive.pdf"]]
};

export const work = [
  {
    id: sopoong.id,
    shortTitle: "K-Robotics Startup Cup",
    title: sopoong.program,
    venue: sopoong.company+" · "+sopoong.team, venueUrl: sopoong.url,
    role: sopoong.role,
    date: "2026", period: sopoong.dates, type: "Industry",
    intro: "At Sopoong Connect, I scouted robotics startups and helped review applications and pitches. Of 69 teams that applied, 10 advanced to the final.",
    question: "What would you search for besides “robotics”?",
    figures: [
      ["roboticsKickoff", "Startup teams and organizers gathered in front of the KAIST stage at kickoff.", "Kickoff at KAIST"]
    ],
    body: [
      "A company building warehouse robots might advertise faster order picking. I classified robotics and physical AI technologies by function so I could search for the capabilities behind the product, from object detection to navigation.",
      "I used those search terms to identify teams to invite. After the written reviews and pitch evaluations, I helped organize the kickoff for the 10 finalists. The final took place in Daejeon on June 10."
    ],
    materials: [
      {image:"roboticsCall", original:"roboticsCallOriginal", title:"Call for teams",
       alt:"2026 K-Robotics Startup Cup recruitment poster with the April 5 deadline and June 10 final.",
       caption:"Applications ran from March 16 to April 5. The call was open to aspiring founders and early-stage robotics companies.",
       credit:"Sopoong Connect · K-Startup (KISED) · KOGL Type 1", source:cupCall},
      {image:"roboticsScouting", title:"How I searched for teams",
       alt:"인식, 제어, 하드웨어 등 기술 분류별로 한영 검색어와 참고 문헌을 나눈 표.",
       caption:"I paired Korean and English search terms with references. For example, I listed object detection under computer vision and SLAM (simultaneous localization and mapping) under localization."},
      {image:"roboticsReflection", title:"Internship retrospective",
       alt:"프로그램의 시작과 끝을 모두 경험하며 여러 기관의 소통과 분야별 생태계를 이해하는 기획의 중요성을 배웠다.",
       caption:"I joined as an engineering student interested in robotics. Looking back, I wrote about the time it took to coordinate the different organizations and the value of understanding the industry before planning recruitment."}
    ],
    links: [["Call for applications", cupCall],["Finals preview", "https://zdnet.co.kr/view/?no=20260605082447"]]
  },
  {
    id: "esk",
    shortTitle: "In-car voice assistants",
    title: conference.title,
    authors: [b.first, conference.coauthor],
    venue: "ESK Fall Conference", venueUrl: conference.url,
    date: conference.date.slice(0,4), type: "Research",
    role: "First author and presenter",
    method: "Survey of 26 drivers",
    format: "Oral presentation · Session "+conference.session,
    period: "Nov 20, 2026",
    intro: "Twenty-six drivers recalled 162 requests to in-car voice assistants. Navigation and place search accounted for 53 requests, followed by vehicle control with 45.",
    highlight: "Nine of 26 drivers described 18 times they checked information or took an extra step. They still counted 10 of those requests as complete.",
    lead: "One driver asked for public parking and got a list of nearby lots. The driver considered the search complete, even though they used a phone to check parking fees and lot sizes.",
    question: "When does a driver consider a voice request complete?",
    requests: [
      ["Navigation & places", 53],
      ["Vehicle control", 45],
      ["Information", 25],
      ["Music", 18],
      ["Calls & services", 13],
      ["Chat & learning", 8]
    ],
    figures: [
      ["eskTaxonomy", "Six categories of voice requests. Navigation and place search accounted for 53, vehicle control 45, information 25, music 18, communication and services 13, and conversation and learning 8.", "We grouped 162 requests by purpose. The numbers count requests, and each request appears once."],
      ["eskExamples", "Examples for nine subtypes, including finding a toll-free route, finding a charger within range and switching on the seat heater.", "Examples paraphrased in English from drivers’ recollections. Of 53 navigation and place requests, 30 concerned routes and 23 concerned places."]
    ],
    body: [
      "In an online survey, we asked drivers to recall what they asked a built-in voice assistant to do, how they judged the outcome and what they did next.",
      "Nine drivers described 18 cases in which they checked information or took an extra step themselves. Five of those drivers counted 10 of the 18 tasks as complete. They reported difficulties with all 10.",
      "A follow-up question could distinguish finding options from choosing one. Could the driver pick a parking lot using just the information the car provided?"
    ],
    materials: [
      {image:"eskRequests",title:"Requests and drivers by task",
       alt:"Of 26 drivers, 24 asked about routes or places and 22 used voice control for vehicle features. The table lists example requests and counts for each subtype.",
       caption:"Each driver counts once per row and can appear in several rows. For example, 24 drivers made the 53 navigation and place requests.",
       credit:"Table 2 · Study 1"}
    ],
    action: "View study",
    links: [["Task examples",links.images.eskExamples],["Participants",links.images.eskDrivers],["Task counts",links.images.eskRequests],["Conference",conference.url]]
  },
  foDrive,
  {
    id: "ucd",
    shortTitle: "Can Users Explain What Their Agent Built?",
    role: "Pilot testing, session analysis and writing",
    method: "Five coding sessions with subagents enabled or blocked",
    title: "Can Users Explain What Their Agent Built? Code Understanding and User Agency Across Subagent Delegation Settings",
    venue: "Seoul National University · User-Centered Design (UCD)", date: "2026", type: "Research",
    intro: "Our team set up VS Code in the browser so participants could build a shuttle service with Claude Code. I piloted the task with delegation to subagents both enabled and blocked.",
    question: "When the app passes every test, can the person who built it explain the rules?",
    figures: [
      ["ucdWorkspace", "VS Code in a browser with the project files, TASK.md and the integrated terminal, followed by the Claude Code launch screen.", "The coding workspace · Participants read TASK.md and launched Claude Code in the terminal. Course report, Figure 2."],
      ["ucdShuttle", "Employee and administrator views for looking up an assigned stop and recalculating shuttle routes.", "The resulting app · An example submission from our course report, Figure 3."]
    ],
    body: [
      "I documented where the instructions needed clarification during pilot testing. In the study, five participants opened TASK.md, started Claude Code in the terminal and had 60 minutes to build the service for 500 fictional employees. Two participants could delegate work to subagents and three could not.",
      "Each app passed all 27 functional tests. Participants then answered four questions with their code and app available, but without the agent or chat history. I helped analyze the sessions and write the report.",
      "We traced decisions across chats, code and written answers. One user asked for a minimum occupancy setting but left out what happened to routes below it. Five sessions were too few to tell whether subagent access affected understanding."
    ],
    example: "Try the coding demo",
    links: [["Demo source", "https://github.com/goldkangsan/goldkangsan.github.io/blob/main/personal-site/src/CodingWorkspace.jsx"]],
    action: "See experiment screens"
  },
  {
    id: "carla",
    shortTitle: "CARLA",
    role: "Scenario scripting and response measurement",
    method: "Driving simulator pilot study",
    title: "Measuring driver response to sudden stops in CARLA",
    venue: "KAIST · " + labName, venueUrl: labs.ic, date: "2025–26", type: "Research",
    intro: "I built four driving scenarios for a pilot study. We compared how each driver reacted to the same traffic events when sober and after drinking alcohol.",
    question: "When the vehicle ahead stops, how long does it take the driver to brake?",
    body: [
      "I scripted traffic events in CARLA and defined how to match each event to the driver’s steering and pedal inputs. The four routes include a lane change, rain, highway driving and a motorcycle stopping at a crosswalk.",
      "The client marks a stop when the lead vehicle slows from above 2.0 m/s to below 0.3 m/s between samples. A driver may already be braking at that point. To measure response to braking, I use the lead vehicle’s speed trace to locate the start of deceleration, then check the driver’s brake input.",
      "The clip shows the scenario and the recorded controls. It does not identify the driver’s condition."
    ],
    figures: [["carla", "A driver follows a scripted motorcycle in CARLA and stops near a crosswalk.", "Sub4 · 8-second simulator recording, November 2025."]],
    links: [["Code & protocol", repos[0]], ["Sub4 source", repos[0] + "/blob/main/" + ride]],
    action: "Study design"
  },
  {
    id: "mars",
    shortTitle: "Mars in VR",
    role: "Research intern · VR locomotion",
    title: "Moving through a Mars base in virtual reality",
    venue: "Cal State LA", date: "2025", period: "Spring 2025", type: "Research",
    intro: "At Cal State LA, I studied how movement in a VR headset relates to motion sickness. In my Mars simulation, the player travels from a rover to a base, picks up objects and returns to the rocky terrain.",
    question: "How does the view change as a player moves across the terrain?",
    figures: [
      ["marsbase", "Two controller rays point toward the ground near a rover and an open base on Mars.", "00:03 · A prompt asks the player to teleport to the base."],
      ["marslab", "A controller ray points toward a glowing ring inside the base.", "00:42 · Inside the base, a circular target marks a destination."],
      ["marsbarrel", "A controller ray connects to a green canister suspended above the floor.", "01:22 · The player lifts a canister inside the base."],
      ["marsedge", "A dark vignette narrows the view of the rocky landscape as the player moves.", "02:14 · The edges of the view darken during movement."]
    ],
    body: [
      "Teleportation changes the viewpoint in a jump. Continuous movement makes the ground and rocks appear to flow past the viewer, even when the viewer is standing still. I was interested in how these visual cues relate to the discomfort people feel in a headset.",
      "In the recording, the player points at a destination to teleport. Later, a dark border narrows the view during continuous movement. The fourth frame shows how much of the terrain remains visible through that opening."
    ],
    action: "View VR scenes",
    links: [["Experience Lab", labs.experience]]
  },
  {
    id: "library",
    shortTitle: b.library,
    role: "User research and seat map redesign",
    title: "Finding a seat in a university library",
    venue: "Korea University · Human factors", date: "2024", type: "Research",
    intro: "I redesigned the seat map and reservation flow in Figma. In a paired study, 30 students completed all three tasks faster with the redesign.",
    question: "Does showing the actual desk layout help students reserve the seat they want?",
    body: [
      "I helped conduct user research, mapped the booking steps and designed the revised screens. We asked each student to reserve a reading room seat and book a study room using both the standard and quick paths. They used both designs in Figma.",
      "The redesign shortened all four timed steps and reduced seat selection errors (p < .001 for each comparison). Within the redesign, the difference between the two study room booking paths was inconclusive (p = .189).",
      "The team changed several interface elements at once. The study estimates their combined effect. The confidence intervals in the figure were reconstructed from the team’s reported test statistics."
    ],
    figures: [["cover", "Original and revised library seat maps", "Seat reservation study · Original and revised layouts."], ["time","Mean differences with 95% confidence intervals for each timed step","Paired comparisons across 30 students. The original slides did not specify the time unit."], ["car","Original seating grid","Original · Seats arranged by number."],["car2","Redesigned layout in Figma","Redesign · Seats arranged around desks."]],
    links: [["Compare screens","./demos/library/index.html"],["Study & statistics",repos[4]],["29 slides",repos[4]+"/tree/main/study"],["Figma screens",repos[4]+"/tree/main/figures/prototype"]],
    action: "Study results"
  },
  {
    id:"care",
    shortTitle: b.care,
    teamRole: "Referral prototype and study design",
   title:b.care + ": following a referral through the first visit",
    venue:"Seoul National University · Healthcare services",date:"2026",type:"Research",
    intro:"Our team built a prototype that lets patients and two clinics track a referral from the initial request to the first appointment.",
    question:"After a clinic accepts a referral, who checks whether the patient received care?",
    body:["The referring clinic confirms required treatments and patient preferences. A receiving clinic can accept, decline or request more information. A scheduling conflict lets the coordinator propose another date. Missing treatment capability requires a new search.",
    "We designed a within-participant evaluation for 20 adults, balancing case and interface order across four groups. Planned measures include completion time, missed steps, workload and usability. The demo uses fictional cases."],
    figures:[["care","Three views of a referral case","Referring clinic, patient and receiving clinic."],["refuse","Different follow-up actions after a declined referral","The next action depends on the reason for declining."],["careplan","Study design with two interfaces and two cases","Proposed evaluation · 20 participants."]],
    links:[["Live demo",demo],["Code & study plan",repos[6]]],action:"Project details"
  },
  {
    id:"delivery",
    shortTitle: b.delivery,
   role: "Interactive map design in Figma",
   title:"A neighborhood map for restaurants and food trucks",
    venue:b.club+" · "+b.delivery,date:"2024",type:"Design",
    intro:"I designed an interactive Figma map that lets residents switch food categories and check when a food truck will return.",
    question:"How can someone compare places nearby when some vendors only visit on certain days?",
    body:["Our team developed two personas for a local food delivery service. I designed the neighborhood prototype in Figma, keeping the map centered as people switch categories and attaching a schedule to each truck.",
    "The archived walkthrough follows the original presentation. The prototype uses example locations and schedules."],
    figures:[["map01","Neighborhood home screen","Home · Enter the neighborhood map."],["map07","Restaurants in the selected category","Filters · Compare restaurants without losing the current area."],["map10","Food trucks on the map","Map · Locate mobile vendors."],["map11","Schedule for an individual food truck","Schedule · Check the next visit."],["truck","Map prototype walkthrough","Animated Figma walkthrough."]],
    links:[["Try prototype","./demos/delivery/index.html"],["11 screens",repos[3]+"/tree/main/screens"],["Team slides",repos[3]+"/tree/main/slides"],["Video",repos[3]+"/blob/main/demo/"+b.motion]]
  },
  {
    id:"wrtn",
    shortTitle: "Wrtn",
   role: "Student interviews and journey mapping in Figma",
   title:"How students use generative AI to write reports",
    venue:"Wrtn · Campus Leader",date:"2024",type:"Design",
    intro:"I interviewed three students and helped turn the interviews and a 58-person survey into a 14-step journey map.",
    question:"When do students go back to a search engine after asking a chatbot?",
    body:["We used interviews to trace the process of choosing a topic, finding references and revising a report. The survey covered students and job seekers in their twenties. Assignments were the most common reason for using generative AI, while respondents still preferred search portals to look up information.",
    "I helped map a student’s report-writing task in Figma. In the scenario, the student has to verify that a recommended paper exists and check the summary against the source. The five parts in the public write-up group the 14 steps of this single journey."],
    figures:[["wrtn","Fourteen steps from topic selection to citation checks","Original Figma journey map · 14 steps."],["persona","Student persona and report-writing assignment","Team persona · A student preparing a written assignment."]],
    links:[["Case study",repos[7]],["Original slides",repos[7]+"/slides"]]
  },
  {
    id:"field",
    shortTitle: "Crude Oil Inventory",
   role: "Inventory modeling and simulation",
   title:"When to reorder crude oil under supply delays",
    venue:"FIELD CAMP · Team Excellence Award",date:"2023",type:"Analysis",
    intro:"I modeled oil inventories under uncertain delivery times. In the higher-variability scenario, ordering one period earlier reduced the risk of a shortage from 42.7% to 18.0%.",
    question:"What is the cost of keeping an extra period of demand in reserve?",
    body:["Our team compared two reorder points, 44 and 51 units, for Saudi crude. We held average lead time fixed while changing shipping variability, oil prices and storage costs to reflect prewar and wartime conditions.",
    "I reran the two policies 1,000 times per condition. Ordering earlier raised mean costs by 3.8% in the prewar scenario and lowered them by 2.1% in the wartime scenario. The replay accounts for deliveries that arrive together in one period."],
    figures:[["field","Shortage risk before and after the supply disruption","New simulation · 4,000 runs across two policies and two scenarios."],["original","Original cost example from the competition","Inventory cost example from FIELD CAMP · August 2023"]],
    links:[["Python & results",repos[8]],["10 slides",repos[8]+"/slides"]]
  },
  {
    id:"bus",
    shortTitle: "Last Bus",
   role: "Team presentation",
   title:"Catching the last bus with a short taxi ride",
    venue:"Undergraduate Project Competition",date:"2024",type:"Analysis",
    intro:"Our route model found a five-minute saving at the same fare. Riding two stops farther added three minutes on the bus and saved eight minutes of walking.",
    question:"At midnight, where should you leave a taxi to catch the last bus home?",
    body:["I presented our team’s model for selecting a route and boarding and exit stops. We combined taxi fares, bus times and walking time, subject to a maximum taxi fare and a walking limit.",
    `In the route ${b.route} example, the two options reached the destination at ${b.start} and ${b.end}. Both allowed two minutes to transfer. A three-minute delay in finding a taxi would have missed the bus.`],
    figures:[["chart","Timeline comparing two stops","Recalculated from the 2024 stop data, including the two-minute wait."],["bus","Competition results for two routes","Travel time and fare for the two routes."]],
    links:[["Model & data",repos[1]],["12 slides",repos[1]+"/tree/main/docs/slides"]]
  },
  {
    id:"animation",
    shortTitle: "Character Animation", cover: 0,
    role: "Conference presenter",
    title:"Multimodal Character Animation",
    venue:b.kubig+" Conference · Multimodal team",date:"2026",type:"Computing",
    intro:"Our team used Moore, Champ and UniAnimate to transfer a person’s movements to an anime character. I presented examples of jitter and changes in the character’s face over time.",
    question:"Can an animated character follow a person’s movements and still look like itself?",
    body:[
      "Moore follows 2D keypoints. Champ adds a 3D body mesh that describes depth and body shape. In our examples, the Champ character jittered between frames. We used different driving clips, so the comparison cannot isolate the effect of 3D guidance.",
      "In some longer UniAnimate clips, facial features changed over time. We also tried changing how Champ initialized noise. Jitter persisted in the FreeNoise example. A follow-up comparison would keep the reference image and movement fixed."
    ],
    figures:[
      ["kubig","Moore and Champ outputs for the same character with different driving clips","Moore uses 2D keypoints. Champ adds a 3D mesh to represent body shape and depth."],
      ["kubig2","UniAnimate reference image, pose sequence and two output frames","UniAnimate · The character’s face changes between the early and late frames."],
      ["kubigNoise","Champ output frames with independent, repeated and rescheduled noise","Champ · We tested three ways to initialize noise without retraining the model."],
      ["kubigFindings","KUBIG team summary of model reproduction, limitations and next steps","Limitations · The numerical scores came from published papers. We assessed our own clips visually."]
    ],
    links:[["Conference slides (PDF excerpt)", "./work/kubig-animation-slides.pdf"],["Code",repos[5]],["Result videos",repos[5]+"/tree/main/results"]]
  },
  {
    id:"stock-forecasting",
    shortTitle:"Stock Price Forecasting",
    title:"Stock Price Forecasting with Financial News and Trading Volume",
    venue:b.kubig+" Contest · Deep Learning team", date:"2026", period:"Feb 2026", type:"Computing",
    role:"Time-series data pipeline and CNN integration",
    intro:"Weighting financial news by trading volume improved our stock price forecasts for TSMC in five of six tests. For Walmart, it raised the error in all six.",
    question:"Should a positive news story count more when trading volume spikes?",
    body:[
      "Our team aligned financial news with daily stock prices for five companies in the FNSPID dataset. We averaged sentiment scores by day and increased their weight when trading volume exceeded its recent average. We tested two lookback windows and three weighting strengths.",
      "I wrote a shared Python data loader that sorted records by date, split training and test periods before creating windows, and normalized selected inputs. I connected it to the CNN training script and documented the comparison with the original sentiment scores.",
      "We trained on the first 85% of each series and tested on the remaining 15%. With a 20-day window and a weight of 0.3, test R² rose from 0.516 to 0.667 for TSMC and fell from 0.351 to −0.311 for Walmart. The same weighting rule helped one stock and hurt the other."
    ],
    figures:[
      ["stockCnn","Changes in CNN test R² for five stocks across six sentiment weighting settings","Each cell shows the change in R² from the original CNN. Positive values indicate a better fit on the test period."],
      ["stockNews","News sentiment centered at zero and weighted by a rolling measure of trading volume","We centered the sentiment score at zero and used the stock’s recent trading volume to adjust its weight."],
      ["stockSetup","Experiment setup with five stocks, a chronological split and six combinations of window length and sensitivity","We tested 10- and 20-day windows. For each window we tried weights of 0.1, 0.3 and 0.6."],
      ["stockModels","Comparison of RNN, LSTM and GRU scores on five stocks","The team also compared recurrent models. LSTM had the highest reported R² for TSMC and AMD across these three models."]
    ],
    links:[["Contest slides (PDF excerpt)", "./work/stock-forecasting/stock-forecasting.pdf"],["My code",repos[10]],["Team repository",repos[11]]]
  },
  {
    id:"power-forecasting",
    shortTitle:"Electricity Demand",
    title:"Forecasting hourly electricity demand for 100 buildings",
    venue:b.kubig+" Contest · ML Team 1", date:"2025", period:"Aug 2025", type:"Computing",
    role:"Time-series analysis and validation design",
    intro:"We forecast a week of hourly electricity use for 100 buildings. When we shortened the validation window from 510 hours to 168, the public error score fell from 20.17 to 11.58.",
    question:"What changes when the validation window matches the week we need to predict?",
    body:[
      "DACON gave us 85 days of hourly readings for 100 buildings across ten categories. We used weather data and building characteristics to forecast electricity use for August 25–31, 2024.",
      "I analyzed how demand varied by building and time of day and helped set up chronological validation. Each building had 2,040 hours of history. With three splits, the default settings left only 510 hours for training in the first split. Holding out one week at a time left 1,536 hours for training in that split.",
      "We combined XGBoost forecasts for individual buildings with forecasts for their building types. Public SMAPE fell to 10.56, then to 7.60 after tuning. A separate team model combined XGBoost, ARIMA and a weekly baseline and scored 6.90."
    ],
    figures:[
      ["powerUsage","Electricity use by hour and building, with average daily temperatures below.","Demand rose in the morning and stayed high through the afternoon. The bars show how much average consumption varied across buildings."],
      ["powerValidation","Two expanding-window validation schedules with 510 and 168 hours held out per split.","Matching each validation window to the forecast week left 1,536 training hours in the first split instead of 510."],
      ["powerResults","Public SMAPE for four experiments, from 20.17 with the default split to 7.60 after tuning","The team’s public score fell from 20.17 to 11.58 after the window change. Lower SMAPE means less percentage error."],
      ["powerEnsemble","XGBoost, ARIMA and seasonal baseline forecasts combined and corrected by hour of day.","The second approach left a 24-hour gap between training and validation. The team reported a public SMAPE of 6.90."]
    ],
    links:[["Team slides (PDF, 37 pages)", "./work/power-forecasting/power-forecasting.pdf"],["Team repository",repos[12]],["DACON competition","https://dacon.io/competitions/official/236531/overview/description"]]
  },
  {
    id:"shorts-rocket",
    shortTitle:"Shorts Rocket",
    title:"Shorts Rocket: Turning Financial News into YouTube Shorts",
    venue:b.kubig+" Conference · Space Y", date:"2025", period:"Fall 2025", type:"Computing",
    role:"YouTube upload integration",
    intro:"Our four-person team built a tool that turns stock news into short videos. I wrote the YouTube uploader so the team could publish a batch of clips after signing in once.",
    question:"If one upload fails, how can we tell which videos made it onto YouTube?",
    body:[
      "The user chooses a stock ticker and how many articles to cover. The system collects Yahoo Finance articles and turns each one into a four-scene script. Imagen creates a starting frame for each scene, Veo generates the clips and the editor joins them into a 1080 × 1920 MP4.",
      "I connected the editor to the YouTube Data API using OAuth 2.0. The uploader sends the video with its title, description and tags. It sets the requested visibility and returns the video ID and watch link when YouTube accepts the file.",
      "For a batch, the uploader records a result for each file and continues after a failed upload. The team can check which videos need another attempt without resending the entire batch."
    ],
    figures:[
      ["rocketFlow","Shorts Rocket workflow from a stock news article to a script, keyframes, clips and a finished vertical video","One stock news article becomes a sequence of scenes and a single vertical video."],
      ["rocketUpload","YouTube upload flow showing OAuth authorization, video metadata and the returned video ID","My contribution · YouTube authentication, upload settings and results for each file."],
      ["rocketStory","Four scenes for introducing a story, explaining key data and closing the video","The four scenes introduce the story, explain a key number, add context and close with a prompt for the viewer."],
      ["rocketEdit","Scene files, editing steps and the assembled portrait video","The editor combines the scene clips and exports a vertical MP4 for YouTube Shorts."]
    ],
    links:[["My upload code",repos[9]+"/commit/90aea5f346289c302046594bad7b43595046787b"],["Team repository",repos[9]],["Conference slides (PDF excerpt)", "./work/shorts-rocket/shorts-rocket.pdf"]]
  },
  {
    id:"goodreads",
    shortTitle: "Goodreads",
   role: "Web scraping and data validation in R",
   title:"Missing book descriptions on Goodreads",
    venue:"Korea University · Data analysis in R",date:"2020",type:"Computing",
    intro:"I checked 1,413 records from my R scraper. Descriptions were missing in 533 rows (37.7%), while the other five fields were complete.",
    question:"How much of the search result could support an analysis of book descriptions?",
    body:["I used R to extract six fields from individual book pages. A later check of the saved Harry Potter search found 1,393 distinct titles. Without book IDs, different editions are difficult to distinguish from duplicate works.",
    "The archive includes the collection script and a Python check of the saved CSV. Missing descriptions could reflect either the source pages or failed extraction."],
    figures:[["books","Counts of records with and without book descriptions","880 of 1,413 rows include a description."]],
    links:[["R code & audit",repos[2]+"/tree/main/goodreads"]]
  },
  {
    id:"happiness",
    shortTitle: "World Happiness Report",
   role: "Regional comparisons and visualization",
   title:"Regional trends in the World Happiness Report",
    venue:"Korea University · Data analysis in R",date:"2020",type:"Analysis",
    intro:"I compared regional happiness scores across six annual reports, matching countries across adjacent years to measure change.",
    question:"Which regions saw the largest year-to-year changes?",
    body:["I gave each country equal weight and calculated the change in its reported score from 2018 to 2019. Central and Eastern Europe had the largest mean increase, and South Asia had the largest mean decrease. The 2020 comparison uses the countries included that year."],
    figures:[["r","Regional mean change in happiness scores","Original R report · 2018 to 2019."]],
    links:[["Report & figures",repos[2]],["R Markdown",repos[2]+"/blob/main/happiness.Rmd"]]
  }
];

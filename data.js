/* Site content: the text of hugspace.org in English and Ukrainian, plus labels. */
const SITE = {
  name: "Hugspace",
  languages: [{code:"en", label:"English"}, {code:"uk", label:"Українська"}],
  contact: {email:"contact@hugspace.org", phone:"+1 800-207-8939", legal:"Hugspace by Ukraine Liberty Fund, 501(c)(3)", address:"1968 S Coast HWY, #3729, Laguna Beach, CA 92651", ein:null},
  socials: [{label:"Instagram", url:"https://www.instagram.com/hugspace.us/"}, {label:"LinkedIn", url:"https://www.linkedin.com/company/hugspace/"}],
  partners: ["Warmline","Ukraine Liberty Fund","Hearts for Ukraine","Under a Kind Roof","Mental Health SF","[Partner 6]","[Partner 7]"],
  donate: {paypal:"https://www.paypal.com/donate/?hosted_button_id=39BS6BUYT7WSU", card:"https://donate.stripe.com/bJe7sK3Tlf2igxTeYb7ss09"},
  promise: {en:"All of our services are free, remote, and available to people in the U.S. and Canada. We speak Ukrainian, Russian, and English.", uk:"Усі наші послуги є безкоштовними, дистанційними та доступними для людей у США та Канаді. Ми спілкуємося українською, англійською та російською мовами."},
  emergency: {en:"If you believe you are experiencing a life-threatening emergency, please dial 911 or visit the nearest emergency room.", uk:"Якщо ви вважаєте, що перебуваєте в ситуації, яка загрожує життю, будь ласка, зателефонуйте за номером 911."},

  /* the main free service: for Hugspace, the warmline call */
  mainService: {
    title: {en:"Book a call", uk:"Замовити дзвінок"},
    text: [
      {en:"Feeling stressed or overwhelmed? Take a deep breath—we have got your back! Our warmline is not just a number; it is a friendly ear waiting to listen, understand, and support you without any judgment.", uk:"Відчуваєте стрес або просто купа всього навалилось? Зробіть глибокий вдих – ми поруч! Наша тепла лінія – це не просто номер; це дружнє серце, яке готове вислухати, зрозуміти і підтримати без жодного осуду."},
      {en:"You are not alone in this. Reach out whenever you need a chat or a pick-me-up, and a vision for your next steps. Let us navigate this journey together with empathy and a touch of kindness.", uk:"Ви не самотні! Звертайтеся до нас, коли вам потрібно виговоритись або збадьоритись та побачити наступні кроки. Давайте пройдемо цей шлях разом."}
    ],
    booking: "Acuity Scheduling"
  },

  about: {
    who: [
      {en:"We are a team of volunteers who were once newcomers to America. Each of us faced the challenges of starting over—from finding an apartment and a first job to building new connections and a sense of belonging. We needed someone who understood what refugees and immigrants go through and could lend a hand.", uk:"Ми – команда волонтерів, які колись були новоприбулими до Америки. Кожен із нас проходив свій шлях, однак дещо ми мали спільне – нам потрібна була людина зі схожим досвідом. Хтось, хто б не лише простягнув руку допомоги, але й підказав, як знайти першу квартиру, роботу, друзів, рідне коло та був поруч."},
      {en:"Though time has passed, the challenges newcomers face remain—and have only gotten harder. When russia launched its full-scale war on February 24, 2022, many Ukrainians arrived in the United States. We were already helping in many ways but saw a chance to do more—and that’s how Hugspace was born.", uk:"Хоча минув час, виклики, з якими стикаються новоприбулі, залишилися – і стали ще складнішими. Коли 24 лютого 2022 року росія розпочала повномасштабну війну, багато українців приїхали до США. Ми вже багато чим допомагали, але побачили можливість зробити більше – так народився Hugspace."},
      {en:"While we continue to focus on supporting Ukrainians, we have expanded our mission to assist all immigrants and refugees seeking guidance and emotional support in the U.S.", uk:"Ми активно підтримуємо українців і поступово розширюємо нашу діяльність, щоб бути поруч з іммігрантами та біженцями у США, які шукають допомоги з адаптацією та емоційної підтримки."},
      {en:"We are here to help you navigate the rollercoaster of emotions with empathetic, confidential, and culturally sensitive support. Think of us as your emotional GPS—ready to reroute you when life gets bumpy!", uk:"Ми тут, щоб бути поруч і допомогти вам впоратися з емоційною гойдалкою, надаючи емпатичну, конфіденційну та культурно чутливу підтримку. Думайте про нас як про ваш емоційний GPS, який допоможе знайти шлях, коли життя стає надто складним."}
    ],
    why: [
      {en:"Hugspace is a warmline, an academy, and a peer community. We all need a safe space to talk and feel understood. While the U.S. programs for refugees exist, they often lack cultural support. That is why we created Hugspace—a space, where you can get a hug—physical or emotional. Studies confirm that hugs ease pain, anxiety, and depression.", uk:"Hugspace – це тепла лінія, академія та спільнота однодумців. Нам усім важлива підтримка – безпечний простір, де відчуваєш, що тебе розуміють. Незважаючи на те, що в США існує багато програм для переселенців, підтримки та спілкування «зі своїми» часто бракує. Саме тому ми створили Hugspace – простір, де Вас обіймуть – фізично і емоційно. Дослідження підтверджують, що обійми полегшують біль, тривогу та депресію."},
      {en:"Our peer navigators are fluent in Ukrainian, English, and Russian and are just a call away to support you through the resettlement journey. We also partner with certified trainers to teach stress management, meditation, and breathing exercises.", uk:"Наші навігатори вільно володіють українською, англійською та російською мовами і завжди готові не лише підтримати емоційно, але й допомогти з будь-якими питаннями для легшої адаптації. Ми також співпрацюємо з сертифікованими тренерами, які навчають управлінню стресом, медитації та дихальним вправам."}
    ],
    programsIntro: {en:"Building a community that fosters personal growth, resilience, and meaningful connections is our ambitious yet realistic goal", uk:"Створення спільноти, яка сприяє особистісному зростанню та стійкості, – наша амбітна, але реалістична мета."},
    programs: [
      {name:{en:"Heal | Warmline", uk:"Зцілення | Тепла лінія"}, sub:{en:"Providing First Emotional Relief", uk:"Надання першої емоційної підтримки"}, text:{en:"Our warmline provides non-emergency emotional support, staffed by Peer Navigators who understand your challenges firsthand. They offer attentive listening, compassionate support, and promote mental wellness while connecting you with resources and services for crisis prevention.", uk:"Тепла лінія – це емоційна підтримка в неекстренних ситуаціях. ЇЇ надають наші навігатори, які з власного досвіду розуміють труднощі, з якими ви стикаєтесь. Вони не лише уважно вислухають та нададуть фахову підтримку, але й допоможуть знайти відповідні ресурси будь-то для вирішення побутових питаннь або для запобігання кризам та підтриманню ментального здоров’я."}, status:"open"},
      {name:{en:"Uplift | Academy", uk:"Піднесення | Академія"}, sub:{en:"Empowering Through Education and Skill-Building", uk:"Розвиток особистого потенціалу через навчання"}, text:{en:"Discover effective techniques at our academy to enhance emotional awareness and navigate life's challenges. Learn evidence-based practices like meditation, breathing exercises, and movement therapy to boost self-care. Acquire new skills and apply them daily for lasting personal growth", uk:"В академії ми навчимо розпізнавати емоції та надамо ефективні техніки самодопомоги для подолання стресу та життєвих труднощів. Познайомимо з доказовими практиками, такими як: медитація, дихальні вправи і рухова терапія. Допоможемо опанувати нові навички і навчимо щоденно їх використовувати для емоційної стійкості та росту."}, status:"soon"},
      {name:{en:"Grow | Community", uk:"Зростання | Спільнота"}, sub:{en:"Fostering Integration and Meaningful Connections", uk:"Сприяння інтеграції та створенню значимих зв'язків"}, text:{en:"Our goal is to reduce social isolation and foster belonging for all. Join our peer-to-peer meetings where every voice matters. Through supportive partnerships, we empower individuals to thrive, building lasting connections and enhancing emotional well-being.", uk:"Наша мета — зменшити соціальну ізоляцію. У співпраці з нашими партнерами ми створюємо ґрунт для покращення емоційного стану та особистісного росту, формуючи значимі зв'язки. Приєднуйтесь до наших зустрічей, де кожен голос має значення."}, status:"open"}
    ],
    team: ["Tatiana Kerzhner","Olena Andreyeva","Henry Levin","Bohdan Kiziun","Valeriya Kozak","Natallia Meitine"]
  },

  categories: [
    {id:"support", name:{en:"Emotional support", uk:"Емоційна підтримка"}},
    {id:"coaching", name:{en:"Coaching", uk:"Коучинг"}},
    {id:"career", name:{en:"Career", uk:"Кар’єра"}}
  ],

  beforeJoin: {
    expect: {en:["Connection","Community","Guidance","Shared learning"], uk:["Відчуття зв'язку","Спільнота","Підтримка й орієнтири","Обмін досвідом"]},
    not: {en:["Individual therapy","Crisis support","Clinical diagnosis","Specialized mental health treatment"], uk:["Індивідуальна терапія","Кризова допомога","Встановлення діагнозу","Спеціалізована допомога у сфері психічного здоров'я"]},
    individual: {en:"If you're experiencing significant emotional distress, a support group may not be the right level of support. Some situations are better addressed in an individual setting. Book a free consultation and we’ll help connect you with the right resources.", uk:"Якщо ви переживаєте сильне емоційне напруження, групової підтримки може бути недостатньо. Деякі ситуації краще опрацьовувати індивідуально. Запишіться на безкоштовну консультацію, і ми допоможемо вам знайти необхідні ресурси."}
  },

  leaders: [
    {id:"valentyna-petrenko", name:{en:"Valentyna Petrenko", uk:"Валентина Петренко"}, role:{en:"Psychologist-coach", uk:"Психолог-коуч"}, bio:[
      {en:"A psychologist with over seven years of experience supporting individuals through trauma, emotional challenges, addictions, and self-esteem issues. She uses evidence-based approaches, including Schema Therapy, EMDR, and Emotionally Focused Therapy (EFT).", uk:"Психолог із понад семирічним досвідом роботи з людьми, які пережили травми, емоційні труднощі, страждають від залежностей та мають проблеми з самооцінкою. Вона застосовує науково обґрунтовані методи, зокрема схематичну терапію, EMDR та емоційно-орієнтовану терапію (EFT)."},
      {en:"Valentina is a recipient of the International Humanitarian Award 2026 from the American Psychological Association (APA), recognizing her contribution to psychological support in crisis and humanitarian settings.", uk:"Лауреатка Міжнародної гуманітарної премії 2026 року від Американської психологічної асоціації (APA) за внесок у психологічну підтримку людей у кризових і гуманітарних контекстах."}]},
    {id:"natallia-meitine", name:{en:"Natallia Meitine"}, role:{en:"Coach, certified Peer-to-Peer Specialist"}, bio:[
      {en:"A coach, certified Peer-to-Peer Specialist, social worker, author, and facilitator. She focuses on helping people navigate change, uncertainty, and major life transitions with greater clarity, resilience, and self-trust."},
      {en:"For more than ten years, Natallia has supported individuals through help lines, warm lines, and community-based programs in different countries. Drawing on coaching, narrative practices, storytelling, metaphor, and the Japanese Hanafuda tradition, she creates spaces where people can reconnect with their inner resources and move forward with confidence."}]},
    {id:"tatiana-gorodnicheva", name:{en:"Tatiana Gorodnicheva"}, role:{en:"ICF-informed coach"}, bio:[
      {en:"An ICF-informed coach with lived experience of immigration, neurodiversity, and parenting a child with autism. She supports individuals navigating life’s challenges, burnout, stress, and periods of change with greater clarity and self-compassion."},
      {en:"In her coaching, Tatiana helps clients reconnect with their inner resources, set meaningful and achievable goals, and move toward them in ways that protect their well-being. Her approach emphasizes sustainable progress without self-sacrifice, excessive pressure, or pushing beyond healthy limits."}]},
    {id:"marina-shchelochkova", name:{en:"Marina Shchelochkova"}, role:{en:"Hugspace coach"}, bio:[]},
    {id:"tatiana-kerzhner", name:{en:"Tatiana Kerzhner", uk:"Тетяна Кержнер"}, role:{en:"Career Coach & Community Leader, CEO & Co-founder"}, bio:[
      {en:"Career Coach & Community Leader, CEO & Co-founder of Hugspace.org with 20+ years of corporate experience as a data analyst and a strong background across both corporate and nonprofit workforce development, Tatiana has helped professionals build confidence and successfully navigate career transitions."},
      {en:"Through her work with organizations such as Upwardly Global, Dress for Success, and Hugspace, she empowers individuals to unlock their potential and create meaningful, sustainable careers. As a career coach at Hugspace.org, Tatiana has led over 200 sessions, reviewing résumés, coaching for behavioral interviews, assessing skills, and discussing long-term career goals."}]},
    {id:"ivetta-starikova", name:{en:"Ivetta Starikova"}, role:{en:"Career strategist, founder of FindMyWay"}, bio:[
      {en:"A career strategist and founder of FindMyWay. With more than 15 years in technology—including roles as a software engineer, technical program manager, and product manager at Apple, Symantec, Juniper Networks, and social-impact startups—she brings a practical, straightforward approach to job searching."},
      {en:"Her philosophy is simple: treat your job search like a project—with clear goals, structure, and strategy. She helps professionals clarify their direction, communicate their strengths, and move forward with confidence and a realistic action plan."}]},
    {id:"nicole-delucce", name:{en:"Nicole DeLucce"}, role:{en:"HR and recruiting professional, job-search coach"}, bio:[
      {en:"HR and recruiting professional with 15 years of U.S. experience across corporate, startup, and agency environments. Her background includes recruiting, candidate sourcing, interviewing, and close collaboration with hiring managers across industries, including recruiting for positions at Microsoft, Google, NVIDIA, Amazon, and Adecco."},
      {en:"Nicole brings an insider’s perspective on how hiring decisions are made. She helps job seekers understand what employers are looking for, present their experience and strengths effectively, and approach resumes and interviews with greater confidence."}]}
  ],

  /* status: open | waitlist | closed. schedule: weekday 0=Sun..6=Sat, time in Pacific, null = shown on booking page */
  groups: [
    {id:"safespace", short:"Safespace", category:"support", status:"open",
     name:{en:"Safespace. Ukrainian Support Groups", uk:"Safespace. Групи підтримки для українців"},
     line:{en:"Online • Tuesdays • 90 min • in Ukrainian", uk:"Онлайн • Щовівторка • 90 хв • Українською"},
     language:["uk"], price:{en:"First session each month free · Practice groups $30 / 3 weeks", uk:"Перша зустріч місяця безкоштовна · Практичні групи $30 / 3 тижні"}, free:true,
     size:12, schedule:{weekday:2, time:"18:00", minutes:90}, leaders:["valentyna-petrenko"],
     intro:{en:"Adjusting to a new life can be exhausting. Safespace is a place you can come back to for support, understanding, and a sense of connection — in free open sessions or small practice groups. Our goal is simple: Every Ukrainian should know there's a place where they are seen, heard, and valued.", uk:"Адаптація до нового життя буває виснажливою. Safespace — це місце, куди можна повертатися за підтримкою, розумінням і відчуттям зв'язку з іншими — на безкоштовних відкритих зустрічах або в невеликих практичних групах. Наша мета проста: Кожен українець має знати, що є місце, де його бачать, чують і цінують."},
     about:[{en:"Safespace is a weekly online support group for Ukrainians building a new life in the U.S. Sessions are led by a psychologist and coach. It's a warm, safe space to talk about stress, uncertainty, change, and everyday challenges, alongside people who are going through something similar.", uk:"Safespace — це щотижнева онлайн-група підтримки для українців, які будують нове життя в США. Зустрічі проводить психолог і коуч. Це теплий і безпечний простір, де можна говорити про стрес, невизначеність, зміни й щоденні виклики поруч із людьми, які проходять схожий шлях."},
            {en:"Each month has one theme. The first session of each month is free and open to everyone. The next three go deeper, with hands-on practice in the same small group: exercises, reflection, and tools for everyday life.", uk:"Кожного місяця — одна тема. Перша зустріч місяця — відкрита й безкоштовна, для всіх. Наступні три — поглиблена практична робота з тією самою невеликою групою: вправи, осмислення досвіду та інструменти на щодень."}],
     how:{en:["Online every Tuesday: 90-min sessions at 6 PM Pacific Time with a psychologist-coach","One Month. One Theme: each month stands on its own. Choose the themes that resonate.","Safe & Confidential: participate at your own pace in a respectful, confidential environment."], uk:["Онлайн щовівторка: 90-хв сесії о 18:00 за тихоокеанським часом із психологом-коучем","Один місяць. Одна тема: кожен місяць — окремий цикл. Обирайте те, що вам ближче.","Безпечно та конфіденційно: беріть участь у власному темпі — у просторі взаємної поваги та конфіденційності."]},
     topicSets:[
      {title:{en:"Open Support Groups · Free", uk:"Відкриті групи підтримки · Безкоштовно"}, sub:{en:"Each month begins with a free open session.", uk:"Кожен місяць починається з відкритої зустрічі."}, items:[
        {month:9, name:{en:"Values & Direction", uk:"Цінності та напрям"}, q:{en:"What matters now? Where do I go from here?", uk:"Що для мене важливо зараз? Куди рухатися далі?"}, text:{en:"Find what matters to you right now and the values that can guide your next steps.", uk:"Визначте, що має значення саме зараз, і знайдіть цінності, які можуть стати орієнтирами для наступних кроків."}},
        {month:10, name:{en:"Body & Emotions", uk:"Тіло та емоції"}, q:{en:"What are my emotions telling me?", uk:"Про що говорять мої емоції?"}, text:{en:"Understand what your emotions may be signaling and begin recognizing what you need.", uk:"Зрозумійте, про що можуть сигналізувати ваші емоції, і почніть краще помічати власні потреби."}},
        {month:11, name:{en:"Thoughts", uk:"Думки"}, q:{en:"When thoughts start to feel like facts.", uk:"Коли думки починають здаватися фактами."}, text:{en:"Notice automatic thoughts and begin separating what you think from what is actually happening.", uk:"Помічайте автоматичні думки й навчіться відрізняти те, що ви думаєте, від того, що відбувається насправді."}},
        {month:12, name:{en:"Boundaries & Support", uk:"Межі та опори"}, q:{en:"Where are my boundaries?", uk:"Де мої межі?"}, text:{en:"Notice your own signals and needs and explore what healthy boundaries can look like in everyday life.", uk:"Помічайте власні сигнали й потреби та дізнайтеся, як можуть виглядати здорові межі в повсякденному житті."}}]},
      {title:{en:"Practice Groups · $30 / 3 weeks", uk:"Практичні групи · $30 / 3 тижні"}, sub:{en:"Three sessions. One group. Lots of practice.", uk:"Три зустрічі. Одна група. Багато практики."}, items:[
        {month:10, name:{en:"Body & Emotions", uk:"Тіло та емоції"}, q:{en:"Notice. Regulate. Reconnect.", uk:"Помічати. Регулювати. Повертатися до себе."}, text:{en:"Practice grounding, breathing, and body awareness. Build your own everyday anti-stress toolkit for difficult emotions.", uk:"Практикуйте заземлення, дихальні вправи та усвідомлення тілесних відчуттів. Створіть власний антистресовий набір на щодень для складних емоцій."}},
        {month:11, name:{en:"Thoughts", uk:"Думки"}, q:{en:"Catch the thought. Question the pattern.", uk:"Розпізнавати думку. Ставити її під сумнів."}, text:{en:"Practice recognizing thinking traps and responding differently. Build practical tools for managing overthinking and your inner critic.", uk:"Вчіться помічати пастки мислення й реагувати інакше. Зберіть практичні інструменти для роботи з накручуванням і внутрішнім критиком."}},
        {month:12, name:{en:"Boundaries & Support", uk:"Межі та підтримка"}, q:{en:"Notice your needs. Hold your boundaries.", uk:"Помічати свої потреби. Тримати свої межі."}, text:{en:"Practice expressing your needs and saying no. Build a personal support toolkit you can return to.", uk:"Практикуйтеся говорити про свої потреби й казати «ні». Створіть власний набір підтримки, до якого можна повертатися."}}]}],
     note:{en:"Choose your group and register. Practice Groups are limited to 12 spots. Fees are non-refundable. Group full or need a later date? Join the waitlist.", uk:"Оберіть групу та зареєструйтеся. Практичні групи — до 12 учасників, оплата не повертається. Група заповнена або шукаєте іншу дату? Долучайтеся до списку очікування."}},

    {id:"next-steps", short:"Next Steps", category:"coaching", status:"waitlist",
     name:{en:"Next Steps. Life-Coaching Groups"}, line:{en:"Online • Weekly • 90 min"},
     language:null, price:null, free:null, size:5, schedule:null, leaders:["natallia-meitine","tatiana-gorodnicheva","marina-shchelochkova"],
     intro:{en:"A small, supportive group for people who are ready to move forward. Whether you're facing a decision, navigating change, or feeling stuck, group coaching helps you gain clarity, build momentum, and take meaningful action."},
     outcome:{en:"You leave each session with greater momentum, renewed energy, and a concrete next step."},
     about:[{en:"This group is designed for people who are ready to move from reflection to action. You may already know what needs attention in your life, career, relationships, or personal growth. The challenge is often finding clarity, overcoming hesitation, and taking the first step."},
            {en:"Through guided coaching conversations and group interaction, participants gain new perspectives, identify practical ways forward, and build momentum toward meaningful change. Each session focuses on a specific theme and can be joined independently."},
            {en:"Some come for clarity. Others come for accountability. Many come because they are ready to stop circling the same questions and start moving forward."}],
     how:{en:["Small groups of up to five participants","Weekly 90-minute online sessions","A new theme each session","Facilitated by an experienced coach","Reflection, discussion, and practical next steps","Join once or attend regularly","Learn from both your own coaching and the experiences of others"], uk:["Small groups of up to five participants","Щотижневі 90-хвилинні онлайн-заняття","Нова тема на кожному занятті","Facilitated by an experienced coach","Reflection, discussion, and practical next steps","Join once or attend regularly","Learn from both your own coaching and the experiences of others"]},
     topicSets:[{title:{en:"Coaching Topics"}, items:[
       {name:{en:"Inner Resources"}, text:{en:"Finding strength and energy when you feel depleted."}},
       {name:{en:"True Desires"}, text:{en:"Understanding what you truly want—not what others expect from you."}},
       {name:{en:"Managing Stress"}, text:{en:"Staying grounded when life around you feels uncertain or exhausting."}},
       {name:{en:"Self-Doubt & Impostor Syndrome"}, text:{en:"Moving beyond self-doubt and taking action with confidence."}},
       {name:{en:"Personal Boundaries"}, text:{en:"Learning to say “no” without guilt."}},
       {name:{en:"Communication & Relationships"}, text:{en:"Building relationships that feel supportive, meaningful, and secure."}},
       {name:{en:"Decision-Making"}, text:{en:"Finding your direction when you're afraid of making the wrong choice."}},
       {name:{en:"Navigating Change"}, text:{en:"Adapting to change and finding opportunities in new circumstances."}},
       {name:{en:"Being Yourself"}, text:{en:"Giving yourself permission to show up more authentically."}},
       {name:{en:"Reflection & Moving Forward"}, text:{en:"Bringing one chapter to a close and moving forward with greater clarity."}}]}],
     leadersText:{en:"Sessions are facilitated by experienced Hugspace coaches who create supportive, structured, and action-oriented group experiences. Our coaches help participants gain clarity, strengthen confidence, and move forward at a pace that feels right for them."},
     note:{en:"We’re planning the next Next Steps group. Join the waitlist and we’ll let you know when new dates and registration become available."}},

    {id:"career-lab", short:"Career Lab", category:"career", status:"waitlist",
     name:{en:"Career Lab. Tech Career Coaching"}, line:{en:"Online • 90 min"},
     language:null, price:null, free:null, size:null, schedule:null, leaders:["tatiana-kerzhner"],
     intro:{en:"Looking for your next opportunity in tech? Career Lab combines expert feedback, peer learning, and practical coaching to help IT professionals strengthen their resumes, prepare for interviews, and navigate today's job market with confidence."},
     outcome:{en:"Leave each session with actionable feedback, renewed confidence, and concrete steps toward your next role."},
     about:[{en:"This group is designed for IT professionals who want to improve their job search strategy, strengthen their resumes, and perform more confidently in interviews."},
            {en:"Whether you are entering the job market, transitioning into a new role, or returning after a career break, each session provides practical guidance grounded in real industry experience."},
            {en:"Participants benefit not only from personalized feedback, but also from observing others, hearing different perspectives, and learning from real-world career experiences."},
            {en:"Some come to improve their resume. Others come to prepare for interviews. Many come because they want a clearer path to their next opportunity."}],
     how:{en:["Weekly 90-minute online sessions","Led by experienced professionals from the IT industry","Resume reviews and interview coaching","Personalized resume and interview feedback","Practical guidance based on real hiring experience","Interactive discussions and peer learning","Learn from both your own coaching and the experiences of others"]},
     topicSets:[{title:{en:"Topics", uk:"Теми"}, items:[
       {name:{en:"Career Direction"}, text:{en:"Choosing a specialization, transitioning into IT, and positioning yourself for the right opportunities."}},
       {name:{en:"Resume & Portfolio"}, text:{en:"Building stronger resumes, presenting projects effectively, and showcasing your skills."}},
       {name:{en:"Interview Preparation"}, text:{en:"Technical interviews, behavioral interviews, mock interviews, and live feedback."}},
       {name:{en:"Job Search Strategy"}, text:{en:"Applications, networking, LinkedIn, referrals, and navigating today's tech market."}},
       {name:{en:"Career Growth & Professional Development"}, text:{en:"Decision-making, remote work, negotiation, career transitions, and long-term growth."}}]}],
     leadersText:{en:"Experienced technology professionals lead sessions, drawing on backgrounds in software engineering, data, product, and technical leadership. They provide practical guidance based on real-world hiring and career experience. Facilitators support group leaders and participants."},
     note:{en:"We’re planning the next Career Lab sessions. Join the waitlist and we’ll let you know when new dates and registration become available."}},

    {id:"job-search", short:"Job Search Workshop", category:"career", status:"open",
     name:{en:"Job Search Coaching Workshops"}, line:{en:"Online • Saturdays • 2 hours • Currently in English"},
     language:["en"], price:{en:"Free to join · optional donation", uk:"Безкоштовно · донат за бажанням"}, free:true, size:15, schedule:{weekday:6, time:null, minutes:120}, leaders:["nicole-delucce"],
     intro:{en:"Looking for a job in the U.S.? Job Search Group Coaching combines practical career guidance, peer learning, and expert coaching to help immigrants and refugees navigate today's job market with greater confidence."},
     outcome:{en:"Leave the program with a stronger resume, greater interview confidence, and a clear action plan for your next opportunity."},
     about:[{en:"Looking for a job in a new country can feel overwhelming. Beyond writing a resume or preparing for interviews, it often means rebuilding confidence, understanding an unfamiliar job market, and figuring out where to begin."},
            {en:"This small-group coaching program is designed for immigrants and refugees seeking practical guidance and a supportive community while navigating their job search in the United States. In a safe, respectful, and culturally sensitive environment, participants learn from one another, ask questions openly, and move forward with greater clarity and confidence."},
            {en:"Over four interactive online sessions, you'll build a structured job search strategy, strengthen your resume, improve your interviewing skills, and create a realistic action plan. The goal is not only to help you find your next opportunity, but also to help you feel more confident, prepared, and supported throughout the journey."}],
     how:{en:["This is a coaching group—not a lecture. Each session combines practical guidance, group discussion, and opportunities to receive personalized feedback.","Up to 15 participants per session","2-hour online workshops","A welcoming, respectful, and supportive environment","Interactive discussions and practical exercises","Personalized feedback from the coach","Peer learning and shared experiences","Practical tools you can use right away"]},
     topicSets:[{title:{en:"What You'll Learn"}, items:[
       {name:{en:"Workshop 1 — Find Your Career Direction"}, text:{en:"Gain clarity about your career goals, strengths, and opportunities in today’s U.S. job market while connecting with others in the group."}, list:{en:["Identify your strengths, transferable skills, and career interests","Understand today’s U.S. job market","Build confidence and overcome self-doubt","Create your personal job search strategy"]}},
       {name:{en:"Workshop 2 — Build a Strong Resume"}, text:{en:"Learn how to present your experience effectively and navigate today’s hiring process with confidence."}, list:{en:["Learn resume structure and best practices","Tailor your resume to different opportunities","Highlight your transferable skills and accomplishments","Navigate online applications and job boards","Get personalized resume feedback"]}},
       {name:{en:"Workshop 3 — Interview with Confidence"}, text:{en:"Develop practical interview skills and learn to communicate your experience clearly and confidently."}, list:{en:["Prepare for common interview questions","Practice behavioral interviewing and storytelling","Communicate effectively across cultures","Manage interview anxiety and strengthen your follow-up"]}},
       {name:{en:"Workshop 4 — Put It All Into Practice"}, text:{en:"Apply what you’ve learned through practice, coaching, and personalized feedback while preparing for your next steps."}, list:{en:["Practice with mock interviews","Review your resume and LinkedIn profile","Get individual coaching and personalized feedback","Troubleshoot challenges and create your personal job search action plan"]}}]}],
     note:{en:"Free to Join. Optional donations during registration help us keep our programs free and reach more people. We’d be grateful for your support. Choose the sessions that work for you. Each session is booked separately and limited to 15 participants. If a session is full or you’re interested in a future group, join the waitlist."}}
  ],

  volunteer: {
    intro:{en:"At Hugspace, we are all about giving Ukrainian refugees and other immigrants across the U.S. the support they need. We are on the lookout for volunteers who are eager to lend a helping hand and share their skills."},
    motto:{en:"Be someone who you wish was there for you in your time of need!"},
    roles:[
      {name:"Warmline Navigator", where:null, text:"Listen, support and help with next steps on the warmline, in Ukrainian, Russian or English.", skills:[]},
      {name:"Social Media Manager", where:null, text:"Shape and run Hugspace’s social media presence—guiding a volunteer team, planning content, and using insights to expand reach.", skills:[]},
      {name:"Social Media Designer", where:null, text:"Design Hugspace’s social visuals—creating on-brand graphics, refining them with feedback, and ensuring consistency across platforms.", skills:[]},
      {name:"Community Manager", where:"US, Remote, Flexible, 5 hrs/week", text:"Write social media posts in different communities, write comments, promote brand awareness.", skills:[]},
      {name:"Partnership Manager", where:"US, Remote, Flexible, 5 hrs/week", text:"Find and Communicate with Partners. Write presentations and proposals. Follow and promote partners on Social Media.", skills:[]},
      {name:"IT Administrator", where:"US, Remote, Flexible, 5 hrs/week", text:"", skills:["Zoom Phone","SMS Workflow","Troubleshooting","Zapier","Google Workspace Administration"]},
      {name:"Web Developer", where:"Remote, Flexible, 5 hrs/week", text:"", skills:["API Understanding","Logic Implementation","Data Transformation","Security Awareness"]},
      {name:"Web Producer", where:"Remote, Flexible, 5 hrs/week", text:"", skills:["Squarespace Editing","Basic Web Development (JavaScript)","User Experience (UX)","Website Analytics","Traffic Analysis"]},
      {name:"HubSpot Administrator", where:"Remote, Flexible, 5 hrs/week", text:"", skills:["Data Mapping","Workflow","Reporting","User/Permissions"]}
    ]
  },

  donateText:{
    title:{en:"Help us support someone in need", uk:"Бути поруч у складний момент"},
    text:[{en:"Help Ukrainian refugees and other immigrants find guidance and emotional support as they rebuild their lives in the U.S.", uk:"Допоможіть українським біженцям та іншим іммігрантам отримати підтримку й емоційну допомогу під час адаптації в США."},
          {en:"Every contribution helps us keep Hugspace.org running for those who need to be heard, seen, and valued.", uk:"Кожен внесок дає змогу нам підтримувати роботу Hugspace.org, щоб бути поруч із тими, хто потребує уваги, розуміння й опори."}]
  }
};

/* UI words of the template (not content) */
const UI = {
  en:{help:"Get help", groups:"Groups and calendar", about:"About us", volunteer:"Volunteer", donate:"Donate", free:"Free", remote:"Remote", region:"For people in the U.S. and Canada",
      danger:"In danger right now? Call 911", find:"Find a group", all:"All", lang:"Language", search:"Search groups", next7:"Next 7 days", calendar:"Calendar", allGroups:"All groups",
      register:"Register", waitlist:"Join the waitlist", open:"Registration open", wl:"Waitlist", closed:"Closed", details:"Details", nextDate:"Next date", when:"When", price:"Price", size:"Group size", upTo:"up to", leaders:"Group leaders",
      topics:"Topics", how:"How it works", aboutGroup:"About the group", upcoming:"Upcoming sessions", noDates:"No dates yet. Join the waitlist and we’ll tell you when registration opens.", before:"Before you join",
      expect:"What to expect", notGroup:"What groups are not", individual:"Need individual support?", consult:"Book a free consultation", pt:"PT", timeOnBooking:"time on booking page", spots:"spots",
      bookCall:"Book a free call", bookNote:"Booking calendar (Acuity Scheduling) sits here, on the page.", whoWe:"Who we are", why:"Why Hugspace?", programs:"What we do", team:"Team", partners:"Our partners",
      roles:"Open roles", apply:"Apply", form:"Donate your time and skills", send:"Send", wantTo:"I want to", languages:"What languages can you speak?", how2:"Tell us how you would like to help",
      give:"Make a donation", monthly:"Monthly", once:"One time", amount:"Amount", other:"Other", payWith:"Pay with", leadsGroups:"Leads", contact:"Contact us", news:"Sign up for news and updates", email:"Email",
      privacy:"Privacy Policy", terms:"Terms of Use", n:"groups", seeAll:"See all", fallback:"This text is in English only for now.", month:["","January","February","March","April","May","June","July","August","September","October","November","December"],
      wd:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"], needHelp:"Need help?", forVol:"For volunteers", forDon:"For donors", volLead:"Give a few hours a week, from home", donLead:"Keep calls and groups free"},
  uk:{help:"Отримати допомогу", groups:"Групи та календар", about:"Про нас", volunteer:"Волонтерство", donate:"Донат", free:"Безкоштовно", remote:"Дистанційно", region:"Для людей у США та Канаді",
      danger:"Загроза життю? Телефонуйте 911", find:"Знайти групу", all:"Усі", lang:"Мова", search:"Пошук груп", next7:"Найближчі 7 днів", calendar:"Календар", allGroups:"Усі групи",
      register:"Зареєструватися", waitlist:"Список очікування", open:"Реєстрація відкрита", wl:"Список очікування", closed:"Закрито", details:"Детальніше", nextDate:"Найближча дата", when:"Коли", price:"Вартість", size:"Розмір групи", upTo:"до", leaders:"Ведучі",
      topics:"Теми", how:"Як це працює", aboutGroup:"Про групу", upcoming:"Найближчі зустрічі", noDates:"Дат поки немає. Долучайтеся до списку очікування, і ми повідомимо про реєстрацію.", before:"Перш ніж приєднатися",
      expect:"Що на вас чекає", notGroup:"Групи — це не", individual:"Потрібна індивідуальна підтримка?", consult:"Безкоштовна консультація", pt:"PT", timeOnBooking:"час на сторінці запису", spots:"місць",
      bookCall:"Замовити безкоштовний дзвінок", bookNote:"Тут, на сторінці, — календар запису (Acuity Scheduling).", whoWe:"Про нас", why:"Чому Hugspace?", programs:"Що ми робимо", team:"Команда", partners:"Наші партнери",
      roles:"Відкриті ролі", apply:"Відгукнутися", form:"Поділіться часом і навичками", send:"Надіслати", wantTo:"Я хочу", languages:"Якими мовами ви говорите?", how2:"Як би ви хотіли допомогти?",
      give:"Зробити донат", monthly:"Щомісяця", once:"Одноразово", amount:"Сума", other:"Інша", payWith:"Оплатити", leadsGroups:"Веде", contact:"Контакти", news:"Підпишіться на новини", email:"Email",
      privacy:"Політика конфіденційності", terms:"Умови використання", n:"груп", seeAll:"Усі", fallback:"Цей текст поки що лише англійською.", month:["","Січень","Лютий","Березень","Квітень","Травень","Червень","Липень","Серпень","Вересень","Жовтень","Листопад","Грудень"],
      wd:["Нд","Пн","Вт","Ср","Чт","Пт","Сб"], needHelp:"Потрібна допомога?", forVol:"Волонтерам", forDon:"Донорам", volLead:"Кілька годин на тиждень, з дому", donLead:"Щоб дзвінки й групи лишалися безкоштовними"}
};

// 内置示例题：自编演示题，不收录受版权保护的真题。
// 字段约定见 docs/数据结构说明.md。
// 客观题 type=objective（options + answer）；主观题 type=subjective（reference 为参考译文 / 范文要点）。
export const sampleQuestions = [
  // ============ 听力 Listening（客观） ============
  {
    level: 'CET4', section: 'listening', type: 'objective',
    stem: 'What is the news report mainly about?',
    transcript: 'A local library has launched a free reading program for children in nearby communities. About two hundred children aged six to twelve joined the program last weekend. Organizers say the program will run every Saturday morning and provide picture books, storytelling and small prizes.',
    options: ['A. A new community library.', 'B. A free reading program for children.', 'C. A book sale organized by schools.', 'D. A storytelling competition.'],
    answer: 'B. A free reading program for children.',
    analysis: '新闻首句即点明主题：a free reading program for children；其余选项为细节干扰。',
    source: 'builtin'
  },
  {
    level: 'CET4', section: 'listening', type: 'objective',
    stem: 'Why are the bus routes being changed?',
    transcript: 'City officials announced that several bus routes will be changed next month to reduce traffic jams near the railway station. The changes are expected to cut average waiting time by fifteen minutes during rush hours. Residents are advised to check the new timetable online.',
    options: ['A. To reduce traffic jams near the railway station.', 'B. To connect more suburban schools.', 'C. To replace old buses with new ones.', 'D. To lower the cost of public transport.'],
    answer: 'A. To reduce traffic jams near the railway station.',
    analysis: '原文明确给出目的状语 to reduce traffic jams near the railway station。',
    source: 'builtin'
  },
  {
    level: 'CET4', section: 'listening', type: 'objective',
    stem: 'What does the woman decide to do finally?',
    transcript: 'M: Hi, Lucy. Are you going to the lecture on environmental protection this evening?\nW: I\'d love to, but I haven\'t finished my chemistry lab report yet. It\'s due tomorrow morning.\nM: Come on, the speaker is quite famous. We can go over the report together after the lecture.\nW: All right, that sounds like a plan.',
    options: ['A. Finish the lab report alone tonight.', 'B. Skip the lecture and sleep early.', 'C. Attend the lecture and work on the report later.', 'D. Ask someone else to hand in the report.'],
    answer: 'C. Attend the lecture and work on the report later.',
    analysis: '女士先说想去但报告未完成，听完男士提议后说 All right, that sounds like a plan，即同意先去讲座再补报告。',
    source: 'builtin'
  },
  {
    level: 'CET4', section: 'listening', type: 'objective',
    stem: 'What is the woman\'s main purpose?',
    transcript: 'W: Excuse me, I\'d like to return this book. There are two pages missing in the middle.\nM: I\'m sorry about that. Let me check our records. Did you borrow it last Friday?\nW: Yes, and I also need a receipt for the renewal.\nM: Sure, I\'ll print one for you right away.',
    options: ['A. To borrow a new novel.', 'B. To return a damaged book and get a renewal receipt.', 'C. To complain about the library\'s opening hours.', 'D. To reserve a study room.'],
    answer: 'B. To return a damaged book and get a renewal receipt.',
    analysis: '对话包含 return this book（书页缺失）与 a receipt for the renewal 两个要点，对应 B 项。',
    source: 'builtin'
  },
  {
    level: 'CET4', section: 'listening', type: 'objective',
    stem: 'What does the speaker say helps the brain keep long-term memory?',
    transcript: 'Many students believe that cramming all night before an exam is an effective way to study. Research, however, suggests that sleep plays an important role in memory. When we learn new material, sleep helps the brain transfer it into long-term memory. Students who study in short sessions over several days and sleep well usually remember more than those who stay up late.',
    options: ['A. Reviewing notes repeatedly before the exam.', 'B. Enough sleep after learning.', 'C. Studying all night before the exam.', 'D. Reading textbooks aloud.'],
    answer: 'B. Enough sleep after learning.',
    analysis: '原文：sleep helps the brain transfer it into long-term memory，对应 B 项；C 项被说话人否定。',
    source: 'builtin'
  },
  {
    level: 'CET4', section: 'listening', type: 'objective',
    stem: 'According to the survey, when do most cycling accidents happen?',
    transcript: 'Cycling is a popular way to stay fit in many cities. It does not require expensive equipment, and it produces no pollution. However, cyclists should follow traffic rules and wear a helmet. A recent survey found that most accidents happen when cyclists turn without checking behind them.',
    options: ['A. When riding at night without lights.', 'B. When turning without checking behind.', 'C. When riding on busy highways.', 'D. When sharing the road with buses.'],
    answer: 'B. When turning without checking behind.',
    analysis: '结尾句：most accidents happen when cyclists turn without checking behind them。',
    source: 'builtin'
  },
  {
    level: 'CET6', section: 'listening', type: 'objective',
    stem: 'What does the new app mainly do?',
    transcript: 'A startup in Shanghai has developed an app that helps elderly users identify misinformation shared in family chat groups. The application analyzes the source of a message and flags claims that lack reliable evidence. Early data shows that over sixty thousand seniors have used it since its launch three months ago.',
    options: ['A. It teaches seniors how to send messages.', 'B. It helps elderly users spot unreliable information.', 'C. It connects families living in different cities.', 'D. It repairs smartphones for old users.'],
    answer: 'B. It helps elderly users spot unreliable information.',
    analysis: '首句 identify misinformation 与后文 flags claims that lack reliable evidence 对应 B 项。',
    source: 'builtin'
  },
  {
    level: 'CET6', section: 'listening', type: 'objective',
    stem: 'What did the two-year study suggest?',
    transcript: 'Researchers have found that urban green spaces can reduce residents\' stress levels significantly. Trees and parks lower summer temperatures and encourage physical activity. The study followed four thousand residents over two years and suggests that even small gardens can have a measurable effect on mental health.',
    options: ['A. Small gardens rarely affect mental health.', 'B. Urban green spaces benefit residents\' mental health.', 'C. Parks are mainly built to raise property prices.', 'D. Stress comes mainly from summer heat.'],
    answer: 'B. Urban green spaces benefit residents\' mental health.',
    analysis: '结尾 even small gardens can have a measurable effect on mental health，结合首句 stress levels，对应 B 项。',
    source: 'builtin'
  },
  {
    level: 'CET6', section: 'listening', type: 'objective',
    stem: 'What does the woman advise the man to do?',
    transcript: 'M: I\'m thinking of taking an online course in data analysis this semester. What do you think?\nW: It\'s a practical skill, but it will take up quite a few hours every week. You should check whether it fits your major requirements.\nM: That\'s a good point. I\'ll talk to my advisor first.\nW: And compare the schedule with your internship next month.',
    options: ['A. Drop the internship and focus on the course.', 'B. Consult his advisor and check the schedule against his internship.', 'C. Choose a cheaper offline course instead.', 'D. Wait until next semester to take the course.'],
    answer: 'B. Consult his advisor and check the schedule against his internship.',
    analysis: '女士先后建议 check major requirements（男士转述为 talk to advisor）与 compare schedule with internship，对应 B 项。',
    source: 'builtin'
  },
  {
    level: 'CET6', section: 'listening', type: 'objective',
    stem: 'According to the lecture, what often strengthens customers\' trust after a complaint?',
    transcript: 'Today we\'ll look at how companies build brand loyalty. A product alone is rarely enough; customers also care about after-sales service and consistent quality. When complaints are handled quickly and fairly, customers often trust the brand more than before. Loyal customers not only return themselves, but also recommend the product to friends.',
    options: ['A. A low discount price.', 'B. Quick and fair handling of the complaint.', 'C. A large advertising campaign.', 'D. Limited edition packaging.'],
    answer: 'B. Quick and fair handling of the complaint.',
    analysis: '原文 When complaints are handled quickly and fairly, customers often trust the brand more than before。',
    source: 'builtin'
  },
  {
    level: 'CET6', section: 'listening', type: 'objective',
    stem: 'What is a potential downside of remote work mentioned by the speaker?',
    transcript: 'Remote work has changed the way people organize their days. Without a fixed office, employees must plan their own tasks and communicate online. While flexibility improves work-life balance, it can also blur the boundary between work and rest. Many experts recommend setting a fixed finishing time and a separate workspace at home.',
    options: ['A. It reduces opportunities for promotion.', 'B. It may mix work and personal life together.', 'C. It requires expensive home equipment.', 'D. It limits communication skills.'],
    answer: 'B. It may mix work and personal life together.',
    analysis: '原文 blur the boundary between work and rest 即工作与生活界限模糊，对应 B 项。',
    source: 'builtin'
  },
  {
    level: 'CET6', section: 'listening', type: 'objective',
    stem: 'What advice does the speaker give about public speaking?',
    transcript: 'Public speaking is often listed among people\'s greatest fears. Yet the skill can be trained: start with a small audience, prepare clear notes, and record your own speech to review. Nervousness usually drops after the first minute, and the audience is more forgiving than speakers expect.',
    options: ['A. Avoid looking at the audience directly.', 'B. Train gradually and review your own recording.', 'C. Memorize every word of the speech.', 'D. Only speak to large audiences to build confidence.'],
    answer: 'B. Train gradually and review your own recording.',
    analysis: '训练建议 start with a small audience, prepare clear notes, and record your own speech to review，对应 B 项。',
    source: 'builtin'
  },

  // ============ 阅读 Reading（客观，篇章 + 题目） ============
  {
    level: 'CET4', section: 'reading', type: 'objective',
    stem: 'What benefit of volunteering is mentioned in the passage?',
    passage: 'Volunteering has long been part of campus life. Students who volunteer often report better communication skills and a stronger sense of responsibility. Working with people from different backgrounds teaches them to listen patiently and solve problems together. Some employers also value volunteer experience because it shows initiative and care for the community. Yet volunteering should not become a burden: the best activities are those that fit a student\'s schedule and interests, rather than a long list copied for the resume.',
    options: ['A. It guarantees a high salary after graduation.', 'B. It helps develop communication and responsibility.', 'C. It replaces formal classroom courses.', 'D. It reduces the number of required exams.'],
    answer: 'B. It helps develop communication and responsibility.',
    analysis: '第二句 better communication skills and a stronger sense of responsibility 对应 B 项。',
    source: 'builtin'
  },
  {
    level: 'CET4', section: 'reading', type: 'objective',
    stem: 'Why do some employers value volunteer experience?',
    passage: 'Volunteering has long been part of campus life. Students who volunteer often report better communication skills and a stronger sense of responsibility. Working with people from different backgrounds teaches them to listen patiently and solve problems together. Some employers also value volunteer experience because it shows initiative and care for the community. Yet volunteering should not become a burden: the best activities are those that fit a student\'s schedule and interests, rather than a long list copied for the resume.',
    options: ['A. It proves the applicant\'s initiative and community care.', 'B. It means the applicant has little work experience.', 'C. It shows the applicant prefers social media.', 'D. It guarantees technical qualifications.'],
    answer: 'A. It proves the applicant\'s initiative and community care.',
    analysis: '原文 it shows initiative and care for the community。',
    source: 'builtin'
  },
  {
    level: 'CET4', section: 'reading', type: 'objective',
    stem: 'What does the writer warn against?',
    passage: 'Volunteering has long been part of campus life. Students who volunteer often report better communication skills and a stronger sense of responsibility. Working with people from different backgrounds teaches them to listen patiently and solve problems together. Some employers also value volunteer experience because it shows initiative and care for the community. Yet volunteering should not become a burden: the best activities are those that fit a student\'s schedule and interests, rather than a long list copied for the resume.',
    options: ['A. Doing volunteer work that suits one\'s own schedule.', 'B. Choosing activities according to personal interests.', 'C. Collecting many volunteer experiences just for the resume.', 'D. Taking part in community projects with classmates.'],
    answer: 'C. Collecting many volunteer experiences just for the resume.',
    analysis: '结尾 rather than a long list copied for the resume 即反对为简历堆砌经历。',
    source: 'builtin'
  },
  {
    level: 'CET4', section: 'reading', type: 'objective',
    stem: 'What is the writer\'s main attitude toward volunteering?',
    passage: 'Volunteering has long been part of campus life. Students who volunteer often report better communication skills and a stronger sense of responsibility. Working with people from different backgrounds teaches them to listen patiently and solve problems together. Some employers also value volunteer experience because it shows initiative and care for the community. Yet volunteering should not become a burden: the best activities are those that fit a student\'s schedule and interests, rather than a long list copied for the resume.',
    options: ['A. Totally opposed.', 'B. Supportive but with sensible limits.', 'C. Uninterested and neutral.', 'D. Doubtful about its effects.'],
    answer: 'B. Supportive but with sensible limits.',
    analysis: '前文肯定价值，结尾提醒量力而行，态度为支持但需理性。',
    source: 'builtin'
  },
  {
    level: 'CET6', section: 'reading', type: 'objective',
    stem: 'What does the sharing economy emphasize according to the passage?',
    passage: 'The sharing economy has changed how people own goods. Instead of buying tools, bicycles or even spare rooms, users pay for short-term access. Proponents argue this reduces waste and makes efficient use of idle resources. Critics, however, point to unclear rules: who is responsible when a shared item is damaged, and how are service providers protected? As the market grows, regulation must catch up to balance convenience, fairness and consumer protection.',
    options: ['A. Long-term ownership of expensive goods.', 'B. Short-term use rather than buying goods.', 'C. Producing more new products.', 'D. Closing small local shops.'],
    answer: 'B. Short-term use rather than buying goods.',
    analysis: 'pay for short-term access 而非购买，对应 B 项。',
    source: 'builtin'
  },
  {
    level: 'CET6', section: 'reading', type: 'objective',
    stem: 'What benefit do supporters mention?',
    passage: 'The sharing economy has changed how people own goods. Instead of buying tools, bicycles or even spare rooms, users pay for short-term access. Proponents argue this reduces waste and makes efficient use of idle resources. Critics, however, point to unclear rules: who is responsible when a shared item is damaged, and how are service providers protected? As the market grows, regulation must catch up to balance convenience, fairness and consumer protection.',
    options: ['A. It raises the price of idle resources.', 'B. It reduces waste and uses idle resources efficiently.', 'C. It removes the need for any rules.', 'D. It guarantees service providers\' income.'],
    answer: 'B. It reduces waste and uses idle resources efficiently.',
    analysis: 'Proponents argue this reduces waste and makes efficient use of idle resources。',
    source: 'builtin'
  },
  {
    level: 'CET6', section: 'reading', type: 'objective',
    stem: 'What problem do critics raise?',
    passage: 'The sharing economy has changed how people own goods. Instead of buying tools, bicycles or even spare rooms, users pay for short-term access. Proponents argue this reduces waste and makes efficient use of idle resources. Critics, however, point to unclear rules: who is responsible when a shared item is damaged, and how are service providers protected? As the market grows, regulation must catch up to balance convenience, fairness and consumer protection.',
    options: ['A. There are not enough shared products.', 'B. Users cannot afford shared services.', 'C. Rules about responsibility and protection are unclear.', 'D. The market is shrinking too quickly.'],
    answer: 'C. Rules about responsibility and protection are unclear.',
    analysis: 'unclear rules 涵盖损坏责任划分与服务提供者保护，对应 C 项。',
    source: 'builtin'
  },
  {
    level: 'CET6', section: 'reading', type: 'objective',
    stem: 'What does the writer suggest about regulation?',
    passage: 'The sharing economy has changed how people own goods. Instead of buying tools, bicycles or even spare rooms, users pay for short-term access. Proponents argue this reduces waste and makes efficient use of idle resources. Critics, however, point to unclear rules: who is responsible when a shared item is damaged, and how are service providers protected? As the market grows, regulation must catch up to balance convenience, fairness and consumer protection.',
    options: ['A. It should remain absent forever.', 'B. It should keep pace with the market\'s growth.', 'C. It should ban all shared services.', 'D. It is decided by consumers alone.'],
    answer: 'B. It should keep pace with the market\'s growth.',
    analysis: 'regulation must catch up to balance convenience, fairness and consumer protection，即监管需跟上市场发展。',
    source: 'builtin'
  },

  // ============ 翻译 Translation（主观） ============
  {
    level: 'CET4', section: 'translation', type: 'subjective',
    stem: '翻译：茶是中国传统饮品之一，有着悠久的历史。中国人常常在待客时泡茶，茶文化也融入了日常生活。近年来，越来越多的年轻人开始喜欢品茶，因为茶不仅健康，还能让人放松。',
    reference: 'Tea is one of the traditional Chinese drinks and has a long history. Chinese people often make tea to treat guests, and tea culture has been part of daily life. In recent years, more and more young people have come to enjoy tasting tea, because it is not only healthy but also helps people relax.',
    analysis: '要点：traditional drink 传统饮品；treat guests 待客；be part of daily life 融入日常生活；not only... but also... 不仅……而且……。',
    source: 'builtin'
  },
  {
    level: 'CET4', section: 'translation', type: 'subjective',
    stem: '翻译：共享单车为城市出行提供了便利。人们可以通过手机解锁车辆，随用随骑，用完停放在路边。这种方式减少了短途驾车，也有助于缓解交通拥堵和减少污染。',
    reference: 'Shared bicycles have brought convenience to urban travel. People can unlock a bike with their phones, ride it whenever they need it, and leave it by the roadside after use. This way reduces short car trips and helps ease traffic jams and cut pollution.',
    analysis: '要点：provide convenience 提供便利；unlock a bike 解锁车辆；ease traffic jams 缓解交通拥堵；cut pollution 减少污染。',
    source: 'builtin'
  },
  {
    level: 'CET6', section: 'translation', type: 'subjective',
    stem: '翻译：随着数字技术的发展，许多传统文化项目被搬到了线上。博物馆通过虚拟展览让观众足不出户就能欣赏文物，戏曲和手工艺也借助短视频获得了新的受众。数字化既保护了文化遗产，也为传统文化传播开辟了新途径。',
    reference: 'With the development of digital technology, many traditional cultural projects have moved online. Through virtual exhibitions, museums allow visitors to appreciate cultural relics without leaving home, and opera and handicrafts have reached new audiences with the help of short videos. Digitalization not only protects cultural heritage, but also opens up new ways to spread traditional culture.',
    analysis: '要点：virtual exhibition 虚拟展览；cultural relics 文物；reach new audiences 获得新受众；cultural heritage 文化遗产；open up new ways 开辟新途径。',
    source: 'builtin'
  },
  {
    level: 'CET6', section: 'translation', type: 'subjective',
    stem: '翻译：在知识快速更新的今天，学习不再是学校阶段的事情。人们需要通过阅读、培训和实践不断更新自己的技能。终身学习有助于个人适应社会变化，也让生活保持新鲜感和可能性。',
    reference: 'In an age when knowledge is updated rapidly, learning is no longer limited to the school years. People need to renew their skills constantly through reading, training and practice. Lifelong learning helps individuals adapt to social changes and keeps life fresh and full of possibilities.',
    analysis: '要点：be updated rapidly 快速更新；renew one\'s skills 更新技能；adapt to changes 适应变化；lifelong learning 终身学习。',
    source: 'builtin'
  },

  // ============ 写作 Writing（主观） ============
  {
    level: 'CET4', section: 'writing', type: 'subjective',
    stem: 'Directions: Write a short essay on why many college students take part-time jobs. At least 120 words but no more than 180 words.',
    reference: '提纲：现象描述 → 原因（补贴生活、锻炼沟通能力、积累经验）→ 建议（平衡兼职与学业）。\n参考范文：Nowadays, an increasing number of college students take part-time jobs in their spare time. There are three main reasons. First, part-time jobs allow students to earn pocket money and reduce the financial pressure on their families. Second, by working with different people, students can develop their communication skills and learn to cooperate with others. Finally, practical experience gained from part-time work helps them prepare for future careers. In my opinion, a part-time job can be rewarding, but students should strike a balance between work and study.',
    analysis: '高分表达：play an important role in；earn pocket money；develop communication skills；gain practical experience；strike a balance between ... and ...。',
    source: 'builtin'
  },
  {
    level: 'CET4', section: 'writing', type: 'subjective',
    stem: 'Directions: Write a short essay on whether mobile phones should be allowed in class. At least 120 words but no more than 180 words.',
    reference: '提纲：引出争议 → 反方（分散注意力）与正方（查阅资料、记录笔记）→ 自己的看法（合理使用）。\n参考范文：Whether mobile phones should be allowed in class has caused a heated debate. Some hold that phones distract students from lectures. However, supporters argue that phones are useful tools: students can look up new words, take photos of blackboard notes and search for information. In my view, the problem is not the phone itself but how it is used. Teachers may set clear rules, such as keeping phones silent and using them only for study.',
    analysis: '高分表达：a heated debate over；distract one\'s attention；look up information online；use ... in a proper way。',
    source: 'builtin'
  },
  {
    level: 'CET6', section: 'writing', type: 'subjective',
    stem: 'Directions: Write an essay on the importance of critical thinking in the information age. At least 150 words but no more than 200 words.',
    reference: '提纲：信息繁杂、真伪难辨 → 批判性思维的价值（辨别信息、避免盲从、独立判断）→ 培养途径（多提问、查证据、多角度思考）。\n参考范文：In the information age, people are flooded with news, advertisements and online opinions every day. Critical thinking matters in several ways. First, it enables us to distinguish facts from opinions and notice the assumptions behind an argument. Second, it prevents us from blindly following popular views or relying on unverified messages. Finally, with critical thinking, we can form independent judgments. To develop this ability, students should learn to ask why, check the evidence behind a claim, and consider the issue from different perspectives.',
    analysis: '高分表达：be flooded with information；distinguish facts from opinions；blindly follow others；form independent judgments；from different perspectives。',
    source: 'builtin'
  },
  {
    level: 'CET6', section: 'writing', type: 'subjective',
    stem: 'Directions: Write a letter to the university librarian suggesting improvements to the library. At least 150 words but no more than 200 words.',
    reference: '提纲：自我介绍与写信目的 → 具体建议（延长开放时间、增加电子资源、改善座位与充电设施）→ 感谢与期待回复。\n参考范文：Dear Librarian, I am a sophomore from the School of Foreign Languages. I am writing to put forward a few suggestions for improving the university library. First, could you consider extending the opening hours during revision weeks? Second, it would be helpful to subscribe to more electronic journals and databases. Third, adding more study seats and charging outlets would make the library more convenient. I would appreciate it if you could consider my suggestions. Yours sincerely, Li Ming.',
    analysis: '应用文要点：I am writing to put forward some suggestions；extend opening hours；subscribe to more electronic resources；equip ... with charging outlets；I would appreciate it if ...。',
    source: 'builtin'
  }
]

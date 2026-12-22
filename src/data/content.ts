export const PHONE = '(780) 982-1702'
export const PHONE_HREF = 'tel:7809821702'
export const EMAIL = 'info@toofitfitness.com'

export type TrainingType = {
  name: string
  tag: string
  img: string
  pos: string
  priceShort: string
  priceLabel: string
  price: string
  unit: string
  cta: string
  home: boolean
  online: boolean
  desc: string
}

export const trainingTypes: TrainingType[] = [
  {
    name: 'Personal Training',
    tag: 'Find your fire',
    img: '/assets/curl.jpg',
    pos: 'center 35%',
    priceShort: 'From $61 / hour',
    priceLabel: 'Prices starting at',
    price: '$61',
    unit: 'per hour',
    cta: 'Book now',
    home: true,
    online: true,
    desc: 'Success is a journey that starts with one change. Stop wishing and start doing. Make the choice today and “be fearless in the pursuit of what sets your soul on fire.” –unknown',
  },
  {
    name: 'Corrective Exercise',
    tag: 'Restore',
    img: '/assets/stretch.jpg',
    pos: '45% center',
    priceShort: 'Contact for price',
    priceLabel: 'Pricing',
    price: 'Ask me',
    unit: 'contact for price',
    cta: 'Contact',
    home: true,
    online: false,
    desc: '“The NASM Corrective Exercise Specialization is a proven program that can be applied to reduce muscular dysfunction and correct common movement compensations, allowing you to move, feel and live better” – NASM',
  },
  {
    name: 'Partner Training',
    tag: 'Double up',
    img: '/assets/pushup.jpg',
    pos: '30% center',
    priceShort: 'From $86 / hour',
    priceLabel: 'Prices starting at',
    price: '$86',
    unit: 'per hour',
    cta: 'Book now',
    home: true,
    online: false,
    desc: 'Partners divide the task while doubling the joy, commitment, and success. “Friends don’t let friends workout alone” –unknown',
  },
  {
    name: 'Small Group Training',
    tag: 'Strength in numbers',
    img: '/assets/group.jpg',
    pos: 'center',
    priceShort: 'From $100 / hour',
    priceLabel: 'Prices starting at',
    price: '$100',
    unit: 'per hour',
    cta: 'Book now',
    home: false,
    online: false,
    desc: 'Small group training & bootcamps',
  },
  {
    name: 'Sports Training',
    tag: 'Make the cut',
    img: '/assets/rower.jpg',
    pos: '65% center',
    priceShort: 'Contact for price',
    priceLabel: 'Pricing',
    price: 'Ask me',
    unit: 'please contact me for pricing information',
    cta: 'Contact',
    home: true,
    online: false,
    desc: 'Sports have specific and unique training requirements. Start your personalized program today to improve on “the five S’s of sports training: stamina, speed, strength, skill, and spirit; but the greatest of these is the spirit” –Ken Doherty',
  },
]

export const marqueeItems = [
  'Find your fire',
  'One-on-one',
  'Restore',
  'Corrective Exercise',
  'Double up',
  'Strength in numbers',
  'Make the cut',
]

export const specialties = [
  'Corrective exercise',
  'Pain management',
  'Sports performance',
  'Prenatal',
  'Postpartum',
  'Youth',
  'Seniors',
  'Physical ailments',
]

export const certifications = [
  { title: 'Personal Fitness Training', org: 'Northern Alberta Institute of Technology (NAIT)' },
  { title: 'Corrective Exercise Specialist', org: 'National Academy of Sports Medicine (NASM)' },
]

export const aboutText =
  'Having completed a 2-year Personal Fitness Trainer program, I specialize in corrective exercise, pain management, sports performance, resistance, endurance, and functional training for all fitness levels. As well, I cater to special populations including prenatal, postpartum, young, elderly, and those with physical ailments.'

export const heroText =
  'Providing paramount personalized training that educates, inspires, and motivates clients to lifestyle of balanced health, fitness, & wellbeing'

export const onlineText =
  'All communication is done via email, text, audio and/or video conferencing. I can build your program based on the information gathered during our consultation and provide you with regular training sessions done on video. Or, I can assemble your plan and leave you to complete it independently.'

export const trainingOptions = {
  inhome: {
    title: 'In home',
    text: 'In my home gym, I have a Body-Solid Pro Power Rack (GPR378). This is a full cage including bench and Olympic bar on adjustable racks. There is a plate stack at the back with both upper and lower pull cables for which I have many attachments. I utilize free weights, plates, kettlebells, jump box, TRX, landmine press, resistance bands, resistance straps, dip stands, rower, bike, and a variety of myofascial release tools. I have bosu balls and stability balls for balance training as well as wallballs and medicine balls to enhance your training experience. With my commitment to fitness, I am always accumulating new equipment and I look forward to sharing it with you.',
  },
  online: { title: 'Online', text: onlineText },
}

export const homeGymText =
  'In my home gym, I have a Body-Solid Pro Power Rack (GPR378). This is a full cage including bench and Olympic bar on adjustable racks. There is a plate stack at the back with both upper and lower pull cables for which I have numerous attachments. I also utilize free weights, plates, jump box, battle ropes, dip stands, Bosu, kettlebells, stability balls, wallballs, medicine balls, the TRX, resistance bands, resistance straps, the rower and a variety of myofascial release tools.'

export const priceLabels = [
  '1 individual session',
  '2 sessions per month',
  '1 session per week',
  '2 sessions per week',
  '3 sessions per week',
  '4 sessions per week',
  '5 sessions per week',
]

export const prices = {
  personal: [75, 73, 71, 69, 67, 65, 63],
  partner: [115, 112, 110, 108, 106, 104, 102],
}

export const interests = ['Personal', 'Partner', 'Corrective', 'Small group', 'Sports', 'Online']

export const testimonials = [
  { who: 'LS', text: 'Just started training with Jessica over a month ago and I don’t think I would ever go to a different trainer or gym. I love the non gym enviroment and Jessica is very encouraging! Highly recommend' },
  { who: 'GS', text: 'I have never experienced results before like I have with Jess. Her amazing attitude and energy are incredibly motivating and contagious. Not only have I seen the physical results I was hoping for since working with Jessica, but my daily energy levels and overall mood are also at an all time high.' },
  { who: 'Kim', text: 'Jessica makes workouts enjoyable! She is always smiling and knows her stuff!! She’s realistic about expectations and goals and always supportive and encouraging. She even shares recipes and if you are super good and nice to her, she might make you a muffin and one that won’t give you a muffin top! Highly recommend Jessica!' },
  { who: 'KR', text: 'Jessica is a pro! She’s helpful, fun, and super knowledgeable. Excellent value and meticulous space. Family friendly, flexible and reasonable rates. If you are looking for a trainer, I recommend her without hesitation!' },
  { who: 'AR', text: 'I have been training with Jessica for 5 months now, and I have honestly never felt better! She is patient, knows when to push me to do better and always listens to me complain. I’m losing weight and am so much stronger than when I started and seriously look forward to every session with her…' },
  { who: 'AF', text: 'Jessica is an amazing trainer to work with! She really pushes you to achieve your goals in the most positive and uplifting way and is almost always available for questions and advice. I really enjoy that she does private training outside of a typical gym atmosphere.' },
  { who: 'SR', text: 'I have been working out with Jessica @ Too Fit Fitness for the past 6 months and I am loving how my body looks and feels! I have been to several gyms and worked out with other trainers and I was so impressed with the quality and wide variety of fitness gear that we have…' },
  { who: 'CS', text: 'I can’t say enough about Jessica! She is so knowledgeable, professional and encouraging, and she makes working out so much fun! Thank you for helping me reach my goals!' },
  { who: 'JT', text: 'I have been working out with my own equipment for over 30 years but, due to back and shoulder problems, I was reluctant to keep working out because I was afraid of potential injuries to my body by not doing exercises properly. Jessica came to my home gym once every week for 3 months and laid out a wonderful program that safely strengthened those areas of my body that needed ‘gentle treatment’. I am now much more fit than when she and I first started and I feel confident in my workouts. If you don’t have your own workout area, Jessica has a comprehensive assortment of equipment in her training space and working one-on-one with her there is way better than going to a commercial gym. She is extremely knowledgeable about the human body and her programs have enough variation to avoid the ‘boredom factor’ of regular workouts. Also, Jessica encourages you to keep going in a way that makes you think, in the end, “hey, that wasn’t so hard!”. I would highly recommend Jessica for people of any age or fitness level…she is simply the best trainer I have ever worked with and there have been quite a few.' },
  { who: 'LE', text: 'After trying a thousand different ways of getting back into shape, I have finally found the best system for me. Too fit Fitness provides a safe and encouraging place to make your body stronger. I would highly recommend Too Fit Fitness to anyone looking for a personal trainer who cares and knows her stuff.' },
  { who: 'EC', text: 'Great place to get results! I’ve never been a big gym person and Too Fit Fitness provides a fantastic environment with access to great training, a safe, clean, and quiet space — and all the equipment you need for a solid sweat session.' },
]

// Conversation Cards Questions Database
// Categories: Surface (light, fun), Deep (philosophical), Wild (funny/quirky)

export interface Question {
  id: string;
  text: string;
  category: 'surface' | 'deep' | 'wild';
}

export const questions: Question[] = [
  // SURFACE QUESTIONS (35 questions) - Light, fun, easy to answer
  { id: 's1', text: "What's your favorite hobby and why?", category: 'surface' },
  { id: 's2', text: "If you could have dinner with any historical figure, who would it be?", category: 'surface' },
  { id: 's3', text: "What's the best meal you've ever had?", category: 'surface' },
  { id: 's4', text: "If you could live anywhere in the world, where would it be?", category: 'surface' },
  { id: 's5', text: "What's the last TV show you binged?", category: 'surface' },
  { id: 's6', text: "What's your go-to comfort food?", category: 'surface' },
  { id: 's7', text: "What's the most beautiful place you've ever visited?", category: 'surface' },
  { id: 's8', text: "What song always puts you in a good mood?", category: 'surface' },
  { id: 's9', text: "If you could learn any skill instantly, what would it be?", category: 'surface' },
  { id: 's10', text: "What's your favorite season and why?", category: 'surface' },
  { id: 's11', text: "What's the best gift you've ever received?", category: 'surface' },
  { id: 's12', text: "What's your favorite thing about your hometown?", category: 'surface' },
  { id: 's13', text: "If you could have any pet, what would it be?", category: 'surface' },
  { id: 's14', text: "What's your favorite way to spend a lazy Sunday?", category: 'surface' },
  { id: 's15', text: "What was your favorite childhood toy?", category: 'surface' },
  { id: 's16', text: "What's the best book you've read recently?", category: 'surface' },
  { id: 's17', text: "What's your favorite holiday and how do you celebrate it?", category: 'surface' },
  { id: 's18', text: "If you could attend any concert, past or present, which would it be?", category: 'surface' },
  { id: 's19', text: "What's the most spontaneous thing you've ever done?", category: 'surface' },
  { id: 's20', text: "What's your favorite movie of all time?", category: 'surface' },
  { id: 's21', text: "If you won the lottery, what's the first thing you'd buy?", category: 'surface' },
  { id: 's22', text: "What's your hidden talent?", category: 'surface' },
  { id: 's23', text: "What's the best advice you've ever received?", category: 'surface' },
  { id: 's24', text: "What's your favorite thing to cook?", category: 'surface' },
  { id: 's25', text: "If you could time travel, would you go to the past or future?", category: 'surface' },
  { id: 's26', text: "What's your favorite board game or card game?", category: 'surface' },
  { id: 's27', text: "What's the most interesting fact you know?", category: 'surface' },
  { id: 's28', text: "What's your morning routine like?", category: 'surface' },
  { id: 's29', text: "If you could master any instrument, which would it be?", category: 'surface' },
  { id: 's30', text: "What's your favorite type of cuisine?", category: 'surface' },
  { id: 's31', text: "What's the best vacation you've ever taken?", category: 'surface' },
  { id: 's32', text: "What's something you're looking forward to?", category: 'surface' },
  { id: 's33', text: "What's your favorite way to exercise?", category: 'surface' },
  { id: 's34', text: "What's the last thing that made you laugh out loud?", category: 'surface' },
  { id: 's35', text: "If you could have any job for a day, what would it be?", category: 'surface' },

  // DEEP QUESTIONS (35 questions) - Philosophical, meaningful
  { id: 'd1', text: "What's a belief you hold that most people disagree with?", category: 'deep' },
  { id: 'd2', text: "How do you find meaning in life?", category: 'deep' },
  { id: 'd3', text: "What's the biggest lesson life has taught you?", category: 'deep' },
  { id: 'd4', text: "What do you think happens after we die?", category: 'deep' },
  { id: 'd5', text: "What's something you've changed your mind about recently?", category: 'deep' },
  { id: 'd6', text: "What's your biggest fear and how does it affect your decisions?", category: 'deep' },
  { id: 'd7', text: "If you could change one thing about how you were raised, what would it be?", category: 'deep' },
  { id: 'd8', text: "What does true friendship mean to you?", category: 'deep' },
  { id: 'd9', text: "What's the hardest decision you've ever had to make?", category: 'deep' },
  { id: 'd10', text: "What do you think is the key to happiness?", category: 'deep' },
  { id: 'd11', text: "What's something you're struggling with right now?", category: 'deep' },
  { id: 'd12', text: "How do you want to be remembered?", category: 'deep' },
  { id: 'd13', text: "What's the most important thing in a relationship?", category: 'deep' },
  { id: 'd14', text: "What would you do differently if you could live your life again?", category: 'deep' },
  { id: 'd15', text: "What's something you've never told anyone?", category: 'deep' },
  { id: 'd16', text: "What makes you feel truly alive?", category: 'deep' },
  { id: 'd17', text: "What's your definition of success?", category: 'deep' },
  { id: 'd18', text: "What's the most valuable thing you've learned from a failure?", category: 'deep' },
  { id: 'd19', text: "How do you deal with loneliness?", category: 'deep' },
  { id: 'd20', text: "What's something you need to forgive yourself for?", category: 'deep' },
  { id: 'd21', text: "What do you think your purpose in life is?", category: 'deep' },
  { id: 'd22', text: "What's the most difficult truth you've had to accept?", category: 'deep' },
  { id: 'd23', text: "How has your childhood shaped who you are today?", category: 'deep' },
  { id: 'd24', text: "What does love mean to you?", category: 'deep' },
  { id: 'd25', text: "What's something you wish more people understood about you?", category: 'deep' },
  { id: 'd26', text: "What's the best way you've grown as a person in the last year?", category: 'deep' },
  { id: 'd27', text: "What keeps you up at night?", category: 'deep' },
  { id: 'd28', text: "What's the kindest thing someone has ever done for you?", category: 'deep' },
  { id: 'd29', text: "What do you value most in yourself?", category: 'deep' },
  { id: 'd30', text: "What's a conversation you've been avoiding?", category: 'deep' },
  { id: 'd31', text: "How do you handle conflict in your relationships?", category: 'deep' },
  { id: 'd32', text: "What's a dream you've given up on, and why?", category: 'deep' },
  { id: 'd33', text: "What does vulnerability mean to you?", category: 'deep' },
  { id: 'd34', text: "What's the most important thing you've learned about yourself?", category: 'deep' },
  { id: 'd35', text: "What would you tell your younger self?", category: 'deep' },

  // WILD QUESTIONS (35 questions) - Funny, quirky, unexpected
  { id: 'w1', text: "What's the weirdest dream you've ever had?", category: 'wild' },
  { id: 'w2', text: "If you were a superhero, what would your power be?", category: 'wild' },
  { id: 'w3', text: "What's the most embarrassing thing that's happened to you?", category: 'wild' },
  { id: 'w4', text: "If animals could talk, which would be the rudest?", category: 'wild' },
  { id: 'w5', text: "What's your most irrational fear?", category: 'wild' },
  { id: 'w6', text: "If you could be any fictional character, who would it be?", category: 'wild' },
  { id: 'w7', text: "What's the strangest compliment you've ever received?", category: 'wild' },
  { id: 'w8', text: "If you had to eat only one food for the rest of your life, what would it be?", category: 'wild' },
  { id: 'w9', text: "What conspiracy theory do you secretly find interesting?", category: 'wild' },
  { id: 'w10', text: "If you could have dinner with any fictional character, who would it be?", category: 'wild' },
  { id: 'w11', text: "What's the worst fashion trend you've participated in?", category: 'wild' },
  { id: 'w12', text: "If you were a ghost, how would you haunt people?", category: 'wild' },
  { id: 'w13', text: "What's the most useless talent you have?", category: 'wild' },
  { id: 'w14', text: "If you could swap lives with anyone for a day, who would it be?", category: 'wild' },
  { id: 'w15', text: "What's your guilty pleasure TV show or movie?", category: 'wild' },
  { id: 'w16', text: "If you had to be stuck in an elevator with someone famous, who would it be?", category: 'wild' },
  { id: 'w17', text: "What's the most ridiculous fact you know?", category: 'wild' },
  { id: 'w18', text: "If you could only use one emoji for the rest of your life, which would it be?", category: 'wild' },
  { id: 'w19', text: "What's the worst pickup line you've ever heard?", category: 'wild' },
  { id: 'w20', text: "If you were a villain, what would be your evil plan?", category: 'wild' },
  { id: 'w21', text: "What song would play every time you entered a room?", category: 'wild' },
  { id: 'w22', text: "If you could uninvent one thing, what would it be?", category: 'wild' },
  { id: 'w23', text: "What's the most unusual thing you've ever eaten?", category: 'wild' },
  { id: 'w24', text: "If you could have any mythical creature as a pet, what would it be?", category: 'wild' },
  { id: 'w25', text: "What's your most unpopular opinion?", category: 'wild' },
  { id: 'w26', text: "If you were a pizza topping, what would you be?", category: 'wild' },
  { id: 'w27', text: "What's the weirdest thing you've ever Googled?", category: 'wild' },
  { id: 'w28', text: "If you could be any age for a week, what age would you choose?", category: 'wild' },
  { id: 'w29', text: "What's your zombie apocalypse survival plan?", category: 'wild' },
  { id: 'w30', text: "If you had to join a reality TV show, which one would it be?", category: 'wild' },
  { id: 'w31', text: "What's the most unusual skill you wish you had?", category: 'wild' },
  { id: 'w32', text: "If you could talk to one type of animal, which would it be?", category: 'wild' },
  { id: 'w33', text: "What would be the worst superpower to have?", category: 'wild' },
  { id: 'w34', text: "If your life was a movie, what genre would it be?", category: 'wild' },
  { id: 'w35', text: "What's the most random thing in your bag or pocket right now?", category: 'wild' }
];

export const categoryInfo = {
  surface: {
    name: 'Surface',
    description: 'Light, fun questions to break the ice',
    color: '#4ECDC4',
    icon: 'sunny'
  },
  deep: {
    name: 'Deep',
    description: 'Philosophical questions that spark meaningful conversations',
    color: '#9B59B6',
    icon: 'heart'
  },
  wild: {
    name: 'Wild',
    description: 'Unexpected, funny questions that surprise',
    color: '#E74C3C',
    icon: 'flash'
  }
};

export type Category = 'surface' | 'deep' | 'wild';
